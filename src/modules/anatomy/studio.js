import * as THREE from 'three'
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeKit } from '../../../tools/anatomy/collection.mjs'

const V = THREE.Vector3
function release(root) {
  root.traverse((o) => {
    o.geometry?.dispose()
    o.material?.dispose()
  })
}

// Centre each part once. The meshes move as a single body, including fasteners.
function prepare(part) {
  const box = new THREE.Box3().setFromObject(part, true)
  const pivot = box.getCenter(new V())
  const size = box.getSize(new V())
  const batches = new Map()
  part.traverse((o) => {
    if (!o.isMesh) return
    const geom = o.geometry.clone().applyMatrix4(o.matrixWorld)
    geom.deleteAttribute('uv')
    if (!batches.has(o.material)) batches.set(o.material, [])
    batches.get(o.material).push(geom.translate(-pivot.x, -pivot.y, -pivot.z))
  })
  const group = new THREE.Group()
  for (const [mat, list] of batches) {
    const arrays = list.map((g) => (g.index ? g.toNonIndexed() : g))
    const mesh = new THREE.Mesh(mergeGeometries(arrays), mat.clone())
    mesh.material.emissive.addScalar(0.012)
    group.add(mesh)
    for (const g of [...arrays, ...list]) g.dispose()
  }
  group.userData.extent = Math.max(size.x, size.y, size.z, 1)
  return group
}

export function createStudio(canvas, model, notify) {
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

  const kit = makeKit(model, lite)
  const assemblies = model.zones
    .map((zone, i) =>
      zone.parts.map((key, j) => {
        const mesh = prepare(kit.getObjectByName(key))
        scene.add(mesh)
        mesh.scale.setScalar(0)
        mesh.rotation.set(0.2, -0.45, 0)
        return { mesh, i, j, key }
      }),
    )
    .flat()
  let snapshot,
    frame = 0,
    dead = false,
    visible = true,
    last = 0,
    needsFrame = false
  let width = 0,
    height = 0,
    targets = [],
    origins = [],
    full
  let extra,
    angle = 0,
    pitch = 0
  const target = new V()
  const wake = () => {
    if (!frame && !dead && visible) frame = requestAnimationFrame(draw)
  }
  function layout() {
    const plate = canvas.parentElement
    const view = canvas.getBoundingClientRect()
    width = canvas.clientWidth
    height = canvas.clientHeight
    if (!width || !height) return
    renderer.setSize(width, height, false)
    Object.assign(camera, { left: -width / 2, right: width / 2, top: height / 2, bottom: -height / 2 })
    camera.updateProjectionMatrix()
    const measure = (el) => {
      const r = el.getBoundingClientRect()
      return {
        x: r.left - view.left + (r.width - width) / 2,
        y: (height - r.height) / 2 - r.top + view.top,
        w: r.width,
        h: r.height,
      }
    }
    targets = [...plate.querySelectorAll('.orb-assembly')].map(measure)
    origins = [...plate.querySelectorAll('.orb-pin')].map(measure)
    full = measure(plate.querySelector('.orb-focus'))
    wake()
  }
  function draw(now) {
    frame = 0
    if (!snapshot || !width || !height || dead || !visible) return
    const { selected, detail, zoom } = snapshot
    const step = reduced.matches ? 1 : 1 - Math.exp(-Math.min(50, now - last) * 0.009)
    last = now
    needsFrame = false
    const ease = (a, b) => {
      if (Math.abs(a - b) < 0.001 || step === 1) return b
      needsFrame = true
      return a + (b - a) * step
    }
    const items = extra ? [...assemblies, extra] : assemblies
    for (const { mesh, i, j, key } of items) {
      const chosen = i === selected
      const focus = !!detail && chosen && key === detail
      const slot = focus ? full : targets[i]
      const origin = origins[i]
      if (!slot || !origin) continue
      const open = selected != null && (!detail || focus)
      const left = slot.x < 0 ? -1 : 1
      const small = j > 0
      const side = small ? 0.29 : -0.15
      const px = slot.x + (focus ? 0 : slot.w * side * left)
      const py = slot.y + (small && !focus ? (2 - j) * slot.h * 0.34 : 0)
      const size = focus
        ? Math.min(slot.w, slot.h) * 0.87 * zoom
        : Math.min(slot.w * (small ? 0.287 : 0.6), slot.h * (small ? 0.29 : 0.92)) * (chosen ? 1 : 0.83)
      if (!mesh.visible || !mesh.scale.x) mesh.position.set(origin.x, origin.y, 0)
      const next = ease(mesh.scale.x, open ? size / mesh.userData.extent : 0)
      mesh.scale.setScalar(next)
      mesh.visible = next > 0.0001
      if (!mesh.visible) continue
      target.set(open ? px : origin.x, open ? py : origin.y, 0)
      mesh.position.lerp(target, step)
      if (mesh.position.distanceToSquared(target) > 0.04) needsFrame = true
      mesh.rotation.y = ease(mesh.rotation.y, (focus || chosen ? angle : 0) - 0.39 + (small ? 0.24 : 0))
      mesh.rotation.x = ease(mesh.rotation.x, 0.24 + (focus || chosen ? pitch : 0))
      mesh.rotation.z = ease(
        mesh.rotation.z,
        open ? (focus ? 0 : small ? 0.13 * left : -0.09 * left) : left * 0.7,
      )
    }
    renderer.render(scene, camera)
    if (needsFrame) wake()
  }
  function set(next) {
    if (next.selected !== snapshot?.selected || next.detail !== snapshot?.detail) {
      angle = 0
      pitch = 0
      if (extra) {
        scene.remove(extra.mesh)
        release(extra.mesh)
        extra = null
      }
      if (next.detail && !assemblies.some((a) => a.key === next.detail && a.i === next.selected)) {
        const part = kit.getObjectByName(next.detail)
        if (part) {
          extra = { mesh: prepare(part), key: next.detail, i: next.selected, j: 0 }
          extra.mesh.scale.setScalar(0)
          scene.add(extra.mesh)
        }
      }
    }
    snapshot = next
    wake()
  }
  const resize = new ResizeObserver(layout)
  resize.observe(canvas)
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    wake()
  })
  watch.observe(canvas)
  const lost = (e) => {
    e.preventDefault()
    notify('error')
  }
  canvas.addEventListener('webglcontextlost', lost)
  layout()
  new RGBELoader().load(
    '/anatomy/' + (lite ? 'studio-lite' : 'studio') + '.hdr',
    (map) => {
      if (dead) return map.dispose()
      map.mapping = THREE.EquirectangularReflectionMapping
      scene.environment = map
      scene.environmentIntensity = 0.72
      wake()
    },
    undefined,
    () => {},
  )
  return {
    set,
    hit(clientX, clientY, i) {
      const bounds = canvas.getBoundingClientRect()
      const point = new THREE.Vector2(
        ((clientX - bounds.left) / width) * 2 - 1,
        1 - ((clientY - bounds.top) / height) * 2,
      )
      const ray = new THREE.Raycaster()
      ray.setFromCamera(point, camera)
      const candidates = (extra ? [...assemblies, extra] : assemblies).filter(
        (a) => a.i === i && a.mesh.visible,
      )
      const [first] = ray.intersectObjects(candidates.map((a) => a.mesh))
      if (first) return candidates.find((a) => a.mesh === first.object.parent)?.key
      // Keep thin parts and the openings of rings reachable on touch screens.
      const x = (point.x * width) / 2,
        y = (point.y * height) / 2
      return candidates.find(
        ({ mesh }) =>
          Math.hypot(mesh.position.x - x, mesh.position.y - y) <
          Math.max(21, mesh.scale.x * mesh.userData.extent * 0.48),
      )?.key
    },
    turn(dx, dy) {
      angle += dx
      pitch = THREE.MathUtils.clamp(pitch + dy, -1.65, 1.35)
      wake()
    },
    dispose() {
      dead = true
      canvas.removeEventListener('webglcontextlost', lost)
      cancelAnimationFrame(frame)
      resize.disconnect()
      watch.disconnect()
      release(scene)
      release(kit)
      scene.environment?.dispose()
      renderer.dispose()
    },
  }
}
