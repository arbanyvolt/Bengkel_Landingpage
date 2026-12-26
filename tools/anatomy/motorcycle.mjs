import { assembly, around, circle, pi } from './parts.mjs'

export function motorcycle(root,w,type) {
  const {lite,box,oval,cyl,tube,curve,ring,plate,shell,bolt,annulus,spring}=w
  const m=type==='matic', s=type==='sport'
  const r=m?255:s?298:284, axle=m?613:s?656:626, seat=s?815:766
  const part=(id,pos)=>assembly(root,id,pos)
  const paint=s?'dark':'paint'
  const pair=fn=>[-1,1].forEach(fn)
  function wheel(front) {
    const x=front?axle:-axle
    const width=s?(front?54:68):front?39:45
    const radius=r-width
    const tire=part(front?'tire':'rearTire',[x,r,0])
    ring(tire,'rubber',[0,0,0],radius,width,'z',lite?64:96)
    for(const u of [-.65,.65]){
      const rad=radius+width*u
      pair(d=>ring(tire,'seat',[0,0,d*width*.745],rad,1.8))
    }
    around(lite?32:54,(a,i)=>{
      const p=circle(0,0,r-2,a,0)
      box(tire,'recess',p,[5,5,width*.95],[0,0,a]).rotateX(i%2?.56:-.56)
    })
    const rim=part(front?'rim':'rearRim',[x,r,0])
    const rimR=radius-width*.58
    pair(d=>{
      ring(rim,'black',[0,0,d*width*.69],rimR,8)
      ring(rim,s?'gold':'steel',[0,0,d*(width*.69+5)],rimR-1,2)
    })
    annulus(rim,'dark',[0,0,0],rimR+2,rimR-11,width*1.35)
    around(s?6:5,a=>{
      const fork=assembly(rim,'')
      fork.rotation.z=a
      plate(fork,'black',[[16,-18],[rimR*.42,-12],[rimR-7,-38],[rimR,-23],[rimR*.58,1],[rimR-5,32],[rimR,45],[rimR*.36,14],[20,18]],0,23,3)
      tube(fork,'dark',[20,0,13],[rimR*.48,1,13],3)
    })
    cyl(rim,'dark',[0,0,0],48,77)
    cyl(rim,'black',[0,0,0],30,111)
    const bearing=part(front?'bearing':'rearBearing',[x,r,56])
    annulus(bearing,'chrome',[0,0,0],24,20,14)
    annulus(bearing,'steel',[0,0,0],12,8,14)
    around(11,a=>oval(bearing,'steel',circle(0,0,16,a,0),[4,4,4]))
    if(!front&&!s){
      const drum=part('drum',[-axle,r,-54])
      cyl(drum,'steel',[0,0,0],79,48)
      cyl(drum,'dark',[0,0,23],67,7)
      cyl(drum,'steel',[0,0,27],35,16)
      around(5,a=>bolt(drum,circle(0,0,53,a,28)))
      return
    }
    const rad=front?(s?133:105):105
    const disc=part(front?'disc':'rearDisc',[x,r,front?66:-76])
    annulus(disc,'steel',[0,0,0],rad,rad-33,6,lite?10:24)
    annulus(disc,'dark',[0,0,0],rad-32,rad-39,7)
    annulus(disc,'black',[0,0,0],49,28,7)
    around(6,a=>{
      tube(disc,'dark',circle(0,0,41,a,0),circle(0,0,rad-35,a+.37,0),6)
      bolt(disc,circle(0,0,39,a,5),5)
      cyl(disc,'gold',circle(0,0,rad-32,a,4),6,4)
    })
    ring(disc,'chrome',[0,0,4],rad-5,1.4)
    if(front) {
      const cal=part('caliper',[x-rad*.86,r+39,72])
      box(cal,s?'gold':'red',[0,0,10],[44,84,42],-.38,.22)
      for(const h of [-20,20]){
        cyl(cal,'dark',[h*.4,h,30],14,8)
        bolt(cal,[h*.4,h,35],6)
      }
      box(cal,'dark',[26,0,1],[18,79,44],-.38,.13)
      const pads=part('pads',[x-rad*.87,r+39,66])
      for(const d of [-1,1]){
        box(pads,'steel',[0,0,10*d],[34,72,5],-.38,.12)
        box(pads,'copper',[0,0,6*d],[29,62,5],-.38,.12)
      }
    }
  }
  wheel(true)
  wheel(false)
  const frame=part('chassis')
  const fork=part('fork')
  const swing=part('swing')
  const bars=part('bars')
  const shock=part('shock')
  const top=s?914:940
  pair(d=>{
    const z=d*(s?111:89)
    const base=[axle,r,z],tip=[axle-222,top-48,z]
    const middle=[axle-96,r+(top-48-r)*.43,z]
    tube(fork,s?'gold':'chrome',base,tip,s?23:16,20)
    tube(fork,'dark',base,middle,s?27:23,20)
    tube(fork,'black',middle,[middle[0]-4,middle[1]+14,z],25)
    cyl(fork,'steel',base,24,24)
    bolt(fork,[axle,r,z+13],12)
    tube(frame,'black',[-763,seat+10,84*d],[-64,seat-111,76*d],18)
    tube(frame,paint,[-608,seat-10,87*d],[-75,352,91*d],19)
    if(s) {
      for(const [a,b] of [[[397,765],[35,515]],[[390,774],[-127,692]],[[-127,692],[6,514]],[[6,514],[-118,318]],[[235,639],[157,727]],[[-127,692],[-118,318]]]){
        tube(frame,'paint',[...a,124*d],[...b,124*d],16)
      }
    }else{
      curve(frame,'black',[[405,834,56*d],[300,573,56*d],[148,m?225:380,69*d],[-122,m?230:392,73*d],[-197,(seat-96),78*d]],23)
    }
    const swZ=d*(s?91:73)
    tube(swing,'dark',[-axle,r,swZ],[-80,318,swZ],31)
    tube(swing,'black',[-axle,r,swZ],[-276,374,swZ],13)
    cyl(swing,'steel',[-axle,r,swZ],33,22)
    bolt(swing,[-axle,r,swZ+10],14)
    tube(frame,'steel',[-58,295,swZ],[-160,238,swZ],13)
    cyl(frame,'rubber',[-160,238,d*156],16,114)
    tube(frame,'dark',[-360,510,89*d],[-434,400,146*d],13)
    cyl(frame,'black',[-434,400,172*d],14,69)
    if((!m&&!s)||d===1){
      const absorber=assembly(shock,'',[s?-261:-axle+39,r+38,s?0:126*d])
      absorber.rotation.z=s?-.45:-.26
      const h=s?250:363
      cyl(absorber,'chrome',[0,h*.5,0],13,h,'y')
      cyl(absorber,'black',[0,h*.68,0],23,h*.55,'y')
      spring(absorber,[0,h*.57,0],30,h*.68,11,6,s?'gold':'red')
      for(const y of [h*.22,h*.92])cyl(absorber,'steel',[0,y,0],37,14,'y')
      for(const y of [0,h])bolt(absorber,[0,y,4],15)
    }
    const handle=[s?260:300,top,325*d]
    curve(bars,'dark',[[382,top-70,0],[366,top-60,d*135],[326,top,209*d],handle],12)
    cyl(bars,'rubber',handle,19,131)
    cyl(bars,'steel',[handle[0],top,d*397],17,17)
    box(bars,'black',[handle[0]+8,top,d*245],[53,55,41],0,.19)
    curve(bars,'chrome',[[332,top,d*234],[365,top,d*295],[358,top-13,d*389]],5)
    const mirror=[s?308:316,top+164,d*361]
    curve(bars,'black',[[338,top,242*d],[350,top+87,295*d],mirror],6)
    oval(bars,'black',mirror,[28,48,75],.4)
    oval(bars,'chrome',[mirror[0]-11,mirror[1],mirror[2]+4*d],[23,41,68],.4)
  })

  for(const y of [top-110,top-197])cyl(fork,'black',[axle-222+(top-y-48)*.37,y,0],33,s?250:200)
  box(bars,'dark',[395,top+25,0],[100,61,189],-.55,.28)
  box(bars,'black',[377,top+47,0],[73,14,147],-.55,.12)
  curve(frame,'rubber',[[358,top,252],[409,822,146],[435,548,146],[axle-110,r+35,82]],5)
  curve(frame,'dark',[[-748,seat+7,111],[-902,seat+85,80],[-907,seat+86,-78],[-748,seat+7,-111]],15)
  const guard=part('shellGuard')
  pair(d=>{
    tube(guard,'dark',[axle-52,r+123,d*79],[axle-99,r+r+14,d*76],9)
    plate(guard,'black',[[axle-126,r+r+22],[axle-75,r+130],[axle-48,r+145],[axle-44,r+r+20]],d*76,8)
    bolt(guard,[axle-74,r+166,90*d])
  })
  shell(guard,m?'black':paint,[[axle-r-25,r+98,4,61],[axle-153,r+r-12,23,90],[axle-12,2*r+35,19,90],[axle+115,2*r+20,16,84],[axle+223,2*r-52,4,69]])
  const back=part('shellBack')
  shell(back,'black',[[-953,409,8,85],[-917,498,17,96],[-743,666,33,106],[-615,686,18,89]])
  box(back,'red',[-934,452,0],[14,26,92],-.38)
  // Raised saddle, belly panels and the two very different step-through profiles.
  const saddle=part('shellSeat'),body=part('shellTail')
  shell(saddle,'seat',[[-873,seat+58,13,72],[-781,seat+60,35,135],[-501,seat+27,46,162],[-386,seat+6,48,165],[-317,seat-18,39,153],[-185,seat-24,39,138],[s?-48:1,seat-9,31,111],[s?-21:24,seat-21,9,77]])
  pair(d=>curve(saddle,'dark',[[-840,seat+65,94*d],[-610,seat+51,143*d],[-389,seat+12,161*d],[-300,seat-13,153*d],[-126,seat-22,129*d]],2))
  shell(body,'paint',[[-888,seat+46,9,73],[-782,seat+9,42,144],[-538,seat-54,64,167],[-350,seat-102,77,164],[-166,seat-140,98,143],[s?-91:1,seat-(s?146:176),s?26:131,110]])
  pair(d=>{
    const z=d*161
    plate(body,'paint',[[-779,seat+14],[-473,seat-18],[-98,seat-99],[-255,seat-221],[-542,seat-126]],z,9,5)
    plate(body,'black',[[-723,seat-2],[-362,seat-52],[-234,seat-135],[-489,seat-68]],z+d*11,4)
    plate(body,'stripe',[[-675,seat-12],[-383,seat-58],[-294,seat-104],[-510,seat-44]],z+d*14,3)
    for(let i=0;i<3;i++)box(body,'stripe',[-523+i*26,seat-95-i*5,z+d*8],[12,31,4],-.53)
  })
  const tail=part('tail')
  shell(tail,'red',[[-916,seat+24,19,91],[-849,seat+20,29,134],[-734,seat-18,8,131]])
  const tank=part('tank'),nose=part('shellNose'),belly=part('shellBelly')
  const lamp=part('headlight')
  if(s) {
    shell(tank,'paint',[[-96,735,36,104],[-7,782,105,148],[133,807,138,222],[265,804,137,209],[373,803,64,112]])
    cyl(tank,'steel',[158,944,0],55,9,'y')
    cyl(tank,'dark',[158,950,0],34,8,'y')
    pair(d=>{
      plate(nose,'paint',[[45,730],[311,809],[392,695],[251,502],[211,616],[44,681]],191*d,21,7)
      plate(nose,'black',[[75,707],[315,769],[251,615],[195,669]],206*d,5)
      plate(nose,'stripe',[[117,702],[310,758],[201,695]],213*d,3)
    })
    shell(belly,'black',[[-125,219,14,97],[109,191,48,146],[276,207,48,144],[339,291,7,112]])
    shell(nose,'black',[[433,816,91,73],[518,817,124,136],[608,796,76,113],[648,753,16,55]])
    shell(lamp,'white',[[533,793,65,137],[616,784,51,118],[652,759,12,62]])
    box(nose,'dark',[508,925,0],[42,146,189],.53,.19)
  } else {
    shell(tank,'dark',[[-676,(seat-96)-38,30,63],[-521,(seat-96)-48,71,113],[-331,(seat-96)-71,67,99],[-275,(seat-96)-61,45,78]])
    cyl(tank,'steel',[-482,(seat-96)+26,0],36,14,'y')
    if(m){
      shell(belly,'black',[[-361,546,82,118],[-184,480,178,152],[-47,454,203,141],[38,257,61,170],[209,257,66,174],[300,351,60,129]])
      box(belly,'seat',[107,306,0],[263,20,347],0,.1)
      for(let i=0;i<9;i++)box(belly,'dark',[10+i*24,317,0],[6,5,310])
      shell(nose,'paint',[[165,226,13,134],[249,373,128,159],[333,555,187,195],[427,703,159,190],[517,752,108,161],[588,737,21,80]])
      shell(lamp,'black',[[442,706,48,189],[518,712,78,174],[592,731,25,100]])
      shell(lamp,'white',[[460,706,39,192],[532,712,54,168],[595,731,14,93]])
      shell(nose,'black',[[296,924,22,146],[401,933,68,172],[496,903,38,102],[548,878,7,59]])
    }else{
      shell(belly,'black',[[-271,559,84,113],[-105,532,157,122],[37,497,58,121],[240,556,83,133],[353,676,62,99]])
      shell(nose,'paint',[[61,419,28,77],[232,488,109,148],[328,629,168,159],[427,731,135,155],[544,727,9,75]])
      shell(nose,'paint',[[290,935,15,116],[375,944,69,184],[492,925,58,135],[537,914,16,93]])
      shell(lamp,'black',[[435,922,52,151],[506,922,55,152],[556,909,25,114]])
      shell(lamp,'white',[[488,919,31,159],[523,918,38,153],[568,906,21,102]])
    }
    pair(d=>{
      const z=(m?178:151)*d
      plate(nose,'black',[[262,m?350:490],[371,735],[482,814],[342,555]],z,9,3)
      plate(nose,'stripe',[[298,m?462:557],[414,748],[384,704]],z+8*d,4)
      plate(belly,'paint',m?[[-276,568],[-7,676],[32,319],[247,281],[201,195],[-88,207]]:[[-298,562],[-72,666],[87,496],[261,552],[140,403],[-93,396]],144*d,19,5)
    })
  }
  // Layered intake trim, lenses and painted side reinforcements.
  if(!s){
    pair(d=>{
      const z=161*d
      if(m){
        plate(belly,'black',[[-241,559],[-24,634],[1,318],[177,272],[-67,275]],z,6)
        plate(belly,'dark',[[-187,533],[-53,601],[-22,372],[-126,388]],z+d*6,6)
        for(let i=0;i<4;i++)box(belly,'black',[-99,485+i*20,z+d*12],[89,10,7],.39)
        plate(belly,'stripe',[[-116,271],[153,235],[-59,245]],z+d*7,3)
        box(belly,'rubber',[6,544,0],[51,304,246],.12,.14)
      }else{
        plate(belly,'black',[[-165,588],[-52,628],[77,479],[240,537],[112,433],[-42,435]],z,6)
        plate(belly,'stripe',[[-166,575],[-50,599],[30,489],[-67,564]],z+d*6,4)
        for(let i=0;i<3;i++)box(belly,'dark',[-52+i*22,485,z+d*9],[13,46,5],.41)
      }
    })
  }
  if(s){
    const cooler=part('cooler')
    box(cooler,'black',[260,525,0],[51,259,328],.19,.08)
    for(let i=0;i<13;i++)box(cooler,'steel',[306-i*3.2,430+i*16,0],[9,4,307],.19)
    pair(d=>box(cooler,'dark',[253,533,168*d],[65,222,13],.19,.09))
    curve(cooler,'rubber',[[183,415,95],[222,349,135],[113,322,147],[34,354,94]],14)
  }
  pair(d=>oval(lamp,'amber',[s?552:466,s?832:815,201*d],[41,16,18],.18))
  internals(part,w,type,axle,r)
}

function internals(part,w,type,axle,r) {
  const {box,cyl,ring,curve,tube,plate,bolt,annulus,shell}=w
  const m=type==='matic', s=type==='sport', x=m?-271:-40, y=m?303:351
  const engine=part('engine',[x,y,0])
  cyl(engine,'dark',[0,0,0],118,228)
  cyl(engine,'steel',[0,0,115],93,24)
  cyl(engine,'dark',[0,0,129],72,11)
  ring(engine,'steel',[0,0,136],66,3)
  for(const d of [-1,1]) {
    cyl(engine,'black',[0,0,d*139],28,12,'z',6)
    around(9,a=>bolt(engine,circle(0,0,84,a,d*128)))
  }
  const block=assembly(engine,'',[45,24,0])
  if(m)block.scale.set(.9,.68,.94)
  block.rotation.z=s?-.25:m?-1.39:-1.22
  box(block,'dark',[0,138,0],[138,196,159],0,.12)
  for(let i=0;i<10;i++)box(block,'steel',[0,84+i*14,0],[162,6,180])
  box(block,'alloy',[0,246,0],[176,77,182],0,.21)
  box(block,'dark',[0,289,0],[150,30,191],0,.24)
  for(const u of [-57,57])cyl(block,'steel',[u,245,97],21,13)
  if(!m){
    // Fill the transmission case between the crankcase and output sprocket.
    box(engine,'dark',[-88,5,0],[179,163,199],-.03,.29)
    cyl(engine,'black',[-78,-12,121],53,33)
    cyl(engine,'steel',[-78,-12,141],24,7)
    around(5,a=>bolt(engine,circle(-78,-12,41,a,137),4))
  }
  const drive=part('drive')
  if(m){
    plate(drive,'dark',[[-676,310],[-599,357],[-456,353],[-260,398],[-175,367],[-171,271],[-240,207],[-458,191],[-630,190]],133,61,11)
    cyl(drive,'black',[-591,270,155],85,44)
    cyl(drive,'dark',[-282,295,166],84,38)
    ring(drive,'black',[-282,295,184],65,7)
    for(let i=0;i<5;i++)box(drive,'black',[-453,248+i*14,167],[140,7,5],.077)
    for(let i=0;i<4;i++)bolt(drive,[-589+i*106,209,173])
    box(drive,'seat',[-466,435,144],[293,98,103],.08,.27)
  } else {
    for(const [cx,cy,rad] of [[-axle,r,94],[-142,344,48]]) {
      annulus(drive,'steel',[cx,cy,121],rad,rad*.36,9,6)
      around(24,a=>box(drive,'dark',circle(cx,cy,rad,a,121),[12,8,12],a))
      around(5,a=>bolt(drive,circle(cx,cy,rad*.53,a,128)))
    }
    for(const d of [-1,1]){
      const a=[-axle,r+d*94,124], b=[-142,344+d*48,124]
      tube(drive,'black',a,b,10)
      for(let i=0;i<29;i++){
        const t=i/29
        cyl(drive,'gold',[a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t,134],5,4,'z',8)
      }
    }
    box(drive,'black',[-389,433,126],[559,20,48],.05,.12)
  }
  const battery=part('battery',m?[115,255,0]:[-258,557,0])
  box(battery,'seat',[0,0,0],[125,101,90],0,.05)
  box(battery,'black',[0,52,0],[131,19,94])
  box(battery,'stripe',[0,0,46],[97,46,2])
  for(let i=0;i<4;i++)box(battery,'dark',[0,-13+i*7,48],[64-i*9,2,2])
  for(const d of [-1,1]){
    box(battery,d>0?'red':'steel',[d*45,63,26],[23,17,29])
    cyl(battery,'chrome',[d*45,73,26],6,6,'y',6)
  }
  const ecu=part('ecu',[-365,611,106])
  box(ecu,'black',[0,0,0],[97,72,37],0,.09)
  for(let i=-4;i<=4;i++)box(ecu,'dark',[8*i,0,19],[4,59,6])
  for(const d of [-1,1]){
    box(ecu,'dark',[23*d,-46,0],[39,23,24])
    for(let i=0;i<4;i++)cyl(ecu,'gold',[23*d-11+i*7,-58,0],2,10,'y')
  }
  const coil=part('coil',[x+50,507,77])
  cyl(coil,'black',[0,0,0],23,70,'x')
  cyl(coil,'rubber',[41,0,0],13,28,'x')
  curve(coil,'black',[[56,0,0],[100,-14,0],[125,-69,24],[153,-80,12]],5)
  cyl(coil,'red',[152,-80,12],10,39,'x')
  const pump=part('pump',[x+44,y-70,-95])
  cyl(pump,'alloy',[0,0,0],38,26)
  cyl(pump,'dark',[0,0,15],28,8)
  around(7,a=>cyl(pump,'steel',circle(0,0,17,a,19),7,8))
  cyl(pump,'gold',[0,0,23],10,12,'z',6)
  around(3,a=>bolt(pump,circle(0,0,34,a,14),4))
  const filter=part('filter',[x-40,y-70,-90])
  cyl(filter,'steel',[0,0,0],22,49,'y')
  around(20,a=>box(filter,'gold',[22*Math.cos(a),0,22*Math.sin(a)],[4,46,3],[0,-a,0]))
  for(const h of [-25,25])cyl(filter,'black',[0,h,0],25,4,'y')
  cyl(filter,'recess',[0,27,0],11,2,'y')
  const cap=part('cap',[x+71,y+46,-120])
  cyl(cap,'black',[0,0,0],16,15,'y')
  box(cap,'black',[0,10,0],[29,12,8],0,.2)
  cyl(cap,'dark',[0,-13,0],11,13,'y')
  for(let i=0;i<4;i++)ring(cap,'steel',[0,-9-3*i,0],11,1,'y')
  const b=s?[-2,597,0]:[x+(m?135:199),y+174,0]
  const throttle=part('throttle',b)
  annulus(throttle,'alloy',[0,0,0],34,24,78)
  cyl(throttle,'gold',[0,0,0],24,4,'z',26).rotation.x=.94
  cyl(throttle,'steel',[0,0,0],4,87,'x')
  box(throttle,'black',[44,0,0],[29,48,41],0,.2)
  const inj=part('injector',[b[0]+23,b[1]+53,26])
  cyl(inj,'dark',[0,0,0],10,62,'y')
  cyl(inj,'chrome',[0,-30,0],6,26,'y')
  cyl(inj,'amber',[0,-20,0],11,5,'y')
  ring(inj,'red',[0,22,0],10,2,'y')
  box(inj,'black',[12,10,0],[17,28,18],-.28,.12)
  const pipe=part('pipe')
  curve(pipe,s?'steel':'dark',[[x+(s?144:m?230:275),y+(s?159:30),-48],[s?262:x+284,268,-67],[m?105:201,158,-114],[-82,164,-132],[-314,198,-168],[-456,257,-182]],23)
  tube(pipe,'steel',[-294,194,-165],[-418,239,-176],29)
  const muffler=part('muffler',[-585,307,-182])
  muffler.rotation.z=-.31
  cyl(muffler,'black',[0,0,0],66,413,'x')
  cyl(muffler,'steel',[-199,0,0],68,36,'x')
  cyl(muffler,'recess',[-218,0,0],34,4,'x')
  cyl(muffler,'dark',[216,0,0],30,61,'x')
  shell(muffler,'steel',[[-168,0,10,3,-50],[-155,0,54,12,-62],[132,0,52,12,-62],[184,0,3,5,-57]])
}
