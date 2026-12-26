import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { catalogFor, findPart, anatomyHotspots, referenceModels } from '../src/data/anatomy.js'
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
