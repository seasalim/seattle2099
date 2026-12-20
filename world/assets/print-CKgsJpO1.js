import{n as e}from"./rolldown-runtime-XkEPn9q7.js";function t(e,t){return Array.from({length:e},(e,n)=>t(n)).join(``)}function n(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&apos;`)}function r(e,t,n=90){let r=t.split(` `);return`<linearGradient id="${e}" gradientTransform="rotate(${n} .5 .5)">
    ${r.map((e,t)=>`<stop offset="${t/(r.length-1)}" stop-color="#${e}"/>`).join(``)}
  </linearGradient>`}function i(e,t,n){return`<use href="#spark" transform="translate(${e} ${t}) scale(${n})"/>`}function a(){return`<defs>
  ${r(`ink`,`061226 0a223d 114761 248693 8bd2c3 f88b62`)}
  ${r(`bay`,`39838a 124a62 0d334c 071b32 05182a`)}
  ${r(`moon`,`fff8c6 ffd389 ff9964 e95c46`)}
  ${r(`gold`,`9e4e36 fed084 fff3bd c87b46 fce1a2 b85b33 ffe09c`,26)}
  ${r(`face`,`fdf1bf ffffdd f8d093 c68349 f0b263`)}
  ${r(`aqua`,`99e9dc e7fff2 7acecf 227687`)}
  ${r(`metal`,`154358 56a8ad e7f9dc 396276 0a223c 609695 ffc768`,0)}
  ${r(`flare`,`fff8cb ffd75c ffa545 f26843 f37d50`)}
  <radialGradient id="honey"><stop stop-color="#fff7b7"/><stop offset=".14" stop-color="#ffbf51" stop-opacity=".89"/><stop offset=".46" stop-color="#ff7539" stop-opacity=".38"/><stop offset="1" stop-color="#ff5149" stop-opacity="0"/></radialGradient>
  <radialGradient id="blue"><stop stop-color="#d1ffff"/><stop offset=".31" stop-color="#45ffef" stop-opacity=".72"/><stop offset="1" stop-color="#23dfff" stop-opacity="0"/></radialGradient>
  <g id="spark"><circle r="3" fill="url(#honey)"/><path fill="#fffcd0" d="M0-2L.16-.16L1.3 0L.16.16L0 2L-.16.16L-1.3 0L-.16-.16Z"/></g>
  <pattern id="offices" width="42" height="72" patternUnits="userSpaceOnUse">
    <path stroke="#38788a" stroke-width="2" d="M0 4H42M0 22H42M0 28H42M0 40H42M0 64H42"/>
    <path stroke="#83cfd0" stroke-dasharray="3 1.5" stroke-width="3" d="M6 10H35M0 22H13M0 52H42M24 58H42"/>
    <path stroke="#ffc67d" stroke-width="2.5" d="M6 4H12M11 16H26M23 23H41M0 40H17M20 40H25M31 64H42"/>
    <path stroke="#071a2c" stroke-width="1.6" stroke-opacity=".78" d="M4 0V72M11 0V72M18 0V72M25 0V72M32 0V72M39 0V72"/>
  </pattern>
  <pattern id="lounge" width="11" height="36" patternUnits="userSpaceOnUse"><path fill="#ffdd92" d="M0 0H8V36H0z"/><path fill="#faffa4" d="M0 0H2V36H0z"/></pattern>
  <pattern id="screen" width="5" height="5" patternUnits="userSpaceOnUse">
    <path fill="#1f142d" d="M0 0H1V1H0zM2 2H4V4H2z"/><path stroke="#ffe5b5" d="M1 3h1"/>
  </pattern>
  <g id="cloud">
    <path d="M0 0L49-4Q63-17 85-16Q117-22 132-21Q158-51 212-45Q254-59 293-28L358-20Q380-10 398-9L512-5L400 1L338 7L128 6Z"/>
    <path stroke="#94dcd1" opacity=".38" stroke-width="1.6" d="M30 0L240-5M135-17L264-20M244 3L435-1M180 10L310 10"/>
  </g>
  <clipPath id="plate"><path d="M67 32H1373L1408 67V833L1373 868H67L32 833V67Z"/></clipPath>
  </defs>`}function o(e){let n=t(330,()=>`M${e(1440)} ${e(375)}h${1+e(3)}`),r=t(9,t=>`<use href="#cloud" fill="#8adace" transform="translate(${t*197-360} ${292+e(143)}) scale(${.6+e(8)*.1})"/>`);return`<path fill="url(#ink)" d="M0 0H1440V606H0Z"/>
  <path stroke="#efdaa0" stroke-width="1.3" opacity=".55" d="${n}"/>
  <ellipse cx="827" cy="465" rx="555" ry="384" fill="url(#honey)"/>
  <g fill="none" stroke="#fabb81" stroke-width="1" opacity=".75">
    <path d="M73 523Q422 137 1073 239L1412 313M333 559Q580 147 1184 185M853 470Q1054 123 1374 79"/>
    <circle cx="836" cy="435" r="191" stroke-dasharray="1.5 7" stroke-width="5"/>
    <circle cx="836" cy="435" r="181"/>
  </g>
  <circle cx="836" cy="435" r="169" fill="url(#moon)"/>
  <g opacity=".16" stroke="#e54b30" stroke-width="3">
    ${t(22,e=>`<path d="M665 ${379+e*10}h342"/>`)}
  </g>
  <g opacity=".24">${r}</g>
  <g fill="#16556c" opacity=".82">
    <use href="#cloud" transform="translate(-180 263) scale(1.6 1)"/>
    <use href="#cloud" transform="translate(914 303) scale(1.4 1.2)"/>
    <use href="#cloud" transform="translate(390 377) scale(.6 .5)"/>
  </g>
  <g fill="#102f4b" opacity=".78">
    <use href="#cloud" transform="translate(-128 180) scale(.89 1.2)"/>
    <use href="#cloud" transform="translate(972 176) scale(1.4 .8)"/>
  </g>
  <g fill="#214958" opacity=".53">
    <use href="#cloud" transform="translate(903 468) scale(1.3 1.6)"/>
    <use href="#cloud" transform="translate(600 419) scale(.72 .72)"/>
  </g>
  ${i(1100,218,11)}${i(109,201,6)}${i(459,222,5)}${i(1299,98,6)}
  <path fill="#407182" d="M98 556L363 437L415 426L510 367L537 341L589 334L615 356L641 365L674 394L758 434L838 466V605H90Z"/>
  <path fill="#d7e8da" d="M330 454L415 426L510 367L537 341L589 334L615 356L641 365L674 394L758 434L691 417L674 406L678 417L629 394L619 380L622 399L583 366L547 423L550 394L564 364L532 379L489 417L497 399L464 424L444 425L453 415L408 432Z"/>
  <path fill="#ffe1ac" d="M408 432L537 341L589 334L609 352L586 347L560 353L527 370L521 361Z"/>
  <path fill="#8ebabe" d="M366 455L479 402L413 441L490 424L526 392L514 414L583 356L541 407L509 434L512 456Z"/>
  <path fill="#20536a" d="M30 476L72 421L125 448L173 425L247 461L339 457L372 475L390 463L439 501L551 461L637 493L715 463L749 483L878 558L1137 408L1388 400L1440 512V611H0Z"/>`}function s(e){let n=(n,r,i,a,o)=>t(i,t=>{let i=a+e(o);return`M${n+t*r} 610v-${i}h4v-${e(19)}h${r-6}V610Z`}),r=n(0,17,43,38,90)+n(950,15,34,58,117),a=(e,t,n,r,a)=>{let o=609-t,s=Math.round(n*.26),c=e===1020,l=e%3==0?`#ffb367`:`#6cbecc`;return`<g transform="translate(${e} ${t})">
    ${c?`<path fill="#23445a" d="M2-4L${2*s}-60L${n-2}-4Z"/><path fill="#cbe9bc" d="M2-5L${2*s}-60L${s+2}-5Z"/>${i(2*s,-60,6)}`:``}
    <path fill="${r}" d="M0 0H6V-9H${n-7}V0H${n}V${o}H0Z"/>
    <path stroke="#50a6aa" fill="none" d="M1 0V${o}M${n-2} 6V${o}"/>
    <path fill="url(#offices)" opacity="${a?.79:.46}" d="M4 7H${n-3}V${o}H4Z"/>
    <path fill="#021327" opacity=".54" d="M${s} 0h-${s}v${o}h${s}zM0 40H${n}v7H0Z"/>
    ${e%2==0?`<path stroke="${l}" opacity=".66" stroke-width="1.5" d="M3 9V${o}M8 12V${o}"/>`:`<path stroke="#03192d" stroke-width="5" stroke-dasharray="4 26" d="M${n-5} 18v${o-18}"/>`}
    <path fill="none" stroke="${l}" stroke-width="2" d="M0 1H${s}V39M0 44H${n}"/>
    ${a?`<path stroke="#5e98a0" d="M${n-8} 0v-51M9 0v-23M${n-13} 0v-21"/>
    ${i(n-8,-51,4)}<path stroke="#c4f7d8" d="M${n-8} 4v121M${n-12} 4v121"/>`:``}</g>`};return`<path fill="#34697d" d="${r}"/><path fill="url(#offices)" opacity=".47" d="${r}"/>
    ${a(24,333,43,`#10263d`,!0)}
    ${a(70,379,52,`#19415b`,!0)}
    ${a(141,444,43,`#154159`,!1)}
    ${a(334,411,37,`#24576b`,!1)}
    ${a(366,368,48,`#10334b`,!0)}
    <path fill="#0e2136" stroke="#f3c565" stroke-width="1.8" d="M374 368V349H402V368M382 349V330H397V349"/>
    ${i(394,332,7)}
    ${a(322,486,61,`#0b253d`,!1)}
    ${a(416,461,40,`#265067`,!1)}
    ${a(480,514,38,`#265067`,!1)}
    ${a(519,466,47,`#31556a`,!1)}
    ${a(634,517,34,`#306477`,!1)}
    ${a(979,426,46,`#1c455e`,!1)}
    ${a(1020,386,45,`#163d58`,!0)}
    ${a(1071,339,57,`#12344f`,!0)}
    ${a(1116,397,36,`#23495d`,!1)}
    ${a(1155,300,48,`#21516b`,!0)}
    ${a(1208,241,81,`#102f46`,!0)}
    <path fill="#0d2036" d="M1208 244V218L1222 206H1261L1289 244Z"/>
    <path fill="none" stroke="#79dfde" stroke-width="3" d="M1209 244V222L1223 208H1260L1289 244V365M1216 224V242M1222 216V242"/>
    <path fill="url(#offices)" d="M1228 212H1258L1280 242H1228Z"/>
    <path d="M1256 205V608M1252 206V606M1248 244V577" stroke="#76c8ca" stroke-width="1.3"/>
    ${i(1261,208,7)}
    ${a(1191,330,45,`#0a233e`,!1)}
    ${a(1274,380,57,`#0f3148`,!0)}
    ${a(1340,321,64,`#1d4057`,!0)}
    <path fill="#0c273c" d="${n(0,23,32,14,46)}${n(938,23,23,26,78)}"/>`}function c(e){let n=[-84,-45,43,81].map(e=>`<g transform="translate(${e} 0)">
    <path fill="#0a293b" d="M-13-5h26l-4 22h-18Z"/>
    <path fill="#ffd07f" d="M-13 6h26v3h-26z"/>
    <path fill="url(#flare)" d="M-8 14H8L32 285H-32Z"/>
    <path fill="#fffad1" d="M-6 18H6L11 88L7 79L4 146L-1 117L-8 155Z"/>
    <ellipse cy="18" rx="41" ry="25" fill="url(#honey)"/>${i(0,18,14)}</g>`).join(``),r=t(31,t=>`<circle cx="${(t%2?1:-1)*(63+e(100))}" cy="${232+e(43)}" r="${12+e(29)}"/>`);return`<g transform="translate(836 346)">
    <ellipse cy="175" rx="245" ry="199" fill="url(#honey)"/>
    <path fill="#fabe73" opacity=".36" d="M-82 4H82L185 261H-185Z"/>
    <path fill="#092137" d="M-114-36L-95-43H-59L-48-56H-10V-66H34V-56H61L70-47H91L96-39L118-35L96 0L29 10H-71L-101 1Z"/>
    <path fill="#41797d" d="M-114-36H118L114-29H-107ZM-70-39L-60-48H81L86-40H-53Z"/>
    <path fill="#ffcf83" d="M-112-36H118L112-32H-107ZM-8-63H30V-61H-8ZM-28-53H36V-51H-28Z"/>
    <path stroke="#123148" stroke-width="2" d="M-14-49V-77M-21-70H-8M14-61V-81M22-60V-75M-90-36V-55M76-37V-63"/>
    <path fill="url(#lounge)" d="M-99-24H107L103-17H-94ZM-50-46H68V-42H-54Z"/>
    <path fill="#41797d" d="M-94-11H101L91 0H54L37-5H-67Z"/>
    <path fill="#f58c51" d="M-35-1H33V4H-35Z"/>
    ${n}
    <g stroke="#fff3a4" stroke-width="1.5" opacity=".65"><path d="${t(123,()=>`M${e(210)-105} ${62+e(190)}l${e(7)-3} ${e(7)+2}`)}"/></g>
    <path d="M-221 279L-205 257Q-146 256-141 211Q-85 213-55 251Q30 178 58 245Q111 192 116 238Q167 220 187 271Z" fill="#cf7654"/>
    <g fill="#ffbe65">${r}</g>
    <g fill="#ffe991" opacity=".62"><use href="#cloud" transform="translate(-166 180) scale(.5 .45)"/><use href="#cloud" transform="translate(-72 211) scale(.6 .49)"/></g>
    <path fill="#fffbcd" d="M-252 266Q-151 262-103 255L-70 262Q0 241 25 253L77 263L158 257L244 265Z"/>
    ${i(14,-82,6)}${i(-107,-33,6)}
  </g>`}function l(e){let n=(n,r,i,a,o,s)=>`<path stroke="${o}" stroke-width="2" d="${t(s,()=>{let t=e(200);return`M${n+Math.round((e(r)-r/2)*(1+t*a/200))} ${606+t}h${1+e(Math.round(3+t*i/200))}`})}"/>`;return`<path fill="url(#bay)" d="M0 605H1440V825H0Z"/>
    <ellipse cx="834" cy="612" rx="319" ry="192" fill="url(#honey)"/>
    <ellipse cx="1110" cy="670" rx="168" ry="143" opacity=".4" fill="url(#blue)"/>
    ${n(720,1440,41,0,`#0c253b`,390)}
    ${n(720,1440,23,0,`#428497`,273)}
    ${n(824,190,31,2,`#f88844`,311)}
    ${n(829,158,27,-.5,`#ffe39a`,244)}
    ${n(1094,160,23,1,`#91e8d1`,121)}
    ${n(494,70,28,1,`#f7b061`,100)}
    <path stroke="#ffe0a0" stroke-width="2" d="M0 607H1440" stroke-dasharray="9 3 16 4 3 8"/>
    <path fill="#0b2034" d="M0 625H648V607L611 593L584 603H529L497 577L455 603H351V654H0ZM934 625V602L992 585H1041L1068 564H1207L1260 580H1440V668Z"/>
    <path fill="url(#lounge)" d="M943 603H1440V610H943ZM451 607H628V614H451Z"/>
    <path stroke="#0e2438" stroke-width="7" stroke-dasharray="5 14" d="M396 630H637M948 628H1381"/>
    ${i(492,581,12)}${i(615,614,8)}${i(946,610,6)}`}function u(){return`<g transform="translate(547 442)rotate(-8)">
    <path d="M-380 21Q-214-11-70 0M-320 22Q-211-6-70 5" fill="none" stroke="#ffbe66" stroke-width="2.8"/>
    <path d="M-405 17Q-211-29-70-6M-395 35Q-212 0-70 8" fill="none" stroke="#ff5e33" stroke-width="2"/>
    <path fill="#112f46" d="M-92-3L-69-18L-43-19L-21-36H18L47-16L74-11L92-1L82 17L-69 18L-94 9Z"/>
    <path fill="url(#gold)" d="M-94-5L-69-18L-43-19L-21-36H18L47-16L74-11L92-1L82 3L-90 6Z"/>
    <path fill="#133844" d="M-39-17L-19-32H-9V-17ZM-4-32H15L37-17H-4Z"/>
    <path d="M-5-31H15L33-20L16-23H-5Z" fill="#579f9b"/>
    <path d="M-78-10H48L65-3H-78ZM-23 20H22V24H-23Z" fill="#123142"/>
    <path d="M-21-6H31" stroke="#ffe68f" stroke-width="4" stroke-dasharray="5 4"/>
    <path d="M-10-41H12V-36H-10Z" stroke="#0e2833" fill="#ffdf88"/>
    <path d="M-91 0H-61" fill="none" stroke="#ff5728" stroke-width="4"/>
    ${[-55,52].map(e=>`<g transform="translate(${e} 13)">
      <ellipse rx="23" ry="12" fill="#08182d" stroke="#346071" stroke-width="2"/>
      <ellipse cy="2" rx="18" ry="6" fill="#05182c" stroke="#ddad5c" stroke-width="2"/>
      <ellipse cy="6" rx="15" ry="3" fill="url(#aqua)"/>
      <ellipse cy="8" rx="22" ry="9" fill="url(#blue)"/>
    </g>`).join(``)}
    <ellipse cx="102" cy="3" rx="64" ry="9" opacity=".65" fill="url(#blue)"/>
    ${i(83,0,10)}${i(-82,0,6)}
  </g>`}function d(){return`<g transform="translate(258 227)">
    <ellipse cy="-15" rx="264" ry="213" fill="url(#blue)" opacity=".53"/>
    <path fill="#0b2337" d="M-16 0H16V490H-16Z"/>
    <path fill="url(#metal)" d="M-11 0H11V487H-11Z"/>
    <path stroke="#cbe9bd" stroke-width="2" d="M0 23V470"/>
    ${[1,-1].map(e=>`<g transform="scale(${e} 1)">
    <path d="M21 12Q1 254 89 475L127 524H98Q-12 330 14 12Z" fill="url(#metal)" stroke="#102a3e" stroke-width="3"/>
    <path d="M33 12Q10 284 115 475L92 482Q-7 265 27 12Z" fill="url(#face)"/>
    <path d="M34 25Q12 270 116 475" fill="none" stroke="#062638" stroke-width="3"/>
    <path d="M21 12Q1 260 96 475" fill="none" stroke="#afe9d7" stroke-width="3"/>
    <path d="M14 295L56 311H14Z" fill="#10304b"/>
  </g>`).join(``)}
    <path fill="#061b31" stroke="#4a919e" stroke-width="2" d="M-55 308Q0 303 55 308V321Q0 318-55 321Z"/>
    <path fill="url(#lounge)" d="M-51 310H51V316H-51Z"/>
    <path stroke="#d2f4cd" stroke-width="2" fill="none" d="M-11 300L-36 314M11 300L36 314M-40 304Q0 299 40 304"/>
    <path stroke="#4b98a3" stroke-width="3" fill="none" d="M-9 113L-19 156L-10 204M9 113L19 156L10 204"/>
    <path fill="#d7feea" d="M-12 196L-18 204V224H-12Z"/>
    <path fill="#c4f9e1" d="M-4-59L0-141L4-59Z"/>
    <path fill="none" stroke="#fbeabd" d="M-6-69L0-127L6-69M-5-103H5"/>
    <path stroke="#b38251" d="M0-132V-58M-8-80H8M-13-67H13"/>
    <path fill="url(#gold)" d="M-10-56L-5-71H5L10-56Z"/>
    ${i(0,-141,8)}
    <path fill="url(#metal)" stroke="#052638" stroke-width="2" d="M-99-23L-38-12Q-25 5-23 52Q0 63 23 52Q25 5 38-12L99-23Z"/>
    <path fill="#132f42" d="M-83-18H83L73 1Q0 20-73 1Z"/>
    <path fill="url(#lounge)" d="M-77-14H77L72-4Q0 12-72-4Z"/>
    <path stroke="#3a6c7b" stroke-width="3" fill="none" d="M-84-6Q0 18 84-6M-29 27Q0 34 29 27"/>
    <path fill="#08253c" d="M-28 22Q0 29 28 22L24 51H-24Z"/>
    <path fill="none" stroke="#f3cd94" stroke-width="3" d="M-27 39Q0 44 27 39M-30 19Q0 27 30 19"/>
    <path d="M-12 53L-25 103L-22 114L-12 114ZM12 53L25 103L22 114L12 114Z" fill="#183a47"/>
    <path d="M-6 65H6V96H-6Z" fill="url(#face)"/>
    <path stroke="#ffeec1" stroke-width="3" d="M-68 2Q0 23 68 2" fill="none"/>
    <path fill="url(#metal)" d="M-74-45Q-44-50-36-59Q0-65 36-59Q44-50 74-45L58-31H-58Z"/>
    <path fill="#fff7c8" d="M-77-43Q0-55 77-43L45-38H-45Z"/>
    <ellipse cy="-30" rx="110" ry="13" fill="#12394a" stroke="#bfe9c2" stroke-width="2"/>
    <path fill="url(#face)" d="M-121-38Q0-55 121-38L103-27Q0 1-103-27Z"/>
    <path fill="#133544" d="M-108-37Q0-51 108-37L97-28Q0-5-97-28Z"/>
    <path d="M-88-34Q0-48 88-34L81-29Q0-11-81-29Z" fill="url(#lounge)"/>
    <path stroke="#ff852c" stroke-width="4" d="M-111-26Q0 3 111-26" fill="none"/>
    <path stroke="#ffefa6" stroke-width="1.8" d="M-99-25Q0 0 99-25" fill="none"/>
    ${i(94,-27,16)}${i(-89,-38,10)}
    <path fill="#0b243c" d="M-147 498L-59 445H58L151 500V539H-147Z"/>
    <path fill="url(#lounge)" d="M-136 499H136V519H-136Z"/>
  </g>`}function f(){return`<g transform="translate(1103 520) scale(.89 1)">
    <circle r="178" fill="url(#blue)" opacity=".59"/>
    <circle r="102" fill="#11334a" fill-opacity=".64" stroke="#0c2339" stroke-width="12"/>
    <circle r="98" fill="none" stroke="#8deada" stroke-width="3"/>
    <circle r="106" fill="none" stroke="#fff3b3" stroke-width="3"/>
    ${t(42,e=>`<g transform="rotate(${(e*360/42).toFixed(2)})">
       <path stroke="${e%3?`#8deada`:`#fff0bd`}" stroke-width="1.35" fill="none" d="M0 0V-104L-15-95"/>
       <rect x="-5" y="-111" width="10" height="7" rx="3" fill="#07334d" stroke="#abeadf"/>
    </g>`)}
    <path stroke="#10374f" stroke-width="12" d="M-42 103L0 0L42 103" fill="none"/>
    <path stroke="#ffce7e" stroke-width="3" d="M-42 103L0 0L42 103" fill="none"/>
    <circle r="13" fill="#082c46" stroke="#baffde" stroke-width="4"/>
    ${i(0,0,10)}
    <path d="M-90 103H90L58 89H-55Z" fill="#123447"/>
  </g>`}function p(){return`<g transform="translate(57 563)">
    <path fill="#081d34" stroke="#c2533a" stroke-width="2" d="M0-12H174V51H0Z"/>
    <text x="87" y="12" fill="#ffa05b" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" letter-spacing="6" font-size="24">PUBLIC</text>
    <text x="88" y="41" fill="#ff8652" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" letter-spacing="4" font-size="31">MARKET</text>
    <circle cx="216" cy="17" r="35" fill="#09203a" stroke="#ff954f" stroke-width="5"/>
    <circle cx="216" cy="17" r="30" fill="none" stroke="#ffcd76" stroke-width="4" stroke-dasharray="4 11.71"/>
    <ellipse cx="217" cy="19" rx="92" ry="83" fill="url(#honey)" opacity=".52"/>
    <path fill="none" stroke="#fff3c0" stroke-width="4" d="M208-6L216 17L214-1"/>
    <path d="M0-6H174M0 47H174M-8-39V66M165 51L12 67M143 51L41 67" stroke="#d4a05b" fill="none"/>
    <path d="M9-12V-49M1-20H18M132-12V-36M110-19H144" stroke="#091f36" stroke-width="2"/>
    <path d="M-42 67H270L399 140H-42Z" fill="#0c273e"/>
    <path stroke="#e07745" stroke-width="4" d="M-25 67H269L389 137M0 51V67M174 51V67M216 52V67"/>
    <path fill="url(#offices)" d="M-37 80H271L327 118H-37Z"/>
    <path fill="#102a41" d="M-37 92L56 101H267L294 89L381 130V148H-37Z"/>
    <path stroke="#ec8952" stroke-width="2" fill="none" d="M-37 90L56 101H267L294 89L381 130V148"/>
    <path fill="url(#lounge)" d="M-29 102H48V119H-29ZM63 110H257V128H63ZM286 113L343 132V144L286 129Z"/>
    <path fill="#091d32" d="M-40 127H62V139H-40ZM14 112H20V140H14ZM114 108H123V145H114ZM234 108H243V146H234Z"/>
  </g>
  <path fill="#061729" d="M0 737L386 727L738 774L1083 732L1440 657V900H0Z"/>
  <path stroke="#9d6052" fill="none" stroke-width="3" d="M-17 731L362 721L738 772L1100 720L1440 645"/>
  <path fill="#061729" d="M867 688L1440 575V590L859 696Z"/>
  <path d="M900 702L1440 596M881 724L1440 614" stroke="#0d273c" stroke-width="4"/>
  <path d="M864 688L1440 575" stroke="#e5bb72" stroke-width="3"/>
  <path fill="none" d="M852 728L1450 618" stroke="#061729" stroke-width="93" stroke-dasharray="5 33"/>
  <path fill="#1f4053" d="M40 740L365 732L710 773L313 756H40Z"/>
  <path fill="none" stroke="#be7750" d="M53 745L330 740L577 767M125 755L406 762M74 749L360 747"/>
  <path d="M86 682V750M89 691Q149 718 222 702Q294 720 390 691V742M219 693V765" fill="none" stroke="#081b2d" stroke-width="5"/>
  ${i(86,683,12)}${i(222,698,7)}${i(389,691,7)}
  ${m(966,706,.71,`#b9643a`)}
  ${m(1290,618,1.4,`#1c666f`)}
  ${m(1186,652,1.08,`#e55739`)}
  `}function m(e,t,n,r){return`<g transform="translate(${e} ${t})scale(${n})">
    <path fill="#071427" d="M-9-22Q-18-46 0-48Q17-46 10-22L26-14L37 63L25 91L16 146H-17L-27 102L-26 35L-42 14L-40 0L-31-2L-24 7L-19-11Z"/>
    <path stroke="#bf7c50" fill="none" stroke-width="1.8" d="M-25 68L-26 35L-42 14L-40 0M-24 7L-19-11L-9-22Q-18-46 0-48"/>
    <path stroke="#6dcac2" fill="none" stroke-width="1.2" d="M16-16L26-14L37 63M12-17L18-11L23 39"/>
    <path fill="#26475b" opacity=".6" d="M-10-16L-20-10L-8 13L17 8L20-9L10-17L0-11Z"/>
    <path fill="none" stroke="#6f98a0" opacity=".6" d="M-14 9Q16 24 22 7M-4 15L-15 80"/>
    <path stroke="#55ddd0" stroke-width="4" d="M-36-63V11"/>
    ${i(-36,-39,8)}
    <path fill="${r}" stroke="#f3af68" stroke-width="2" d="M-109-50Q-81-91-36-89Q5-92 37-50Q13-60-9-51Q-36-61-63-51Q-86-61-109-50Z"/>
    <path fill="#132338" opacity=".7" d="M-108-51Q-85-87-36-89Q-68-82-64-52Q-85-58-108-51ZM-37-89Q-2-79-9-51Q7-59 37-50Q10-84-37-89Z"/>
    <path stroke="#ffd285" stroke-width="1.8" fill="none" d="M-36-96V-89Q-57-83-64-51M-8-51Q-8-80-36-89"/>
  </g>`}function h(){let e={S:`M13 0H74L86 12V30H63V21H23V38H73L86 51V88L73 100H12L0 88V71H23V79H63V60H13L0 47V13Z`,E:`M0 0H84V21H23V39H73V60H23V79H84V100H0Z`,A:`M0 100L27 0H65L92 100H68L63 80H29L24 100ZM34 60H58L47 15H45Z`,T:`M0 0H90V21H57V100H33V21H0Z`,L:`M0 0H23V79H78V100H0Z`},t=`M6 0H39L45 6V46L39 52H1V43H35V32H6L0 26V6ZM10 9H35V23H10Z`,n=[...`SEATTLE`].map((t,n)=>`<path transform="translate(${n*103} 0)" d="${e[t]}"/>`).join(``);return`<g fill-rule="evenodd">
    <g transform="translate(369 68)">
      <g transform="translate(0 8)" fill="#9d5436" stroke="#092238" stroke-width="10" stroke-linejoin="round">${n}</g>
      <g transform="translate(0 5)" fill="#8c5535">${n}</g>
      <g fill="url(#face)" stroke="#ffe7aa" stroke-width="1.6">${n}</g>
    </g>
    <path fill="none" stroke="#d4985b" stroke-width="1.7" d="M378 201H553L570 217H585M1062 201H887L870 217H855M412 211H553L570 227H587M1028 211H887L870 227H853"/>
    <g transform="translate(601 189)" fill="url(#face)" stroke="#0b2237" stroke-width="1.6">${[`M0 0H39L45 6V23L39 29H9V43H45V52H0V26L6 20H36V9H0Z`,`M6 0H39L45 6V46L39 52H6L0 46V6ZM10 9H35V43H10Z`,t,t].map((e,t)=>`<path transform="translate(${t*64} 0)" d="${e}"/>`).join(``)}</g>
    ${i(389,68,12)}${i(967,148,8)}${i(803,189,9)}
  </g>`}function g(e,r,a){let o=t(36,t=>{let n=parseInt(e[Math.floor(t/6)],36)||0;return`M${114+t*12} 807v${n&1<<t%6?7:2}`});return`<g fill="none" stroke="url(#gold)">
    <path stroke-width="5" d="M62 27H1378L1413 62V838L1378 873H62L27 838V62Z"/>
    <path stroke-width="1.5" d="M64 36H1376L1404 64V836L1376 864H64L36 836V64Z"/>
    <path d="M69 15H1371L1386 30M69 885H1371L1386 870M15 65V835M1425 65V835" opacity=".66"/>
    <path stroke-width="4" stroke-dasharray="2 8" d="M84 22H1354M84 878H1354"/>
    <path stroke-width="1.8" d="M53 792H560L579 774H861L880 792H1387M85 802H568L588 784H852L872 802H1355"/>
  </g>
  ${t(4,e=>`<g transform="translate(${e%2?1440:0} ${e>=2?900:0}) scale(${e%2?-1:1} ${e>=2?-1:1})">
    <path fill="#101f30" stroke="#c98952" d="M32 112V69L69 32H112L94 53H78L53 78V94Z"/>
    <path stroke="#ffdb90" stroke-width="2" fill="none" d="M27 107V61L61 27H107M32 96V66L66 32H96M44 144V88L88 44H144"/>
    <path fill="url(#gold)" d="M65 65L75 64L85 54L96 48L89 62L67 69L62 89L48 96L54 85L64 75Z"/>
    <path fill="url(#gold)" d="M34 20L38 31L51 34L38 37L34 49L30 37L17 34L30 31Z"/>
  </g>`)}
  <path stroke="#e3b76e" stroke-width="3" opacity=".72" d="${o}"/>
  <path stroke="#e3b76e" stroke-width="3" opacity=".72" d="${o}" transform="translate(1440 0) scale(-1 1)"/>
  <path stroke="url(#gold)" stroke-width="2" fill="#122639" d="M611 788H829L864 818L829 849H611L576 818Z"/>
  <g text-anchor="middle" font-family="'Courier New',monospace" font-weight="bold" fill="#fbdba2">
    <text font-size="23" letter-spacing="3" x="343" y="839">${n(r)}</text>
    <text font-size="23" letter-spacing="3" x="1097" y="839">${n(a)}</text>
    <text font-size="13" letter-spacing="5" x="720" y="806">GOLD EDITION</text>
    <text font-size="28" letter-spacing="5" x="720" y="837" fill="#ffe7b5">Nº ${n(e)}</text>
  </g>
  <path fill="#ffd892" d="M594 818l7-7 7 7-7 7zM832 818l7-7 7 7-7 7zM536 823l14 7-14 7zM890 823l14 7-14 7z"/>
  ${i(607,787,9)}${i(1138,792,5)}`}function _(e,r,i){let m=2099,_=e=>(m=Math.imul(1664525,m)+0x3c6ef35f>>>0,Math.floor(m/4294967296*e)),v=t(330,()=>`M${_(1440)} ${182+_(598)}l-3 14`);return`<svg xmlns="http://www.w3.org/2000/svg" width="2160" height="1350" viewBox="0 0 1440 900">
  <title>Seattle 2099 · Midnight departure · ${n(e)}</title>
  ${a()}
  <path fill="#061728" d="M0 0H1440V900H0Z"/>
  <g clip-path="url(#plate)">
    ${o(_)}${s(_)}${c(_)}
    ${l(_)}${f()}${u()}${d()}${p()}
    <path stroke="#acf5ec" stroke-width="1.15" stroke-opacity=".23" d="${v}"/>
    ${h()}
    <path opacity=".15" fill="url(#screen)" d="M0 0H1440V790H0Z"/>
  </g>
  ${g(e,r,i)}
  </svg>`}e((()=>{}))();export{_ as souvenirPrint};