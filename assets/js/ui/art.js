/* =====================================================================
   ui/art.js — the line illustrations used until real images are added.
   Each skill has one scene drawn from that skill's own tools:
     web          a browser window with a page layout
     graphic      shapes and a pen-tool curve with anchor handles
     video        a preview frame and an editing timeline
     marketing    a funnel and a growth chart
     real-estate  a block of buildings and a key
   They are plain SVG strokes (no fills, no gradients). Colours come from
   the CSS tokens, so changing the palette in style.css recolours them.
   ===================================================================== */
(function (KA) {
  "use strict";
  const { esc } = KA;

  // Strokes only, plus flat "paper" fills (class f) so shapes can overlap and hide the lines behind them.
  // "a" and "b" are the two accent strokes; "dash" is a construction guide.
  const SCENES = {
    web: `
      <path class="dash" d="M40 40h320M40 366h320M40 40v326M360 40v326"/>
      <rect class="f" x="52" y="68" width="262" height="204" rx="10"/>
      <path d="M52 100h262"/>
      <circle cx="70" cy="84" r="4"/><circle cx="85" cy="84" r="4"/><circle cx="100" cy="84" r="4"/>
      <rect x="124" y="76" width="124" height="16" rx="8"/>
      <path d="M268 84h30"/>
      <rect x="70" y="118" width="226" height="86" rx="4"/>
      <path d="M70 204l56-50 40 34 30-22 100 38"/>
      <circle class="a" cx="252" cy="148" r="12"/>
      <path d="M70 224h110M70 238h84"/>
      <rect class="a" x="70" y="250" width="64" height="12" rx="6"/>
      <path d="M200 224h96M200 238h74M200 252h88"/>
      <rect class="f" x="244" y="156" width="104" height="204" rx="16"/>
      <path d="M284 168h24"/>
      <rect x="256" y="184" width="80" height="58" rx="4"/>
      <path d="M256 242l24-24 18 14 14-10 24 20"/>
      <path d="M256 258h80M256 270h56"/>
      <rect class="b" x="256" y="284" width="80" height="20" rx="10"/>
      <path d="M256 322h80M256 334h48"/>
      <path class="b" d="M180 292l0 54 14-12 10 24 10-5-10-23 19-2z"/>
      <path class="a" d="M70 340l-14 14 14 14M104 340l14 14-14 14M94 336l-18 36"/>`,

    graphic: `
      <path class="dash" d="M200 36v328M36 200h328"/>
      <path d="M52 76v-24h24M324 52h24v24M348 324v24h-24M76 348H52v-24"/>
      <circle class="f" cx="158" cy="168" r="82"/>
      <rect class="f" x="188" y="120" width="132" height="132" rx="6" transform="rotate(14 254 186)"/>
      <path class="f" d="M92 316l62-94 62 94z"/>
      <path class="dash" d="M158 86v164"/>
      <path class="a" d="M60 330C112 150 232 400 336 124"/>
      <path class="dash" d="M60 330l24-56M336 124l-30 58"/>
      <rect class="a" x="55" y="325" width="10" height="10"/>
      <rect class="a" x="331" y="119" width="10" height="10"/>
      <circle class="b" cx="84" cy="274" r="4.5"/><circle class="b" cx="306" cy="182" r="4.5"/>
      <path class="b" d="M336 124l18-46 14 6z"/>
      <circle cx="138" cy="372" r="10"/><circle class="a" cx="170" cy="372" r="10"/><circle class="b" cx="202" cy="372" r="10"/>
      <path d="M236 372h110M236 366v12M262 368v8M288 366v12M314 368v8M340 366v12"/>`,

    video: `
      <rect class="f" x="52" y="48" width="296" height="166" rx="8"/>
      <path class="dash" d="M151 48v166M250 48v166M52 103v0M52 103h296M52 159h296"/>
      <circle cx="200" cy="131" r="30"/>
      <path class="a" d="M191 114v34l30-17z"/>
      <path d="M68 66h18M68 66v18M332 66h-18M332 66v18M68 196h18M68 196v-18M332 196h-18M332 196v-18"/>
      <path d="M52 232h296"/>
      <path d="M52 232v7M82 232v7M112 232v7M142 232v7M172 232v7M202 232v7M232 232v7M262 232v7M292 232v7M322 232v7M348 232v7"/>
      <rect x="60" y="250" width="86" height="28" rx="4"/><rect x="152" y="250" width="124" height="28" rx="4"/><rect x="282" y="250" width="58" height="28" rx="4"/>
      <rect class="b" x="88" y="284" width="140" height="28" rx="4"/><rect x="234" y="284" width="82" height="28" rx="4"/>
      <rect x="60" y="318" width="256" height="28" rx="4"/>
      <path d="M72 332v0M78 328v8M84 324v16M90 329v6M96 322v20M102 328v8M108 326v12M114 331v2M120 322v20M126 327v10M132 330v4M138 324v16M144 328v8M150 332v0M156 326v12M162 321v22M168 328v8M174 331v2M180 325v14M186 329v6M192 322v20M198 327v10M204 331v2M210 324v16M216 329v6M222 326v12M228 331v2M234 322v20M240 328v8M246 325v14M252 330v4M258 323v18M264 328v8M270 331v2M276 326v12M282 322v20M288 329v6M294 325v14M300 331v2M306 327v10"/>
      <path class="a" d="M178 240v116"/>
      <path class="a" d="M170 238h16l-8 12z"/>`,

    marketing: `
      <ellipse class="f" cx="124" cy="82" rx="84" ry="20"/>
      <path class="f" d="M40 82l64 124v52l40 22v-74l60-124"/>
      <path d="M52 112a84 20 0 0 0 144 0M70 146a62 15 0 0 0 108 0M96 182a30 8 0 0 0 56 0"/>
      <circle cx="70" cy="42" r="5"/><circle cx="108" cy="30" r="5"/><circle cx="148" cy="38" r="5"/><circle class="a" cx="124" cy="56" r="5"/>
      <path class="dash" d="M124 280v28"/>
      <circle class="a" cx="124" cy="330" r="12"/><path class="a" d="M118 330l4 5 8-10"/>
      <path d="M232 52v230h128"/>
      <path class="dash" d="M232 108h128M232 164h128M232 220h128"/>
      <rect x="248" y="226" width="20" height="56"/><rect x="280" y="198" width="20" height="84"/><rect x="312" y="164" width="20" height="118"/><rect x="344" y="120" width="16" height="162"/>
      <path class="a" d="M240 244l42-30 32-34 44-62"/>
      <circle class="b" cx="282" cy="214" r="4.5"/><circle class="b" cx="314" cy="180" r="4.5"/><circle class="b" cx="358" cy="118" r="4.5"/>
      <g transform="translate(0 326)">
        <circle cx="244" cy="0" r="9"/><path d="M228 28v-8a16 12 0 0 1 32 0v8z"/>
        <circle cx="284" cy="0" r="9"/><path d="M268 28v-8a16 12 0 0 1 32 0v8z"/>
        <circle class="a" cx="324" cy="0" r="9"/><path class="a" d="M308 28v-8a16 12 0 0 1 32 0v8z"/>
      </g>`,

    "real-estate": `
      <path class="dash" d="M30 330h340"/>
      <rect class="f" x="116" y="76" width="104" height="254" rx="2"/>
      <path d="M116 100h104M116 76v-12h104v12"/>
      <path d="M134 120h18M170 120h18M134 154h18M170 154h18M134 188h18M170 188h18M134 222h18M170 222h18M134 256h18M170 256h18"/>
      <rect class="a" x="170" y="150" width="18" height="12"/>
      <path d="M152 330v-34h32v34"/>
      <rect class="f" x="220" y="154" width="96" height="176" rx="2"/>
      <path d="M238 176h18M278 176h18M238 212h18M278 212h18M238 248h18M278 248h18M238 284h18M278 284h18"/>
      <path class="f" d="M40 262l52-48 52 48z"/>
      <rect class="f" x="52" y="262" width="80" height="68"/>
      <rect x="64" y="276" width="20" height="18"/><rect x="96" y="294" width="22" height="36"/>
      <path d="M104 214v-22h14v34"/>
      <circle class="f" cx="344" cy="296" r="22"/><path d="M344 318v12"/>
      <path d="M326 330h36"/>
      <rect x="262" y="44" width="104" height="72" rx="3"/>
      <path d="M262 76h40M302 44v24M302 88v28M334 44v32h32M302 76v0"/>
      <path class="a" d="M302 68a12 12 0 0 1 0 20"/>
      <path class="dash" d="M262 98h20"/>
      <circle class="b" cx="76" cy="84" r="16"/>
      <path class="b" d="M92 84h54M126 84v14M138 84v10"/>
      <path d="M52 348h296"/>
      <path d="M52 348v-6M352 348v-6" />`,
  };


  /* ── poster covers ─────────────────────────────────────────────────
     Bold flat artwork used on a card until the project has a real image.
     No text on them. Colours come from four palettes (the seed picks one),
     defined in style.css as .pal-0 … .pal-3. */
  const POSTERS = {
    "real-estate": `
      <circle class="pb" cx="310" cy="96" r="44"/>
      <rect class="pk" x="36" y="168" width="96" height="196"/>
      <rect class="pk" x="148" y="98" width="116" height="266"/>
      <rect class="pa" x="280" y="196" width="84" height="168"/>
      <g class="pw"><rect x="54" y="188" width="24" height="18"/><rect x="92" y="188" width="24" height="18"/><rect x="54" y="222" width="24" height="18"/><rect x="92" y="222" width="24" height="18"/><rect x="54" y="256" width="24" height="18"/><rect x="92" y="256" width="24" height="18"/>
        <rect x="166" y="120" width="24" height="20"/><rect x="206" y="120" width="24" height="20"/><rect x="166" y="158" width="24" height="20"/><rect x="206" y="158" width="24" height="20"/><rect x="166" y="196" width="24" height="20"/><rect x="206" y="196" width="24" height="20"/><rect x="166" y="234" width="24" height="20"/><rect x="206" y="234" width="24" height="20"/>
        <rect x="296" y="216" width="22" height="18"/><rect x="330" y="216" width="22" height="18"/><rect x="296" y="252" width="22" height="18"/><rect x="330" y="252" width="22" height="18"/></g>
      <rect class="pk" x="18" y="362" width="364" height="12"/>
      <g transform="translate(120 318) rotate(-24)"><rect class="pb sk" x="26" y="-8" width="150" height="16" rx="3"/><rect class="pb sk" x="130" y="8" width="16" height="26"/><rect class="pb sk" x="156" y="8" width="16" height="18"/><circle class="pb sk" r="32"/><circle class="bgf" r="11"/></g>`,

    video: `
      <rect class="pk" x="36" y="56" width="328" height="196" rx="18"/>
      <circle class="pa" cx="200" cy="154" r="52"/>
      <path class="pk" d="M186 128v52l44-26z"/>
      <path class="pb" d="M56 76h26v8H64v18h-8zM344 76h-26v8h18v18h8zM56 232h26v-8H64v-18h-8zM344 232h-26v-8h18v-18h8z"/>
      <path class="sk" d="M36 288h328"/>
      <path class="sk" d="M36 288v10M78 288v10M120 288v10M162 288v10M204 288v10M246 288v10M288 288v10M330 288v10M364 288v10"/>
      <rect class="pk" x="36" y="312" width="112" height="28" rx="6"/><rect class="pa" x="156" y="312" width="94" height="28" rx="6"/><rect class="pk" x="258" y="312" width="106" height="28" rx="6"/>
      <rect class="pb sk" x="36" y="348" width="170" height="28" rx="6"/><rect class="pk" x="214" y="348" width="76" height="28" rx="6"/>
      <rect class="pb sk" x="170" y="276" width="9" height="110" rx="4"/>`,

    web: `
      <rect class="pb sk" x="36" y="56" width="328" height="288" rx="16"/>
      <path class="pk" d="M36 100v-28a16 16 0 0 1 16-16h296a16 16 0 0 1 16 16v28z"/>
      <circle class="pa" cx="60" cy="78" r="7"/><circle class="pb" cx="82" cy="78" r="7"/><circle class="bgf" cx="104" cy="78" r="7"/>
      <rect class="pa" x="56" y="120" width="178" height="116" rx="10"/>
      <circle class="pk" cx="196" cy="156" r="22"/>
      <path class="pk" d="M56 236l54-52 38 30 28-22 58 44z"/>
      <rect class="pk" x="250" y="120" width="94" height="52" rx="10"/><rect class="pa" x="250" y="184" width="94" height="52" rx="10"/>
      <rect class="pk" x="56" y="254" width="120" height="12" rx="6"/><rect class="pk" x="56" y="278" width="80" height="12" rx="6"/>
      <rect class="pk" x="196" y="254" width="148" height="12" rx="6"/><rect class="pk" x="196" y="278" width="110" height="12" rx="6"/>
      <rect class="pa sk" x="56" y="306" width="92" height="20" rx="10"/>
      <path class="pk sk2" d="M276 262l0 78 20-18 14 32 14-7-14-31 27-2z"/>`,

    marketing: `
      <circle class="pk" cx="168" cy="204" r="134"/><circle class="pb" cx="168" cy="204" r="102"/><circle class="pk" cx="168" cy="204" r="72"/><circle class="pa" cx="168" cy="204" r="42"/><circle class="pk" cx="168" cy="204" r="13"/>
      <path class="sk8" d="M338 52L176 196"/>
      <path class="pk" d="M338 52l-4 34-10-10-34 4 18-16z"/>
      <rect class="pa sk" x="262" y="292" width="36" height="72" rx="4"/><rect class="pk" x="306" y="256" width="36" height="108" rx="4"/><rect class="pb sk" x="350" y="214" width="32" height="150" rx="4"/>
      <circle class="pk" cx="60" cy="52" r="8"/><circle class="pa" cx="92" cy="40" r="8"/><circle class="pk" cx="124" cy="52" r="8"/>`,

    graphic: `
      <circle class="pa" cx="150" cy="170" r="104"/>
      <rect class="pk" x="188" y="132" width="156" height="156" rx="10" transform="rotate(14 266 210)"/>
      <path class="pb sk" d="M70 346l76-124 76 124z"/>
      <path class="sk8" d="M52 322C120 140 240 360 350 96"/>
      <rect class="pb sk" x="44" y="314" width="16" height="16"/><rect class="pb sk" x="342" y="88" width="16" height="16"/>`,
  };

  /** a poster cover as inline SVG; seed picks the palette */
  function poster(key, seed = 0) {
    const body = POSTERS[key] || POSTERS.graphic;
    return `<svg class="poster pal-${Math.abs(seed) % 4}" viewBox="0 0 400 400" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice"><rect class="bgf" width="400" height="400"/>${body}</svg>`;
  }

  /** one scene as an inline SVG. seed swaps the two accent colours, so repeated cards differ */
  function scene(key, seed = 0) {
    const body = SCENES[key] || SCENES.web;
    return `<svg class="art${seed % 2 ? " swap" : ""}" viewBox="0 0 400 400" role="img" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet"><g>${body}</g></svg>`;
  }

  /** all skills side by side (the home hero), each with its name */
  function strip() {
    return KA.KEYS.map((k, n) => `<figure class="p-scene">${scene(k, n)}<figcaption>${esc(KA.L(KA.skill(k).title))}</figcaption></figure>`).join("");
  }

  KA.art = { scene, strip, poster };
})(window.KA);
