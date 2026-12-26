import { SCOOTER_WIDTH, TIRE_RADIUS } from '../utils/scooterPose'

const ring = (n, draw) => Array.from({ length: n }, (_, i) => (
  <g key={i} transform={`rotate(${360 * i / n})`}>{draw}</g>
))

function Wheel({ x }) {
  return (
    <g transform={`translate(${x} 345)`}>
      <g className="scooter-wheel">
        <circle r={TIRE_RADIUS} fill="url(#rubber)" />
        {ring(48, <path d="M-5-99l7 5m-3-5 5 3" stroke="#414348" strokeWidth="2" />)}
        <circle r="80" stroke="#08090a" strokeWidth="6" fill="none" />
        <circle r="73" stroke="url(#alloy)" strokeWidth="7" fill="none" />
        <circle r="69" fill="none" stroke="#242528" strokeWidth="6" />
        <path d="M-74 0A74 74 0 0 1 0-74" fill="none" stroke="var(--color-workshop-gold)" strokeWidth="4" />
        {ring(5, <>
          <path d="M-9 0Q-11-39-38-58L-24-66Q-3-49 0-32L12-70L22-66L8-9Z" fill="#202329" />
          <path d="M-7-8Q-9-38-34-59L-27-61Q-8-45-7-8M5-25L14-68L18-67Z" fill="#797d84" />
        </>)}
        <circle r="44" fill="#22252a" stroke="url(#alloy)" strokeWidth="13" />
        {ring(18, <circle cy="-44" r="2.7" fill="#23262a" />)}
        {ring(6, <path d="M-4-34L8-33 2-18-5-18Z" fill="#73777e" />)}
        <circle r="17" fill="url(#alloy)" stroke="#121416" strokeWidth="4" />
        <path d="M0-88h23" stroke="#b9b9b2" strokeWidth="3" strokeDasharray="3 2" />
      </g>
    </g>
  )
}

export default function Scooter() {
  return (
    <svg className="ride-scooter" aria-hidden="true" viewBox={`0 0 ${SCOOTER_WIDTH} 460`}>
      <defs>
        <radialGradient id="rubber">
          <stop offset=".74" stopColor="#07080a"/><stop offset=".84" stopColor="#222327"/>
          <stop offset=".93" stopColor="#131417"/><stop offset="1" stopColor="#060709"/>
        </radialGradient>
        <radialGradient id="tire-shadow">
          <stop stopOpacity=".44"/><stop offset="1" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="alloy" x2=".3" y2="1">
          <stop stopColor="#fafafa"/><stop offset=".23" stopColor="#888e95"/>
          <stop offset=".49" stopColor="#e4e6e9"/><stop offset=".68" stopColor="#5e646e"/>
          <stop offset="1" stopColor="#282b31"/>
        </linearGradient>
        <linearGradient id="graphite" x2=".25" y2="1">
          <stop stopColor="#111317"/><stop offset=".27" stopColor="#4a5058"/>
          <stop offset=".34" stopColor="#272b31"/><stop offset=".82" stopColor="#101116"/>
          <stop offset="1" stopColor="#34373c"/>
        </linearGradient>
        <linearGradient id="wine" x2=".45" y2="1">
          <stop stopColor="#290307"/><stop offset=".29" stopColor="#681018"/>
          <stop offset=".37" stopColor="#9c3036"/><stop offset=".42" stopColor="#75151b"/>
          <stop offset=".8" stopColor="var(--color-workshop-accent)"/><stop offset="1" stopColor="#210205"/>
        </linearGradient>
      </defs>
      <g className="road-grain" fill="none" strokeLinecap="round">
        <path d="M-60 448H774" stroke="#655c54" strokeWidth="3" strokeDasharray="10 7 3 12" />
        <path d="M-32 455H733" stroke="#908981" strokeWidth="2" strokeDasharray="3 12 1 16" />
      </g>
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} className="exhaust-cloud" fill="#969391">
          <ellipse rx="38" ry="17"/><circle cx="-12" cy="-9" r="19"/><circle cx="10" cy="-5" r="16"/>
        </g>
      ))}
      <g id="bjm-scooter-art">
      <ellipse cx="408" cy="445" rx="390" ry="14" fill="url(#tire-shadow)"/>
      <ellipse cx="175" cy="445" rx="94" ry="7" fill="url(#tire-shadow)"/>
      <ellipse cx="649" cy="445" rx="94" ry="7" fill="url(#tire-shadow)"/>
      <Wheel x={175}/><Wheel x={649}/>
      {/* Rear mudguard, spring and drive housing */}
      <path d="M232 256Q143 209 61 283L46 305 22 298 39 274 103 214 86 177 209 212Z" fill="#16171a"/>
      <path d="M48 272L88 235 76 261Z" fill="#e43326"/>
      <path d="M227 216L178 343" stroke="#131518" strokeWidth="25"/>
      <path d="M227 216L178 343" stroke="url(#alloy)" strokeWidth="11"/>
      <path d="M221 232L190 314" stroke="#771519" strokeWidth="29" strokeDasharray="5 5"/>
      <path d="M156 323L297 281 399 311 370 373 176 371Q134 365 156 323" fill="url(#graphite)" stroke="#0b0c10" strokeWidth="6"/>
      <circle cx="309" cy="338" r="41" fill="#131416" stroke="#494d52" strokeWidth="4"/>
      {/* Fork and fixed brake caliper */}
      <path d="M580 167L649 345" stroke="#101216" strokeWidth="27"/>
      <path d="M580 167L649 345" stroke="url(#alloy)" strokeWidth="16"/>
      <path d="M623 276L649 345" stroke="#27282d" strokeWidth="27" strokeLinecap="round"/>
      <path d="M617 285L635 334" stroke="#747980" strokeWidth="4"/>
      <circle cx="649" cy="345" r="8" fill="url(#alloy)"/>
      <path d="M588 329L608 310 621 338 610 361 588 355Z" fill="#791419" stroke="#501014" strokeWidth="4"/>
      <path d="M521 322Q553 217 652 227Q717 230 751 291Q674 217 589 269L551 328Z" fill="url(#graphite)"/>
      <path d="M578 253Q652 207 718 259Q648 230 578 253" fill="#888e96"/>
      {/* Chassis, swept floor and windscreen */}
      <path d="M122 185L385 217 427 304 487 304 557 169 606 200 536 338 503 378 343 380 273 293Z" fill="#101115"/>
      <path d="M298 280L414 311 500 313 478 337 338 327Z" fill="url(#alloy)"/>
      <path d="M350 348L495 348 478 365 363 365Z" fill="#36393e"/>
      <path d="M604 145L547 33Q593 45 659 158Z" fill="#262e36" fillOpacity=".87" stroke="#111316" strokeWidth="4"/>
      <path d="M569 52L626 132 613 127Z" fill="#b6c0ca"/>
      {/* Mirrors, brake lever and grip */}
      <path d="M567 110L538 47 492 26M590 105L591 44 573 23" stroke="#17181d" strokeWidth="7" fill="none"/>
      <path d="M511 30Q510 8 460 11Q442 12 452 34Q471 52 511 30M585 25Q579 6 546 9Q534 11 543 29L573 34Z" fill="url(#graphite)"/>
      <path d="M538 106L469 99" stroke="#16171b" strokeWidth="17" strokeLinecap="round"/>
      <path d="M531 110L474 119" stroke="#656971" strokeWidth="5"/>
      <path d="M508 82L580 87 643 150 560 153 531 120Z" fill="url(#graphite)"/>
      <g className="scooter-body">
      {/* Stepped saddle and tail */}
      <path d="M53 140L94 131 191 149" fill="none" stroke="#202328" strokeWidth="11" strokeLinejoin="round"/>
      <path d="M97 147Q100 127 139 131L249 151Q265 154 281 178Q307 204 403 193L436 205 407 236 242 201Z" fill="url(#graphite)" stroke="#101114" strokeWidth="5"/>
      <path d="M122 144L244 164Q257 169 270 186Q294 213 394 202" fill="none" stroke="var(--color-workshop-gold)" strokeWidth="2" strokeDasharray="5 3"/>
      <path d="M47 149L215 177 402 222 435 287 371 314 282 269 93 219Z" fill="url(#wine)" stroke="#19171b" strokeWidth="4"/>
      <path d="M55 155L167 179 132 199 80 186Z" fill="#f54736"/>
      <path d="M72 167L141 181 117 184Z" fill="#ffb69c"/>
      <path d="M139 213L386 229 333 273 276 249Z" fill="url(#graphite)"/>
      <path d="M175 214L368 227 315 231Z" fill="var(--color-workshop-gold)"/>
      <path d="M267 252L350 282 381 320 323 307Z" fill="url(#alloy)"/>
      <path d="M333 267L410 227 470 308 403 303Z" fill="url(#graphite)"/>
      <text x="260" y="244" transform="skewX(-15)" fontSize="21" fontWeight="900" letterSpacing="3" fill="var(--color-workshop-bg)">BJM</text>
      {/* Layered nose, running light and air intake */}
      <path d="M413 291L540 202 551 125 617 123 688 185 620 227 545 331 488 375 452 375 516 295Z" fill="url(#graphite)" stroke="#131419" strokeWidth="5"/>
      <path d="M481 272L553 193 564 133 635 152 688 185 614 208 533 285 489 336 507 277Z" fill="url(#wine)"/>
      <path d="M563 139L657 170 680 189 626 204 581 179Z" fill="#10141a"/>
      <path d="M578 151L658 177 670 187 624 193 603 178Z" fill="url(#alloy)"/>
      <path d="M582 154L662 182 616 177 632 191 608 182Z" fill="#f0fcff"/>
      <path d="M536 239L601 207 549 263 520 281Z" fill="#17191e"/>
      <path d="M532 247L582 222M527 260L566 239" stroke="#595b61" strokeWidth="4"/>
      <path d="M546 206L572 178 564 198Z" fill="#ffad45"/>
      {/* Exhaust heat shield */}
      <path d="M77 308L276 339 315 376 276 395 91 363 64 331Z" fill="url(#graphite)" stroke="#121316" strokeWidth="6"/>
      <path d="M90 320L257 346 289 373 105 349Z" fill="url(#alloy)"/>
      <path d="M115 331L249 353 267 365 127 345Z" fill="#373a40"/>
      <ellipse cx="74" cy="330" rx="10" ry="19" transform="rotate(-28 74 330)" stroke="#b0b4ba" strokeWidth="3" fill="#090a0c"/>
      <path d="M69 316L91 357" stroke="#8b9196" strokeWidth="8"/>
      <circle cx="140" cy="340" r="4" fill="#ddd"/><circle cx="248" cy="359" r="4" fill="#ddd"/>
      </g>
      </g>
    </svg>
  )
}
