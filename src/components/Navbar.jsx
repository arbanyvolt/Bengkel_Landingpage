import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

const links = [
  ['beranda','Beranda'], ['anatomi','Anatomi motor'], ['cek-oli','Perawatan berkala'],
  ['estimasi','Estimasi servis'], ['info-bengkel','Info bengkel'],
]

export default function Navbar({ workshop, liveStatus }) {
  const menu = useRef(null)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const update = () => setSolid(document.querySelector('#beranda').getBoundingClientRect().bottom < 78)
    update()
    window.addEventListener('scroll', update, {passive:true})
    window.addEventListener('resize', update)
    return () => {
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
        <svg viewBox="0 0 76 32" width="56" aria-hidden="true" fill="currentColor">
          <path d="M1 30 18 2h7l5 15L44 2h7L33 30h-8l3-5-6-15L10 30z"/>
          <path d="M38 30 56 2h6l13 28h-9L57 11 46 30z"/>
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
