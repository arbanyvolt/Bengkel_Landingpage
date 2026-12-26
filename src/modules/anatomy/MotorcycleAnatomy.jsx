import { useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, List, Minus, Plus, RotateCcw, Rotate3D, X } from 'lucide-react'
import Scooter from '../../components/Scooter'
import { motorcycleTypes, anatomyHotspots, catalogFor, findPart, referenceModels, ANATOMY_SAFETY_DISCLAIMER } from '../../data/anatomy'
import MotorcycleSVG from './MotorcycleSVG'
import './anatomy.css'

const fmt = n => String(n).padStart(2,'0')
const anchors = { rem:[75,70], ban:[18,76], lampu:[77,39], oli_mesin:[48,69], penggerak:[31,60], aki_kelistrikan:[49,47] }
const maticHotspots = anatomyHotspots.map(h=>{
  const [x,y]=anchors[h.id]
  return {...h, calloutAnchor:{x,y}}
})

function useOpening(section, sheet) {
  const [progress,setProgress]=useState(0)
  const [manual,setManual]=useState(null)
  useLayoutEffect(()=>{
    const node=section.current
    const motion=matchMedia('(prefers-reduced-motion: no-preference)')
    let span=0, frame=0
    function read(sizeChange=false) {
      frame=0
      const ratio=span ? -node.getBoundingClientRect().top/span : 0
      const p=Math.min(1,Math.max(0,(ratio-.07)/.64))
      setProgress(p*p*(3-2*p))
      if(span && ratio>=0 && ratio<.71 && !sizeChange) setManual(null)
    }
    function measure(){
      span=motion.matches && sheet.current.clientHeight<=innerHeight+1 ? Math.round(innerHeight*1.15) : 0
      node.style.setProperty('--reading-distance',span+'px')
      read(true)
    }
    function scroll(){if(!frame) frame=requestAnimationFrame(()=>read())}
    const size=new ResizeObserver(measure)
    size.observe(sheet.current)
    measure()
    motion.addEventListener('change',measure)
    window.addEventListener('resize',measure)
    window.addEventListener('scroll',scroll,{passive:true})
    return ()=>{
      size.disconnect()
      motion.removeEventListener('change',measure)
      window.removeEventListener('resize',measure)
      window.removeEventListener('scroll',scroll)
      cancelAnimationFrame(frame)
    }
  },[section,sheet])
  return [manual??progress,setManual]
}

function ModelView({type,groups,group,part,open,toggle,choose,inspect}) {
  const host=useRef(null)
  const canvas=useRef(null)
  const studio=useRef(null)
  const [status,setStatus]=useState('loading')
  const [attempt,retry]=useState(0)
  const [near,setNear]=useState(false)
  const count=group?.parts.length || 1
  const columns=count<=3?count:Math.ceil(count/2)
  const ready=status==='ready'
  const failure=status==='error'||status==='lost'
  const overview=!group
  const hasPanel=group&&!part
  const latest=useRef()
  useLayoutEffect(()=>{
    latest.current={group:group?.id,part:part?.id,ids:group?.parts.map(p=>p.id),columns,open,choose,toggle,animate:open===1||open===0}
    studio.current?.set(latest.current)
  })
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){setNear(true);observer.disconnect()}
    },{rootMargin:'500px'})
    observer.observe(host.current)
    return ()=>observer.disconnect()
  },[])
  useEffect(()=>{
    if(!near)return
    let alive=true
    setStatus('loading')
    import('./studio.js').then(({createStudio})=>{
      if(!alive)return
      studio.current=createStudio(canvas.current,type,groups,s=>{if(alive)setStatus(s)})
      studio.current.set(latest.current)
    }).catch(error=>{
      if(alive) {console.warn('3D tidak tersedia',error);setStatus('error')}
    })
    return ()=>{alive=false;studio.current?.dispose();studio.current=null}
  },[near,type,groups,attempt])
  const control=action=>studio.current?.control(action)
  function keyboard(event){
    const cmd={ArrowLeft:'left',ArrowRight:'right','+':'in','=':'in','-':'out','0':'reset'}[event.key]
    if(cmd){event.preventDefault();control(cmd)}
  }
  const grid=hasPanel && (
    <div className="part-grid" style={{'--cols':columns}}>
      {group.parts.map((item,i)=>{
        const rowStart=Math.floor(i/columns)*columns
        const n=Math.min(columns,group.parts.length-rowStart)
        return <button key={item.id} style={{left:((i%columns+.5-n/2)/columns+.5)*100+'%',top:((1+Math.floor(i/columns))/Math.ceil(group.parts.length/columns))*100+'%'}}
          onClick={()=>choose(group.id,item.id)}>{item.label}</button>
      })}
    </div>
  )
  return (
    <>
      <div className="motor-window" ref={host} data-level={part?'part':group?'group':'bike'} data-status={status}>
        {ready && overview && <div className="motor-shadow" style={{opacity:1-.82*open}} />}
        <canvas key={attempt} ref={canvas} tabIndex={ready&&!hasPanel?0:-1} onKeyDown={keyboard}
          aria-label={part?part.label+' 360°. Gunakan panah untuk memutar dan tombol plus atau minus untuk zoom.':'Model 3D '+referenceModels[type]+'. Pilih lewat daftar atau klik model.'}/>
        {!ready && status!=='detail' && <div className="motor-backup">
          <MotorcycleSVG vehicleType={type} hotspots={type==='matic'?maticHotspots:anatomyHotspots}
            currentId={part?.topic} onSelect={inspect}/>
        </div>}
        {ready && grid}
      </div>
      <div className="motor-tools">
        {ready ? <>
          <span><Rotate3D size={17}/>{hasPanel?'Pilih bagian':part?'Putar 360°':'Geser untuk memutar'}</span>
          {part && <>
            <button onClick={()=>control('out')} aria-label="Perkecil"><Minus/></button>
            <button onClick={()=>control('in')} aria-label="Perbesar"><Plus/></button>
          </>}
          {!hasPanel && <button onClick={()=>control('reset')} aria-label="Atur ulang sudut"><RotateCcw/></button>}
        </> : failure ? <>
          <span>Mode 2D</span><button onClick={()=>retry(a=>a+1)}>Coba 3D lagi <RotateCcw/></button>
        </> : <span role="status">Memuat model 3D…</span>}
      </div>
    </>
  )
}

export default function MotorcycleAnatomy({ref,vehicleType,onSelectPart,selectedPartId,includePartInBrief,onTogglePartInBrief}) {
  const section=useRef(null), sheet=useRef(null), directory=useRef(null), details=useRef(null)
  const [open,setOpen]=useOpening(section,sheet)
  const [type,setType]=useState(vehicleType)
  const [focus,setFocus]=useState({})
  const groups=useMemo(()=>catalogFor(type),[type])
  const all=groups.flatMap(g=>g.parts)
  const group=groups.find(g=>g.id===focus.group)
  const part=group?.parts.find(p=>p.id===focus.part)
  const items=part?all:groups
  const current=part||group
  const index=items.indexOf(current)
  const topic=anatomyHotspots.find(h=>h.id===part?.topic)
  const guide=topic?.byVehicleType?.[type]??topic
  const added=part && includePartInBrief && part.id===selectedPartId
  const expanded=open>.5

  // Reference models are examples. Browsing a different example must not edit
  // the user's real vehicle in the oil calculator or change a saved WA item.
  function choose(groupId,partId){
    directory.current?.close()
    setFocus({group:groupId,part:partId})
    if(!includePartInBrief) onSelectPart(partId??null)
  }
  function changeType(id){
    if(type===id)return
    setType(id)
    setOpen(0)
    choose()
  }
  function inspect(id,target=type){
    const found=findPart(catalogFor(target),id)
    if(!found) return false
    setType(target)
    choose(found.group,found.id)
    return true
  }
  useImperativeHandle(ref,()=>({
    inspect(id,target=vehicleType) {
      if(!inspect(id,target))return false
      section.current.scrollIntoView({behavior:'instant'})
      return true
    },
  }))
  function back(){
    if(part)choose(group.id)
    else {choose();setOpen(1)}
  }
  function step(dir) {
    const next=items[(index+dir+items.length)%items.length]
    if(part)choose(next.group,next.id)
    else choose(next.id)
  }
  function toggleBrief(){
    onSelectPart(part.id)
    if(added||!includePartInBrief)onTogglePartInBrief()
  }
  const description = current?.overview ?? (expanded
    ? 'Pilih mesin, roda, atau kelompok lain untuk melihat bagian di dalamnya.'
    : 'Buka bodi untuk melihat mesin, lalu pilih bagian yang ingin kamu pelajari.')
  return <section id="anatomi" ref={section} aria-label="Anatomi motor" onKeyDown={e=>{
    if(e.key==='Escape' && current && !directory.current.open && !details.current.open)back()
  }}>
    <div className="ride-track">
      <div className="anatomy-sheet" ref={sheet}>
        <Scooter/>
        <div className="inspection">
          <div className="inspection-layout">
            <div className="motor-plate">
              <div className="motor-top">
                <div role="group" aria-label="Jenis motor contoh">
                  {motorcycleTypes.map(t=><button key={t.id} aria-pressed={t.id===type}
                    onClick={()=>changeType(t.id)}>{t.shortLabel}</button>)}
                </div>
                <button className="motor-list" onClick={()=>directory.current.showModal()}><List/> Daftar<span> bagian</span></button>
              </div>
              <ModelView key={type} {...{type,groups,group,part,open,choose,inspect}} toggle={()=>setOpen(expanded?0:1)}/>
            </div>
            <div className="inspection-copy">
              <div className="motor-path">
                {current ? <button onClick={back}><ArrowLeft/> {part?group.label:referenceModels[type]}</button>
                  : <span>Anatomi motor</span>}
                <span>{current?fmt(index+1)+' / '+fmt(items.length):all.length+' komponen'}</span>
              </div>
              <div aria-live="polite" className="inspection-story" key={current?.id||type}>
                <h2 data-long={(current?.label||referenceModels[type]).length>13}>{current?.label||referenceModels[type]}</h2>
                <p>{description}</p>
              </div>
              <div className="motor-actions">
                {!current ? <>
                  <button className="motor-main" onClick={()=>expanded?choose('engine'):setOpen(1)}>
                    {expanded?'Bedah mesin':'Buka bodi'}{expanded?<ArrowUpRight/>:<ArrowDown/>}
                  </button>
                  {expanded && <button onClick={()=>setOpen(0)}>Pasang bodi</button>}
                </> : <>
                  <button className="motor-main" onClick={()=>part?details.current.showModal():choose(group.id,group.parts[0].id)}>
                    {part?'Info & konsultasi':'Lihat bagian'} <ArrowUpRight/>
                  </button>
                  <button aria-label="Komponen sebelumnya" onClick={()=>step(-1)}><ArrowLeft/></button>
                  <button aria-label="Komponen berikutnya" onClick={()=>step(1)}><ArrowRight/></button>
                </>}
              </div>
            </div>
          </div>
          <div className="inspection-foot"><span>{ANATOMY_SAFETY_DISCLAIMER}</span><a href="#cek-oli">Cek oli ↓</a></div>
        </div>
        <dialog className="inspection-details" ref={directory} aria-labelledby="part-list">
          <button className="inspection-close" aria-label="Tutup daftar" onClick={()=>directory.current.close()}><X/></button>
          <small>{referenceModels[type]} · {all.length} bagian</small>
          <h3 id="part-list">Daftar komponen</h3>
          {groups.map(g=><div className="motor-group" key={g.id}>
            <button onClick={()=>choose(g.id)}>{g.label} <ChevronRight/></button>
            <div>{g.parts.map(item=><button key={item.id} aria-pressed={item.id===part?.id}
              onClick={()=>choose(g.id,item.id)}>{item.label}</button>)}</div>
          </div>)}
        </dialog>
        <dialog className="inspection-details" ref={details} aria-labelledby="part-name">
          <button className="inspection-close" aria-label="Tutup penjelasan" onClick={()=>details.current.close()}><X/></button>
          {part && <>
            <small>{referenceModels[type]} / {group.label}</small>
            <h3 id="part-name">{part.label}</h3>
            <p>{part.overview}</p>
            {guide && <>
              <small>Gejala & perawatan · {guide.label}</small>
              {[['Masalah umum',guide.commonIssues],['Tanda perlu diperiksa',guide.replacementSigns],['Cara merawat',guide.careTips]].map(([label,lines])=>
                <div key={label}><h4>{label}</h4><ul>{lines.map(line=><li key={line}>{line}</li>)}</ul></div>)}
            </>}
            <p>{ANATOMY_SAFETY_DISCLAIMER}</p>
            <button className="motor-main" aria-pressed={!!added} onClick={toggleBrief}>
              {added?<><Check/> Hapus dari brief WA</>:includePartInBrief?'Ganti komponen di brief WA':'Masukkan ke brief WA'}
            </button>
            {part.topic==='oli_mesin' && <a href="#cek-oli" onClick={()=>details.current.close()}>Cek jadwal oli ↓</a>}
          </>}
        </dialog>
      </div>
    </div>
  </section>
}
