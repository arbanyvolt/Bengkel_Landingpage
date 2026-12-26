import { Group } from 'three'
import { engine, drivetrain } from './engine.mjs'
import { motorcycle } from './motorcycle.mjs'
import { assembly, around, circle, workshop } from './parts.mjs'

// A shared construction kit, with display proportions rather than service dimensions.
export function makeKit(model, lite) {
  const kit = new Group()
  const w = workshop(
    lite,
    [
      0x514949, 0xddd7ca, 0x059ecb, 0xd3db2b, 0x294342, 0xe44811, 0x434045, 0x2545b2, 0xcf141c, 0x30343c,
      0x135bb3, 0x758c40,
    ][Number(model.id) - 1],
  )
  motorcycle(kit, w, model.type)
  engine(kit, w)
  drivetrain(kit, w, model.type)
  const { box, ring, annulus, cyl, tube, bolt, curve } = w
  const node = (id) => kit.getObjectByName(id)
  const make = (id) => assembly(kit, id)
  const no = Number(model.id)
  const air = [1, 2, 6, 7, 12].includes(no)
  const twin = [9, 11].includes(no)
  const four = [4, 5, 8, 9, 10, 11].includes(no)
  const bore = [47, 47, 52, 60, 58, 52, 52, 57, 57, 57, 62, 58][no - 1]
  node('piston').scale.set(bore / 52, 52 / bore, bore / 52)
  const head = make('head')
  box(head, 'dark', [0, 0, 0], [104, 62, 89], 0, 0.14)
  for (let i = 0; i < (air ? 8 : 3); i++) box(head, 'steel', [0, -25 + 6 * i, 0], [117, 3, 98], 0, 0.06)
  for (const d of [-1, 1]) {
    for (const z of four ? [-16, 16] : [0]) {
      const valve = node('valve').clone()
      valve.name = ''
      valve.scale.setScalar(0.58)
      valve.position.set(d * 21, 39, z)
      valve.rotation.z = -d * 0.22
      head.add(valve)
    }
  }
  for (const x of twin ? [-26, 26] : [0]) {
    const cam = node('cam').clone()
    cam.name = ''
    cam.scale.setScalar(0.78)
    cam.rotation.y = -Math.PI / 2
    cam.position.set(x, 80, 0)
    head.add(cam)
  }
  for (const x of [-41, 41]) for (const z of [-33, 33]) cyl(head, 'chrome', [x, 29, z], 5, 14, 'y', 6)
  if (no === 5) cyl(head, 'gold', [45, 56, 0], 13, 35, 'x')
  const radiator = make('radiator')
  box(radiator, 'black', [0, 0, 0], [165, 112, 28], 0, 0.06)
  for (let i = -13; i <= 13; i++) box(radiator, 'steel', [i * 5, 0, 15], [1.6, 104, 3])
  for (let j = -7; j <= 7; j++) box(radiator, 'dark', [0, j * 7, 17], [143, 2, 4])
  for (const d of [-1, 1]) {
    box(radiator, 'steel', [d * 79, 0, 6], [16, 117, 34], 0, 0.09)
    tube(radiator, 'dark', [d * 84, d * 35, 0], [d * 111, d * 43, 0], 9)
    bolt(radiator, [d * 79, d * 45, 23], 4)
  }
  for (const id of ['impeller', 'fan', 'stator']) {
    const g = make(id),
      stator = id === 'stator'
    annulus(g, 'dark', [0, 0, 0], 57, stator ? 28 : 53, 7)
    around(stator ? 12 : 7, (a) => {
      box(
        g,
        stator ? 'copper' : id === 'fan' ? 'black' : 'alloy',
        circle(0, 0, 33, a, 6),
        [stator ? 32 : 43, stator ? 11 : 20, 16],
        [0.24, 0, a + (stator ? 0 : 0.45)],
        0.18,
      )
    })
    if (!stator) {
      cyl(g, 'steel', [0, 0, 0], 20, 23)
      bolt(g, [0, 0, 14], 7)
      cyl(g, 'dark', [0, 0, -20], 9, 31)
    }
  }
  const seal = make('seal')
  annulus(seal, 'rubber', [0, 0, 0], 30, 16, 15)
  ring(seal, 'chrome', [0, 0, 7], 22, 1.3)
  const carb = make('carb')
  annulus(carb, 'alloy', [0, 0, 0], 24, 16, 70)
  box(carb, 'alloy', [0, -26, 0], [61, 35, 55], 0, 0.13)
  cyl(carb, 'dark', [0, 27, 0], 27, 24, 'y')
  cyl(carb, 'steel', [0, 39, 0], 29, 5, 'y')
  cyl(carb, 'gold', [0, -45, 0], 6, 10, 'y', 6)
  cyl(carb, 'gold', [0, 0, 0], 16, 2).rotation.y = 0.55
  curve(
    carb,
    'rubber',
    [
      [20, 12, 4],
      [48, 0, 9],
      [42, -38, 6],
      [37, -65, 3],
    ],
    3,
  )
  if (no === 2) {
    node('tire').scale.z = 1.36
    node('rim').scale.z = 1.18
  }
  if (no === 10) {
    const frame = node('chassis')
    for (const d of [-1, 1]) box(frame, 'alloy', [108, 595, 152 * d], [650, 122, 36], 0.56, 0.09)
  }
  if (no === 12) {
    const frame = node('chassis')
    for (const d of [-1, 1])
      curve(
        frame,
        'dark',
        [
          [346, 763, d * 74],
          [285, 178, d * 128],
          [-90, 163, d * 128],
          [-190, 412, d * 99],
        ],
        25,
      )
    node('fork').scale.y = 1.27
    node('rearGear').scale.setScalar(1.22)
  }
  return kit
}
