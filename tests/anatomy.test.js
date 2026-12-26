import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { catalogFor, findPart, mainTourFor, anatomyHotspots, referenceModels } from '../src/data/anatomy.js'
import { computeTourFrame, scrollProgressForStep, wordLightProgress } from '../src/modules/anatomy/tourTimeline.js'
import { buildWhatsAppMessage } from '../src/utils/waBrief.js'

function readGLB(name) {
  const bytes = readFileSync(new URL('../public/anatomy/' + name + '.glb',import.meta.url))
  assert.equal(bytes.toString('ascii',0,4),'glTF')
  assert.equal(bytes.readUInt32LE(4),2)
  assert.equal(bytes.readUInt32LE(8),bytes.length)
  const doc=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)))
  const root=doc.nodes[doc.scenes[0].nodes[0]]
  const meshes = node => node.mesh!=null ? [doc.meshes[node.mesh]] : node.children.flatMap(i=>meshes(doc.nodes[i]))
  const nodes = root.children.map(i=>doc.nodes[i])
  const names=nodes.map(n=>n.name)
  assert.equal(names.length,new Set(names).size)
  for(const n of nodes) {
    const primitives=meshes(n).flatMap(m=>m.primitives)
    assert.ok(primitives.length)
    for(const prim of primitives){
      const pos=doc.accessors[prim.attributes.POSITION]
      assert.ok(pos.count>=3 && pos.min.concat(pos.max).every(Number.isFinite))
    }
  }
  return {names,bytes:bytes.length}
}

for(const type of Object.keys(referenceModels)) {
  const groups=catalogFor(type)
  const parts=groups.flatMap(g=>g.parts)
  test(type+' has ten groups, unique descriptions and all six assistant routes',()=>{
    assert.equal(groups.length,10)
    assert.ok(parts.length>=30 && parts.length<=40)
    assert.equal(new Set(parts.map(p=>p.id)).size,parts.length)
    for(const part of parts){
      assert.ok(part.label && part.overview.length>35)
      assert.equal(findPart(groups,part.id),part)
      if(part.topic)assert.ok(anatomyHotspots.some(t=>t.id===part.topic))
    }
    for(const topic of anatomyHotspots)assert.equal(findPart(groups,topic.id).topic,topic.id)
    assert.equal(findPart(groups,'unknown'),undefined)
    assert.ok(findPart(groups,{matic:'belt',bebek:'auto',sport:'manual'}[type]))
    assert.equal(!!findPart(groups,'chain'),type!=='matic')
  })
  test(type+' has a complete GLB for each quality level and detail group',()=>{
    const large=readGLB(type)
    const small=readGLB(type+'-lite')
    assert.deepEqual(small.names,large.names)
    assert.ok(small.bytes<large.bytes)
    for (const name of ['shellSeat','shellTail','shellNose','shellBelly','engine','drive']) assert.ok(large.names.includes(name))
    for(const group of groups){
      const bundle=group.id==='engine'?'engine':group.id==='drive'?type+'-drive':null
      const ids=group.parts.map(p=>p.id)
      if(bundle) assert.deepEqual(readGLB(bundle).names.sort(),ids.sort())
      else for(const id of ids)assert.ok(small.names.includes(id),id)
    }
  })
}
test('WhatsApp can describe an individual engine part without forcing a model change',()=>{
  const selectedPart = findPart(catalogFor('matic'),'piston')
  const message=buildWhatsAppMessage({workshop:{brandName:'Bengkel'},vehicleLabel:'Vario',selectedPart,selectedServices:[]})
  assert.match(message,/Piston/)
  assert.match(message,/Vario/)
  assert.doesNotMatch(message,/BeAT/)
})

for (const type of Object.keys(referenceModels)) {
  test(type + ' main scroll tour maps every focusNode to a real GLB assembly and group', () => {
    const groups = catalogFor(type)
    const tour = mainTourFor(type)
    const glb = readGLB(type)
    assert.equal(tour.length, 6)
    for (const stop of tour) {
      assert.ok(groups.some((g) => g.id === stop.group), 'missing group ' + stop.group)
      assert.ok(stop.focusNodes.length >= 1)
      assert.ok(stop.overview.split(/\s+/).length >= 16)
      for (const nodeName of stop.focusNodes) {
        assert.ok(glb.names.includes(nodeName), type + ' GLB missing focus node ' + nodeName)
      }
    }
  })
}

test('tourTimeline choreographs body hide, outward dispersion, 360 spin, word lighting, text exit, and seamless reassembly', () => {
  const count = 6

  // Start of Part 1: bike is whole, text visible with words starting dim
  const start = computeTourFrame(0, count)
  assert.equal(start.index, 0)
  assert.equal(start.bodyAlpha, 1)
  assert.equal(start.disperse, 0)
  assert.equal(start.focusBlend, 0)
  assert.equal(start.textEnter, 1)
  assert.equal(start.wordRead, 0)
  assert.equal(start.textExit, 0)

  // Mid-chapter of Part 1 (local = 0.45): body completely gone, other parts dispersed, focused part spinning, words partially lit
  const mid = computeTourFrame(0.45 / count, count)
  assert.equal(mid.index, 0)
  assert.equal(mid.bodyAlpha, 0)
  assert.equal(mid.disperse, 1)
  assert.equal(mid.focusBlend, 1)
  assert.ok(mid.spinRadians > 0.5 && mid.spinRadians < Math.PI * 2)
  assert.ok(mid.wordRead > 0.3 && mid.wordRead < 0.8)
  assert.equal(mid.textExit, 0)

  // First word is brighter than last word while reading mid-way
  const wFirst = wordLightProgress(0, 20, mid.wordRead)
  const wLast = wordLightProgress(19, 20, mid.wordRead)
  assert.equal(wFirst, 1)
  assert.equal(wLast, 0)

  // End of Part 1 (local = 0.95): text has faded out, all parts returned, body reassembled, spin completed full 2*PI
  const endPart1 = computeTourFrame(0.95 / count, count)
  assert.equal(endPart1.index, 0)
  assert.equal(endPart1.textExit, 1)
  assert.equal(endPart1.disperse, 0)
  assert.equal(endPart1.focusBlend, 0)
  assert.equal(endPart1.bodyAlpha, 1)
  assert.ok(Math.abs(endPart1.spinRadians - Math.PI * 2) < 1e-6)

  // Step jump helper lands at fully lit, isolated, non-exiting sweet spot
  const jumped = computeTourFrame(scrollProgressForStep(2, count), count)
  assert.equal(jumped.index, 2)
  assert.equal(jumped.bodyAlpha, 0)
  assert.equal(jumped.disperse, 1)
  assert.equal(jumped.focusBlend, 1)
  assert.equal(jumped.wordRead, 1)
  assert.equal(jumped.textExit, 0)

  // Final part completes reassembly at end without fading out the final text
  const endLast = computeTourFrame(1, count)
  assert.equal(endLast.index, count - 1)
  assert.equal(endLast.bodyAlpha, 1)
  assert.equal(endLast.disperse, 0)
  assert.equal(endLast.wordRead, 1)
  assert.equal(endLast.textExit, 0)
})
