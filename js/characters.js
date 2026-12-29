// ตัวละครทั้งหมดอยู่ไฟล์นี้ไฟล์เดียว เพิ่มใน PETS แล้วจะขึ้นในหน้าเลือกเอง ตัวแรกสุดคือตัวเริ่มต้นของคนใหม่
//
// แบบวาด:   n ชื่อ, a สีตัว, w สีพุง, in สีในหู, ear ทรงหู (tri / round / long / flop), phones: 1 = ใส่หูฟัง (ไม่ใส่ = ติดโบ)
// แบบใช้รูป: n ชื่อ, image ที่อยู่ไฟล์ PNG พื้นใส
const PETS = {
  shiba: { n: 'ชิบะ', phones: 1, a: '#f3a34c', w: '#fff6e8', ear: 'tri', in: '#ffd9b0' },
  cat: { n: 'แมว', a: '#fbeedd', w: '#fffaf3', ear: 'tri', in: '#ffb9b9' },
  rabbit: { n: 'กระต่าย', a: '#ffffff', w: '#ffeef2', ear: 'long', in: '#ffb7c8' },
  bear: { n: 'หมี', a: '#bd8558', w: '#f3dcc0', ear: 'round', in: '#f3dcc0' },
  pup: { n: 'หมาหูตก', a: '#fff1dc', w: '#ffffff', ear: 'flop', in: '#8f5b3b' },
  // ตัวอย่างตัวละครที่ใช้รูปของตัวเอง: วางไฟล์ในโฟลเดอร์ images แล้วเอาเครื่องหมาย // หน้าบรรทัดล่างออก
  // mali: { n: 'มะลิ', image: 'images/mali.png' },
};

// คืนค่าเป็น SVG ในกรอบกว้าง 400 เท้าอยู่ที่ y = 270
// f = ความกว้างตัว 0.68 ถึง 1.5 เปลี่ยนตามน้ำหนัก
// o = { mood: happy / tired / full / hungry, lift: ยกดัมเบล, spoon: ถือช้อน, still: ไม่ขยับ }
function drawPet(pet, f = 1, o = {}) {
  if (PETS[pet].image)
    return `<g class="${o.still ? '' : 'bob'}"><image href="${PETS[pet].image}" x="90" y="44" width="220" height="226" preserveAspectRatio="xMidYMax meet"/></g>`;
  const c = PETS[pet],
    k = '#3b2a22',
    b = 45 * f,
    h = 57 * (1 + (f - 1) * 0.28),
    R = 200 + b * 0.92,
    L = 200 - b * 0.92,
    S = `stroke="${k}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const arm = d =>
    `<path d="${d}" fill="none" stroke="${k}" stroke-width="24" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.a}" stroke-width="14" stroke-linecap="round"/>`;
  const db = x =>
    `<g fill="#ff6b4a" ${S}><path d="M${x - 14} 160h28" stroke-width="8"/><rect x="${x - 26}" y="146" width="13" height="28" rx="5"/><rect x="${x + 13}" y="146" width="13" height="28" rx="5"/></g>`;
  const two = g => g + `<g transform="matrix(-1 0 0 1 400 0)">${g}</g>`,
    hx = h - 57;
  const ear = {
    tri: two(
      `<path d="M${152 - hx} 128L${150 - hx} 82Q${152 - hx} 76 ${158 - hx} 80L${190 - hx} 104Z" fill="${c.a}" ${S}/><path d="M${159 - hx} 112L${158 - hx} 92L${174 - hx} 104Z" fill="${c.in}"/>`,
    ),
    round: two(
      `<circle cx="${158 - hx}" cy="102" r="17" fill="${c.a}" ${S}/><circle cx="${159 - hx}" cy="103" r="8" fill="${c.in}"/>`,
    ),
    long: two(
      `<path d="M${166 - hx} 108C${152 - hx} 78 ${154 - hx} 42 ${168 - hx} 42S${190 - hx} 76 ${188 - hx} 104Z" fill="${c.a}" ${S}/><path d="M${171 - hx} 98C${163 - hx} 76 ${163 - hx} 54 ${169 - hx} 54S${180 - hx} 78 ${180 - hx} 98Z" fill="${c.in}"/>`,
    ),
    flop: '',
  }[c.ear];
  const flop =
    c.ear === 'flop'
      ? two(
          `<path d="M${172 - hx} 100C${150 - hx} 90 ${130 - hx} 104 ${130 - hx} 136S${142 - hx} 164 ${152 - hx} 156S${156 - hx} 118 ${172 - hx} 100Z" fill="${c.in}" ${S}/>`,
        )
      : '';
  const mark =
    {
      shiba: `<path d="M200 184C${166 - hx} 184 ${152 - hx} 168 ${158 - hx} 152C${168 - hx} 140 188 150 200 144C212 150 ${232 + hx} 140 ${242 + hx} 152C${248 + hx} 168 ${234 + hx} 184 200 184Z" fill="${c.w}"/><ellipse cx="181" cy="127" rx="6" ry="4" fill="${c.w}"/><ellipse cx="219" cy="127" rx="6" ry="4" fill="${c.w}"/>`,
      cat: '<path d="M190 98v13M200 96v17M210 98v13" stroke="#c8925f" stroke-width="6" stroke-linecap="round"/>',
      bear: `<ellipse cx="200" cy="160" rx="22" ry="16" fill="${c.w}"/>`,
      pup: '<ellipse cx="219" cy="141" rx="15" ry="17" fill="#d9a878"/>',
      rabbit: '',
    }[pet] || '';
  const tail =
    {
      shiba: `<path d="M${R - 6} 236C${R + 34} 238 ${R + 36} 200 ${R + 14} 204C${R + 4} 208 ${R + 14} 220 ${R + 20} 214" fill="${c.a}" ${S}/>`,
      cat: `<path d="M${R - 4} 244C${R + 30} 246 ${R + 18} 212 ${R + 32} 204" fill="none" stroke="${k}" stroke-width="18" stroke-linecap="round"/><path d="M${R - 4} 244C${R + 30} 246 ${R + 18} 212 ${R + 32} 204" fill="none" stroke="#e5bd92" stroke-width="8" stroke-linecap="round"/>`,
      rabbit: `<circle cx="${R + 5}" cy="240" r="12" fill="${c.a}" ${S}/>`,
      bear: `<circle cx="${R + 3}" cy="240" r="10" fill="${c.a}" ${S}/>`,
      pup: `<path d="M${R - 4} 240Q${R + 20} 240 ${R + 24} 216" fill="none" ${S} stroke-width="14"/>`,
    }[pet] || '';
  const eye =
    o.mood === 'tired'
      ? '<path d="M173 143q7 6 14 0M213 143q7 6 14 0"/>'
      : o.mood === 'full'
        ? '<path d="M173 144q7-9 14 0M213 144q7-9 14 0"/>'
        : `<g fill="${k}" stroke="none"><ellipse cx="180" cy="142" rx="5" ry="6"/><ellipse cx="220" cy="142" rx="5" ry="6"/></g><g fill="#fff" stroke="none"><circle cx="182" cy="139" r="1.800"/><circle cx="222" cy="139" r="1.800"/></g>`;
  const mo =
    o.mood === 'tired'
      ? '<path d="M193 166q7-6 14 0"/>'
      : o.mood === 'hungry'
        ? '<ellipse cx="200" cy="166" rx="6" ry="7" fill="#e8606a"/>'
        : '<path d="M190 160q5 7 10 0q5 7 10 0"/>';
  const acc = c.phones
    ? `<path d="M${200 - h - 2} 134C${196 - h} 74 ${204 + h} 74 ${202 + h} 134" fill="none" stroke="${k}" stroke-width="14"/><path d="M${200 - h - 2} 134C${196 - h} 74 ${204 + h} 74 ${202 + h} 134" fill="none" stroke="#7a5cf0" stroke-width="6"/><rect x="${200 - h - 13}" y="124" width="20" height="36" rx="10" fill="#7a5cf0" ${S}/><rect x="${193 + h}" y="124" width="20" height="36" rx="10" fill="#7a5cf0" ${S}/>`
    : `<g ${S} stroke-width="4" fill="#ffd84d"><path d="M200 100c-16-14-30-10-28 2s16 12 28-2zM200 100c16-14 30-10 28 2s-16 12-28-2z"/><circle cx="200" cy="101" r="5" fill="#ff8fab"/></g>`;
  return `<ellipse cx="200" cy="270" rx="${b + 24}" ry="9" fill="#0003"/><g class="${o.still ? '' : 'bob'}">${tail}<path d="M${200 - b * 0.72} 238v18q0 10 10 10h${b * 0.28}q8 0 8-10v-12h${Math.max(2, b * 1.44 - b * 0.56 - 36)}v12q0 10 8 10h${b * 0.28}q10 0 10-10v-18z" fill="${c.a}" ${S}/>
<path d="M${200 - b * 0.7} 172C${200 - b * 1.18} 196 ${200 - b * 1.24} 254 ${200 - b * 0.72} 254H${200 + b * 0.72}C${200 + b * 1.24} 254 ${200 + b * 1.18} 196 ${200 + b * 0.7} 172Z" fill="${c.a}" ${S}/><ellipse cx="200" cy="222" rx="${b * 0.6}" ry="26" fill="${c.w}"/>
${o.lift ? arm(`M${L + 4} 204Q${L - 30} 200 ${L - 34} 172`) + arm(`M${R - 4} 204Q${R + 30} 200 ${R + 34} 172`) : arm(`M${L + 4} 200Q${L - 10} 208 ${L - 8} 220`) + (o.spoon ? arm(`M${R - 4} 204Q${R + 36} 204 ${R + 42} 184`) : arm(`M${R - 4} 200Q${R + 10} 208 ${R + 8} 220`))}
${ear}<path d="M200 94C${200 + h * 0.95} 94 ${200 + h * 1.06} 126 ${200 + h} 150C${200 + h * 0.9} 180 ${200 + h * 0.5} 186 200 186S${200 - h * 0.9} 180 ${200 - h} 150C${200 - h * 1.06} 126 ${200 - h * 0.95} 94 200 94Z" fill="${c.a}" ${S}/>${mark}${flop}
<g fill="#ff8f86" opacity=".75"><ellipse cx="166" cy="158" rx="8" ry="5"/><ellipse cx="234" cy="158" rx="8" ry="5"/></g>${pet === 'cat' ? `<path d="M${150 - hx} 152l-14-3M${150 - hx} 161l-14 3M${250 + hx} 152l14-3M${250 + hx} 161l14 3" ${S} stroke-width="3"/>` : ''}
<g fill="none" stroke="${k}" stroke-width="4" stroke-linecap="round">${eye}${mo}</g><ellipse cx="200" cy="155" rx="5" ry="3.500" fill="${k}"/>${acc}
${o.lift ? db(L - 34) + db(R + 34) : o.spoon ? `<path d="M${R + 42} 188V152" ${S} stroke-width="8"/><ellipse cx="${R + 42}" cy="140" rx="11" ry="15" fill="#ffd84d" ${S}/>` : ''}</g>`;
}
