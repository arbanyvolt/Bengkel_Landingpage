// Run with npm run models. All meshes are original procedural illustrations.
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js'
import { FloatType } from 'three'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { Group } from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { workshop } from './parts.mjs'
import { engine, drivetrain } from './engine.mjs'
import { motorcycle } from './motorcycle.mjs'
import { catalogFor } from '../../src/data/anatomy.js'

globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend()
  }
}
const rootDir = 'public/anatomy'
await mkdir(rootDir,{recursive:true})
async function save(id, build, expected) {
  const root = new Group()
  build(root)
  for (const part of expected) if (!root.getObjectByName(part)) throw new Error(id+' missing '+part)
  // Author in millimetres and export in metres for DCC interoperability.
  const compact=new Map()
  root.traverse(o=>{
    if(!o.isMesh) return
    const geom=o.geometry
    if(!compact.has(geom)){
      geom.deleteAttribute('uv')
      compact.set(geom, geom.index ? geom : mergeVertices(geom))
    }
    o.geometry=compact.get(geom)
  })
  root.scale.setScalar(.001)
  const glb=await new GLTFExporter().parseAsync(root,{binary:true})
  await writeFile(rootDir+'/'+id+'.glb',new Uint8Array(glb))
  console.log(id, Math.round(glb.byteLength/1024)+' KiB')
}
for(const [type,color] of Object.entries({matic:0xb30e21,bebek:0x0a4b98,sport:0xb40d16})) {
  const groups=catalogFor(type)
  const ids=(id)=>groups.find(g=>g.id===id).parts.map(p=>p.id)
  for(const lite of [false,true]) {
    const w=workshop(lite,color)
    await save(type+(lite?'-lite':''),root=>motorcycle(root,w,type),
      groups.flatMap(g=>['engine','drive'].includes(g.id)?[g.id]:ids(g.id)))
  }
  const w=workshop(false,color)
  await save(type+'-drive',root=>drivetrain(root,w,type),ids('drive'))
  if (type==='matic') await save('engine',root=>engine(root,w),ids('engine'))
}

// Downsample linear light before encoding a small RGBE reflection map for phones.
const source = await readFile(rootDir+'/studio.hdr')
const hdr = new RGBELoader().setDataType(FloatType).parse(source.buffer.slice(source.byteOffset,source.byteOffset+source.length))
const width=hdr.width/4, height=hdr.height/4
const pixels=Buffer.alloc(width*height*4)
for(let y=0;y<height;y++) for(let x=0;x<width;x++){
  const rgb=[0,0,0]
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
    const index=((y*4+j)*hdr.width+x*4+i)*4
    for(let k=0;k<3;k++)rgb[k]+=hdr.data[index+k]/16
  }
  const exponent=Math.ceil(Math.log2(Math.max(...rgb,1e-12)))
  const offset=(y*width+x)*4
  for(let k=0;k<3;k++)pixels[offset+k]=Math.round(rgb[k]*255/2**exponent)
  pixels[offset+3]=128+exponent
}
const header=Buffer.from('#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y '+height+' +X '+width+'\n')
await writeFile(rootDir+'/studio-lite.hdr',Buffer.concat([header,pixels]))
