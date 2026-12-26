import { Fragment, useId } from 'react'
import './hanging-sign.css'

export default function HangingSign({ children, liveStatus }) {
  return children.split(' ').map((word, i) => {
    const index = word.toLowerCase().indexOf('y')
    return (
      <Fragment key={i}>
        {i > 0 && ' '}
        <span className="garage-word">
          {index < 0 || !liveStatus ? word : (
            <>
              {word.slice(0, index)}
              <SignPlate {...liveStatus} />
              {word.slice(index)}
            </>
          )}
        </span>
      </Fragment>
    )
  })
}

function SignPlate({ isOpen, label, detail }) {
  const id = useId()
  return (
    <span className="shop-pin">
      <svg viewBox="0 0 200 265" role="img" aria-label={`${label}. ${detail}`}>
        <defs>
          <linearGradient id={id} x2="0.35" y2="1">
            <stop stopColor="#dedbd4" />
            <stop offset=".4" stopColor="#fffef8" />
            <stop offset="1" stopColor="#dad8d0" />
          </linearGradient>
          <path id={`${id}-chain`} d="M48 159 100 14 152 159" fill="none" />
        </defs>
        <g className="shop-pendulum">
          <rect x="4" y="151" width="192" height="110" rx="8" fill="#98958c" />
          <rect x="4" y="148" width="192" height="110" rx="8" fill={`url(#${id})`} />
          <g fill="#292720" stroke="#b0afa8" strokeWidth="2">
            <circle cx="48" cy="158" r="4" />
            <circle cx="152" cy="158" r="4" />
          </g>
          <use href={`#${id}-chain`} stroke="#706e69" strokeWidth="4" />
          <use href={`#${id}-chain`} stroke="#e5e2da" strokeWidth="3" strokeDasharray="5 2" />
          <g textAnchor="middle" fill={isOpen ? '#154731' : '#1e1c18'}>
            <text x="100" y="201" fontSize="47">{isOpen ? 'BUKA' : 'TUTUP'}</text>
            <rect x="23" y="207" width="154" height="3" />
            <text x="100" y="245" fontSize="37">{isOpen ? 'OPEN' : 'CLOSED'}</text>
          </g>
        </g>
        <circle cx="100" cy="14" r="8" fill={`url(#${id})`} stroke="#807c74" />
        <circle cx="100" cy="14" r="3" fill="#57554f" />
      </svg>
    </span>
  )
}
