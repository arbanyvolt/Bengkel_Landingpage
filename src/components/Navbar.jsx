import { useEffect, useRef, useState } from 'react'
import { MapPin, MessageCircle } from 'lucide-react'
import BrandMark from './BrandMark'
import './navbar.css'

const links = [
  ['beranda', 'Beranda'],
  ['anatomi', 'Anatomi motor'],
  ['cek-oli', 'Perawatan berkala'],
  ['estimasi', 'Estimasi servis'],
  ['info-bengkel', 'Info bengkel'],
]

function ContactLinks({ workshop }) {
  return (
    <div className="bjm-contacts">
      <a href={'https://wa.me/' + workshop.whatsappNumber} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp bengkel">
        <MessageCircle size={19} />
      </a>
      <a href={workshop.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Lokasi di Google Maps">
        <MapPin size={19} />
      </a>
    </div>
  )
}

function MenuBar({ workshop, onToggle, inside = false, expanded }) {
  return (
    <div className="bjm-bar">
      <ContactLinks workshop={workshop} />
      <a className="bjm-home" href="#beranda" aria-label={workshop.brandName} onClick={inside ? onToggle : undefined}>
        <BrandMark />
      </a>
      <button
        className="bjm-toggle"
        aria-label={inside ? 'Tutup navigasi' : 'Navigasi'}
        aria-controls="bjm-menu"
        aria-haspopup={inside ? undefined : 'dialog'}
        aria-expanded={expanded}
        onClick={onToggle}
      >
        <span aria-hidden="true"><span>Navigasi</span><span>Tutup</span></span>
        <i aria-hidden="true"><b /><b /><b /></i>
      </button>
    </div>
  )
}

function followPointer(event) {
  if (event.pointerType !== 'mouse') return
  const x = 120 * (0.5 - event.clientX / window.innerWidth)
  const y = 120 * (0.5 - event.clientY / window.innerHeight)
  event.currentTarget.style.setProperty('--offset', `translate(${x}px, ${y}px)`)
}

export default function Navbar({ workshop, liveStatus }) {
  const menu = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [mode, setMode] = useState('tour')
  const transition = useRef(null)

  function toggleMenu(show, destination) {
    const dialog = menu.current
    const update = () => {
      if (show) {
        dialog.showModal()
        dialog.querySelector('.bjm-toggle').focus({ preventScroll: true })
      } else {
        dialog.close()
        if (destination) {
          const target = document.getElementById(destination.slice(1))
          if (location.hash !== destination) history.pushState(null, '', destination)
          target?.scrollIntoView({ behavior: 'instant' })
        }
      }
      setExpanded(show)
    }

    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      update()
      return
    }

    // Capture the visible viewport, including sticky sections, without scaling the scroll container.
    transition.current?.skipTransition()
    const root = document.documentElement
    root.dataset.menuZoom = show ? 'out' : 'in'
    const zoom = document.startViewTransition(update)
    transition.current = zoom
    zoom.finished.finally(() => {
      if (transition.current !== zoom) return
      transition.current = null
      delete root.dataset.menuZoom
    })
  }

  function close(event) {
    const hash = event.currentTarget.hash
    if (hash && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return
    event.preventDefault()
    toggleMenu(false, hash)
  }

  useEffect(() => {
    const hero = document.querySelector('#beranda')
    const sheet = document.querySelector('#anatomi .anatomy-sheet')
    const update = () => {
      const navHeight = window.innerWidth < 1024 ? 64 : 76
      const anatomySettled =
        Boolean(sheet) &&
        !sheet.inert &&
        sheet.dataset.riding !== 'yes' &&
        sheet.getBoundingClientRect().top <= navHeight
      if (!hero || hero.getBoundingClientRect().bottom < navHeight || anatomySettled) {
        setMode('solid')
      } else {
        setMode(hero.dataset.screen === 'on' ? 'screen' : 'tour')
      }
    }
    update()
    const observer = new MutationObserver(update)
    if (hero) observer.observe(hero, { attributes: true, attributeFilter: ['data-screen'] })
    if (sheet) observer.observe(sheet, { attributes: true, attributeFilter: ['data-riding', 'inert'] })
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className="bjm-nav" data-mode={mode}>
      <MenuBar workshop={workshop} onToggle={() => toggleMenu(true)} expanded={expanded} />
      <dialog id="bjm-menu" ref={menu} aria-label="Navigasi bengkel" onCancel={close} onPointerMove={followPointer}>
        <div className="bjm-art"><BrandMark className="bjm-watermark" /></div>
        <MenuBar workshop={workshop} onToggle={close} inside expanded={expanded} />
        <nav aria-label="Bagian halaman">
          <ul>
            {links.map(([id, title]) => (
              <li key={id}>
                <a href={'#' + id} onClick={close} aria-label={title}>
                  {Array.from(title, (letter, i) => (
                    <span key={i} style={{ transitionDelay: i * 20 + 'ms' }} aria-hidden="true">{letter}</span>
                  ))}
                </a>
              </li>
            ))}
          </ul>
          <ContactLinks workshop={workshop} />
        </nav>
        <footer>
          <p>{workshop.area}</p>
          <p>{liveStatus.label} · {liveStatus.detail}</p>
        </footer>
      </dialog>
    </header>
  )
}
