/**
 * Ilustrasi Vektor Side-View Motor 2D (viewBox 1000 x 625 — rasio 16:10)
 * Koordinat hotspot selaras dengan persentase di src/data/anatomy.js:
 *   rem (240, 425), ban (760, 462), lampu (260, 194),
 *   aki_kelistrikan (470, 294), oli_mesin (520, 394), penggerak (640, 431)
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
        stroke={highlightTire ? '#c4512d' : '#1b2220'}
        strokeWidth={highlightTire ? '30' : '28'}
        className="transition-colors duration-300"
      />
      {/* Subtle tread dashes */}
      <circle
        cx={cx}
        cy={cy}
        r="116"
        fill="none"
        stroke={highlightTire ? '#e07b59' : '#3a4440'}
        strokeWidth="3"
        strokeDasharray="10 12"
      />
      {/* Rim */}
      <circle cx={cx} cy={cy} r="76" fill="#ece8e0" stroke="#20373c" strokeWidth="5" />
      <circle cx={cx} cy={cy} r="66" fill="#f6f4ef" stroke="#c8c2b6" strokeWidth="2" />
      {/* Spokes */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <line
          key={deg}
          x1={cx}
          y1={cy}
          x2={cx + Math.cos((deg * Math.PI) / 180) * 68}
          y2={cy + Math.sin((deg * Math.PI) / 180) * 68}
          stroke="#20373c"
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
            fill={highlightBrake ? '#faeae4' : '#d6d2c9'}
            stroke={highlightBrake ? '#c4512d' : '#5e6864'}
            strokeWidth="5"
            className="transition-colors duration-300"
          />
          <circle cx={cx} cy={cy} r="36" fill="none" stroke="#858f8b" strokeWidth="2" strokeDasharray="6 6" />
          {/* Brake caliper */}
          <path
            d={`M${cx - 48} ${cy - 34} L${cx - 26} ${cy - 44} L${cx - 20} ${cy - 18} L${cx - 42} ${cy - 8} Z`}
            fill={highlightBrake ? '#c4512d' : '#3d4c50'}
            stroke="#1b2220"
            strokeWidth="2"
            className="transition-colors duration-300"
          />
        </g>
      )}
      {/* Hub */}
      <circle cx={cx} cy={cy} r="14" fill="#20373c" />
      <circle cx={cx} cy={cy} r="5" fill="#f6f4ef" />
    </g>
  )
}

function MaticBody({ activeId }) {
  return (
    <g>
      {/* Front fork */}
      <line x1="240" y1="445" x2="292" y2="210" stroke="#4f5b5d" strokeWidth="14" strokeLinecap="round" />
      <line x1="240" y1="445" x2="262" y2="345" stroke="#20373c" strokeWidth="22" strokeLinecap="round" />
      {/* Front fender */}
      <path d="M168 355 Q232 308 308 350 L292 368 Q232 336 184 374 Z" fill="#20373c" />
      {/* Exhaust pipe */}
      <path d="M555 428 L770 398 L776 420 L558 450 Z" fill="#3a4547" stroke="#1b2220" strokeWidth="2" />
      <path d="M620 416 L755 398 L758 416 L624 434 Z" fill="#637072" opacity="0.55" />

      {/* Rear shock */}
      <line x1="712" y1="305" x2="738" y2="412" stroke="#c4512d" strokeWidth="10" strokeLinecap="round" />

      {/* Engine crankcase / oil sump */}
      <path
        d="M475 362 L575 362 L592 422 L485 430 Z"
        fill={activeId === 'oli_mesin' ? '#faeae4' : '#7b8788'}
        stroke={activeId === 'oli_mesin' ? '#c4512d' : '#1b2220'}
        strokeWidth="3.5"
        className="transition-colors duration-300"
      />
      <circle cx="520" cy="394" r="14" fill="#20373c" opacity="0.25" />

      {/* CVT Housing */}
      <path
        d="M558 408 Q575 388 618 394 L758 412 Q782 424 776 452 Q768 474 742 476 L576 456 Q550 448 558 408 Z"
        fill={activeId === 'penggerak' ? '#faeae4' : '#323f42'}
        stroke={activeId === 'penggerak' ? '#c4512d' : '#1b2220'}
        strokeWidth="3.5"
        className="transition-colors duration-300"
      />
      <circle cx="602" cy="428" r="24" fill="none" stroke={activeId === 'penggerak' ? '#c4512d' : '#8d999b'} strokeWidth="2.5" strokeDasharray="5 4" />
      <circle cx="742" cy="444" r="18" fill="none" stroke={activeId === 'penggerak' ? '#c4512d' : '#8d999b'} strokeWidth="2.5" />

      {/* Floorboard & main step-through scooter frame */}
      <path
        d="M276 238 L315 162 L356 172 L378 360 L505 360 L535 282 L788 268 L825 322 L750 340 L565 360 L495 408 L335 406 L300 326 Z"
        fill="#20373c"
        stroke="#1b2220"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Accent body panel */}
      <path d="M510 348 L560 294 L782 280 L800 310 L560 336 Z" fill="#c4512d" opacity="0.92" />

      {/* Under-seat battery highlight box */}
      <rect
        x="432"
        y="270"
        width="76"
        height="48"
        rx="8"
        fill={activeId === 'aki_kelistrikan' ? '#fef3c7' : '#2d494f'}
        stroke={activeId === 'aki_kelistrikan' ? '#d97706' : '#53737a'}
        strokeWidth="3"
        className="transition-colors duration-300"
      />
      <line x1="452" y1="294" x2="466" y2="294" stroke={activeId === 'aki_kelistrikan' ? '#b45309' : '#9fb4b8'} strokeWidth="4" strokeLinecap="round" />
      <line x1="482" y1="294" x2="496" y2="294" stroke={activeId === 'aki_kelistrikan' ? '#b45309' : '#9fb4b8'} strokeWidth="4" strokeLinecap="round" />
      <line x1="489" y1="287" x2="489" y2="301" stroke={activeId === 'aki_kelistrikan' ? '#b45309' : '#9fb4b8'} strokeWidth="4" strokeLinecap="round" />

      {/* Seat */}
      <path d="M474 268 Q585 256 766 250 Q785 252 786 270 L488 282 Z" fill="#1b2220" />
      {/* Grab rail */}
      <path d="M750 252 L808 242 Q824 242 818 258 L774 268" fill="none" stroke="#4f5b5d" strokeWidth="9" strokeLinecap="round" />

      {/* Handlebar & mirror */}
      <path d="M312 162 L322 126 L378 134" fill="none" stroke="#1b2220" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="322" y1="126" x2="296" y2="86" stroke="#1b2220" strokeWidth="5" />
      <ellipse cx="290" cy="80" rx="18" ry="10" fill="#20373c" stroke="#1b2220" strokeWidth="3" />

      {/* Front headlight assembly */}
      <path
        d="M242 184 Q264 166 298 176 L284 226 Q254 222 242 204 Z"
        fill={activeId === 'lampu' ? '#fef08a' : '#fff8dc'}
        stroke={activeId === 'lampu' ? '#d97706' : '#1b2220'}
        strokeWidth="3.5"
        className="transition-colors duration-300"
      />
      {activeId === 'lampu' && (
        <polygon points="242,188 120,148 120,240 242,204" fill="#fde047" opacity="0.28" />
      )}
      {/* Taillight */}
      <path d="M812 276 L836 286 L822 308 L798 298 Z" fill="#dc2626" stroke="#1b2220" strokeWidth="2" />
    </g>
  )
}

function BebekBody({ activeId }) {
  return (
    <g>
      {/* Front fork */}
      <line x1="240" y1="445" x2="298" y2="176" stroke="#4f5b5d" strokeWidth="14" strokeLinecap="round" />
      <line x1="240" y1="445" x2="262" y2="345" stroke="#20373c" strokeWidth="20" strokeLinecap="round" />
      {/* Front fender */}
      <path d="M168 352 Q232 310 306 346 L290 364 Q232 336 184 370 Z" fill="#20373c" />

      {/* Swingarm & Chain guard */}
      <path
        d="M552 418 L762 430 L760 456 L550 444 Z"
        fill={activeId === 'penggerak' ? '#faeae4' : '#323f42'}
        stroke={activeId === 'penggerak' ? '#c4512d' : '#1b2220'}
        strokeWidth="3.5"
      />
      <line
        x1="564"
        y1="431"
        x2="748"
        y2="443"
        stroke={activeId === 'penggerak' ? '#c4512d' : '#96a3a5'}
        strokeWidth="4"
        strokeDasharray="10 6"
      />
      {/* Rear shock */}
      <line x1="716" y1="300" x2="748" y2="424" stroke="#c4512d" strokeWidth="9" strokeLinecap="round" />
      {/* Exhaust */}
      <path d="M556 446 L792 406 L798 424 L560 462 Z" fill="#4f5b5d" stroke="#1b2220" strokeWidth="2" />

      {/* Horizontal engine block / oil sump */}
      <path
        d="M446 376 L572 368 L578 430 L452 434 Z"
        fill={activeId === 'oli_mesin' ? '#faeae4' : '#7b8788'}
        stroke={activeId === 'oli_mesin' ? '#c4512d' : '#1b2220'}
        strokeWidth="3.5"
      />
      <circle cx="520" cy="396" r="14" fill="#20373c" opacity="0.28" />

      {/* Underbone frame spine & fairings */}
      <path
        d="M286 196 L336 168 L368 296 L468 320 L552 272 L790 278 L818 322 L724 334 L538 336 L448 380 L356 364 L322 288 Z"
        fill="#20373c"
        stroke="#1b2220"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M500 324 L562 286 L780 292 L792 314 L548 320 Z" fill="#c4512d" opacity="0.92" />

      {/* Battery box under seat */}
      <rect
        x="434"
        y="272"
        width="72"
        height="44"
        rx="7"
        fill={activeId === 'aki_kelistrikan' ? '#fef3c7' : '#2d494f'}
        stroke={activeId === 'aki_kelistrikan' ? '#d97706' : '#53737a'}
        strokeWidth="3"
      />

      {/* Flat long seat */}
      <path d="M472 268 Q606 258 776 260 Q790 264 786 278 L480 282 Z" fill="#1b2220" />
      {/* Handlebar */}
      <path d="M294 176 L316 130 L370 138" fill="none" stroke="#1b2220" strokeWidth="12" strokeLinecap="round" />
      <line x1="316" y1="130" x2="292" y2="86" stroke="#1b2220" strokeWidth="5" />
      <ellipse cx="286" cy="80" rx="18" ry="10" fill="#20373c" stroke="#1b2220" strokeWidth="3" />

      {/* Headlight */}
      <path
        d="M242 180 Q268 164 298 178 L286 222 Q256 218 242 200 Z"
        fill={activeId === 'lampu' ? '#fef08a' : '#fff8dc'}
        stroke={activeId === 'lampu' ? '#d97706' : '#1b2220'}
        strokeWidth="3.5"
      />
      {activeId === 'lampu' && (
        <polygon points="242,186 120,148 120,236 242,202" fill="#fde047" opacity="0.28" />
      )}
      <path d="M808 282 L832 292 L818 310 L796 300 Z" fill="#dc2626" stroke="#1b2220" strokeWidth="2" />
    </g>
  )
}

function SportBody({ activeId }) {
  return (
    <g>
      {/* Front USD fork */}
      <line x1="240" y1="445" x2="314" y2="178" stroke="#c4a46a" strokeWidth="14" strokeLinecap="round" />
      <line x1="240" y1="445" x2="270" y2="338" stroke="#20373c" strokeWidth="20" strokeLinecap="round" />
      {/* Front fender */}
      <path d="M168 352 Q234 312 308 352 L292 368 Q232 338 184 372 Z" fill="#20373c" />

      {/* Swingarm + exposed chain & sprocket */}
      <path d="M548 410 L762 436 L758 456 L546 428 Z" fill="#3b484a" stroke="#1b2220" strokeWidth="2.5" />
      <circle
        cx="760"
        cy="445"
        r="34"
        fill="none"
        stroke={activeId === 'penggerak' ? '#c4512d' : '#657275'}
        strokeWidth="8"
        strokeDasharray="7 5"
      />
      <line
        x1="560"
        y1="408"
        x2="758"
        y2="414"
        stroke={activeId === 'penggerak' ? '#c4512d' : '#2a3335'}
        strokeWidth="5"
        strokeDasharray="9 5"
      />
      <line
        x1="560"
        y1="432"
        x2="758"
        y2="476"
        stroke={activeId === 'penggerak' ? '#c4512d' : '#2a3335'}
        strokeWidth="5"
        strokeDasharray="9 5"
      />
      {/* Monoshock */}
      <line x1="600" y1="312" x2="628" y2="412" stroke="#c4512d" strokeWidth="10" strokeLinecap="round" />

      {/* Exhaust */}
      <path d="M546 440 L798 372 L812 396 L556 458 Z" fill="#323f42" stroke="#1b2220" strokeWidth="2.5" />

      {/* Upright sport engine block / oil sump */}
      <path
        d="M422 292 L552 296 L568 432 L448 432 L408 358 Z"
        fill={activeId === 'oli_mesin' ? '#faeae4' : '#7b8788'}
        stroke={activeId === 'oli_mesin' ? '#c4512d' : '#1b2220'}
        strokeWidth="3.5"
      />
      {/* Clutch cover */}
      <circle
        cx="526"
        cy="388"
        r="28"
        fill={activeId === 'penggerak' ? '#faeae4' : '#4f5b5d'}
        stroke={activeId === 'penggerak' ? '#c4512d' : '#1b2220'}
        strokeWidth="3"
      />

      {/* Diamond frame & sculpted fuel tank */}
      <path
        d="M324 214 L468 214 L548 278 L452 332 L352 288 Z"
        fill="none"
        stroke="#20373c"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path
        d="M332 224 Q420 156 544 218 L528 268 L358 260 Z"
        fill="#c4512d"
        stroke="#1b2220"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Rear tail cowl */}
      <path d="M546 276 L798 202 L836 226 L688 292 L556 300 Z" fill="#20373c" stroke="#1b2220" strokeWidth="3" />

      {/* Battery compartment under rider seat */}
      <rect
        x="442"
        y="272"
        width="64"
        height="38"
        rx="6"
        fill={activeId === 'aki_kelistrikan' ? '#fef3c7' : '#2d494f'}
        stroke={activeId === 'aki_kelistrikan' ? '#d97706' : '#53737a'}
        strokeWidth="3"
      />

      {/* Split sport seat */}
      <path d="M500 264 Q578 260 634 252 L636 274 L506 278 Z" fill="#1b2220" />
      <path d="M642 246 L760 202 L768 220 L648 264 Z" fill="#1b2220" />

      {/* Clip-on handlebar */}
      <path d="M312 178 L342 152 L392 162" fill="none" stroke="#1b2220" strokeWidth="11" strokeLinecap="round" />
      <line x1="316" y1="168" x2="292" y2="112" stroke="#1b2220" strokeWidth="5" />
      <ellipse cx="286" cy="106" rx="18" ry="10" fill="#20373c" stroke="#1b2220" strokeWidth="3" />

      {/* Headlight */}
      <path
        d="M236 184 Q266 164 306 182 L292 228 Q256 222 236 202 Z"
        fill={activeId === 'lampu' ? '#fef08a' : '#fff8dc'}
        stroke={activeId === 'lampu' ? '#d97706' : '#1b2220'}
        strokeWidth="3.5"
      />
      {activeId === 'lampu' && (
        <polygon points="236,188 120,148 120,240 236,204" fill="#fde047" opacity="0.28" />
      )}
      <path d="M812 212 L840 222 L826 238 L802 228 Z" fill="#dc2626" stroke="#1b2220" strokeWidth="2" />
    </g>
  )
}

const FULL_BOUNDS = { minX: 0, minY: 0, maxX: 1000, maxY: 625 }

export default function MotorcycleSVG({
  vehicleType,
  hotspots,
  activeId,
  onSelect,
  visibleBounds = FULL_BOUNDS,
}) {
  const activeHotspot = hotspots.find((h) => h.id === activeId)

  // Hitung posisi callout agar selalu berada di dalam area visibleBounds saat di-zoom
  const getCalloutLayout = (h, dynamicLabel) => {
    const { minX, minY, maxX, maxY } = visibleBounds
    const visW = Math.max(1, maxX - minX)
    const pad = Math.min(20, visW * 0.045)
    const boxHeight = 30
    const rawBoxWidth = Math.max(118, dynamicLabel.length * 7.6 + 32)
    const boxWidth = Math.min(rawBoxWidth, Math.max(80, visW - pad * 2))

    const cx = h.calloutAnchor.x * 10
    const cy = h.calloutAnchor.y * 6.25

    const spaceLeft = cx - (minX + pad)
    const spaceRight = maxX - pad - cx
    const alignLeft = spaceLeft >= spaceRight

    const dx = alignLeft ? -56 : 56
    const rawLx = cx + dx
    const rawBx = alignLeft ? rawLx - boxWidth : rawLx
    const bx = Math.max(minX + pad, Math.min(maxX - pad - boxWidth, rawBx))

    const preferAbove = cy - (minY + pad) >= (maxY - pad) - cy
    const rawLy = preferAbove ? cy - 58 : cy + 58
    const ly = Math.max(
      minY + pad + boxHeight / 2,
      Math.min(maxY - pad - boxHeight / 2, rawLy)
    )
    const by = ly - boxHeight / 2
    const boxBottom = by + boxHeight

    // Sambungkan garis leader tepat ke tepi terdekat kotak callout (tanpa terlepas/terpotong)
    let points
    if (cx < bx) {
      const elbowX = Math.max(cx, bx - 18)
      points = `${cx},${cy} ${elbowX},${ly} ${bx},${ly}`
    } else if (cx > bx + boxWidth) {
      const elbowX = Math.min(cx, bx + boxWidth + 18)
      points = `${cx},${cy} ${elbowX},${ly} ${bx + boxWidth},${ly}`
    } else {
      const attachX = Math.max(bx + 12, Math.min(bx + boxWidth - 12, cx))
      const attachY = ly <= cy ? boxBottom : by
      points = `${cx},${cy} ${attachX},${attachY}`
    }

    return { points, bx, by, boxWidth, boxHeight, ly }
  }

  return (
    <svg
      viewBox="0 0 1000 625"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Ilustrasi anatomi tampak samping motor ${vehicleType}`}
    >
      <style>{`
        .bjm-hotspot-btn:focus { outline: none; }
        .bjm-hotspot-btn:focus-visible .bjm-hotspot-focus { opacity: 1; }
      `}</style>
      <defs>
        <pattern id="workshop-grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e4ded3" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Subtle blueprint grid background */}
      <rect width="1000" height="625" fill="#faf8f4" />
      <rect width="1000" height="625" fill="url(#workshop-grid)" />

      {/* Ground baseline & soft shadow */}
      <ellipse cx="500" cy="560" rx="345" ry="18" fill="#1b2220" opacity="0.08" />
      <line x1="80" y1="560" x2="920" y2="560" stroke="#d5cec2" strokeWidth="2" />

      {/* Wheels */}
      <Wheel cx={240} cy={445} isFront highlightTire={activeId === 'ban'} highlightBrake={activeId === 'rem'} />
      <Wheel cx={760} cy={445} isFront={false} highlightTire={activeId === 'ban'} highlightBrake={false} />

      {/* Vehicle-specific chassis & details */}
      {vehicleType === 'matic' && <MaticBody activeId={activeId} />}
      {vehicleType === 'bebek' && <BebekBody activeId={activeId} />}
      {vehicleType === 'sport' && <SportBody activeId={activeId} />}

      {/* Callout leader line when zoomed onto a hotspot */}
      {activeHotspot && (() => {
        const dynamicLabel = activeHotspot.byVehicleType?.[vehicleType]?.label || activeHotspot.label
        const { points, bx, by, boxWidth, boxHeight, ly } = getCalloutLayout(activeHotspot, dynamicLabel)
        return (
          <g className="pointer-events-none">
            <polyline
              points={points}
              fill="none"
              stroke="#c4512d"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x={bx} y={by} width={boxWidth} height={boxHeight} rx="7" fill="#20373c" />
            <text
              x={bx + boxWidth / 2}
              y={ly + 4}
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
        const cx = h.calloutAnchor.x * 10
        const cy = h.calloutAnchor.y * 6.25
        const isActive = h.id === activeId
        const dynamicLabel = h.byVehicleType?.[vehicleType]?.label || h.label
        return (
          <g
            key={h.id}
            role="button"
            tabIndex={0}
            aria-label={`Lihat detail ${dynamicLabel}`}
            aria-pressed={isActive}
            onClick={() => onSelect(h.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(h.id)
              }
            }}
            className="bjm-hotspot-btn cursor-pointer"
          >
            {/* Area sentuh transparan lebih luas untuk layar HP */}
            <circle cx={cx} cy={cy} r="44" fill="transparent" pointerEvents="all" />
            {/* Focus ring terlihat jelas saat navigasi keyboard (:focus-visible) */}
            <g className="bjm-hotspot-focus pointer-events-none" opacity="0">
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? '24' : '23'}
                fill="none"
                stroke="#ffffff"
                strokeWidth="6"
              />
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? '24' : '23'}
                fill="none"
                stroke="#773f28"
                strokeWidth="3"
              />
            </g>
            {!activeId && (
              <circle cx={cx} cy={cy} r="18" fill="#c4512d" className="hotspot-pulse pointer-events-none" />
            )}
            <circle
              cx={cx}
              cy={cy}
              r={isActive ? '16' : '15'}
              fill={isActive ? '#c4512d' : '#20373c'}
              stroke="#ffffff"
              strokeWidth="3.5"
            />
            <text
              x={cx}
              y={cy + 5}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13"
              fontWeight="700"
              className="pointer-events-none"
            >
              {idx + 1}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
