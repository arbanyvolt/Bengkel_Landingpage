import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const V = THREE.Vector3
const aliases = { rearTire: 'tire', rearRim: 'rim', rearBearing: 'bearing', rearDisc: 'disc', cooler: 'engine' }
// Panel travel in millimetres, relative to the installed position.
const travel = {
  shellSeat: [-95, 266, -90], shellTail: [-221, 99, 176],
  shellBelly: [126, -323, 245], shellNose: [381, 165, 169],
  shellGuard: [259, 74, -216], shellBack: [-190, 0, -192],
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const url = name => '/anatomy/' + name
const loader = new GLTFLoader()

function release(root) {
  root.traverse(o => {
    o.geometry?.dispose()
    o.material?.dispose()
  })
}

// Batch repeated bolts, spokes and panels by material inside each selectable
// assembly. Pivots stay at the centre of each assembly, even for offset meshes.
function unpack(root) {
  const result = []
  const model = root.children[0]
  model.scale.setScalar(1)
  model.updateMatrixWorld(true)
  for (const part of model.children) {
    const box = new THREE.Box3().setFromObject(part, true)
    const pivot = box.getCenter(new V())
    const size = box.getSize(new V())
    const batches = new Map()
    part.traverse(o => {
      if (!o.isMesh) return
      if (!batches.has(o.material)) batches.set(o.material, [])
      const geometry = o.geometry.clone().applyMatrix4(o.matrixWorld)
      geometry.translate(-pivot.x, -pivot.y, -pivot.z)
      batches.get(o.material).push(geometry)
    })
    const group = new THREE.Group()
    group.name = part.name
    for (const [mat, geoms] of batches) {
      const batch = new THREE.Mesh(mergeGeometries(geoms), mat.clone())
      group.add(batch)
      geoms.forEach(g => g.dispose())
    }
    const offset = pivot.sub(new V(0,550,0))
    group.position.copy(offset)
    result.push({group, offset, size, id:part.name, target:new V(), travel:new V(...(travel[part.name] || [0,0,0]))})
  }
  release(root)
  return result
}

export function createStudio(canvas, type, groups, notify) {
  const lite = matchMedia('(max-width: 760px)').matches || navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true, powerPreference:'low-power' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1.45 : 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.13
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,1,15000)
  camera.position.z = 7000
  scene.add(new THREE.HemisphereLight(0xfff8ef,0xc1cada,1.51))
  for (const [x,y,z,power] of [[2,4,4,2.05],[-3,2,-3,2.9],[0,-1,3,.54]]) {
    const light = new THREE.DirectionalLight(0xffffff,power)
    light.position.set(x,y,z)
    scene.add(light)
  }
  // A soft footprint follows each tyre as the view rotates or zooms out.
  const pad=document.createElement('canvas')
  pad.width=pad.height=128
  const ctx=pad.getContext('2d')
  const grad=ctx.createRadialGradient(64,64,0,64,64,64)
  grad.addColorStop(0,'rgba(24,18,15,.72)')
  grad.addColorStop(.28,'rgba(32,23,14,.29)')
  grad.addColorStop(1,'rgba(31,23,17,0)')
  ctx.fillStyle=grad
  ctx.fillRect(0,0,128,128)
  const shadowTexture=new THREE.CanvasTexture(pad)
  const shadows=[-1,1].map(()=>{
    const plane=new THREE.Mesh(new THREE.PlaneGeometry(),new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false}))
    scene.add(plane)
    return plane
  })
  const parts = new Map()
  const groupByPart = new Map(groups.flatMap(g=>g.parts.map(p=>[p.id,g.id])))
  const loaded = new Set(), pending = new Set()
  const ray = new THREE.Raycaster()
  let state = {open:0}, active=true, dead=false, frame, last=0, moving=false
  let zoomStart=0, anchor=new V(), lost=false
  let width, height, pitch=.13, yaw=-.33, zoom=1, dragging, highlight
  const motion = {pitch, yaw, zoom}
  const abort = new AbortController()
  const on = (name, fun) => canvas.addEventListener(name, fun, {signal:abort.signal})
  const detail = () => ['engine','drive'].includes(state.group) ? state.group : null
  function wake() {
    if (!frame && !dead && active) frame=requestAnimationFrame(draw)
  }
  function updateStatus() {
    if(lost) return notify('lost')
    const key = !loaded.has('bike') ? 'bike' : detail()
    notify(!key || loaded.has(key) ? 'ready' : pending.has(key) ? key==='bike'?'loading':'detail' : 'error')
  }
  async function load(key) {
    if (loaded.has(key) || pending.has(key)) return
    pending.add(key)
    updateStatus()
    const name = key==='bike' ? type+(lite?'-lite':'') : key==='drive' ? type+'-drive' : 'engine'
    try {
      const { scene: model } = await loader.loadAsync(url(name+'.glb'))
      if (dead) { release(model); return }
      const parent = parts.get(key)
      for (const entry of unpack(model)) {
        if(key!=='bike') {
          entry.group.position.copy(parent?.group.position || new V())
          entry.group.scale.setScalar(.01)
        }
        scene.add(entry.group)
        parts.set(entry.id,entry)
      }
      loaded.add(key)
    } catch(e) {
      if(!dead) console.warn('Model tidak dapat dimuat',name,e)
    } finally {
      pending.delete(key)
      if(!dead) { updateStatus(); wake() }
    }
  }
  function resize() {
    width=canvas.clientWidth
    height=canvas.clientHeight
    if(!width || !height) return
    renderer.setSize(width,height,false)
    camera.left=-width/2
    camera.right=width/2
    camera.top=height/2
    camera.bottom=-height/2
    camera.updateProjectionMatrix()
    wake()
  }
  function ease(x,y,f) {
    if(Math.abs(y-x)<.0005 || f===1) return y
    moving=true
    return x+(y-x)*f
  }
  const rotation = new THREE.Euler()
  const q = new THREE.Quaternion()
  function draw(now) {
    frame=0
    if(!width || !height || !active || dead) return
    const dt=clamp((now-last)/1000,.001,.05)
    last=now
    const f = reduced.matches ? 1 : 1-Math.exp(-dt*11)
    moving=false
    motion.yaw=ease(motion.yaw,yaw,dragging?1:f)
    motion.pitch=ease(motion.pitch,pitch,dragging?1:f)
    motion.zoom=ease(motion.zoom,zoom,f)
    const { group, part, open, columns, ids }=state
    // Track the chosen assembly first, then reveal its separated components.
    const t=zoomStart && !reduced.matches ? clamp((now-zoomStart)/760,0,1) : 1
    const pull=Math.sin(t*Math.PI)**2
    if(t<1) moving=true
    camera.position.x=anchor.x*pull
    camera.position.y=anchor.y*pull
    camera.zoom=1+pull*.84
    camera.updateProjectionMatrix()
    const overview=!group
    const baseScale=Math.min(width/(2090+open*560),height/(1320+open*410))
    const rows=group?Math.ceil(ids.length/columns):1
    const cw=width/(columns||1), ch=height/rows
    const selected=part && parts.get(part)
    rotation.set(motion.pitch,motion.yaw,0,'XYZ')
    q.setFromEuler(rotation)
    shadows.forEach((plane,i)=>{
      const tire=parts.get(i?'tire':'rearTire')
      plane.visible=!!tire && overview && pitch>0
      if(!plane.visible) return
      plane.position.set(tire.offset.x,-550,0).applyQuaternion(q).multiplyScalar(baseScale)
      plane.position.z=-1500
      plane.scale.set(600*baseScale,100*baseScale,1)
      plane.material.opacity=1-open*.52
    })
    const hold=t<.42 || (detail() && pending.has(detail()))
    for(const entry of parts.values()) {
      const {id,group:node,offset,target,size}=entry
      const index=group ? ids.indexOf(id) : -1
      const visible=overview ? !['engine','drive'].includes(groupByPart.get(id)) : part ? part===id : index>=0
      let scale=0
      if(hold) continue
      if(overview) {
        target.copy(offset).addScaledVector(entry.travel,open).applyQuaternion(q).multiplyScalar(baseScale)
        if(visible) scale=baseScale
        node.quaternion.copy(q)
        if(travel[id]) node.rotateZ(open*(id==='shellNose'?-.15:.08))
      } else if(visible) {
        const max=Math.max(size.x,size.y,size.z,1)
        if(selected) {
          scale=Math.min(width,height)*.78*motion.zoom/max
          target.set(0,0,0)
        } else {
          const row=Math.floor(index/columns)
          const n=Math.min(columns, ids.length-row*columns)
          target.set((index%columns-(n-1)/2)*cw, ((rows-1)/2-row)*ch+13,0)
          scale=Math.min(cw*.81,(ch-28)*.86)/max
        }
        node.quaternion.copy(q)
      } else {
        target.copy(offset).multiplyScalar(baseScale*.6)
      }
      if(!visible && !node.visible) continue
      const factor=overview && !state.animate ? 1 : f
      const value=ease(node.scale.x,scale,factor)
      node.scale.setScalar(value)
      node.position.lerp(target,factor)
      if(node.position.distanceToSquared(target)>.04) moving=true
      else node.position.copy(target)
      node.visible=value>.0005
    }
    renderer.render(scene,camera)
    if(moving) wake()
  }
  function pick(event) {
    const rect=canvas.getBoundingClientRect()
    ray.setFromCamera({x:(event.clientX-rect.left)/rect.width*2-1,y:1-(event.clientY-rect.top)/rect.height*2},camera)
    const hit=ray.intersectObjects(scene.children.filter(o=>o.visible && o.isGroup))[0]
    return hit?.object.parent
  }
  function tint(node) {
    if(highlight===node) return
    for(const mesh of highlight?.children || []) mesh.material.emissive.copy(mesh.userData.base)
    highlight=node
    for(const mesh of node?.children || []) {
      mesh.userData.base=mesh.material.emissive.clone()
      mesh.material.emissive.addScalar(.092)
    }
    canvas.style.cursor=node?'pointer':state.group && !state.part?'default':'grab'
    wake()
  }
  function reset() {
    pitch=state.group ? .2 : .125
    yaw=state.group?-.32:-.33
    zoom=1
    wake()
  }
  function control(action) {
    if(action==='reset') reset()
    else if(action==='in' || action==='out') zoom=clamp(zoom*(action==='in'?1.25:.8),.5,2.8)
    else yaw+=action==='left'?-.45:.45
    wake()
  }
  on('pointerdown', e=>{
    if(!e.isPrimary || e.button!==0) return
    canvas.setPointerCapture(e.pointerId)
    dragging={x:e.clientX,y:e.clientY,yaw,pitch,moved:false}
    tint(null)
  })
  on('pointermove', e=>{
    if(!e.isPrimary) return
    if(!dragging) {
      if(!state.part && e.pointerType==='mouse') tint(pick(e))
      return
    }
    const dx=e.clientX-dragging.x,dy=e.clientY-dragging.y
    if(Math.hypot(dx,dy)>5) dragging.moved=true
    if(!dragging.moved || (state.group && !state.part)) return
    yaw=dragging.yaw+dx*Math.PI*2/width
    pitch=clamp(dragging.pitch+dy*4/height,state.part?-1.57:-.6,state.part?1.57:.7)
    wake()
  })
  on('pointerleave',()=>tint(null))
  on('pointercancel',()=>{dragging=null})
  on('pointerup',e=>{
    if(!dragging || !e.isPrimary) return
    const click=!dragging.moved
    dragging=null
    if(!click || state.part) return
    const id=pick(e)?.name
    if(!id) return
    if(state.group) {
      if(state.ids.includes(id)) state.choose(state.group,id)
    } else if(travel[id]) state.toggle()
    else state.choose(groupByPart.get(aliases[id] || id) || id)
  })
  on('webglcontextlost',e=>{e.preventDefault();lost=true;notify('lost')})
  const sizeObserver=new ResizeObserver(resize)
  sizeObserver.observe(canvas)
  const visibility=new IntersectionObserver(([entry])=>{ active=entry.isIntersecting; if(active)wake() })
  visibility.observe(canvas)
  resize()
  load('bike')
  // Direct lighting remains available if the studio environment fails to load.
  new RGBELoader().load(url(lite?'studio-lite.hdr':'studio.hdr'),map=>{
    if(dead) return map.dispose()
    map.mapping=THREE.EquirectangularReflectionMapping
    scene.environment=map
    scene.environmentIntensity=.52
    wake()
  },undefined,()=>{})
  return {
    control,
    set(next) {
      const change=next.group!==state.group || next.part!==state.part
      if(change){
        const focus=parts.get(next.group) || parts.get(next.part || next.ids[0])
        zoomStart= !state.group && next.group && loaded.has('bike') && focus ? performance.now() : 0
        if(zoomStart) anchor.copy(focus.group.position)
      }
      state=next
      if(change) { tint(null); reset() }
      if(detail()) load(detail())
      updateStatus()
      wake()
    },
    dispose() {
      dead=true
      abort.abort()
      cancelAnimationFrame(frame)
      visibility.disconnect()
      sizeObserver.disconnect()
      release(scene)
      shadowTexture.dispose()
      scene.environment?.dispose()
      renderer.dispose()
    },
  }
}
