import { assembly, around, circle, pi } from './parts.mjs'

// Detail parts use their natural axes. The viewer fans them out from the engine.
export function engine(root,w) {
  const {box,ring,cyl,annulus,spring,oval}=w
  const part=name=>assembly(root,name)
  const piston=part('piston')
  cyl(piston,'alloy',[0,0,0],33,52,'y',56)
  cyl(piston,'steel',[0,26,0],30,1,'y')
  for(const y of [9,15,21]) {
    ring(piston,'recess',[0,y,0],32.6,1.5,'y')
    ring(piston,'chrome',[0,y+.5,0],33,1,'y')
  }
  for(const sign of [-1,1]){
    cyl(piston,'dark',[0,-7,sign*31.5],9,4)
    cyl(piston,'recess',[0,-7,sign*33],7,2)
    ring(piston,'steel',[0,-7,sign*34],7,.65)
    oval(piston,'dark',[sign*16,26.6,0],[8,.5,12])
  }
  cyl(piston,'dark',[0,-26.1,0],29,1,'y')
  const barrel=part('barrel')
  annulus(barrel,'steel',[0,0,0],41,33,84)
  for(let i=0;i<9;i++)annulus(barrel,'alloy',[0,0,i*9-36],54,38,5)
  for(const a of [-1,1])for(const b of [-1,1])annulus(barrel,'alloy',[a*33,b*33,0],9,5,80)
  barrel.rotation.x=-pi/2
  const valve=part('valve')
  cyl(valve,'chrome',[0,0,0],3,84,'y')
  cyl(valve,'steel',[0,-42,0],15,8,'y',36,.23)
  cyl(valve,'dark',[0,-46,0],14,2,'y')
  spring(valve,[0,19,0],9,35,7,1.6,'steel')
  for(const y of [1,37])cyl(valve,'gold',[0,y,0],11,3,'y')
  const cam=part('cam')
  cyl(cam,'steel',[0,0,0],11,118,'x')
  for(const s of [-1,1]){
    cyl(cam,'chrome',[s*42,0,0],18,15,'x')
    cyl(cam,'dark',[s*20,0,0],17,14,'x')
    oval(cam,'steel',[s*20,s===1?9:0,s===1?0:9],[7,17,16])
  }
  cyl(cam,'gold',[-55,0,0],27,6,'x')
  around(24,a=>box(cam,'gold',[-55,27*Math.cos(a),27*Math.sin(a)],[6,6,4],[a,0,0]))
  const crank=part('crank')
  for(const s of [-1,1]){
    cyl(crank,'dark',[0,-8,23*s],45,20)
    cyl(crank,'steel',[0,0,50*s],16,42)
    cyl(crank,'chrome',[0,0,78*s],10,22)
    for(const x of [-22,22])cyl(crank,'recess',[x,-23,s*33],10,1)
  }
  cyl(crank,'chrome',[0,29,0],12,27)
  crank.rotation.y=.85
  const rod=part('rod')
  box(rod,'steel',[0,0,0],[20,74,10],0,.13)
  for(const s of [-1,1])box(rod,'dark',[s*9,0,0],[4,76,17],0,.15)
  for(const [y,r] of [[48,16],[-55,23]]) {
    annulus(rod,'steel',[0,y,0],r,r-6,18)
    annulus(rod,'copper',[0,y,0],r-6,r-8,19)
  }
  const plug=part('plug')
  cyl(plug,'white',[0,14,0],6,33,'y')
  for(let i=0;i<5;i++)ring(plug,'white',[0,10+i*4,0],6,1.3,'y')
  cyl(plug,'chrome',[0,34,0],3.4,10,'y')
  cyl(plug,'steel',[0,-5,0],11,10,'y',6)
  cyl(plug,'chrome',[0,-11,0],11,3,'y')
  cyl(plug,'steel',[0,-21,0],7,18,'y')
  for(let i=0;i<10;i++)ring(plug,'chrome',[0,-13-i*1.7,0],7,.55,'y')
  cyl(plug,'white',[0,-30,0],3.8,4,'y')
  cyl(plug,'copper',[0,-33,0],1.4,3,'y')
  box(plug,'steel',[-6,-33,0],[2,8,3])
  box(plug,'steel',[-3,-37,0],[8,2,3])
  plug.rotation.z=-.33
}

export function drivetrain(root,w,type) {
  const {cyl,ring,box,annulus,bolt,curve}=w
  const part=name=>assembly(root,name)
  function gear(g,x,y,r,z,count) {
    annulus(g,'steel',[x,y,z],r,r*.3,9,6)
    around(count,a=>box(g,'dark',circle(x,y,r,a,z),[r*6/count,r*3/count,8],a))
    ring(g,'chrome',[x,y,z+5],r*.42,1)
    around(5,a=>bolt(g,circle(x,y,r*.58,a,z+5),r*.054))
  }
  function clutch(g){
    cyl(g,'dark',[0,0,0],54,18)
    around(3,a=>{
      const shoe=assembly(g,'')
      shoe.rotation.z=a
      curve(shoe,'alloy',Array.from({length:9},(_,i)=>circle(0,0,44,i*.22,16)),9)
      curve(shoe,'copper',Array.from({length:9},(_,i)=>circle(0,0,52,i*.22,17)),5)
      bolt(shoe,[40,0,24],6)
    })
    cyl(g,'steel',[0,0,14],16,24,'z',6)
  }
  if(type==='matic') {
    const belt=part('belt')
    const route=[]
    for(const s of [1,-1])for(let i=0;i<=32;i++)route.push(circle(130*s,0,65,pi*i/32-s*pi/2,0))
    const path=curve(belt,'rubber',route,6,124,true)
    path.scale.z=2.1
    for(const s of [1,-1])for(let i=-12;i<=12;i++)box(belt,'dark',[i*10,59*s,0],[6,5,19])
    const roller=part('roller')
    annulus(roller,'seat',[0,0,0],10,5,15)
    annulus(roller,'gold',[0,0,0],5,3.2,15.1)
    for(const id of ['primary','secondary']) {
      const p=part(id)
      for(const s of [-1,1])cyl(p,'alloy',[0,0,s*16],s>0?33:68,19,'z',48,s>0?68/33:33/68)
      cyl(p,'chrome',[0,0,0],12,75)
      around(14,a=>box(p,id==='primary'?'steel':'dark',circle(0,0,40,a,29),[42,3,8],a+.3))
      cyl(p,'dark',[0,0,36],14,12,'z',6)
    }
    clutch(part('clutch'))
  } else {
    const chain=part('chain')
    for(let i=0;i<13;i++) {
      for(const s of [-1,1])box(chain,i%2?'gold':'steel',[i*14,0,s*(i%2?6:8)],[22,11,3],0,.35)
      cyl(chain,'dark',[i*14-7,0,0],5,14)
      cyl(chain,'chrome',[i*14-7,0,0],3,21)
    }
    gear(part('frontGear'),0,0,40,0,14)
    gear(part('rearGear'),0,0,92,0,40)
    const trans=part('gearbox')
    for(const x of [-36,36]) {
      cyl(trans,'chrome',[x,0,0],9,155)
      for(let i=0;i<5;i++)gear(trans,x,0,32+(i-2)*6*Math.sign(x),i*24-48,16)
    }
    trans.rotation.y=.9
    if(type==='bebek')clutch(part('auto'))
    else {
      const c=part('manual')
      for(let i=0;i<8;i++)annulus(c,i%2?'copper':'steel',[0,0,i*6],59,36,4)
      around(12,a=>box(c,'alloy',circle(0,0,59,a,20),[8,11,51],a))
      cyl(c,'dark',[0,0,37],40,14)
      around(5,a=>bolt(c,circle(0,0,27,a,46),6))
      c.rotation.y=.58
    }
  }
}
