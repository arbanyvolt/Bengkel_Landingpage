import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// Design coordinates are millimetres. +X points to the front, +Y up, +Z to the left.
export const pi = Math.PI, tau = 2*pi
export const vec = xyz => new T.Vector3(...xyz)
export const around = (n,fn) => { for(let i=0;i<n;i++) fn(tau*i/n,i) }
export const circle = (x,y,r,a,z) => [x+r*Math.cos(a), y+r*Math.sin(a),z]
export function assembly(parent,name,pos=[0,0,0]) {
  const g = new T.Group()
  g.name=name
  g.position.set(...pos)
  parent.add(g)
  return g
}

export function workshop(lite, color) {
  const palette = {
    paint:[color,.44,.24], stripe:[0xe8d7ad,.5,.31], rubber:[0x19191b,.02,.84],
    black:[0x191b20,.46,.36], seat:[0x27252a,.03,.74], dark:[0x40424a,.68,.35],
    steel:[0xa0a5aa,.74,.34], chrome:[0xe4e8eb,.9,.2], alloy:[0xc1c0b8,.68,.48],
    gold:[0xc2924c,.72,.31], red:[0xb3151b,.3,.28], amber:[0xed7316,.13,.25],
    white:[0xeaf7ff,.35,.14], recess:[0x08090b,.05,.8], copper:[0xbe693f,.68,.33],
  }
  const mats = Object.fromEntries(Object.entries(palette).map(([name,[c,metalness,roughness]])=>
    [name,new T.MeshStandardMaterial({name,color:c,metalness,roughness,
      emissive:name==='white'?0x696f76:name==='red'?0x340100:0})]))
  const cache=new Map(), segments=lite?16:36
  function geo(key,create) {
    if (!cache.has(key)) cache.set(key,create())
    return cache.get(key)
  }
  function mesh(g,geometry,m,p,s=[1,1,1],rot=0) {
    const obj=new T.Mesh(geometry,mats[m])
    obj.position.set(...p)
    obj.scale.set(...s)
    if(Array.isArray(rot)) obj.rotation.set(...rot)
    else obj.rotation.z=rot
    g.add(obj)
    return obj
  }
  function box(g,m,p,s,rot=0,round=0) {
    return mesh(g,geo('box'+round,()=>round?new RoundedBoxGeometry(1,1,1,lite?1:2,round):new T.BoxGeometry()),m,p,s,rot)
  }
  function oval(g,m,p,s,rot=0) {
    return mesh(g,geo('oval',()=>new T.SphereGeometry(1,segments,lite?8:18)),m,p,s,rot)
  }
  function cyl(g,m,p,r,h,axis='z',n=segments,ratio=1) {
    const rot=axis==='y'?0:axis==='x'?pi/2:[pi/2,0,0]
    return mesh(g,geo('c'+n+'_'+ratio,()=>new T.CylinderGeometry(ratio,1,1,n)),m,p,[r,h,r],rot)
  }
  function tube(g,m,a,b,r,n=lite?8:12) {
    const line=vec(b).sub(vec(a))
    const o=cyl(g,m,vec(a).lerp(vec(b),.5).toArray(),r,line.length(),'y',n)
    o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),line.normalize())
    return o
  }
  function curve(g,m,points,r,steps=18,closed=false) {
    const path=new T.CatmullRomCurve3(points.map(vec),closed)
    return mesh(g,new T.TubeGeometry(path,lite?Math.ceil(steps*.65):steps,r,lite?6:10,closed),m,[0,0,0])
  }
  function ring(g,m,p,r,t,axis='z',n=lite?32:64) {
    const k=Math.round(t/r*1000)/1000
    return mesh(g,geo('ring'+k+'_'+n,()=>new T.TorusGeometry(1,k,lite?8:14,n)),m,p,[r,r,r],axis==='z'?0:axis==='y'?[pi/2,0,0]:[0,pi/2,0])
  }
  function plate(g,m,pts,z,d,bevel=2) {
    const shape=new T.Shape(pts.map(a=>new T.Vector2(...a)))
    const geom=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:!!bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:lite?1:3})
    return mesh(g,geom,m,[0,0,z-d/2])
  }
  // Closed panel surface swept through variable elliptical cross sections.
  function shell(g,m,stations,power=.64) {
    const pos=[],idx=[],n=lite?12:24
    const f=v=>Math.sign(v)*Math.abs(v)**power
    stations.forEach(([x,y,h,w,z=0],i)=>around(n,(a,j)=>{
      pos.push(x,y+h*f(Math.cos(a)),z+w*f(Math.sin(a)))
      if(i) {
        const v=i*n+j,k=i*n+(j+1)%n
        idx.push(v-n,k-n,v,v,k-n,k)
      }
    }))
    const end=(stations.length-1)*n
    for(let i=1;i<n-1;i++) idx.push(0,i+1,i,end,end+i,end+i+1)
    const geom=new T.BufferGeometry()
    geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geom.setIndex(idx)
    geom.computeVertexNormals()
    return mesh(g,geom,m,[0,0,0])
  }
  function bolt(g,p,r=6) {
    cyl(g,'steel',p,r*1.3,r*.5,'z',12)
    cyl(g,'chrome',[p[0],p[1],p[2]+r*.44],r,r,'z',6)
  }
  function annulus(g,m,p,outer,inner,d,holes=0) {
    const s=new T.Shape()
    s.absarc(0,0,outer,0,tau,false)
    const bore=new T.Path()
    bore.absarc(0,0,inner,0,tau,true)
    s.holes.push(bore)
    around(holes,a=>{
      const h=new T.Path(),r=(outer+inner)/2
      h.absarc(r*Math.cos(a),r*Math.sin(a),Math.min(4,(outer-inner)*.19),0,tau,true)
      s.holes.push(h)
    })
    const geom=new T.ExtrudeGeometry(s,{depth:d,curveSegments:lite?12:22,bevelEnabled:false})
    return mesh(g,geom,m,[p[0],p[1],p[2]-d/2])
  }
  function spring(g,p,r,h,loops,wire,m) {
    const path=Array.from({length:loops*12+1},(_,i)=>[p[0]+r*Math.cos(i*pi/6),p[1]+h*(i/loops/12-.5),p[2]+r*Math.sin(i*pi/6)])
    curve(g,m,path,wire,loops*16)
  }
  return {lite,box,oval,cyl,tube,curve,ring,plate,shell,bolt,annulus,spring}
}
