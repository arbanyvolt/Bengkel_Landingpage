import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

const links = [
  ['beranda','Beranda'], ['anatomi','Anatomi motor'], ['cek-oli','Jadwal ganti oli'],
  ['estimasi','Estimasi servis'], ['info-bengkel','Info bengkel'],
]

export default function Navbar({ workshop, liveStatus }) {
  const menu = useRef(null)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const hero = document.querySelector('#beranda')
    const update = () => {
      if (!hero) return setSolid(true)
      setSolid(hero.getBoundingClientRect().bottom < 78 || hero.dataset.screen === 'on')
    }
    update()
    const observer = hero
      ? new MutationObserver(update)
      : null
    observer?.observe(hero, { attributes: true, attributeFilter: ['data-screen'] })
    window.addEventListener('scroll', update, {passive:true})
    window.addEventListener('resize', update)
    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <header className={'masthead' + (solid ? ' solid' : '')}>
      <a className="shop-status" href="#info-bengkel">
        <i className={liveStatus.isOpen ? 'open' : ''}/>{liveStatus.label}
      </a>
      <a href="#beranda" className="monogram" aria-label={workshop.brandName}>
        <svg viewBox="0 0 96 28" width="60" aria-hidden="true" fill="currentColor">
          <path fillRule="evenodd" d="M2 2h18l4 4v5l-3 3 4 3v5l-4 4H2V2zm7 5v4.5h8l1.5-1.5V8.5L17 7H9zm0 9v5h9l1.5-1.5v-2L18 16H9z"/>
          <path d="M36 2h17v18l-5 6H35l-4-4v-5h7v2.5l1.5 1.5h5l1.5-1.5V8H36V2z"/>
          <path d="M59 26V2h8l9.5 13L86 2h8v24h-7V12.5L76.5 25 66 12.5V26h-7z"/>
        </svg>
        {workshop.shortName}
      </a>
      <button aria-haspopup="dialog" onClick={() => menu.current.showModal()}>Menu <i/></button>
      <dialog ref={menu} aria-label="Navigasi bengkel" onClick={e => {
        if(e.target === menu.current) menu.current.close()
      }}>
        <nav>
          <button onClick={() => menu.current.close()}>Tutup <X size={18}/></button>
          {links.map(([id,title],i) => <a href={'#'+id} key={id} onClick={()=>menu.current.close()}>
            <small>0{i}</small>{title}<ArrowUpRight/>
          </a>)}
          <p>{workshop.area} · {liveStatus.label} · {liveStatus.detail}</p>
        </nav>
      </dialog>
    </header>
  )
}
