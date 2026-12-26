/**
 * Ilustrasi Vektor Side-View Motor 2D (viewBox 1000 x 625 — rasio 16:10)
 * Model matik menggunakan ilustrasi dari tur, dengan posisi titik yang disesuaikan.
 */

function Wheel({ cx, cy, isFront, highlightTire, highlightBrake }) {
  return (
    <g>
      {/* Tire outer */}
      <circle
        cx={cx}
        cy={cy}
        r="102"
        fill="none"
        stroke={highlightTire ? 'var(--color-workshop-accent)' : 'var(--color-workshop-ink)'}
        strokeWidth={highlightTire ? '30' : '28'}
        className="transition-colors duration-300"
      />
      {/* Subtle tread dashes */}
      <circle
        cx={cx}
        cy={cy}
        r="116"
        fill="none"
        stroke={highlightTire ? 'var(--color-workshop-gold)' : '#3a4440'}
        strokeWidth="3"
        strokeDasharray="10 12"
      />
      {/* Rim */}
      <circle cx={cx} cy={cy} r="76" fill="#ece8e0" stroke="var(--color-workshop-steel)" strokeWidth="5" />
      <circle cx={cx} cy={cy} r="66" fill="#f6f4ef" stroke="#c8c2b6" strokeWidth="2" />
      {/* Spokes */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <line
          key={deg}
          x1={cx}
          y1={cy}
          x2={cx + Math.cos((deg * Math.PI) / 180) * 68}
          y2={cy + Math.sin((deg * Math.PI) / 180) * 68}
          stroke="var(--color-workshop-steel)"
          strokeWidth="10"
          strokeLinecap="round"
        />
      ))}
      {/* Disc brake rotor on front wheel */}
      {isFront && (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r="46"
            fill={highlightBrake ? 'var(--color-workshop-tint)' : '#d6d2c9'}
            stroke={highlightBrake ? 'var(--color-workshop-accent)' : '#5e6864'}
            strokeWidth="5"
            className="transition-colors duration-300"
          />
          <circle cx={cx} cy={cy} r="36" fill="none" stroke="#858f8b" strokeWidth="2" strokeDasharray="6 6" />
          {/* Brake caliper */}
          <path
            d={`M${cx - 48} ${cy - 34} L${cx - 26} ${cy - 44} L${cx - 20} ${cy - 18} L${cx - 42} ${cy - 8} Z`}
            fill={highlightBrake ? 'var(--color-workshop-accent)' : '#3d4c50'}
            stroke="var(--color-workshop-ink)"
            strokeWidth="2"
            className="transition-colors duration-300"
          />
        </g>
      )}
      {/* Hub */}
      <circle cx={cx} cy={cy} r="14" fill="var(--color-workshop-steel)" />
      <circle cx={cx} cy={cy} r="5" fill="#f6f4ef" />
    </g>
  )
}

function BebekBody({ activeId }) {
  return (
    <g>
      {/* Front fork */}
      <line x1="240" y1="445" x2="298" y2="176" stroke="#555556" strokeWidth="14" strokeLinecap="round" />
      <line x1="240" y1="445" x2="262" y2="345" stroke="var(--color-workshop-steel)" strokeWidth="20" strokeLinecap="round" />
      {/* Front fender */}
      <path d="M168 352 Q232 310 306 346 L290 364 Q232 336 184 370 Z" fill="var(--color-workshop-steel)" />

      {/* Swingarm & Chain guard */}
      <path
        d="M552 418 L762 430 L760 456 L550 444 Z"
        fill={activeId === 'penggerak' ? 'var(--color-workshop-tint)' : '#39393a'}
        stroke={activeId === 'penggerak' ? 'var(--color-workshop-accent)' : 'var(--color-workshop-ink)'}
        strokeWidth="3.5"
      />
      <line
        x1="564"
        y1="431"
        x2="748"
        y2="443"
        stroke={activeId === 'penggerak' ? 'var(--color-workshop-accent)' : '#96a3a5'}
        strokeWidth="4"
        strokeDasharray="10 6"
      />
      {/* Rear shock */}
      <line x1="716" y1="300" x2="748" y2="424" stroke="var(--color-workshop-accent)" strokeWidth="9" strokeLinecap="round" />
      {/* Exhaust */}
      <path d="M556 446 L792 406 L798 424 L560 462 Z" fill="#555556" stroke="var(--color-workshop-ink)" strokeWidth="2" />

      {/* Horizontal engine block / oil sump */}
      <path
        d="M446 376 L572 368 L578 430 L452 434 Z"
        fill={activeId === 'oli_mesin' ? 'var(--color-workshop-tint)' : '#7b8788'}
        stroke={activeId === 'oli_mesin' ? 'var(--color-workshop-accent)' : 'var(--color-workshop-ink)'}
        strokeWidth="3.5"
      />
      <circle cx="520" cy="396" r="14" fill="var(--color-workshop-steel)" opacity="0.28" />

      {/* Underbone frame spine & fairings */}
      <path
        d="M286 196 L336 168 L368 296 L468 320 L552 272 L790 278 L818 322 L724 334 L538 336 L448 380 L356 364 L322 288 Z"
        fill="var(--color-workshop-steel)"
        stroke="var(--color-workshop-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M500 324 L562 286 L780 292 L792 314 L548 320 Z" fill="var(--color-workshop-accent)" opacity="0.92" />

      {/* Battery box under seat */}
      <rect
        x="434"
        y="272"
        width="72"
        height="44"
        rx="7"
        fill={activeId === 'aki_kelistrikan' ? '#fef3c7' : '#373738'}
        stroke={activeId === 'aki_kelistrikan' ? '#d97706' : '#676768'}
        strokeWidth="3"
      />

      {/* Flat long seat */}
      <path d="M472 268 Q606 258 776 260 Q790 264 786 278 L480 282 Z" fill="var(--color-workshop-ink)" />
      {/* Handlebar */}
      <path d="M294 176 L316 130 L370 138" fill="none" stroke="var(--color-workshop-ink)" strokeWidth="12" strokeLinecap="round" />
      <line x1="316" y1="130" x2="292" y2="86" stroke="var(--color-workshop-ink)" strokeWidth="5" />
      <ellipse cx="286" cy="80" rx="18" ry="10" fill="var(--color-workshop-steel)" stroke="var(--color-workshop-ink)" strokeWidth="3" />

      {/* Headlight */}
      <path
        d="M242 180 Q268 164 298 178 L286 222 Q256 218 242 200 Z"
        fill={activeId === 'lampu' ? '#fef08a' : '#fff8dc'}
        stroke={activeId === 'lampu' ? '#d97706' : 'var(--color-workshop-ink)'}
        strokeWidth="3.5"
      />
      {activeId === 'lampu' && (
        <polygon points="242,186 120,148 120,236 242,202" fill="#fde047" opacity="0.28" />
      )}
      <path d="M808 282 L832 292 L818 310 L796 300 Z" fill="#dc2626" stroke="var(--color-workshop-ink)" strokeWidth="2" />
    </g>
  )
}

function SportBody({ activeId }) {
  return (
    <g>
      {/* Front USD fork */}
      <line x1="240" y1="445" x2="314" y2="178" stroke="var(--color-workshop-gold)" strokeWidth="14" strokeLinecap="round" />
      <line x1="240" y1="445" x2="270" y2="338" stroke="var(--color-workshop-steel)" strokeWidth="20" strokeLinecap="round" />
      {/* Front fender */}
      <path d="M168 352 Q234 312 308 352 L292 368 Q232 338 184 372 Z" fill="var(--color-workshop-steel)" />

      {/* Swingarm + exposed chain & sprocket */}
      <path d="M548 410 L762 436 L758 456 L546 428 Z" fill="#3b484a" stroke="var(--color-workshop-ink)" strokeWidth="2.5" />
      <circle
        cx="760"
        cy="445"
        r="34"
        fill="none"
        stroke={activeId === 'penggerak' ? 'var(--color-workshop-accent)' : '#657275'}
        strokeWidth="8"
        strokeDasharray="7 5"
      />
      <line
        x1="560"
        y1="408"
        x2="758"
        y2="414"
        stroke={activeId === 'penggerak' ? 'var(--color-workshop-accent)' : '#2a3335'}
        strokeWidth="5"
        strokeDasharray="9 5"
      />
      <line
        x1="560"
        y1="432"
        x2="758"
        y2="476"
        stroke={activeId === 'penggerak' ? 'var(--color-workshop-accent)' : '#2a3335'}
        strokeWidth="5"
        strokeDasharray="9 5"
      />
      {/* Monoshock */}
      <line x1="600" y1="312" x2="628" y2="412" stroke="var(--color-workshop-accent)" strokeWidth="10" strokeLinecap="round" />

      {/* Exhaust */}
      <path d="M546 440 L798 372 L812 396 L556 458 Z" fill="#39393a" stroke="var(--color-workshop-ink)" strokeWidth="2.5" />

      {/* Upright sport engine block / oil sump */}
      <path
        d="M422 292 L552 296 L568 432 L448 432 L408 358 Z"
        fill={activeId === 'oli_mesin' ? 'var(--color-workshop-tint)' : '#7b8788'}
        stroke={activeId === 'oli_mesin' ? 'var(--color-workshop-accent)' : 'var(--color-workshop-ink)'}
        strokeWidth="3.5"
      />
      {/* Clutch cover */}
      <circle
        cx="526"
        cy="388"
        r="28"
        fill={activeId === 'penggerak' ? 'var(--color-workshop-tint)' : '#555556'}
        stroke={activeId === 'penggerak' ? 'var(--color-workshop-accent)' : 'var(--color-workshop-ink)'}
        strokeWidth="3"
      />

      {/* Diamond frame & sculpted fuel tank */}
      <path
        d="M324 214 L468 214 L548 278 L452 332 L352 288 Z"
        fill="none"
        stroke="var(--color-workshop-steel)"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path
        d="M332 224 Q420 156 544 218 L528 268 L358 260 Z"
        fill="var(--color-workshop-accent)"
        stroke="var(--color-workshop-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Rear tail cowl */}
      <path d="M546 276 L798 202 L836 226 L688 292 L556 300 Z" fill="var(--color-workshop-steel)" stroke="var(--color-workshop-ink)" strokeWidth="3" />

      {/* Battery compartment under rider seat */}
      <rect
        x="442"
        y="272"
        width="64"
        height="38"
        rx="6"
        fill={activeId === 'aki_kelistrikan' ? '#fef3c7' : '#373738'}
        stroke={activeId === 'aki_kelistrikan' ? '#d97706' : '#676768'}
        strokeWidth="3"
      />

      {/* Split sport seat */}
      <path d="M500 264 Q578 260 634 252 L636 274 L506 278 Z" fill="var(--color-workshop-ink)" />
      <path d="M642 246 L760 202 L768 220 L648 264 Z" fill="var(--color-workshop-ink)" />

      {/* Clip-on handlebar */}
      <path d="M312 178 L342 152 L392 162" fill="none" stroke="var(--color-workshop-ink)" strokeWidth="11" strokeLinecap="round" />
      <line x1="316" y1="168" x2="292" y2="112" stroke="var(--color-workshop-ink)" strokeWidth="5" />
      <ellipse cx="286" cy="106" rx="18" ry="10" fill="var(--color-workshop-steel)" stroke="var(--color-workshop-ink)" strokeWidth="3" />

      {/* Headlight */}
      <path
        d="M236 184 Q266 164 306 182 L292 228 Q256 222 236 202 Z"
        fill={activeId === 'lampu' ? '#fef08a' : '#fff8dc'}
        stroke={activeId === 'lampu' ? '#d97706' : 'var(--color-workshop-ink)'}
        strokeWidth="3.5"
      />
      {activeId === 'lampu' && (
        <polygon points="236,188 120,148 120,240 236,204" fill="#fde047" opacity="0.28" />
      )}
      <path d="M812 212 L840 222 L826 238 L802 228 Z" fill="#dc2626" stroke="var(--color-workshop-ink)" strokeWidth="2" />
    </g>
  )
}

export default function MotorcycleSVG({ vehicleType, hotspots, currentId, activeId, onSelect }) {
  const activeHotspot = hotspots.find((h) => h.id === activeId)

  // Hitung offset leader line callout agar selalu mengarah ke area aman & tidak terpotong tepi zoom
  const getCalloutCoords = (h) => {
    const cx = h.calloutAnchor.x * 10
    const cy = h.calloutAnchor.y * 6.25
    const alignLeft = h.calloutAnchor.x >= 55
    const dx = alignLeft ? -72 : 72
    const dy = h.calloutAnchor.y > 55 ? -66 : -50
    return { cx, cy, lx: cx + dx, ly: cy + dy, alignLeft }
  }

  return (
    <svg
      viewBox="0 0 1000 625"
      className="h-full w-full select-none"
      role="group"
      aria-label={`Ilustrasi anatomi tampak samping motor ${vehicleType}`}
    >
      <g id="inspection-bike">
        {vehicleType === 'matic' ? (
          <use href="#bjm-scooter-art" transform="translate(20 35) scale(1.2)" />
        ) : (
          <>
            <ellipse cx="500" cy="560" rx="345" ry="18" fill="#000" opacity=".18" />
            <Wheel cx={240} cy={445} isFront highlightTire={activeId === 'ban'} highlightBrake={activeId === 'rem'} />
            <Wheel cx={760} cy={445} isFront={false} highlightTire={activeId === 'ban'} highlightBrake={false} />
            {vehicleType === 'bebek' ? <BebekBody activeId={activeId} /> : <SportBody activeId={activeId} />}
          </>
        )}
      </g>

      {/* Callout leader line when zoomed onto a hotspot */}
      {activeHotspot && (() => {
        const { cx, cy, lx, ly, alignLeft } = getCalloutCoords(activeHotspot)
        const dynamicLabel = activeHotspot.byVehicleType?.[vehicleType]?.label || activeHotspot.label
        const boxWidth = Math.max(118, dynamicLabel.length * 6.9 + 24)
        const rawBx = alignLeft ? lx - boxWidth : lx
        const bx = Math.max(24, Math.min(976 - boxWidth, rawBx))
        return (
          <g className="pointer-events-none">
            <polyline
              points={`${cx},${cy} ${cx + (alignLeft ? -28 : 28)},${ly} ${lx},${ly}`}
              fill="none"
              stroke="var(--color-workshop-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x={bx} y={ly - 17} width={boxWidth} height="30" rx="7" fill="var(--color-workshop-steel)" />
            <text
              x={bx + boxWidth / 2}
              y={ly + 3}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="12"
              fontWeight="700"
            >
              {dynamicLabel}
            </text>
          </g>
        )
      })()}

      {/* Interactive Hotspots */}
      {hotspots.map((h, idx) => {
        if (activeId && h.id !== activeId) return null
        const cx = h.calloutAnchor.x * 10
        const cy = h.calloutAnchor.y * 6.25
        const isActive = h.id === activeId
        const current = h.id === currentId
        return (
          <g
            key={h.id}
            role="button"
            tabIndex={0}
            aria-label={`Perbesar ${h.label}`} aria-pressed={isActive}
            onClick={() => onSelect(h.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(h.id)
              }
            }}
            className="cursor-pointer outline-none"
          >
            {!activeId && current && (
              <circle cx={cx} cy={cy} r="29" fill="var(--color-workshop-gold)" className="hotspot-pulse" />
            )}
            <circle
              cx={cx}
              cy={cy}
              r={isActive ? '17' : current ? '31' : '24'}
              fill={current ? 'var(--color-workshop-gold)' : 'var(--color-workshop-steel)'}
              stroke={isActive ? 'var(--color-workshop-gold)' : '#ffffff'}
              strokeWidth="3.5"
            />
            <text
              x={cx}
              y={cy + 7}
              textAnchor="middle"
              fill={current ? "#0c0c0c" : "#ffffff"}
              fontSize={isActive ? 15 : 20}
              fontWeight="700"
            >
              {idx + 1}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
