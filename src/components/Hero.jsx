import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, ArrowUp } from 'lucide-react'
import './tour.css'

const desktop = '(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)'
const tools = [['anatomi','Anatomi motor'],['cek-oli','Cek oli'],['estimasi','Estimasi servis']]
const clamp = x => Math.min(1, Math.max(0,x))

export default function Hero({ workshop }) {
  const root = useRef(null)
  const [phase,setPhase] = useState('room')
  const [motion,setMotion] = useState(() => matchMedia(desktop).matches)
  const screen = useRef(null)
  const focusing = useRef(false)
  const film = useRef(null)

  useEffect(() => {
    const media = matchMedia(desktop)
    const reset = () => {setMotion(media.matches);setPhase('room')}
    media.addEventListener('change',reset)
    return () => media.removeEventListener('change',reset)
  }, [])

  useEffect(() => {
    if (!motion) return
    const section = root.current
    const video = film.current
    let frame = 0, target = 0
    // Coalesce scroll events and only request a new frame once the last seek has decoded.
    function seek() {
      if (video.readyState < 1 || video.seeking || !Number.isFinite(video.duration)) return
      if (Math.abs(video.currentTime-target) > .021) video.currentTime = target
      else if (video.readyState >= 2) video.style.opacity = target > 0 ? '1' : '0'
    }
    function draw() {
      frame = 0
      const {top,height} = section.getBoundingClientRect()
      const p = clamp(-top / (height - section.firstElementChild.clientHeight))
      const dive = clamp((p-.68)/.24)
      const fade = clamp((p-.81)/.11)
      target = Math.round(clamp(p/.68)*118)/24
      seek()
      section.style.setProperty('--title', clamp(1-p*5))
      section.style.setProperty('--dive', dive)
      section.style.setProperty('--screen', fade)
      section.style.setProperty('--progress',p)
      setPhase(p>.86 ? 'screen' : p>.18 ? 'moving' : 'room')
    }
    function request() { if (!frame) frame=requestAnimationFrame(draw) }
    video.addEventListener('loadeddata',request)
    video.addEventListener('seeked',seek)
    window.addEventListener('scroll',request,{passive:true})
    window.addEventListener('resize',request)
    draw()
    return () => {
      cancelAnimationFrame(frame)
      video.removeEventListener('loadeddata',request)
      video.removeEventListener('seeked',seek)
      window.removeEventListener('scroll',request)
      window.removeEventListener('resize',request)
      section.removeAttribute('style')
    }
  },[motion])

  useEffect(() => {
    if (phase === 'screen' && focusing.current) {
      screen.current.querySelector('a').focus({preventScroll:true})
      focusing.current = false
    }
  }, [phase])

  function openScreen(){
    focusing.current = true
    const section=root.current
    window.scrollTo({top:window.scrollY+section.getBoundingClientRect().bottom-section.firstElementChild.clientHeight, behavior:'smooth'})

  }

  return (
    <section id="beranda" className="tour" ref={root}>
      <div className="tour-stage">
        <div className="tour-film" aria-hidden="true">
          <picture>
            <source media="(max-width: 1023px)" srcSet="/tur/motor.webp"/>
            <img src="/tur/ruang.webp" alt="" fetchPriority="high"/>
          </picture>
          {motion && <video ref={film} muted playsInline preload="auto" src="/tur/masuk.mp4"/>}
        </div>
        <div className="tour-head">
          <p>{workshop.area}{workshop.isSampleData && '  /  Demo'}</p>
          <h1>{workshop.shortName}</h1>
        </div>
        {motion ? <>
          <div className="tour-choices" inert={phase !== 'room'}>
            <a href="#anatomi">Anatomi motor <ArrowUpRight/></a>
            <button onClick={openScreen}>Komputer servis <ArrowUpRight/></button>
          </div>
          <div className="tour-foot" inert={phase !== 'room'}>
            <button onClick={openScreen}><ArrowDown/> Gulir untuk masuk</button>
            <a href="#anatomi">Lewati intro</a>
          </div>
          <div className="crt" inert={phase !== 'screen'} ref={screen} tabIndex={-1}>
            <div>
              <p>{workshop.shortName} &nbsp; / &nbsp; Terminal 01</p>
              <h2>Menu servis<span>_</span></h2>
              {tools.map(([id,label],i)=><a key={id} href={'#'+id}>0{i+1} &nbsp; {label}<ArrowUpRight/></a>)}
              <a href="#beranda"><ArrowUp/> Kembali ke bengkel</a>
            </div>
          </div>
          {phase === 'moving' && <a className="skip-tour" href="#anatomi">Lewati intro ↓</a>}
          <div className="track" />
        </> : <div className="quick-tools">{tools.map(([id,label])=>
          <a href={'#'+id} key={id}>{label}<ArrowUpRight/></a>)}</div>}
      </div>
    </section>
  )
}
