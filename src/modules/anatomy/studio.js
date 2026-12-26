import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const V = THREE.Vector3
const aliases = {
  rearTire: 'tire',
  rearRim: 'rim',
  rearBearing: 'bearing',
  rearDisc: 'disc',
  cooler: 'engine',
}
const SHELL_IDS = new Set([
  'shellSeat',
  'shellTail',
  'shellBelly',
  'shellNose',
  'shellGuard',
  'shellBack',
])
const BUNDLE_GROUPS = new Set(['engine', 'drive'])

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const url = (name) => '/anatomy/' + name
const loader = new GLTFLoader()

function release(root) {
  root.traverse((o) => {
    o.geometry?.dispose()
    o.material?.dispose()
  })
}

function hashDirection(id) {
  let h = 2166136261
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const angle = ((h >>> 0) % 360) * (Math.PI / 180)
  const elev = ((((h >>> 8) & 255) / 255) - 0.5) * 1.1
  return new V(Math.cos(angle), elev, Math.sin(angle)).normalize()
}

function setNodeAlpha(node, alpha) {
  const clamped = clamp(alpha, 0, 1)
  const needsTransparent = clamped < 0.99
  for (const mesh of node.children) {
    const mat = mesh.material
    if (!mat) continue
    if (mat.transparent !== needsTransparent) {
      mat.transparent = needsTransparent
      mat.depthWrite = !needsTransparent
      mat.needsUpdate = true
    }
    mat.opacity = clamped
  }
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
    part.traverse((o) => {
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
      geoms.forEach((g) => g.dispose())
    }
    const offset = pivot.sub(new V(0, 550, 0))
    group.position.copy(offset)
    result.push({
      group,
      offset,
      size,
      id: part.name,
      target: new V(),
      fallbackDir: hashDirection(part.name),
    })
  }
  release(root)
  return result
}

export function createStudio(canvas, type, groups, notify) {
  const lite =
    matchMedia('(max-width: 760px)').matches ||
    navigator.hardwareConcurrency <= 4 ||
    navigator.deviceMemory <= 4
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1.45 : 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.13

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 15000)
  camera.position.z = 7000
  scene.add(new THREE.HemisphereLight(0xfff8ef, 0xc1cada, 1.51))
  for (const [x, y, z, power] of [
    [2, 4, 4, 2.05],
    [-3, 2, -3, 2.9],
    [0, -1, 3, 0.54],
  ]) {
    const light = new THREE.DirectionalLight(0xffffff, power)
    light.position.set(x, y, z)
    scene.add(light)
  }

  // A soft footprint follows each tyre as the view rotates or reassembles.
  const pad = document.createElement('canvas')
  pad.width = pad.height = 128
  const ctx = pad.getContext('2d')
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, 'rgba(24,18,15,.72)')
  grad.addColorStop(0.28, 'rgba(32,23,14,.29)')
  grad.addColorStop(1, 'rgba(31,23,17,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 128)
  const shadowTexture = new THREE.CanvasTexture(pad)
  const shadows = [-1, 1].map(() => {
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(),
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        depthWrite: false,
      })
    )
    scene.add(plane)
    return plane
  })

  const parts = new Map()
  const groupByPart = new Map(groups.flatMap((g) => g.parts.map((p) => [p.id, g.id])))
  const loaded = new Set()
  const pending = new Set()
  const ray = new THREE.Raycaster()

  let state = {
    tour: {
      index: 0,
      focusNodes: [],
      bodyAlpha: 1,
      disperse: 0,
      focusBlend: 0,
      spinRadians: 0,
      spinProgress: 0,
    },
  }
  let active = true
  let dead = false
  let frame = 0
  let last = 0
  let moving = false
  let zoomStart = 0
  const anchor = new V()
  let lost = false
  let width = 0
  let height = 0
  let pitch = 0.13
  let yaw = -0.33
  let zoom = 1
  let dragging = null
  let highlight = null
  let lastTourIndex = 0

  const motion = {
    pitch,
    yaw,
    zoom,
    bodyAlpha: 1,
    disperse: 0,
    focusBlend: 0,
    spinRadians: 0,
    spinProgress: 0,
  }

  const abort = new AbortController()
  const on = (name, fun) => canvas.addEventListener(name, fun, { signal: abort.signal })
  const detail = () => (BUNDLE_GROUPS.has(state.group) ? state.group : null)

  function wake() {
    if (!frame && !dead && active) frame = requestAnimationFrame(draw)
  }

  function updateStatus() {
    if (lost) return notify('lost')
    const key = !loaded.has('bike') ? 'bike' : detail()
    notify(
      !key || loaded.has(key)
        ? 'ready'
        : pending.has(key)
          ? key === 'bike'
            ? 'loading'
            : 'detail'
          : 'error'
    )
  }

  async function load(key) {
    if (loaded.has(key) || pending.has(key)) return
    pending.add(key)
    updateStatus()
    const name =
      key === 'bike' ? type + (lite ? '-lite' : '') : key === 'drive' ? type + '-drive' : 'engine'
    try {
      const { scene: model } = await loader.loadAsync(url(name + '.glb'))
      if (dead) {
        release(model)
        return
      }
      const parent = parts.get(key)
      for (const entry of unpack(model)) {
        if (key !== 'bike') {
          entry.group.position.copy(parent?.group.position || new V())
          entry.group.scale.setScalar(0.01)
          entry.group.visible = false
        }
        scene.add(entry.group)
        parts.set(entry.id, entry)
      }
      loaded.add(key)
    } catch (e) {
      if (!dead) console.warn('Model tidak dapat dimuat', name, e)
    } finally {
      pending.delete(key)
      if (!dead) {
        updateStatus()
        wake()
      }
    }
  }

  function resize() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.left = -width / 2
    camera.right = width / 2
    camera.top = height / 2
    camera.bottom = -height / 2
    camera.updateProjectionMatrix()
    wake()
  }

  function ease(x, y, f) {
    if (Math.abs(y - x) < 0.0005 || f === 1) return y
    moving = true
    return x + (y - x) * f
  }

  const bikeEuler = new THREE.Euler()
  const focusEuler = new THREE.Euler()
  const qBike = new THREE.Quaternion()
  const qFocus = new THREE.Quaternion()
  const focusBox = new THREE.Box3()
  const tempMin = new V()
  const tempMax = new V()
  const focusCenter = new V()
  const focusSize = new V()
  const relPos = new V()
  const basePos = new V()
  const awayDir = new V()

  function draw(now) {
    frame = 0
    if (!width || !height || !active || dead) return
    const dt = clamp((now - last) / 1000, 0.001, 0.05)
    last = now
    const f = reduced.matches ? 1 : 1 - Math.exp(-dt * 11)
    const tourF = reduced.matches ? 1 : 1 - Math.exp(-dt * 14)
    moving = false

    const { group, part, columns, ids } = state
    const tour = state.tour || {
      index: 0,
      focusNodes: [],
      bodyAlpha: 1,
      disperse: 0,
      focusBlend: 0,
      spinRadians: 0,
      spinProgress: 0,
    }

    motion.yaw = ease(motion.yaw, yaw, dragging ? 1 : f)
    motion.pitch = ease(motion.pitch, pitch, dragging ? 1 : f)
    motion.zoom = ease(motion.zoom, zoom, f)
    motion.bodyAlpha = ease(motion.bodyAlpha, tour.bodyAlpha, tourF)
    motion.disperse = ease(motion.disperse, tour.disperse, tourF)
    motion.focusBlend = ease(motion.focusBlend, tour.focusBlend, tourF)
    motion.spinRadians = ease(motion.spinRadians, tour.spinRadians, tourF)
    motion.spinProgress = ease(motion.spinProgress, tour.spinProgress, tourF)

    // Track the chosen assembly first when entering a group/part, then reveal it.
    const t = zoomStart && !reduced.matches ? clamp((now - zoomStart) / 700, 0, 1) : 1
    const pull = Math.sin(t * Math.PI) ** 2
    if (t < 1) moving = true
    camera.position.x = anchor.x * pull
    camera.position.y = anchor.y * pull
    camera.zoom = 1 + pull * 0.78
    camera.updateProjectionMatrix()

    const overview = !group
    const bikeScale = Math.min(width / 2060, height / 1300)
    const rows = group ? Math.ceil(ids.length / columns) : 1
    const cw = width / (columns || 1)
    const ch = height / rows
    const selected = part && parts.get(part)

    bikeEuler.set(motion.pitch, motion.yaw, 0, 'XYZ')
    qBike.setFromEuler(bikeEuler)

    // Compute combined bounding box of focused nodes during scroll tour
    const focusSet = new Set(overview ? tour.focusNodes || [] : [])
    focusBox.makeEmpty()
    if (overview && focusSet.size > 0) {
      for (const fid of focusSet) {
        const entry = parts.get(fid)
        if (!entry) continue
        tempMin.copy(entry.offset).addScaledVector(entry.size, -0.5)
        tempMax.copy(entry.offset).addScaledVector(entry.size, 0.5)
        focusBox.expandByPoint(tempMin)
        focusBox.expandByPoint(tempMax)
      }
    }
    const hasFocusBox = !focusBox.isEmpty()
    if (hasFocusBox) {
      focusBox.getCenter(focusCenter)
      focusBox.getSize(focusSize)
    } else {
      focusCenter.set(0, 0, 0)
      focusSize.set(500, 500, 500)
    }
    const focusMax = Math.max(focusSize.x, focusSize.y, focusSize.z, 190)
    const targetFocusScale = clamp(
      (Math.min(width, height) * 0.66) / focusMax,
      bikeScale * 1.15,
      bikeScale * 2.65
    )

    const spinPitch = clamp(
      motion.pitch + Math.sin(motion.spinProgress * Math.PI) * 0.14 * motion.focusBlend,
      -1.1,
      1.1
    )
    focusEuler.set(spinPitch, motion.yaw + motion.spinRadians, 0, 'XYZ')
    qFocus.setFromEuler(focusEuler)

    const shadowFade = (1 - motion.disperse) * (0.35 + 0.65 * motion.bodyAlpha)
    shadows.forEach((plane, i) => {
      const tire = parts.get(i ? 'tire' : 'rearTire')
      plane.visible = !!tire && overview && motion.pitch > -0.05 && shadowFade > 0.02
      if (!plane.visible) return
      plane.position.set(tire.offset.x, -550, 0).applyQuaternion(qBike).multiplyScalar(bikeScale)
      plane.position.z = -1500
      plane.scale.set(600 * bikeScale, 100 * bikeScale, 1)
      plane.material.opacity = shadowFade
    })

    const hold = t < 0.4 || (detail() && pending.has(detail()))
    for (const entry of parts.values()) {
      const { id, group: node, offset, target, size, fallbackDir } = entry
      const index = group ? ids.indexOf(id) : -1
      const isBundleChild = BUNDLE_GROUPS.has(groupByPart.get(id))
      const isShell = SHELL_IDS.has(id)

      if (hold) continue

      if (overview) {
        if (isBundleChild) {
          if (node.visible) {
            const s = ease(node.scale.x, 0, f)
            node.scale.setScalar(s)
            node.visible = s > 0.001
          }
          continue
        }

        if (isShell) {
          // Body panels disappear quickly ("untuk body nanti langsung hilang aja")
          // and smoothly fade back in when the bike reassembles.
          const a = motion.bodyAlpha
          if (a <= 0.012) {
            node.visible = false
            continue
          }
          const shellScale = bikeScale * (0.94 + 0.06 * a)
          target.copy(offset).applyQuaternion(qBike).multiplyScalar(bikeScale)
          node.position.copy(target)
          node.quaternion.copy(qBike)
          node.scale.setScalar(shellScale)
          setNodeAlpha(node, a)
          node.visible = true
          continue
        }

        const isFocused = hasFocusBox && focusSet.has(id)
        if (isFocused) {
          // Focused assembly glides cleanly to studio center, scales into spotlight,
          // and spins 360 degrees as the user reads the explanation.
          const fb = motion.focusBlend
          const curScale = bikeScale + (targetFocusScale - bikeScale) * fb
          relPos.copy(offset).sub(focusCenter).applyQuaternion(qFocus).multiplyScalar(curScale)
          basePos.copy(focusCenter).multiplyScalar(1 - fb).applyQuaternion(qBike).multiplyScalar(bikeScale)
          target.copy(basePos).add(relPos)

          const sVal = ease(node.scale.x || curScale, curScale, tourF)
          node.scale.setScalar(sVal)
          node.position.lerp(target, tourF)
          if (node.position.distanceToSquared(target) > 0.08) moving = true
          else node.position.copy(target)
          node.quaternion.copy(qFocus)
          setNodeAlpha(node, 1)
          node.visible = true
        } else {
          // Every other mechanical part moves radially away from the focused part,
          // fading softly once far from the motorcycle, then flies back in to reassemble.
          const d = motion.disperse
          const alpha = d <= 0.42 ? 1 : clamp(1 - (d - 0.42) / 0.48, 0, 1)
          if (alpha <= 0.012) {
            node.visible = false
            continue
          }
          awayDir.copy(offset).sub(focusCenter)
          const distFromFocus = awayDir.length()
          if (distFromFocus < 55) {
            awayDir.copy(fallbackDir)
          } else {
            awayDir.y += offset.y >= focusCenter.y ? 95 : -85
            awayDir.z += offset.z >= 0 ? 120 : -120
            awayDir.normalize()
          }
          const push = (1080 + distFromFocus * 0.52) * d
          target
            .copy(offset)
            .addScaledVector(awayDir, push)
            .applyQuaternion(qBike)
            .multiplyScalar(bikeScale)

          const partScale = bikeScale * (1 - 0.32 * d)
          const sVal = ease(node.scale.x || partScale, partScale, tourF)
          node.scale.setScalar(sVal)
          node.position.lerp(target, tourF)
          if (node.position.distanceToSquared(target) > 0.08) moving = true
          else node.position.copy(target)
          node.quaternion.copy(qBike)
          setNodeAlpha(node, alpha)
          node.visible = sVal > 0.001
        }
      } else {
        // Free Inspect Mode: Group Grid or 360-degree Single Part View
        const visible = part ? part === id : index >= 0
        let scale = 0
        if (visible) {
          const max = Math.max(size.x, size.y, size.z, 1)
          if (selected) {
            scale = (Math.min(width, height) * 0.78 * motion.zoom) / max
            target.set(0, 0, 0)
          } else {
            const row = Math.floor(index / columns)
            const n = Math.min(columns, ids.length - row * columns)
            target.set((index % columns - (n - 1) / 2) * cw, ((rows - 1) / 2 - row) * ch + 13, 0)
            scale = Math.min(cw * 0.81, (ch - 28) * 0.86) / max
          }
          node.quaternion.copy(qBike)
          setNodeAlpha(node, 1)
        } else {
          target.copy(offset).multiplyScalar(bikeScale * 0.6)
        }
        if (!visible && !node.visible) continue
        const value = ease(node.scale.x, scale, f)
        node.scale.setScalar(value)
        node.position.lerp(target, f)
        if (node.position.distanceToSquared(target) > 0.04) moving = true
        else node.position.copy(target)
        node.visible = value > 0.0005
      }
    }

    renderer.render(scene, camera)
    if (moving) wake()
  }

  function pick(event) {
    const rect = canvas.getBoundingClientRect()
    ray.setFromCamera(
      {
        x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
        y: 1 - ((event.clientY - rect.top) / rect.height) * 2,
      },
      camera
    )
    const hit = ray.intersectObjects(scene.children.filter((o) => o.visible && o.isGroup))[0]
    return hit?.object.parent
  }

  function tint(node) {
    if (highlight === node) return
    for (const mesh of highlight?.children || []) {
      if (mesh.userData.base) mesh.material.emissive.copy(mesh.userData.base)
    }
    highlight = node
    for (const mesh of node?.children || []) {
      mesh.userData.base = mesh.material.emissive.clone()
      mesh.material.emissive.addScalar(0.095)
    }
    canvas.style.cursor = node ? 'pointer' : state.group && !state.part ? 'default' : 'grab'
    wake()
  }

  function reset() {
    pitch = state.group ? 0.2 : 0.13
    yaw = state.group ? -0.32 : -0.33
    zoom = 1
    wake()
  }

  function control(action) {
    if (action === 'reset') reset()
    else if (action === 'in' || action === 'out')
      zoom = clamp(zoom * (action === 'in' ? 1.25 : 0.8), 0.5, 2.8)
    else yaw += action === 'left' ? -0.45 : 0.45
    wake()
  }

  on('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    dragging = { x: e.clientX, y: e.clientY, yaw, pitch, moved: false }
    tint(null)
  })

  on('pointermove', (e) => {
    if (!e.isPrimary) return
    if (!dragging) {
      if (!state.part && e.pointerType === 'mouse') tint(pick(e))
      return
    }
    const dx = e.clientX - dragging.x
    const dy = e.clientY - dragging.y
    if (Math.hypot(dx, dy) > 5) dragging.moved = true
    if (!dragging.moved || (state.group && !state.part)) return
    yaw = dragging.yaw + (dx * Math.PI * 2) / width
    pitch = clamp(
      dragging.pitch + (dy * 4) / height,
      state.part ? -1.57 : -0.65,
      state.part ? 1.57 : 0.75
    )
    wake()
  })

  on('pointerleave', () => tint(null))
  on('pointercancel', () => {
    dragging = null
  })

  on('pointerup', (e) => {
    if (!dragging || !e.isPrimary) return
    const click = !dragging.moved
    dragging = null
    if (!click || state.part) return
    const id = pick(e)?.name
    if (!id) return
    if (state.group) {
      if (state.ids.includes(id)) state.choose(state.group, id)
    } else if (SHELL_IDS.has(id)) {
      state.onClickShell?.()
    } else {
      const normalized = aliases[id] || id
      const targetGroup = groupByPart.get(normalized) || normalized
      if (BUNDLE_GROUPS.has(targetGroup)) {
        state.choose(targetGroup)
      } else {
        state.choose(targetGroup, normalized)
      }
    }
  })

  on('webglcontextlost', (e) => {
    e.preventDefault()
    lost = true
    notify('lost')
  })

  const sizeObserver = new ResizeObserver(resize)
  sizeObserver.observe(canvas)
  const visibility = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting
    if (active) wake()
  })
  visibility.observe(canvas)
  resize()
  load('bike')

  // Direct lighting remains available if the studio environment fails to load.
  new RGBELoader().load(
    url(lite ? 'studio-lite.hdr' : 'studio.hdr'),
    (map) => {
      if (dead) return map.dispose()
      map.mapping = THREE.EquirectangularReflectionMapping
      scene.environment = map
      scene.environmentIntensity = 0.52
      wake()
    },
    undefined,
    () => {}
  )

  return {
    control,
    set(next) {
      const change = next.group !== state.group || next.part !== state.part
      if (change) {
        const focus = parts.get(next.group) || parts.get(next.part || next.ids?.[0])
        zoomStart = !state.group && next.group && loaded.has('bike') && focus ? performance.now() : 0
        if (zoomStart) anchor.copy(focus.group.position)
      }
      if (!next.group && next.tour && next.tour.index !== lastTourIndex) {
        lastTourIndex = next.tour.index
        // Avoid rapid multi-revolution unwind when crossing chapter boundaries
        motion.spinRadians = next.tour.spinRadians
        motion.spinProgress = next.tour.spinProgress
        yaw = -0.33
        pitch = 0.13
      }
      state = next
      if (change) {
        tint(null)
        reset()
      }
      if (detail()) load(detail())
      updateStatus()
      wake()
    },
    dispose() {
      dead = true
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
