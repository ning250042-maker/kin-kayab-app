// หน้าจอทั้งหมดของแอป: หน้าแรก มื้อ ตาราง ขยับ ไฟ กราฟ และหน้าข้อมูล
{
  const $ = i => document.getElementById(i),
    esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
    num = v => {
      const n = parseFloat(String(v ?? '').replace(/,/g, ''));
      return isFinite(n) ? n : 0;
    },
    fm = n => Math.round(n).toLocaleString('en-US');
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'),
    dt = s => {
      const [a, b, c] = s.split('-').map(Number);
      return new Date(a, b - 1, c);
    },
    add = (s, n) => {
      const d = dt(s);
      d.setDate(d.getDate() + n);
      return iso(d);
    },
    today = () => iso(new Date());
  const DW = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'],
    MO = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
    short = s => {
      const d = dt(s);
      return d.getDate() + ' ' + MO[d.getMonth()];
    };
  const sum = (a, k) => a.reduce((t, x) => t + num(x[k]), 0),
    avg = a => a.reduce((t, x) => t + x, 0) / a.length;
  const TABS = [
      ['home', 'หน้าแรก'],
      ['food', 'มื้อ'],
      ['ref', 'ตาราง'],
      ['+', ''],
      ['move', 'ขยับ'],
      ['fire', 'ไฟ'],
      ['past', 'กราฟ'],
    ],
    MAC = ['kcal', 'pro', 'carb', 'fat', 'sug'],
    ML = { kcal: 'kcal', pro: 'โปรตีน ก.', carb: 'คาร์บ ก.', fat: 'ไขมัน ก.', sug: 'น้ำตาล ก.' };
  // lo/hi = จำนวนครั้ง, u = หน่วย, v = YouTube id
  const EX = {
    squat: { n: 'สควอต', c: 'ยืนกว้างเท่าไหล่ ดันก้นไปหลังเหมือนนั่งเก้าอี้ เข่าชี้ทางเดียวกับปลายเท้า', lo: 8, hi: 16, v: 'P-yaD24bUE8' },
    push: { n: 'วิดพื้นมือบนโต๊ะ', c: 'ใช้โต๊ะหรือเคาน์เตอร์ที่มั่นคง ลำตัวตรงเป็นแผ่นเดียว ยิ่งโต๊ะสูงยิ่งง่าย', lo: 6, hi: 14, v: 'Me9bHFAxnCs' },
    bridge: { n: 'ยกสะโพก', c: 'นอนหงายชันเข่า บีบก้นยกสะโพก ค้าง 1 วินาที อย่าแอ่นหลัง', lo: 10, hi: 20, v: 'PhTDzR0TpZs' },
    bug: { n: 'เดดบั๊ก', c: 'นอนหงาย กดหลังล่างติดพื้น ยืดแขนกับขาคนละข้างช้า ๆ', lo: 6, hi: 12, u: 'ครั้งต่อข้าง', v: 'GbSC02oU3To' },
    lunge: { n: 'ก้าวถอยย่อเข่า', c: 'ก้าวถอยหลังแล้วย่อลงตรง ๆ จับกำแพงช่วยทรงตัวได้', lo: 6, hi: 12, u: 'ครั้งต่อข้าง', v: 'xrPteyQLGAo' },
    bird: { n: 'เบิร์ดด็อก', c: 'คุกเข่าสี่ขา ยืดแขนกับขาคนละข้าง สะโพกไม่บิด', lo: 6, hi: 12, u: 'ครั้งต่อข้าง', v: 'xEDnlOxeJH4' },
    plank: {
      n: 'แพลงก์ศอก',
      c: 'ศอกใต้ไหล่ เกร็งท้องกับก้น หลังล่างไม่แอ่น เหนื่อยแล้ววางเข่าได้',
      lo: 15,
      hi: 45,
      st: 5,
      u: 'วินาที',
      v: 'mwlp75MS6Rg',
    },
    goblet: {
      n: 'สควอตถือดัมเบล',
      c: 'ถือดัมเบลชิดอก ย่อลงช้า ๆ ดันพื้นขึ้น',
      lo: 8,
      hi: 12,
      m: 'Dumbbell (โซนดัมเบล)',
      kg: 1,
      v: 'gCESNsDsbqk',
    },
    lat: {
      n: 'ดึงบาร์ลงหน้าอก',
      c: 'ดึงศอกลงหาสีข้าง ไม่เหวี่ยงตัว ปล่อยขึ้นช้า ๆ',
      lo: 8,
      hi: 12,
      m: 'Lat Pulldown (มัลติสเตชัน)',
      alt: 1,
      kg: 1,
      v: 'JGeRYIZdojU',
    },
    bench: {
      n: 'ดันดัมเบลนอน',
      c: 'เก็บสะบักติดเบาะ ศอกเฉียงราว 45 องศา',
      lo: 8,
      hi: 12,
      m: 'Flat Bench + Dumbbell',
      kg: 1,
      v: 'O7ECGhZj_Hc',
    },
    rdl: {
      n: 'ก้มสะโพกถือดัมเบล',
      c: 'ดันก้นไปหลัง หลังตรง ดัมเบลชิดขา รู้สึกตึงหลังขาแล้วยืนขึ้น',
      lo: 8,
      hi: 12,
      m: 'Dumbbell (โซนดัมเบล)',
      kg: 1,
      v: '5WxMW-Fu5KU',
    },
    ohp: {
      n: 'ดันดัมเบลเหนือหัว',
      c: 'นั่งหลังพิง เกร็งท้อง ดันขึ้นตรง ๆ ไม่แอ่นหลัง ลดลงช้า ๆ ถึงระดับหู',
      lo: 8,
      hi: 12,
      m: 'Dumbbell + ม้านั่ง',
      kg: 1,
      v: 'poD_-zaG9hk',
    },
    lr: {
      n: 'กางแขนข้างลำตัว',
      c: 'ศอกงอนิดเดียว กางออกข้างถึงระดับไหล่แล้วลดช้า ๆ ห้ามเหวี่ยงหรือยักไหล่ ท่านี้ทำให้ไหล่ดูกว้างที่สุด ใช้น้ำหนักเบา',
      lo: 10,
      hi: 15,
      m: 'Dumbbell (โซนดัมเบล)',
      kg: 1,
      v: 'PzsMitRdI_8',
    },
    pike: {
      n: 'วิดพื้นยกสะโพก',
      c: 'ยกสะโพกสูงเป็นตัววีคว่ำ งอศอกให้หัวลงใกล้พื้นช้า ๆ ลงแค่ที่คุมไหว ถ้าหนักไปให้งอเข่า',
      lo: 4,
      hi: 10,
      v: 'XckEEwa1BPI',
    },
    yr: {
      n: 'นอนคว่ำยกแขนตัววาย',
      c: 'นอนคว่ำ แขนเหยียดเฉียงเหนือหัว หัวแม่มือชี้ฟ้า บีบสะบักยกแขนขึ้น ค้าง 1 วินาที',
      lo: 8,
      hi: 15,
      v: 'YpE7HmoJ2wY',
    },
    row: {
      n: 'ดึงสายเคเบิลนั่ง',
      c: 'อกตั้ง ดึงศอกไปหลัง บีบสะบัก',
      lo: 8,
      hi: 12,
      m: 'Seated Cable Row (มัลติสเตชัน)',
      alt: 1,
      kg: 1,
      v: 'vwHG9Jfu4sw',
    },
  };
  // people.bf = 'up' เน้นท่อนบน ไหล่กว้าง: บน 2 ขา 1 ต่อสัปดาห์ และวันทั้งตัวมีท่าไหล่กับหลัง
  const isUp = () => P()?.bf === 'up',
    FULLG = ['goblet', 'rdl', 'lat', 'ohp', 'lr'];
  const FOC = {
    leg: { n: 'ขาและก้น', sh: 'ขา', h: ['squat', 'lunge', 'bridge', 'bug'], g: ['goblet', 'rdl', 'lunge', 'plank'] },
    up: { n: 'ท่อนบน', sh: 'บน', h: ['push', 'pike', 'yr', 'plank'], g: ['ohp', 'lat', 'lr', 'row', 'bench'] },
    full: { n: 'ทั้งตัว', sh: 'ทั้งตัว', h: ['squat', 'push', 'bridge', 'plank'], g: ['goblet', 'lat', 'bench', 'rdl', 'row'] },
  };
  // แผน 3 เดือน: ถึงสัปดาห์ที่, จำนวนรอบ, นาทีเดินในวันพักถ้าอยากเดิน
  const PH = [
    [2, 2, 10, 'ให้ติดนิสัย ทำเบา ๆ ให้ครบวัน'],
    [4, 3, 10, 'เริ่มชินแล้ว เพิ่มรอบ'],
    [8, 3, 20, 'ท่าเดิม จำนวนครั้งค่อย ๆ เพิ่มเอง'],
    [12, 3, 30, 'ฟิตเนสเพิ่มน้ำหนักทีละขั้น'],
  ];
  // MET จาก Compendium 2024: ท่าใช้น้ำหนักตัว 3.0, แกนกลาง 2.8, ยกน้ำหนักหลายท่า 3.5, เดินปกติ 3.8 · kcal = MET x กก. x ชั่วโมง (นับเวลาพักระหว่างเซ็ตด้วย)
  const metOf = k => (EX[k].kg ? 3.5 : /plank|bug|bird|yr/.test(k) ? 2.8 : 3),
    WALK = 3.8,
    isF = k => /^(leg|up|full)-[hg]$/.test(k);
  const wdOf = () => {
      const a = P()?.wd;
      return Array.isArray(a) && a.length ? a : [1, 3, 5];
    },
    monOf = d => add(d, -((dt(d).getDay() + 6) % 7)),
    wdSort = a => [...a].sort((x, y) => ((x + 6) % 7) - ((y + 6) % 7)),
    focB = d => {
      const i = wdSort(wdOf()).indexOf(dt(d).getDay());
      return i < 0 ? '' : (isUp() ? ['up', 'leg', 'up'] : ['leg', 'up', 'full'])[i % 3];
    };
  // แผนเป็นตัวหลักตัวเดียว: people.fx = {วัน: leg/up/full หรือ x (พัก)} คือวันที่คนใช้เปลี่ยนส่วนเอง ทับแผนที่จัดให้
  const focAt = d => {
      const x = P()?.fx?.[d];
      return x === 'x' ? '' : FOC[x] ? x : focB(d);
    },
    wk7 = d => [...Array(7)].map((_, i) => add(monOf(d), i)),
    fxNo = a => ({ fx: { ...P()?.fx, ...Object.fromEntries(a.map(d => [d, null])) } }),
    fxFrom = d => fxNo(Object.keys(P()?.fx || {}).filter(x => x >= d));
  // ลู่วิ่ง: ชื่อ, กม./ชม., MET
  const TM = {
    slow: ['เดินสบาย', '4.5', 3.5],
    fast: ['เดินเร็ว', '6', 4.8],
    mix: ['สลับเดินกับวิ่ง', '6 และ 7.5', 6],
    jog: ['วิ่งเหยาะ', '7', 7.8],
    run: ['วิ่ง', '8', 8.5],
  };
  // จักรยานอยู่กับที่: ชื่อ, วัตต์บนจอ, MET (Compendium 2024 รหัส 01214 01216 01220)
  const BK = { b1: ['ปั่นเบา', 'ราว 50 วัตต์', 4], b2: ['ปั่นปานกลาง', 'ราว 60 วัตต์', 5], b3: ['ปั่นหนัก', '90 ถึง 100 วัตต์', 6] },
    SP = k => TM[k] || BK[k];
  const isC = k => k === 'walk' || k === 'run' || k === 'bike',
    cMet = k => (k === 'run' ? TM[spd][2] : k === 'bike' ? BK[bsp][2] : WALK),
    cK = (k, m) => (cMet(k) * kgNow() * m) / 60;
  // เป้าเบิร์นต่อวัน = เท่ากับเดินกี่นาที (คิดตามน้ำหนักตัว) อัตโนมัติไต่ตามขั้นของแผน 22 นาที/วัน = WHO 150 นาที/สัปดาห์
  const BG = [
      [10, 'เริ่มต้น'],
      [15, 'กำลังดี'],
      [22, 'เท่าที่ WHO แนะนำ'],
      [30, 'สายฟิต'],
    ],
    bgK = m => Math.max(5, Math.round(walkK(m) / 5) * 5),
    autoM = d => {
      const p = P(),
        i = PH.indexOf(phOf(weekNo(d)));
      return p.h && bmi(p, kgNow()) < 18.5 ? 10 : [10, 15, 22, 22][i];
    },
    burnM = d => num(P()?.burn) || autoM(d),
    burnGoal = d => bgK(burnM(d));
  const isS = x => !isC(x.plan),
    sesDays = (a, b) =>
      new Set(
        mine(wos)
          .filter(x => isS(x) && x.d >= a && x.d <= b)
          .map(x => x.d),
      ).size;
  const weekNo = d => {
      const m = monOf(d);
      return (
        1 +
        Math.floor(
          new Set(
            mine(wos)
              .filter(x => isS(x) && x.plan !== 'mini' && x.d < m)
              .map(x => x.d),
          ).size / wdOf().length,
        )
      );
    },
    phOf = w => PH.find(x => w <= x[0]) || PH[3];
  function PL(k, d = day) {
    if (k === 'mini') return { n: '2 นาที', r: 1, per: 1, e: ['squat', 'push'], d: 'ทำ 1 รอบก็จบ เป้าคือไม่ให้หลุด ไม่ใช่ให้เหนื่อย' };
    if (k === 'walk') return { n: 'เดิน', r: 1, per: 0, e: [], d: 'เดินเร็วพอให้หายใจแรงขึ้นแต่ยังคุยได้ เลือกจำนวนนาทีแล้วกดบันทึก' };
    if (k === 'run')
      return {
        n: 'ลู่วิ่ง',
        r: 1,
        per: 0,
        e: [],
        d: '5 นาทีแรกเดินช้าอุ่นเครื่อง ช่วงท้ายค่อย ๆ ลดความเร็ว หนีบคลิปนิรภัยทุกครั้ง ถ้าไม่เคยวิ่งให้เริ่มจากเดินเร็ว แล้วค่อยสลับวิ่ง 1 นาที เดิน 2 นาที',
      };
    if (k === 'bike')
      return {
        n: 'ปั่นจักรยาน',
        r: 1,
        per: 0,
        e: [],
        d: 'ปรับเบาะให้ขาเกือบเหยียดตอนเท้าอยู่ล่างสุด 3 นาทีแรกปั่นเบา ถ้าจอไม่บอกวัตต์ ให้ดูว่าปานกลางคือหายใจแรงขึ้นแต่ยังคุยได้',
      };
    if (!isF(k)) return null;
    const [f, l] = k.split('-'),
      q = phOf(weekNo(d)),
      g = l === 'g';
    return {
      n: `${FOC[f].n} ${g ? '(ฟิตเนส)' : '(ที่บ้าน)'}`,
      r: q[1],
      per: g ? 7 / 3 : 1.25,
      e: f === 'full' && g && isUp() ? FULLG : FOC[f][l],
      d: g
        ? `ท่าละ ${q[1]} เซ็ต พักเซ็ตละราว 1 นาทีครึ่ง เลือกน้ำหนักที่ทำจบแล้วยังไหวอีก 2 ถึง 3 ครั้ง ถ้าทำได้ 12 ครั้งครบทุกเซ็ต ครั้งหน้าเพิ่มน้ำหนักขั้นเล็กสุด`
        : `ทำต่อกันครบทุกท่า พัก 1 นาที แล้วทำซ้ำ รวม ${q[1]} รอบ ไม่ต้องใช้อุปกรณ์` +
          (f === 'up' ? ' ท่าดึงหลังทำที่บ้านได้น้อย ถ้าลงฟิตเนสได้ วันนี้คุ้มสุด' : ''),
    };
  }
  const kgNow = () =>
      mine(wts)
        .filter(x => x.d <= day)
        .sort((a, b) => (a.d < b.d ? 1 : -1))[0]?.kg ||
      P()?.w0 ||
      0,
    exMin = q => q.r * q.per,
    exK = (k, q) => (metOf(k) * kgNow() * exMin(q)) / 60,
    planK = q => q.e.reduce((a, k) => a + exK(k, q), 0),
    walkK = m => (WALK * kgNow() * m) / 60;
  const wK = x => (x.kcal != null ? num(x.kcal) : 0),
    wM = x => num(x.min);
  // % ของวัน = เบิร์นที่ทำ เทียบกับแผนที่เลือกทำครบ
  function moveDay(d) {
    const a = on(wos, d),
      k = a.reduce((t, x) => t + wK(x), 0),
      goal = burnGoal(d);
    return { k, goal, f: focAt(d), n: a.length, left: Math.max(0, goal - k), pct: Math.round((k / goal) * 100) };
  }
  let db = null,
    me = 'p1',
    tab = 'home',
    slot = 'b',
    day = today(),
    ppl = {},
    meals = [],
    wts = [],
    wos = [],
    ready = {},
    plan = null,
    tick = {},
    kgs = {},
    feel = {},
    loc = '',
    foc = '',
    wmin = 10,
    spd = 'fast',
    bsp = 'b2',
    wo = 0,
    mof = 0,
    rows = [],
    editing = null,
    busy = false,
    undoFn = null,
    tt,
    warnKg = null;
  const P = () => (ppl[me]?.h ? ppl[me] : null),
    name = () => ppl[me]?.name || 'คนใหม่',
    people = () => {
      const a = Object.values(ppl).sort((x, y) => num(x.at) - num(y.at));
      return a.some(x => x.id === me) ? a : [...a, { id: me }];
    };
  const mine = a => a.filter(x => x.p === me),
    on = (a, d) => mine(a).filter(x => x.d === d);
  const age = p => {
    const b = dt(p.dob),
      n = new Date();
    return n.getFullYear() - b.getFullYear() - (iso(n).slice(5) < p.dob.slice(5) ? 1 : 0);
  };
  const bmi = (p, w) => w / (p.h / 100) ** 2;
  function target(p) {
    const adult = age(p) >= 18,
      b = 10 * p.w0 + 6.25 * p.h - 5 * age(p) + (p.sex === 'm' ? 5 : -161),
      x = bmi(p, p.w0);
    let k = b * 1.45;
    if (p.goal === 'gain' || x < 18.5) k += 150;
    else if (p.goal === 'lean' && x >= 20) k = Math.max(k - 300, b, p.sex === 'm' ? 1600 : 1400);
    const kcal = p.kcal || (adult ? Math.round(k / 50) * 50 : 0),
      pro = p.prot || (adult ? Math.round((Math.min(p.w0, 25 * (p.h / 100) ** 2) * 1.6) / 5) * 5 : 0),
      fat = Math.round((kcal * 0.28) / 9);
    return { kcal, pro, fat, carb: Math.max(0, Math.round((kcal - pro * 4 - fat * 9) / 4)), sug: Math.round((kcal * 0.1) / 4) };
  }
  const FOOD = [
    ['ไข่ต้ม 2 ฟอง', 13],
    ['นมจืด 1 กล่องเล็ก', 7],
    ['อกไก่ 100 กรัม', 30],
    ['ปลาทูน่ากระป๋องในน้ำแร่ 1 กระป๋อง', 24],
    ['ซาชิมิแซลมอน 5 ชิ้น', 20],
  ];
  $('src').innerHTML =
    [
      [
        'สูตรพลังงาน Mifflin-St Jeor (1990)',
        'วัดจากผู้ใหญ่สุขภาพดี 498 คน เป็นค่าประมาณ รายคนคลาดเคลื่อนได้',
        'https://pubmed.ncbi.nlm.nih.gov/2305711/',
      ],
      [
        'โปรตีน 1.6 ก. ต่อ กก. (Morton 2018)',
        'รวม 49 งานวิจัยในคนที่ฝึกเวท กินเกินราว 1.6 แล้วกล้ามไม่เพิ่มขึ้นอีกชัดเจน',
        'https://pubmed.ncbi.nlm.nih.gov/28698222/',
      ],
      [
        'น้ำตาลไม่เกิน 10% (องค์การอนามัยโลก)',
        'ถ้าลดเหลือ 5% ได้ยิ่งดี',
        'https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children',
      ],
      [
        'ตารางแคลอรี่อาหารไทย 648 เมนู (HDmall)',
        'ใช้เทียบเมนูไทยที่มีดาวในหน้าตาราง ต้นทางระบุว่าเป็นค่าประมาณต่อจาน',
        'https://hdmall.co.th/health-tools/food-calorie-table.html',
      ],
      [
        'แมคโดนัลด์ สิงคโปร์',
        'ใช้กับเมนูแมคที่มีดาว หาเลขของสาขาไทยไม่เจอ ขนาดในไทยอาจต่าง',
        'https://www.mcdonalds.com.sg/nutrition-calculator',
      ],
      [
        'KFC (FatSecret)',
        'ใช้กับไก่ KFC ที่มีดาว เป็นเลขสูตรต่างประเทศ ไม่ใช่ของไทย',
        'https://foods.fatsecret.com/calories-nutrition/kfc/original-recipe-chicken-thigh',
      ],
      [
        'ค่าความหนักของแต่ละท่า (Compendium 2024)',
        'ตารางที่งานวิจัยใช้ประเมินพลังงานตอนออกกำลัง ท่าน้ำหนักตัว 3.0 ยกน้ำหนัก 3.5 เดิน 3.8 เดินเร็วบนลู่ 4.8 วิ่งเหยาะ 7.8 จักรยานปานกลาง 5.0 เท่าของอยู่เฉย ๆ',
        'https://pacompendium.com/conditioning-exercise/',
      ],
      [
        'เพิ่มน้ำหนักตอนไหน (ACSM 2009)',
        'คนเพิ่งเริ่มใช้น้ำหนักที่ยกได้ 8 ถึง 12 ครั้ง สัปดาห์ละ 2 ถึง 3 วัน ทำเกินเป้าได้ 1 ถึง 2 ครั้งแล้วค่อยเพิ่ม 2 ถึง 10% ดัมเบลลูกเล็กขยับขั้นหนึ่งเกิน 10% แอปจึงให้ถอยกลับถ้าทำไม่ครบ',
        'https://pubmed.ncbi.nlm.nih.gov/19204579/',
      ],
      [
        'ขยับเท่าไหร่ถึงพอ (องค์การอนามัยโลก 2020)',
        'ปานกลาง 150 ถึง 300 นาทีต่อสัปดาห์ และฝึกกล้ามเนื้ออย่างน้อย 2 วัน',
        'https://www.who.int/europe/publications/i/item/9789240014886',
      ],
      [
        'เกณฑ์ BMI คนเอเชีย (WHO expert consultation 2004)',
        'เสนอให้คนเอเชียเริ่มเฝ้าระวังตั้งแต่ BMI 23 ส่วนเส้นต่ำสุด 18.5 เป็นเกณฑ์สากลของ WHO',
        'https://pubmed.ncbi.nlm.nih.gov/14726171/',
      ],
    ]
      .map(
        ([a, b, u]) =>
          `<li><h3>${a}</h3><p class="dim">${b}</p><a href="${u}" target="_blank" rel="noopener" style="color:inherit;display:inline-block;padding:10px 0">เปิดต้นฉบับ</a></li>`,
      )
      .join('') +
    '<li><h3>ท่าและโปรแกรมออกกำลัง</h3><p class="dim">ผู้ทำแอปใช้ AI ช่วยเลือกท่าพื้นฐานและจัดวัน ไม่ใช่โปรแกรมสำเร็จรูปของใคร ยึดหลักของ WHO ว่าฝึกกล้ามเนื้อมัดใหญ่ให้ครบอย่างน้อย 2 วันต่อสัปดาห์ จำนวนรอบและการแบ่ง 3 เดือนเป็นการประมาณสำหรับคนเริ่มต้น ยังไม่ผ่านเทรนเนอร์</p></li><li><h3>แคลอรีของอาหารแต่ละมื้อ</h3><p class="dim">ใช้ตารางในแอป เมนูที่มีดาวเทียบกับแหล่งข้างบนแล้ว ที่เหลือเป็นค่าที่ AI ช่วยประมาณ น้ำมันกับน้ำตาลที่มองไม่เห็นทำให้คลาดได้มาก ถ้าของมีฉลากโภชนาการ ให้แก้ตัวเลขตามฉลาก</p></li>';
  const say = m => {
      $('say').textContent = m;
      $('say').hidden = !m;
    },
    toast = (m, u) => {
      clearTimeout(tt);
      $('tm').textContent = m;
      undoFn = u;
      $('undo').hidden = !u;
      $('toast').hidden = false;
      tt = setTimeout(() => ($('toast').hidden = true), 7000);
    };
  $('undo').onclick = async () => {
    const f = undoFn;
    $('toast').hidden = true;
    undoFn = null;
    try {
      await f?.();
    } catch (e) {
      toast(fail(e));
    }
  };
  const fail = e => (e?.name === 'QuotaExceededError' ? 'พื้นที่ในเครื่องเต็ม ลองลบไฟล์อื่นในเครื่องแล้วกดอีกครั้ง' : 'บันทึกไม่สำเร็จ ลองกดอีกครั้ง');
  const FF = ['name', 'dob', 'sex', 'goal', 'h', 'w0', 'kcal', 'prot', 'note'];
  let dirty = false;
  const SL = [
      ['b', 'เช้า', 4, 11],
      ['l', 'กลางวัน', 11, 16],
      ['d', 'เย็น', 16, 24],
      ['s', 'ของว่าง', 0, 4],
    ],
    slotAt = h => SL.find(s => h >= s[2] && h < s[3])[0],
    slotOf = x => x.slot || slotAt(new Date(x.ts).getHours()),
    slotN = k => SL.find(s => s[0] === k)[1];
  const I = d =>
    `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    b: '<path d="M3 18h18M6 18a6 6 0 0112 0M12 4v4M4.5 9.500l2 1.500M19.500 9.500l-2 1.500"/>',
    l: '<circle cx="12" cy="12" r="4.500"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5"/>',
    d: '<path d="M19 14.500A8 8 0 119.500 5a6.500 6.500 0 009.500 9.500z"/>',
    s: '<path d="M6 8h12l-1.500 13h-9zM5 8h14M12 8l2-6h3"/>',
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    food: '<path d="M7 3v7a2.500 2.500 0 01-5 0V3M4.500 12.500V21M12 3v18M20 21V3c-3 1-4 5-4 9h4"/>',
    ref: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    move: '<path d="M3 9v6M6.500 6v12M17.500 6v12M21 9v6M6.500 12h11"/>',
    fire: '<path d="M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-3 2-4 2.500-6.500C10 9 11 10 11 11c1-2 1.500-5 1-8z"/>',
    past: '<path d="M5 20v-7M12 20V5M19 20v-11"/>',
    scale: '<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M8 10a5 5 0 018 0M12 11l1.500-3"/>',
  };
  const ring = (v, c, mid) =>
    `<div class="r"><svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="33" fill="none" stroke="var(--line)" stroke-width="8" ${v < 0 ? 'stroke-dasharray="6 7"' : ''}/>${v > 0 ? `<circle cx="38" cy="38" r="33" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.min(100, v)} 100" transform="rotate(-90 38 38)"/>` : ''}</svg>${mid}</div>`;
  // ---- ตัวละคร (รูปและชื่อขั้นอยู่ใน characters.js)
  const petOf = i => (PETS[ppl[i]?.pet] ? ppl[i].pet : Object.keys(PETS)[0]),
    doll = (who, f, o, pet = petOf(who)) => drawPet(pet, f, o);
  const face = i =>
    ppl[i]?.img
      ? `<img data-img="${esc(ppl[i].img)}" alt="">`
      : `<svg viewBox="${PETS[petOf(i)].image ? '90 44 220 226' : PETS[petOf(i)].ear === 'long' ? '124 40 152 152' : '124 60 152 140'}" aria-hidden="true">${doll(i, 1, { still: 1 })}</svg>`;
  // ---- รูปท่าออกกำลัง: จุดข้อต่อ h หัว s ไหล่ p สะโพก k,a ขาใกล้ K,A ขาไกล e,w แขนใกล้ E,W แขนไกล
  const POSE = {
    squat: [
      ['ยืนตรง', { h: [74, 8], s: [72, 22], p: [70, 54], k: [72, 76], a: [70, 98], e: [86, 28], w: [100, 30] }],
      ['ย่อเหมือนนั่งเก้าอี้', { h: [87, 38], s: [80, 50], p: [60, 76], k: [86, 78], a: [72, 98], e: [94, 54], w: [109, 54] }],
    ],
    push: [
      ['แขนเหยียด ตัวตรง', { h: [94, 45], s: [84, 53], p: [58, 72], k: [40, 85], a: [22, 98], e: [97, 60], w: [110, 64] }, 'table'],
      [
        'งอศอก อกเข้าหาโต๊ะ',
        { h: [101, 54], s: [91, 62], p: [61, 78], k: [42, 88], a: [22, 98], e: [95, 77], w: [110, 64] },
        'table',
      ],
    ],
    bridge: [
      ['นอนหงาย ชันเข่า', { h: [20, 91], s: [34, 93], p: [66, 93], k: [84, 75], a: [94, 98], e: [48, 97], w: [62, 98] }],
      ['ยกสะโพก บีบก้น', { h: [20, 91], s: [34, 93], p: [63, 77], k: [86, 74], a: [94, 98], e: [48, 97], w: [62, 98] }],
    ],
    bug: [
      ['แขนชี้ฟ้า ยกเข่า', { h: [26, 91], s: [40, 93], p: [72, 93], k: [74, 70], a: [97, 70], e: [42, 78], w: [42, 62] }],
      [
        'ยืดแขนกับขาคนละข้าง',
        {
          h: [26, 91],
          s: [40, 93],
          p: [72, 93],
          k: [95, 88],
          a: [118, 86],
          K: [74, 70],
          A: [97, 70],
          e: [42, 78],
          w: [42, 62],
          E: [27, 80],
          W: [11, 78],
        },
      ],
    ],
    lunge: [
      ['ยืนตรง', { h: [74, 8], s: [72, 22], p: [70, 54], k: [72, 76], a: [70, 98], e: [70, 38], w: [74, 53] }],
      [
        'ก้าวถอย ย่อลงตรง ๆ',
        { h: [74, 23], s: [72, 37], p: [70, 69], k: [93, 74], a: [92, 98], K: [62, 92], A: [39, 96], e: [60, 51], w: [73, 62] },
      ],
    ],
    bird: [
      ['คุกเข่าสี่ขา', { h: [106, 63], s: [92, 68], p: [58, 68], k: [58, 93], a: [36, 97], e: [92, 83], w: [92, 98] }],
      [
        'ยืดแขนกับขาคนละข้าง',
        {
          h: [106, 64],
          s: [92, 68],
          p: [58, 68],
          k: [36, 67],
          a: [13, 65],
          K: [58, 93],
          A: [36, 97],
          e: [92, 83],
          w: [92, 98],
          E: [109, 72],
          W: [127, 66],
        },
      ],
    ],
    plank: [
      ['วางศอกกับเข่าก่อน', { h: [101, 68], s: [88, 75], p: [60, 82], k: [42, 97], a: [20, 97], e: [88, 97], w: [104, 98] }],
      ['ยกเข่า ตัวเป็นเส้นตรง', { h: [101, 68], s: [88, 75], p: [56, 84], k: [35, 90], a: [14, 97], e: [88, 97], w: [104, 98] }],
    ],
    goblet: [
      ['ถือดัมเบลชิดอก', { h: [74, 8], s: [72, 22], p: [70, 54], k: [72, 76], a: [70, 98], e: [78, 37], w: [86, 28] }, 'gob'],
      ['ย่อลง อกตั้ง', { h: [84, 37], s: [78, 50], p: [60, 76], k: [86, 78], a: [72, 98], e: [86, 64], w: [94, 54] }, 'gob'],
    ],
    lat: [
      ['แขนเหยียดจับบาร์', { h: [60, 24], s: [60, 38], p: [60, 70], k: [84, 70], a: [84, 97], e: [68, 23], w: [75, 8] }, 'lat'],
      ['ดึงศอกลงข้างตัว', { h: [57, 24], s: [58, 38], p: [60, 70], k: [84, 70], a: [84, 97], e: [60, 55], w: [75, 42] }, 'lat'],
    ],
    bench: [
      ['ดันขึ้น แขนเหยียด', { h: [30, 63], s: [44, 66], p: [76, 66], k: [97, 70], a: [98, 98], e: [46, 50], w: [47, 34] }, 'bench'],
      ['ลดลงข้างอก', { h: [30, 63], s: [44, 66], p: [76, 66], k: [97, 70], a: [98, 98], e: [56, 76], w: [52, 58] }, 'bench'],
    ],
    rdl: [
      ['ยืนตรง ดัมเบลหน้าขา', { h: [74, 8], s: [72, 22], p: [70, 54], k: [72, 76], a: [70, 98], e: [74, 38], w: [80, 53] }, 'db'],
      ['ดันก้นไปหลัง หลังตรง', { h: [97, 42], s: [84, 48], p: [53, 58], k: [68, 77], a: [68, 98], e: [84, 64], w: [81, 79] }, 'db'],
    ],
    ohp: [
      [
        'ดัมเบลระดับหู ศอกใต้มือ',
        {
          sit: 1,
          F: [
            [25, 60],
            [24, 40],
          ],
        },
      ],
      [
        'ดันขึ้นเหนือหัว',
        {
          sit: 1,
          F: [
            [20, 27],
            [13, 7],
          ],
        },
      ],
    ],
    lr: [
      [
        'ยืนตรง แขนข้างตัว',
        {
          F: [
            [16, 41],
            [18, 56],
          ],
        },
      ],
      [
        'กางถึงระดับไหล่',
        {
          F: [
            [29, 29],
            [44, 28],
          ],
        },
      ],
    ],
    pike: [
      ['สะโพกสูง แขนเหยียด', { h: [90, 84], s: [82, 72], p: [58, 50], k: [44, 75], a: [30, 98], e: [92, 85], w: [101, 98] }],
      ['งอศอก หัวลงช้า ๆ', { h: [96, 92], s: [85, 83], p: [58, 56], k: [44, 78], a: [30, 98], e: [78, 95], w: [101, 98] }],
    ],
    yr: [
      ['นอนคว่ำ แขนเหยียดเหนือหัว', { h: [104, 90], s: [90, 95], p: [56, 95], k: [36, 96], a: [16, 97], e: [112, 98], w: [129, 99] }],
      ['บีบสะบัก ยกแขน', { h: [104, 87], s: [90, 93], p: [56, 95], k: [36, 96], a: [16, 97], e: [110, 84], w: [127, 73] }],
    ],
    row: [
      ['แขนเหยียด หลังตรง', { h: [50, 27], s: [48, 41], p: [46, 73], k: [70, 64], a: [92, 74], e: [63, 48], w: [78, 54] }, 'row'],
      ['ดึงศอกไปหลัง', { h: [48, 27], s: [46, 41], p: [46, 73], k: [70, 64], a: [92, 74], e: [36, 54], w: [54, 57] }, 'row'],
    ],
  };
  // ท่าที่ต้องเห็นจากด้านหน้า: F = ศอก, มือ วัดจากกลางตัว
  function poseF(t, { F: [[ex, ey], [wx, wy]], sit }) {
    const y = sit ? [30, 47, 76] : [11, 27, 57],
      B = x =>
        `<g fill="var(--ink)"><rect x="${x - 10}" y="${wy - 6}" width="6" height="12" rx="2"/><rect x="${x + 4}" y="${wy - 6}" width="6" height="12" rx="2"/><rect x="${x - 5}" y="${wy - 2}" width="10" height="4"/></g>`,
      S = s =>
        `<path d="${sit ? `M${75 + s * 6} 76L${75 + s * 15} 80L${75 + s * 15} 98` : `M${75 + s * 5} 57L${75 + s * 7} 77L${75 + s * 8} 98`}" fill="none" stroke="var(--fat)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M${75 + s * (sit ? 15 : 8)} 99h${s * 7}" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>`,
      A = s =>
        `<path d="M${75 + s * 13} ${y[1] + 2}L${75 + s * ex} ${ey}L${75 + s * wx} ${wy}" fill="none" stroke="#f0b78d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${B(75 + s * wx)}`;
    return `<figure><svg viewBox="0 -10 150 118" role="img" aria-label="${t}"><path d="M4 103h142" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/>${sit ? '<path d="M62 50h26v34H62zM50 84h50M56 84v18M94 84v18" fill="var(--line)" stroke="var(--dim)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' : ''}${S(-1)}${S(1)}<path d="M75 ${y[1] - 8}v8" stroke="#f0b78d" stroke-width="7"/><path d="M63 ${y[1]}h24l-5 ${y[2] - y[1]}h-14z" fill="var(--kcal)" stroke="var(--kcal)" stroke-width="7" stroke-linejoin="round"/>${A(-1)}${A(1)}<circle cx="75" cy="${y[0]}" r="9" fill="#f0b78d"/><path d="M66 ${y[0]}a9 9 0 0118 0q-9-5-18 0z" fill="#3b2a22"/></svg><figcaption>${t}</figcaption></figure>`;
  }
  function pose([t, j, pr]) {
    if (j.F) return poseF(t, j);
    const l = (a, c, w) =>
        `<polyline points="${a.map(q => q.join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
      G = 'var(--dim)',
      foot = (a, k) => [a, [a[0] + (Math.abs(a[1] - k[1]) < 12 ? 0 : 9), a[1] + (Math.abs(a[1] - k[1]) < 12 ? -8 : 0)]],
      bell = ([x, y]) =>
        `<g fill="var(--ink)"><rect x="${x - 10}" y="${y - 6}" width="6" height="12" rx="2"/><rect x="${x + 4}" y="${y - 6}" width="6" height="12" rx="2"/><rect x="${x - 5}" y="${y - 2}" width="10" height="4"/></g>`;
    const back =
      {
        table: `<path d="M106 67h38M138 67v35" stroke="${G}" stroke-width="5" stroke-linecap="round"/>`,
        bench: `<path d="M24 76h64M34 76v26M80 76v26" stroke="${G}" stroke-width="5" stroke-linecap="round"/>`,
        lat: `<path d="M44 78h34M60 78v24M118 102V-4H75V${j.w[1]}" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
        row: `<path d="M28 81h36M46 81v21M100 58v30M126 102V56L${j.w.join(' ')}" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
      }[pr] || '';
    const front =
      {
        gob: `<g transform="rotate(90 ${j.w.join(' ')})">${bell(j.w)}</g>`,
        db: bell(j.w),
        bench: bell(j.w),
        lat: `<path d="M${j.w[0] - 9} ${j.w[1]}h18" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>`,
        row: `<path d="M${j.w[0]} ${j.w[1] - 7}v14" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>`,
      }[pr] || '';
    const leg = (k, a, c) => l([j.p, k, a], c, 10) + l(foot(a, k), 'var(--ink)', 6);
    return `<figure><svg viewBox="0 -10 150 118" role="img" aria-label="${t}"><path d="M4 103h142" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/>${back}${j.K ? leg(j.K, j.A, 'var(--far2)') : ''}${j.E ? l([j.s, j.E, j.W], '#c98a5e', 7) : ''}${leg(j.k, j.a, 'var(--fat)')}${l([j.s, j.p], 'var(--kcal)', 15)}<circle cx="${j.h[0]}" cy="${j.h[1]}" r="9" fill="#f0b78d"/><path d="M${j.h[0] - 9} ${j.h[1]}a9 9 0 0118 0q-9-5-18 0z" fill="#3b2a22"/>${l([j.s, j.e, j.w], '#f0b78d', 7)}${front}</svg><figcaption>${t}</figcaption></figure>`;
  }
  const DRAWN = {
      chicken:
        '<path d="M30 44c0-20 34-26 44-6s-8 34-24 30c-6 0-10 4-14 6l-10-10c4-4 6-10 4-20z" fill="#e58a55"/><path d="M30 68l-10 8a6 6 0 006 6 6 6 0 008 4l4-12" fill="#fff"/>',
      burger:
        '<path d="M20 46c2-28 58-28 60 0z" fill="#e9b067"/><path d="M18 52h64l-8 8-8-6-8 6-8-6-8 6-8-6-8 6z" fill="#5fbf6a"/><path d="M20 62h60v6H20z" fill="#8a4b32"/><path d="M20 70h60c0 10-6 12-12 12H32c-6 0-12-2-12-12z" fill="#e9b067"/>',
      pizza:
        '<path d="M18 30c20-10 44-10 64 0L50 86z" fill="#ffc53d"/><path d="M18 30c20-10 44-10 64 0" fill="none" stroke-width="9"/><circle cx="42" cy="44" r="6" fill="#e5533d"/><circle cx="58" cy="48" r="6" fill="#e5533d"/><circle cx="50" cy="64" r="5" fill="#e5533d"/>',
      sushi:
        '<path d="M20 56h60v14c0 8-60 8-60 0z" fill="#fff"/><path d="M16 54c4-24 62-26 68 0-8 6-60 6-68 0z" fill="#ff8a6e"/><path d="M36 40l-6 14M52 36l-6 20M68 40l-6 15" fill="none" stroke="#fff"/>',
      stick:
        '<path d="M22 84L80 18" fill="none"/><g fill="#c9784a"><circle cx="38" cy="66" r="11"/><circle cx="52" cy="50" r="11"/><circle cx="66" cy="34" r="11"/></g>',
      salad:
        '<path d="M24 50c-4-16 12-22 18-14 4-14 22-12 22 0 12-6 18 6 12 14z" fill="#5fbf6a"/><circle cx="44" cy="44" r="6" fill="#e5533d"/><path d="M16 50h68c0 20-14 32-34 32S16 70 16 50z" fill="#fff"/>',
      drink:
        '<path d="M32 34h36l-5 46H37z" fill="#c98a5e"/><path d="M28 34h44M52 34l8-22h9" /><circle cx="44" cy="70" r="3" fill="#3b2a22"/><circle cx="54" cy="72" r="3" fill="#3b2a22"/>',
      egg: '<path d="M22 54c-4-20 16-34 34-28s28 20 20 36-20 18-34 14-18-10-20-22z" fill="#fff"/><circle cx="50" cy="51" r="13" fill="#ffc53d"/>',
      noodle:
        '<path d="M16 50h68c0 20-14 32-34 32S16 70 16 50z" fill="#ff8a6e"/><path d="M26 50c0-14 14-14 14 0s14-14 14 0 14-14 18 0M60 42l22-26M68 44l22-22" fill="none"/>',
      rice: '<path d="M26 50c0-26 48-26 48 0z" fill="#fff"/><path d="M16 50h68c0 20-14 32-34 32S16 70 16 50z" fill="#6cc0ff"/>',
      sweet:
        '<path d="M32 50l18 36 18-36z" fill="#e9b067"/><path d="M28 50c-4-14 8-18 10-18 2-18 26-18 26 0 6 0 12 8 8 18z" fill="#ffb3cf"/>',
      plate:
        '<circle cx="50" cy="52" r="32" fill="#fff"/><path d="M32 54c2-20 34-20 36 0-6 14-30 14-36 0z" fill="#e58a55"/><path d="M58 36c10-10 16-4 14 4z" fill="#5fbf6a"/>',
    },
    kind = n =>
      /เบอร์เกอร์|แมค(?!นัก)|ฟิเลโอ/.test(n)
        ? 'burger'
        : /พิซซ่า/.test(n)
          ? 'pizza'
          : /ซูชิ|ซาชิมิ/.test(n)
            ? 'sushi'
            : /ปิ้ง(?!ย่าง)|สะเต๊ะ|หมาล่า|ลูกชิ้น/.test(n) && !/ปังปิ้ง/.test(n)
              ? 'stick'
              : /สลัด|ส้มตำ|^ตำ|^ยำ|ผักบุ้ง/.test(n)
                ? 'salad'
                : /^(?:อก|ปีก|น่อง)?ไก่(?:ทอด|ย่าง|ป๊อป)|^น่อง|^ปีก|kfc|วิงซ์|นักเก็ต/i.test(n)
                  ? 'chicken'
                  : /ปั่น|ชา|กาแฟ|ลาเต้|น้ำ(?!ตก|พริก|มัน|เงี้ยว|ยา)|โอวัลติน|โกโก้|^นม|มัทฉะ|เบียร์/.test(n)
                    ? 'drink'
                    : /ก๋วยเตี๋ยว|เส้น|ราเมง|บะหมี่|มาม่า|ผัดไทย|ขนมจีน/.test(n)
                      ? 'noodle'
                      : /ข้าว|โจ๊ก/.test(n)
                        ? 'rice'
                        : /ไข่/.test(n)
                          ? 'egg'
                          : /ขนม|เค้ก|ไอศกรีม|ไอติม|เจลาโต|คุกกี้|ครัว|ปัง/.test(n)
                            ? 'sweet'
                            : 'plate';
  const pic = x =>
    x.img
      ? `<img data-img="${esc(x.img)}" alt="">`
      : `<svg viewBox="0 0 100 100" stroke="#3b2a22" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${DRAWN[kind(String(x.n))]}</svg>`;
  const wide = (p, w) => {
    const s = bmi(p, p.w0);
    return Math.max(0.68, Math.min(1.5, 1 + (s - 21) * 0.06 + (bmi(p, w) - s) * 0.13));
  };
  const tod = () => {
    const d = new Date(),
      h = d.getHours() + d.getMinutes() / 60;
    return h >= 5 && h < 7 ? 'dawn' : h >= 7 && h < 16.5 ? 'day' : h >= 16.5 && h < 18.5 ? 'dusk' : 'night';
  };
  function draw() {
    document.documentElement.dataset.tod = tod();
    $('who').innerHTML = people()
      .map(
        ({ id: i, name: n }) =>
          `<button data-p="${esc(i)}" aria-pressed="${i === me}"><i>${face(i)}</i>${esc(n || 'คนใหม่')}</button>`,
      )
      .join('');
    $('tabs').innerHTML = TABS.map(([i, n]) =>
      i === '+'
        ? `<button id="plus" aria-label="จดที่กิน"><svg width="30" height="30" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></button>`
        : `<button data-t="${i}" ${i === tab ? 'aria-current="page"' : ''}>${I(IC[i])}${n}</button>`,
    ).join('');
    const t = today(),
      H = new Date().getHours(),
      isT = day === t;
    $('dname').textContent = isT ? 'วันนี้' : day === add(t, -1) ? 'เมื่อวาน' : DW[dt(day).getDay()] + ' ' + short(day);
    $('next').disabled = day >= t;
    const p = P(),
      loaded = ready.people;
    for (const i of ['home', 'food', 'ref', 'move', 'fire', 'past', 'me']) $('s-' + i).hidden = !loaded || i !== (p ? tab : 'me');
    const T = p ? target(p) : { kcal: 0 },
      m = on(meals, day),
      W = mine(wts).sort((a, b) => (a.d < b.d ? -1 : 1)),
      s = Object.fromEntries(MAC.map(k => [k, sum(m, k)])),
      pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
    const near = W.filter(x => x.d <= day && x.d > add(day, -7)).map(x => x.kg),
      now = near.length ? avg(near) : W.filter(x => x.d <= day).at(-1)?.kg || p?.w0,
      f = p ? wide(p, now) : 1,
      mv = on(wos, day).length,
      E = pct(s.kcal, T.kcal);
    const low = p && bmi(p, now) < 18.5,
      late = !isT || H >= 21,
      o = {
        mood: low || (late && m.length && E < 60) ? 'tired' : E > 110 ? 'full' : !m.length && isT && H >= 10 ? 'hungry' : 'happy',
        lift: !!mv,
        spoon: !mv && (m.length > 0 || H >= 10),
      };
    $('mood').textContent = !p
      ? ''
      : low
        ? 'ผอมเกินไปแล้ว กินเพิ่มอีกหน่อยนะ'
        : !m.length
          ? isT
            ? H < 10
              ? 'อรุณสวัสดิ์ เช้านี้กินอะไรดี'
              : 'หิวแล้ว ยังไม่ได้จดมื้อไหนเลย'
            : 'วันนี้ไม่ได้จดไว้'
          : E > 110
            ? 'อิ่มมาก วันเดียวไม่เป็นไร'
            : late && E < 60
              ? 'กินน้อยไปนะ เดี๋ยวไม่มีแรง'
              : s.sug >= T.sug + 1
                ? 'หวานไปแล้ววันนี้ ขอน้ำเปล่าหน่อย'
                : s.pro >= T.pro
                  ? 'โปรตีนครบแล้ว เก่งมาก'
                  : mv
                    ? 'วันนี้ขยับแล้ว แข็งแรงขึ้นอีกนิด'
                    : `กินได้อีก ${fm(Math.max(0, T.kcal - s.kcal))} kcal`;
    for (const i of ['scene', 'mood']) $(i).toggleAttribute('hidden', (!!p && tab === 'ref') || tab === 'fire');
    const MD = p ? moveDay(day) : null;
    if (p && tab === 'move')
      $('mood').textContent =
        MD.pct >= 100
          ? 'พลังเต็มหลอด สุดยอดไปเลย'
          : MD.k
            ? `อีก ${fm(MD.left)} kcal เต็มหลอดแล้ว`
            : focAt(day)
              ? 'มาเติมพลังกัน เริ่มท่าเดียวก็ได้'
              : 'วันพัก เดินเบา ๆ เก็บพลังได้นะ';
    const arc = 'M62 236A138 138 0 01338 236';
    $('scene').setAttribute(
      'aria-label',
      p && tab === 'move'
        ? `พลังขยับ ${moveDay(day).pct}%`
        : p
          ? `วันนี้กินไป ${fm(s.kcal)} จาก ${fm(T.kcal)} kcal คิดเป็น ${E}%`
          : 'ตัวการ์ตูน',
    );
    $('scene').innerHTML =
      `<circle cx="352" cy="52" r="24" fill="var(--sun)"/><circle cx="341" cy="45" r="21" fill="light-dark(transparent,var(--sky))"/><g fill="var(--cloud)" opacity=".85"><path d="M14 92a13 13 0 0113-13 18 18 0 0134-2 12 12 0 0114 15zM-190 60a16 16 0 0116-16 22 22 0 0142-2 14 14 0 0116 18zM520 110a16 16 0 0116-16 22 22 0 0142-2 14 14 0 0116 18z"/></g>
<path d="M-1200 300V240Q-600 190 -200 236T160 226T560 232T1600 220V300Z" fill="var(--far)"/><path d="M-1200 302V272Q-200 256 200 252T1600 272V302Z" fill="var(--bg)"/>
${p && tab === 'move' ? `<path d="${arc}" fill="none" stroke="var(--gauge)" stroke-width="24" stroke-linecap="round"/>${MD.pct > 0 ? `<path d="${arc}" fill="none" stroke="var(--pro)" stroke-width="24" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.min(100, MD.pct)} 200"/>` : ''}<text x="200" y="48" font-size="46" id="mvp">${MD.pct}%</text><text x="200" y="74" font-size="16">พลังขยับ ${fm(MD.k)} จาก ${fm(MD.goal)} kcal</text>` : ''}${p && tab === 'home' ? `<path d="${arc}" fill="none" stroke="var(--gauge)" stroke-width="24" stroke-linecap="round"/>${E > 0 ? `<path d="${arc}" fill="none" stroke="var(--kcal)" stroke-width="24" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.min(100, E)} 200"/>` : ''}${E > 100 ? `<path d="${arc}" fill="none" stroke="var(--sug)" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.min(100, E - 100)} 200"/>` : ''}<text x="200" y="48" font-size="46" id="k0">${E}%</text><text x="200" y="74" font-size="16"><tspan id="k1">${fm(s.kcal)}</tspan><tspan id="k2"> จาก ${fm(T.kcal)} kcal</tspan></text>` : ''}<g transform="translate(200 271) scale(${tab === 'home' || tab === 'move' ? 0.82 : 1}) translate(-200 -271)">${doll(me, f, o)}</g>`;
    const showB = loaded && p && tab === 'home' && age(p) >= 18;
    $('bmiw').hidden = !showB;
    if (showB) {
      const v = Math.round(bmi(p, now) * 10) / 10,
        x = q => Math.max(2, Math.min(98, ((q - 16) / 12) * 100)),
        [z, tx] =
          v < 18.5
            ? ['ต่ำกว่าเกณฑ์', `ควรเพิ่มอีก ${(18.5 * (p.h / 100) ** 2 - now).toFixed(1)} กก.`]
            : v < 23
              ? [
                  'อยู่ในเกณฑ์ปกติ',
                  `ช่วงปกติของส่วนสูงนี้ ${(18.5 * (p.h / 100) ** 2).toFixed(1)} ถึง ${(22.9 * (p.h / 100) ** 2).toFixed(1)} กก.`,
                ]
              : v < 25
                ? ['เริ่มเกินเกณฑ์', 'ยังไม่ต้องอดมื้อ ดูแนวโน้มรายสัปดาห์']
                : ['เกินเกณฑ์', 'ค่อย ๆ ปรับ ไม่ต้องอดมื้อ'];
      $('bmi').innerHTML =
        `<div><small>BMI</small><p class="big" id="bmiv">${v.toFixed(1)}</p></div><div><h3>${z}</h3><small>${tx}</small></div><div style="grid-column:1/-1"><div class="zone" role="img" aria-label="BMI ${v.toFixed(1)} ${z}"><i></i><i></i><i></i><i></i><b style="left:${x(v)}%"></b></div><div class="nums"><span style="left:${x(18.5)}%">18.5</span><span style="left:${x(23)}%">23</span><span style="left:${x(25)}%">25</span></div></div>`;
    }
    if (!loaded) return;
    if (!dirty) fill();
    $('pets').innerHTML = Object.entries(PETS)
      .map(
        ([k, x]) =>
          `<button data-pet="${esc(k)}" aria-pressed="${k === petOf(me)}"><svg viewBox="90 34 220 246" aria-hidden="true">${doll(me, 1, { still: 1 }, k)}</svg>${esc(x.n)}</button>`,
      )
      .join('');
    $('pimgx').hidden = !ppl[me]?.img;
    $('ft').textContent = p ? 'ข้อมูลของ ' + name() : 'กรอกข้อมูลก่อนเริ่ม';
    if (!p) {
      $('fd').textContent =
        'แอปจะตั้งเป้าให้จากข้อมูลนี้ ถ้ามีโรคประจำตัว ตั้งครรภ์ หรือกำลังรักษากับหมอ ให้ใส่เป้าพลังงานกับโปรตีนตามที่หมอหรือนักกำหนดอาหารบอก';
      $('calc').parentElement.hidden = true;
      return;
    }
    $('calc').parentElement.hidden = false;
    $('fd').textContent = T.kcal
      ? `เป้าตอนนี้ ${fm(T.kcal)} kcal โปรตีน ${T.pro} ก. ต่อวัน ค่า BMI ${bmi(p, W.at(-1)?.kg || p.w0).toFixed(1)} (เกณฑ์คนเอเชียปกติ 18.5 ถึง 22.9)`
      : 'อายุต่ำกว่า 18 แอปไม่คำนวณเป้าให้ ใส่ตามที่หมอหรือนักกำหนดอาหารบอก';
    const B = 10 * p.w0 + 6.25 * p.h - 5 * age(p) + (p.sex === 'm' ? 5 : -161),
      x0 = bmi(p, p.w0),
      ad = age(p) >= 18;
    $('calc').innerHTML = (
      !ad
        ? [['อายุต่ำกว่า 18', 'แอปไม่คำนวณเป้าให้']]
        : [
            [
              'ร่างกายใช้ตอนอยู่เฉย ๆ',
              `(10 × ${p.w0} กก.) + (6.25 × ${p.h} ซม.) - (5 × ${age(p)} ปี) ${p.sex === 'm' ? '+ 5' : '- 161'} = ${fm(B)} kcal`,
            ],
            [
              'รวมที่ขยับทั้งวัน',
              `${fm(B)} × 1.45 = ${fm(B * 1.45)} kcal ตัวคูณ 1.45 เป็นค่าประเมินของคนยืนทำงานแต่ออกกำลังน้อย แอปจะเทียบกับน้ำหนักจริงแล้วเสนอปรับให้`,
            ],
            [
              'เป้าพลังงาน',
              `${fm(T.kcal)} kcal ${p.kcal ? '(ตั้งเองหรือปรับแล้ว)' : x0 < 18.5 || p.goal === 'gain' ? '(บวก 150 แล้วปัดเลข)' : p.goal === 'lean' && x0 >= 20 ? '(หักไม่เกิน 300 แล้วปัดเลข)' : '(คงน้ำหนัก ปัดเลข)'}`,
            ],
            ['โปรตีน', p.prot ? `${T.pro} ก. (ตั้งเอง)` : `น้ำหนัก × 1.6 ปัดเป็น ${T.pro} ก.`],
            ['ไขมันและคาร์บ', `ไขมัน 28% ของพลังงาน = ${T.fat} ก. ที่เหลือเป็นคาร์บ ${T.carb} ก. สัดส่วนนี้แอปเลือกให้ ปรับได้ตามชอบ`],
            ['น้ำตาลที่เติม', `ไม่เกิน 10% ของพลังงาน = ${T.sug} ก.`],
          ]
    )
      .map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`)
      .join('');
    // แดชบอร์ด
    const lm = mine(meals)
        .filter(x => x.d <= day)
        .sort((a, b) => (a.d === b.d ? b.ts - a.ts : a.d < b.d ? 1 : -1))[0],
      lg = lm ? on(meals, lm.d).filter(x => slotOf(x) === slotOf(lm)) : [],
      lk = sum(lg, 'kcal');
    const mon = add(day, -((dt(day).getDay() + 6) % 7)),
      ds = [...Array(7)].map((_, i) => add(mon, i)),
      dk = ds.map(d => sum(on(meals, d), 'kcal')),
      full = ds.map((d, i) => [d, dk[i]]).filter(([d, k]) => d < t && k > 0),
      av = full.length ? full.reduce((a, x) => a + x[1], 0) / full.length : 0,
      lg7 = dk.filter(k => k > 0).length;
    const when = d => (d === t ? 'วันนี้' : d === add(t, -1) ? 'เมื่อวาน' : short(d));
    $('tiles').innerHTML = [
      [
        'มื้อล่าสุด',
        lm ? pct(lk, T.kcal) : -1,
        'var(--kcal)',
        lm ? `${slotN(slotOf(lm))} ${when(lm.d)}<br>${fm(lk)} kcal` : 'ยังไม่มี',
        '',
      ],
      ['โปรตีน', pct(s.pro, T.pro), 'var(--pro)', `<span id="p2">${fm(s.pro)} จาก ${T.pro} ก.</span>`, 'p1'],
      ['สัปดาห์นี้', av ? pct(av, T.kcal) : -1, 'var(--fat)', av ? `เฉลี่ยวันละ<br>${fm(av)} kcal` : 'รอจดครบ 1 วัน', ''],
    ]
      .map(
        ([n, v, c, b, id]) =>
          `<div><h3>${n}</h3>${ring(v, c, `<b ${id ? `id="${id}"` : ''}>${v < 0 ? '' : v + '%'}</b>`)}<small>${b}</small></div>`,
      )
      .join('');
    const has = k => m.some(x => slotOf(x) === k),
      st = (k, i) =>
        k === 's'
          ? 'ไม่มี'
          : m.length && (!isT || SL.slice(i + 1, 3).some(x => has(x[0])))
            ? 'ไม่ได้กิน'
            : !isT || H >= SL[i][3]
              ? 'ยังไม่ได้จด'
              : H >= SL[i][2]
                ? 'ถึงเวลาแล้ว'
                : 'รอมื้อนี้';
    $('slots').innerHTML = SL.map(([k, n], i) => {
      const g = m.filter(x => slotOf(x) === k),
        q = sum(g, 'kcal');
      return `<button data-s="${k}" class="${g.length ? '' : 'off'}">${ring(g.length ? Math.max(2, pct(q, T.kcal)) : -1, 'var(--kcal)', I(IC[k]))}<span>${n}</span><small>${g.length ? `${fm(q)} kcal<br>${pct(q, T.kcal)}% ของวัน` : st(k, i)}</small></button>`;
    }).join('');
    $('mini').innerHTML = [
      ['โปรตีน', 'pro'],
      ['คาร์บ', 'carb'],
      ['ไขมัน', 'fat'],
      ['น้ำตาล', 'sug'],
    ]
      .map(([n, k]) => {
        const ov = s[k] - T[k],
          bad = k === 'sug' && ov >= 1;
        return `<span>${n}</span><div class="bar t ${bad ? 'hot' : ''}"><i style="width:${Math.min(100, pct(s[k], T[k]) * 0.75)}%;background-color:var(--${k})"></i></div><span class="${bad ? 'over' : ''}">${fm(s[k])} / ${T[k]} ก.${bad ? `<br>เกิน ${fm(ov)} ก.` : ''}</span>`;
      })
      .join('');
    const so = s.sug - T.sug,
      top = [...m].sort((a, b) => num(b.sug) - num(a.sug))[0];
    $('warn').hidden = !T.sug || s.sug < T.sug * 0.85;
    if (!$('warn').hidden)
      (($('warn').innerHTML =
        `<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 3L22 20H2zM12 10v4M12 17v.1"/></svg><div><h3>${so >= 1 ? `น้ำตาลเกินแล้ว ${fm(so)} ก.` : 'น้ำตาลเต็มโควตาพอดี'.replace('เต็มโควตาพอดี', s.sug >= T.sug - 1 ? 'เต็มโควตาแล้ว' : 'ใกล้เต็มโควตา')}</h3><p>${fm(s.sug)} จาก ${T.sug} ก. มากสุดคือ<span id="wtop"></span> ${isT ? 'ที่เหลือของวันเลือกน้ำเปล่าหรือไม่หวาน' : ''}</p></div>`),
        ($('wtop').textContent = ` ${top.n} ${fm(num(top.sug))} ก.`));
    $('stc').hidden = !m.length;
    $('stamps').innerHTML = [...m]
      .sort((a, b) => a.ts - b.ts)
      .map(
        x =>
          `<button data-m="${esc(x.id)}" aria-label="${esc(x.n)} ${fm(num(x.kcal))} kcal"><span class="stamp" style="--s:var(--s${1 + SL.findIndex(q => q[0] === slotOf(x))})">${pic(x)}</span><span>${esc(x.n)}</span></button>`,
      )
      .join('');
    const tot = dk.reduce((a, b) => a + b, 0);
    $('wsum').textContent = lg7
      ? `รวม ${fm(tot)} kcal จาก ${lg7} วันที่จด` + (av ? ` เฉลี่ยวันละ ${fm(av)} (${pct(av, T.kcal)}% ของเป้า ไม่รวมวันนี้)` : '')
      : 'สัปดาห์นี้ยังไม่ได้จด';
    $('week').innerHTML = ds
      .map(
        (d, i) =>
          `<button data-d="${d}" ${d > t ? 'disabled' : ''} aria-label="${short(d)} ${dk[i] ? fm(dk[i]) + ' kcal' : 'ไม่ได้จด'}"><div class="col"><i style="height:${T.kcal ? Math.min(100, (dk[i] / T.kcal / 1.4) * 100) : 0}%"></i></div><span class="${d === day ? 'sel' : ''}">${DW[dt(d).getDay()]}</span></button>`,
      )
      .join('');
    [
      ['h1', wts, 'scale', 'ชั่ง', ''],
      ['h2', wos, 'move', 'ขยับ', 'm'],
    ].forEach(
      ([i, a, ic, n, c]) =>
        ($(i).innerHTML = ds
          .map(d => {
            const y = on(a, d).length;
            return `<span class="dot ${c} ${y ? 'y' : ''}" role="img" aria-label="${n} ${short(d)} ${y ? 'ทำแล้ว' : 'ยังไม่มี'}">${y ? I(IC[ic]) : ''}</span>`;
          })
          .join('')),
    );
    const g = now - p.w0,
      V = `<svg viewBox="90 34 220 246" aria-hidden="true">`;
    $('two').innerHTML =
      `<div>${V}${doll(me, wide(p, p.w0), { still: 1 })}</svg><b>ตอนเริ่ม</b><br>${p.w0} กก.</div><div>${V}${doll(me, f, { still: 1, mood: low ? 'tired' : '' })}</svg><b>${near.length ? 'เฉลี่ย 7 วัน' : 'ล่าสุด'}</b><br>${now.toFixed(1)} กก. ${Math.abs(g) < 0.05 ? '(เท่าเดิม)' : `(${g > 0 ? '+' : '-'}${Math.abs(g).toFixed(1)})`}</div>`;
    // หน้ามื้ออาหาร
    const Lp = T.pro - s.pro;
    $('nt').textContent = Lp > 5 ? `ยังขาดโปรตีน ${fm(Lp)} ก.` : 'โปรตีนวันนี้พอแล้ว';
    $('nb').textContent =
      Lp > 5
        ? 'เช่น ' +
          [...FOOD]
            .sort((a, b) => Math.abs(a[1] - Lp) - Math.abs(b[1] - Lp))
            .slice(0, 3)
            .map(f => `${f[0]} (~${f[1]} ก.)`)
            .join(' หรือ ')
        : s.kcal < T.kcal * 0.75
          ? 'แต่พลังงานยังน้อยไป กินเพิ่มได้อีก อย่าข้ามมื้อ'
          : 'มื้อที่เหลือกินตามหิวได้เลย';
    $('meals').innerHTML = SL.map(([k, n], i) => {
      const g = m.filter(x => slotOf(x) === k).sort((a, b) => a.ts - b.ts);
      return `<div class="card"><div class="sh"><div class="row">${I(IC[k])}<h2 style="margin:0">${n}</h2></div><span>${g.length ? fm(sum(g, 'kcal')) + ' kcal' : `<span class="dim">${st(k, i)}</span>`}</span><button data-s="${k}">เพิ่ม</button></div>${g.length ? `<ul class="list" style="margin-top:12px">${g.map(x => `<li><button class="item i" data-m="${esc(x.id)}">${pic(x)}<span>${esc(x.n)}</span><b>${fm(num(x.kcal))} kcal</b><small>${esc(x.amt)}</small><small>โปรตีน ${fm(num(x.pro))} ก.</small></button></li>`).join('')}</ul>` : ''}</div>`;
    }).join('');
    const seen = new Set(),
      rec = mine(meals)
        .sort((a, b) => b.ts - a.ts)
        .filter(x => !seen.has(x.n) && seen.add(x.n))
        .slice(0, 8);
    $('again').innerHTML = rec.map(x => `<button data-a="${esc(x.id)}">${esc(x.n)}</button>`).join('');
    $('againh').hidden = $('again').hidden = !rec.length;
    const w = on(wts, day)[0],
      l = W.filter(x => x.d < day).at(-1);
    if (document.activeElement !== $('kg') && !warnKg) $('kg').value = w ? w.kg : $('kg').dataset.pend || '';
    $('kg').placeholder = l ? 'ครั้งก่อน ' + l.kg : 'เช่น ' + p.w0;
    if (!warnKg) $('wmsg').textContent = w ? 'บันทึกแล้ว พิมพ์ทับเพื่อแก้' : 'ชั่งตอนเช้าหลังเข้าห้องน้ำ เลขรายวันแกว่งได้ เป็นเรื่องปกติ';
    drawRef();
    drawMove();
    drawPast(p, T, W);
  }
  // ---- ไอคอนหน้าขยับ (วาดเอง กรอบ 48)
  const MI = {
    s: '<path d="M9 22h30v19H9z" fill="#fff"/><path d="M27 28h8v13h-8z" fill="#8fd3ff"/><path d="M13 28h10v7H13z" fill="#ffe08a"/><path d="M9 8h30l4 11H5z" fill="#fff"/><path d="M9 8h7.500l-1.500 11H5zM24 8h7.500L33 19h-9z" fill="#ff6b4a"/><path d="M5 19a4.750 4 0 009.500 0 4.750 4 0 009.500 0 4.750 4 0 009.500 0 4.750 4 0 009.500 0z" fill="#ffb59e"/>',
    c: '<path d="M27 18h13v24H27z" fill="#b9c4ff"/><path d="M9 6h19v36H9z" fill="#8fd3ff"/><path d="M13.500 11h3v4h-3zM20.500 11h3v4h-3zM13.500 19h3v4h-3zM20.500 19h3v4h-3zM13.500 27h3v4h-3zM20.500 27h3v4h-3zM32.500 23h3v4h-3zM32.500 31h3v4h-3z" fill="#fff3b8" stroke-width="1.500"/><path d="M15.500 35h6v7h-6z" fill="#fff"/><path d="M4 42h40"/>',
    a: '<circle cx="24" cy="24" r="17" fill="#ff6b6b"/><path d="M17 17l14 14M31 17L17 31" stroke="#fff" stroke-width="5"/>',
    h: '<path d="M10 22v19h28V22" fill="#fff3b8"/><path d="M5 24L24 7l19 17z" fill="#ff8a6e"/><path d="M20 29h8v12h-8z" fill="#8fd3ff"/>',
    g: '<path d="M15 24h18" stroke-width="5"/><path d="M9 13h7v22H9zM32 13h7v22h-7z" fill="#6f4be8"/><path d="M4 18h5v12H4zM39 18h5v12h-5z" fill="#b7a0ff"/>',
    mini: '<path d="M20 4h8M24 4v6M36 11l3 3"/><circle cx="24" cy="27" r="16" fill="#fff"/><path d="M24 27V11a16 16 0 0113.900 8z" fill="#ffc53d"/><path d="M24 27l8-4.600"/>',
    walk: '<g fill="none" stroke-linejoin="round"><path d="M24 26l7 8 1 9M24 26l-3 9-6 8" stroke="#1c8fe3" stroke-width="5"/><path d="M25 15l-1 11" stroke="#ff6b4a" stroke-width="7"/><path d="M25 15l7 6 4-1M25 15l-7 5-1 5" stroke="#f0b78d" stroke-width="3.500"/></g><circle cx="27" cy="7" r="4.500" fill="#f0b78d"/>',
    run: '<path d="M4 40h33l3 4H4z" fill="#b9c4ff"/><path d="M36 40l5-25h-7" fill="none" stroke-width="3"/><g fill="none" stroke-linejoin="round"><path d="M18 24l8 4-3 9M18 24l-3 7-9 1" stroke="#1c8fe3" stroke-width="4.500"/><path d="M21 13l-3 11" stroke="#ff6b4a" stroke-width="6.500"/><path d="M21 14l4 6 5-3M21 14l-8 2-2 5" stroke="#f0b78d" stroke-width="3.200"/></g><circle cx="24" cy="6.500" r="4" fill="#f0b78d"/>',
    sip: '<path d="M27 14l5-10h6" fill="none" stroke-width="3"/><path d="M13 14h22l-3 29H16z" fill="#fff"/><path d="M14 22h20l-2 21H16z" fill="#d9a06b"/><path d="M11 14h26" stroke-width="3.5"/><path d="M20 38h.1M24 35h.1M28 38h.1M24 40h.1" stroke-width="4"/>',
    pot: '<path d="M16 13c-3-3 3-5 0-9M24 13c-3-3 3-5 0-9M32 13c-3-3 3-5 0-9" fill="none"/><path d="M4 25h5M39 25h5" stroke-width="4"/><path d="M8 21h32v9c0 8-6 12-16 12S8 38 8 30z" fill="#b9c4ff"/><ellipse cx="24" cy="21" rx="16" ry="5" fill="#ff8a6e"/><path d="M18 21h4M27 20l4 1" stroke="#fff3b8" stroke-width="3"/>',
    bike: '<circle cx="34" cy="35" r="8" fill="#b9c4ff"/><path d="M8 44h34M16 44l3-20M19 34h15l2-17h-5" fill="none" stroke-width="3"/><path d="M13 24h10" stroke-width="4"/><g fill="none" stroke-linejoin="round"><path d="M18 22l9 3-2 10" stroke="#1c8fe3" stroke-width="4.500"/><path d="M22 11l-4 11" stroke="#ff6b4a" stroke-width="6.500"/><path d="M22 12l5 6 6-1" stroke="#f0b78d" stroke-width="3.200"/></g><circle cx="25" cy="5.500" r="4" fill="#f0b78d"/>',
  };
  const mi = (k, s = 48) =>
    `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" stroke="#3b2a22" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MI[k]}</svg>`;
  // ไฟแคล: เลข kcal อยู่ในเปลวไฟ
  const fire = (k, s = 76, c = '') => {
    const t = fm(k);
    return `<svg class="fire ${c}" width="${s}" height="${s * 1.15}" viewBox="0 0 80 92" role="img" aria-label="${t} แคล"><path d="M40 3c4 15 22 23 28 43 6 22-8 43-28 43S5 71 12 48c2-8 8-12 10-22 6 4 8 8 9 12 7-8 11-19 9-35z" fill="#ff6b2c"/><path d="M40 28c6 12 23 18 22 37-1 14-11 21-22 21s-22-8-22-21c0-12 16-20 22-37z" fill="#ffd84d"/><text x="40" y="${s < 60 ? 74 : 67}" font-size="${(s < 60 ? 32 : 27) - (t.length > 3 ? 10 : t.length > 2 ? 6 : 0)}">${t}</text>${s < 60 ? '' : '<text x="40" y="80" font-size="13">แคล</text>'}</svg>`;
  };
  // ---- ตัวบอดี้: วาดครึ่งขวาแล้วสะท้อน [กล้าม, เส้น] ด้านหน้า / ด้านหลัง
  const ARM = [
      ['delt', 'M79 39c8 0 12 7 12 17-4-1-9-4-12-9z'],
      ['fore', 'M88 80h6c4 8 5 17 5 25l-5 1c-3-9-6-17-6-26z'],
    ],
    MUS = [
      [
        ...ARM,
        ['trap', 'M61 33l5-1c3 4 8 6 12 7l-14 1z'],
        ['chest', 'M61 42l16-1c2 7 5 11 4 16-5 6-14 6-20 2z'],
        ['bi', 'M83 55c4 1 7 4 9 7 2 8 2 13 0 17-5-1-8-9-9-24z'],
        ['abs', 'M61 63h9v9h-9zM61 74h9v9h-9zM61 85h9v9h-9zM61 96h9l-3 13h-6z'],
        ['obl', 'M72 64l8-4c-1 12-4 22-2 33l-6 8z'],
        ['quad', 'M75 103c7 5 9 17 7 31-1 8-3 14-6 15-5-9-6-27-1-46zM64 117c6 1 7 13 9 29-4 5-7 2-8-4-2-8-3-16-1-25z'],
        ['calf', 'M68 157c-2 9 0 21 2 32h5c4-11 5-23 2-32z'],
      ],
      [
        ...ARM,
        ['trap', 'M61 31l4 0c4 6 11 8 14 9l-9 10-9 21z'],
        ['lat', 'M70 53l10-4c2 11-1 23-4 33l-14 6-1-13z'],
        ['tri', 'M83 55c4 1 7 4 9 7 2 8 2 13 0 17-5-1-8-9-9-24z'],
        ['low', 'M61 91l14-6 1 10-14 5z'],
        ['glute', 'M61 102c9-6 19-4 21 6 2 10-4 16-11 15s-10-7-10-21z'],
        ['ham', 'M64 126c6 2 13 1 18-3 1 12-2 21-5 27H67c-2-8-4-16-3-24z'],
        ['calf', 'M67 155c-2 9-1 20 3 28h6c4-8 4-19 1-28z'],
      ],
    ];
  const MN = {
      quad: 'ต้นขาหน้า',
      ham: 'ต้นขาหลัง',
      glute: 'ก้น',
      calf: 'น่อง',
      chest: 'อก',
      lat: 'ปีกหลัง',
      trap: 'บ่าและหลังบน',
      delt: 'ไหล่',
      bi: 'แขนหน้า',
      tri: 'แขนหลัง',
      abs: 'หน้าท้อง',
      obl: 'เอวข้าง',
      low: 'หลังล่าง',
    },
    FM = {
      leg: ['quad', 'ham', 'glute', 'calf'],
      up: ['chest', 'lat', 'trap', 'delt', 'bi', 'tri'],
      full: [...Object.keys(MN), 'fore'],
    },
    XM = {
      squat: ['quad', 'glute', 'ham'],
      push: ['chest', 'tri', 'delt', 'abs'],
      bridge: ['glute', 'ham'],
      bug: ['abs', 'obl'],
      lunge: ['quad', 'glute', 'ham'],
      bird: ['low', 'glute', 'abs'],
      plank: ['abs', 'obl', 'delt'],
      goblet: ['quad', 'glute', 'abs'],
      lat: ['lat', 'bi'],
      bench: ['chest', 'tri', 'delt'],
      rdl: ['ham', 'glute', 'low'],
      row: ['lat', 'trap', 'bi'],
      ohp: ['delt', 'tri'],
      lr: ['delt'],
      pike: ['delt', 'tri', 'chest'],
      yr: ['trap', 'delt', 'low'],
      walk: ['quad', 'ham', 'glute', 'calf'],
      run: ['quad', 'ham', 'glute', 'calf'],
      bike: ['quad', 'glute', 'ham', 'calf'],
    };
  const body = on =>
    `<svg class="bd" viewBox="14 0 188 210" aria-hidden="true">${MUS.map((m, i) => {
      const half = `<path d="M60 30h5c3 6 12 8 17 9 8 2 11 9 11 18 3 8 3 15 2 22 4 9 5 18 5 26 4 6 2 13-2 14-4 0-6-6-5-12-4-9-7-18-7-27-2-5-4-10-4-15-2 11-5 20-4 29 5 9 7 20 6 32 0 10-3 18-5 26 4 14 0 26-3 40 5 5 7 8 5 10H69c-2-3-1-7 0-11-3-14-5-28-3-40-3-10-5-20-5-29h-1z" fill="#f6dfca"/>${m.map(([k, d]) => `<path d="${d}" fill="${on.includes(k) ? '#f4431f' : '#e0c2a8'}" stroke="#fff6ec" stroke-width="1"/>`).join('')}`;
      return `<g transform="translate(${i * 96})">${half}<g transform="matrix(-1 0 0 1 120 0)">${half}</g><path d="M55 22h10v12H55z" fill="#f6dfca"/><ellipse cx="60" cy="15" rx="10" ry="12.500" fill="#f6dfca"/><path d="${i ? 'M49 16C48-3 72-3 71 16c0 9-5 12-11 12s-11-3-11-12z' : 'M49 14C48-3 72-3 71 14c-4-7-18-7-22 0z'}" fill="#3b2a22"/></g>`;
    }).join('')}</svg>`;
  const hit = k => XM[k].map(m => MN[m]).join(' ');
  const burnT = m => `เบิร์นไป ${fm(m.k)} จาก ${fm(m.goal)} kcal`;
  const FULLD = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'];
  function moveCur() {
    const mon = monOf(day),
      ds = [...Array(7)].map((_, i) => add(mon, i)),
      h = mine(wos),
      did = (f, d) =>
        new Set(h.filter(x => x.d >= mon && x.d <= ds[6] && x.plan.startsWith(f + '-')).map(x => x.d)).size >=
        ds.filter(e => e <= d && focAt(e) === f).length;
    // วันพัก: เสนอวันที่พลาดในสัปดาห์นี้ก่อน ไม่งั้นเอาครั้งถัดไป
    const today_ = focAt(day),
      miss = ds.filter(d => d < day && focAt(d) && !did(focAt(d), d))[0],
      nxt = [...Array(8)].map((_, i) => add(day, i + 1)).find(d => focAt(d)),
      rec = today_ || (miss ? focAt(miss) : nxt ? focAt(nxt) : 'leg');
    const f = foc || rec,
      last = [...h].sort((a, b) => b.ts - a.ts).find(x => isF(x.plan)),
      l = loc || (last ? last.plan.slice(-1) : 'h'),
      cur = plan === 'mini' || isC(plan) ? plan : f + '-' + l;
    return { mon, ds, today_, miss, nxt, rec, f, l, cur };
  }
  function drawMove() {
    if (!P()) return;
    const h = mine(wos).sort((a, b) => b.ts - a.ts),
      c = moveCur(),
      { cur, f, ds, mon } = c,
      q = PL(cur),
      dn = on(wos, day),
      wk = weekNo(day),
      ph = phOf(wk),
      n7 = wdOf().length;
    const md = moveDay(day),
      full = isC(cur) ? cK(cur, wmin) : planK(q),
      isT = day === today(),
      D = isT ? 'วันนี้' : FULLD[dt(day).getDay()];
    // กินไป ลบ ออกกำลัง: ท่าที่เลือกถ้าทำครบ รวมกับที่บันทึกไปแล้ว (อายุน้อยกว่า 18 หรือน้ำหนักต่ำกว่าเกณฑ์ ไม่โชว์การหัก)
    {
      const pr = P(),
        ea = on(meals, day),
        E = Math.round(sum(ea, 'kcal')),
        all = put(cart, isC(cur) ? item() : { plan: cur, done: q.e, kg: {}, feel: {} }),
        ex = all.reduce(
          (t, x) =>
            t + Math.max(0, itK(x) - (isC(x.plan) ? 0 : dn.filter(y => y.plan === x.plan).reduce((a, y) => a + wK(y), 0))),
          0,
        ),
        B = Math.round(md.k + ex),
        safe = age(pr) >= 18 && bmi(pr, kgNow()) >= 18.5,
        Z = (10 * pr.w0 + 6.25 * pr.h - 5 * age(pr) + (pr.sex === 'm' ? 5 : -161)) * 1.45;
      $('eb').innerHTML =
        `<h2>${isT ? 'วันนี้' : 'วัน' + D}กินไปเท่าไหร่</h2>` +
        (!ea.length
          ? `<p>ยังไม่ได้จดมื้อของวันนี้ จดแล้วจะเห็นว่ากินไปกี่แคล และท่าที่เลือกช่วยลดได้เท่าไหร่</p><button class="main" data-eat style="margin-top:12px">จดมื้อ</button>`
          : `<ul class="ate">${ea.map(x => `<li>${pic(x)}<span>${esc(x.n)}</span><b>${fm(num(x.kcal))}</b></li>`).join('')}</ul>` +
            (safe
              ? `<div class="eb"><div><span class="big">${fm(E)}</span><small>แคลที่กิน</small></div><span>−</span><div>${fire(B, 72)}<small>ถ้าทำครบ</small></div><span>=</span><div><span class="big">${fm(Math.max(0, E - B))}</span><small>แคลที่เหลือ</small></div></div><div class="bar" aria-hidden="true"><i style="flex:1"></i><i class="cut" style="width:${E ? Math.min(100, (B / E) * 100) : 0}%"></i></div><p>${all.length > 1 ? `ทำครบทั้ง ${all.length} อย่างในชุดวันนี้` : isC(cur) ? `${q.n} ${wmin} นาที` : `ทำ${q.n} ครบทุกท่า`} ลดได้ ${fm(ex)} แคล${md.k ? ` รวมที่บันทึกแล้ว ${fm(md.k)}` : ''}</p>${target(pr).pro ? `<p>โปรตีน ${fm(sum(ea, 'pro'))} จาก ${target(pr).pro} ก.${isUp() && sum(ea, 'pro') < target(pr).pro ? ` อีก ${fm(target(pr).pro - sum(ea, 'pro'))} ก. ให้ไหล่กับหลังขึ้น` : ''}</p>` : ''}<p class="dim">ร่างกายใช้พลังงานเองอยู่แล้ววันละราว ${fm(Z)} แคล ไม่ต้องออกให้หมดที่กิน</p>`
              : `<p class="q">รวม ${fm(E)} แคล</p>`));
    }
    $('focs').innerHTML = Object.entries(FOC)
      .map(
        ([k, x]) =>
          `<button data-fo="${k}" aria-pressed="${k === f}">${body(FM[k])}<span>${x.n}${k === c.today_ ? '<small>ตามแผนวันนี้</small>' : ''}</span></button>`,
      )
      .join('');
    {
      const T = ds.filter(d => focAt(d)),
        X = foc && foc !== c.today_;
      $('fop').textContent = T.length
        ? `แผนสัปดาห์นี้: ${T.map(d => `${DW[dt(d).getDay()]} ${FOC[focAt(d)].sh}`).join(', ')}`
        : 'สัปดาห์นี้ไม่มีวันเล่นท่าเวทในแผน';
      if (X) $('fop').textContent += ` (ที่เลือกอยู่คือเล่นเพิ่ม แผนไม่เปลี่ยน)`;
      $('forst').hidden = !ds.some(d => P().fx?.[d]);
    }
    $('plans').innerHTML = [
      [f + '-h', 'ที่บ้าน'],
      [f + '-g', 'ฟิตเนส'],
      ['mini', '2 นาที'],
      ['run', 'ลู่วิ่ง'],
      ['bike', 'จักรยาน'],
      ['walk', 'เดิน'],
    ]
      .map(([k, n]) => {
        const x = PL(k),
          kc = isC(k) ? cK(k, wmin) : planK(x),
          mn = isC(k) ? wmin : x.e.length * exMin(x);
        return `<button data-w="${k}" aria-pressed="${k === cur}">${mi(isF(k) ? k.slice(-1) : k, 52)}<span>${n}<small>${Math.round(mn)} นาที ~${fm(kc)} แคล</small></span></button>`;
      })
      .join('');
    $('wos').innerHTML =
      h
        .slice(0, 12)
        .map(
          x =>
            `<li class="row"><span class="grow">${esc(PL(x.plan)?.n || x.plan)}<br><small>${short(x.d)} ${isC(x.plan) ? `${SP(x.sp) ? SP(x.sp)[0] + ' ' : ''}${fm(wM(x))} นาที` : `ทำ ${x.done?.length || 0} ท่า`} ~${fm(wK(x))} kcal</small></span><button data-x="${esc(x.id)}">ลบ</button></li>`,
        )
        .join('') || '<li class="dim">ยังไม่มี เริ่มจากแบบ 2 นาทีก็ได้</li>';
    // สัปดาห์
    const did = sesDays(mon, ds[6]),
      wx = h.filter(x => x.d >= mon && x.d <= ds[6]),
      wkM = wx.reduce((a, x) => a + wM(x), 0);
    // wo = เลื่อนดูสัปดาห์อื่น
    const vm = add(mon, wo * 7),
      vs = [...Array(7)].map((_, i) => add(vm, i)),
      vh = h.filter(x => x.d >= vm && x.d <= vs[6]),
      vk = vh.reduce((a, x) => a + wK(x), 0),
      vd = sesDays(vm, vs[6]),
      vn = vs.filter(d => focAt(d)).length,
      wg = Math.max(1, Math.round((vs.reduce((a, d) => a + burnGoal(d), 0) * 5) / 7)),
      pc1 = (a, b) => (b ? Math.round((a / b) * 100) : 0);
    $('wkh').textContent = wo === 0 ? 'แผนสัปดาห์นี้' : wo === 1 ? 'แผนสัปดาห์หน้า' : `แผน ${short(vm)} ถึง ${short(vs[6])}`;
    $('wkpv').disabled = wo <= -4;
    $('wknx').disabled = wo >= 10;
    $('wkb').style.width = Math.min(100, pc1(vd, vn)) + '%';
    $('wkp').textContent = vn ? `ท่าเวท ${vd} จาก ${vn} ครั้ง (${pc1(vd, vn)}%)` : 'สัปดาห์นี้ไม่มีวันเล่นท่าเวท';
    $('wke').textContent = `พลัง ${fm(vk)} จาก ${fm(wg)} kcal (${pc1(vk, wg)}%) เท่ากับเต็มหลอดราว 5 ใน 7 วัน`;
    $('wkeb').style.width = Math.min(100, pc1(vk, wg)) + '%';
    $('wkl').innerHTML = vs
      .map(d => {
        const g = focAt(d),
          a = on(wos, d),
          k = a.reduce((t, x) => t + wK(x), 0);
        return `<li class="${d === day ? 'now' : ''}"><span>${DW[dt(d).getDay()]} ${dt(d).getDate()}</span><span>${g ? FOC[g].n : '<span class="dim">พัก</span>'}<br><small>${a.length ? `${fm(k)} kcal (${moveDay(d).pct}%)` : d < today() ? (g && h.some(x => x.d <= d) ? 'ข้ามไป ไม่เป็นไร' : '') : g ? `ท่าเวท ~${fm(planK(PL(g + '-' + c.l, d)))} เป้า ${fm(burnGoal(d))} kcal` : `เป้า ${fm(burnGoal(d))} kcal`}</small></span></li>`;
      })
      .join('');
    $('wds').innerHTML = [1, 2, 3, 4, 5, 6, 0]
      .map(i => `<button data-wd="${i}" aria-pressed="${wdOf().includes(i)}" aria-label="${FULLD[i]}">${DW[i]}</button>`)
      .join('');
    // เดือน
    const d0 = new Date(dt(day).getFullYear(), dt(day).getMonth() + mof, 1),
      y = d0.getFullYear(),
      mo = d0.getMonth(),
      first = iso(new Date(y, mo, 1)),
      nd = new Date(y, mo + 1, 0).getDate(),
      pad = (dt(first).getDay() + 6) % 7,
      all = [...Array(nd)].map((_, i) => add(first, i));
    $('capv').disabled = mof <= -3;
    $('canx').disabled = mof >= 3;
    $('calh').textContent = `ทั้งเดือน ${MO[mo]} ทำแล้ว ${sesDays(first, all[nd - 1])} ครั้ง`;
    $('cal').innerHTML =
      [1, 2, 3, 4, 5, 6, 0].map(i => `<span>${DW[i]}</span>`).join('') +
      '<div></div>'.repeat(pad) +
      all
        .map((d, i) => {
          const g = focAt(d),
            a = on(wos, d).length,
            pl = g && d >= today();
          return `<div class="${a ? 'dn' : pl ? 'pl' : ''} ${d === today() ? 'td' : ''}" aria-label="${short(d)} ${a ? 'ทำแล้ว' : g ? FOC[g].n : 'พัก'}">${i + 1}<br>${a ? '✓' : pl ? FOC[g].sh.replace('ทั้งตัว', 'ตัว') : ''}</div>`;
        })
        .join('');
    $('phs').innerHTML =
      PH.map((x, i) => {
        const a = i ? PH[i - 1][0] + 1 : 1,
          on_ = x === ph;
        return `<li><h3>สัปดาห์ที่ ${a} ถึง ${x[0]}${on_ ? ' (ตอนนี้)' : ''}</h3><p>${x[3]} ท่าละ ${x[1]} รอบ วันพักถ้าอยากเดิน ${x[2]} นาทีพอ</p></li>`;
      }).join('') + '<li class="dim">นับจากครั้งที่ทำจริง ถ้าหายไปหลายวันแผนจะรอ ไม่ข้ามไปขั้นที่หนักกว่า</li>';
    const T = target(P()),
      pr = P(),
      B = 10 * pr.w0 + 6.25 * pr.h - 5 * age(pr) + (pr.sex === 'm' ? 5 : -161),
      lg = walkK(150);
    $('bgt').textContent = `เป้าตอนนี้ ${fm(burnGoal(day))} kcal ต่อวัน${pr.burn ? ' (ตั้งเอง)' : ' (เพิ่มให้เองตามขั้นของแผน)'}`;
    $('bgs').innerHTML = [[0, `ตามแผน`, bgK(autoM(day))], ...BG.map(([m, n]) => [m, n, bgK(m)])]
      .map(
        ([m, n, k]) =>
          `<button data-bg="${m}" aria-pressed="${m === num(pr.burn)}">${n} <small style="color:inherit">${k} kcal</small></button>`,
      )
      .join('');
    $('burn').innerHTML = [
      age(pr) >= 18 ? ['ร่างกายเบิร์นเองอยู่แล้ว', `อยู่เฉย ๆ วันละราว ${fm(B)} kcal รวมยืนทำงานเป็นราว ${fm(B * 1.45)} kcal`] : null,
      ['ทำไมเริ่มเท่านี้', `เป้าเริ่มต้นเท่ากับเดินราว 10 นาที แล้วเพิ่มเป็น 15 และ 22 นาทีตามขั้นของแผน เต็มหลอดสัปดาห์ละ 5 วันก็พอ`],
      [
        'เป้าระยะยาว',
        `องค์การอนามัยโลกแนะนำขยับปานกลางสัปดาห์ละ 150 นาทีขึ้นไป บวกฝึกกล้ามเนื้อ 2 วัน 150 นาทีนั้นถ้าเดินคือราว ${fm(lg)} kcal ต่อสัปดาห์ หรือวันละ ${fm(lg / 7)} kcal สัปดาห์นี้ขยับรวม ${fm(wkM)} นาที`,
      ],
      ['เลขดูน้อย เป็นเรื่องปกติ', 'ท่าฝึกกล้ามเนื้อเบิร์นไม่มาก แต่ช่วยให้แข็งแรงและไม่โทรม ให้ดูว่าทำครบวันไหมมากกว่าดู kcal'],
      [
        'ไม่ต้องกินชดเชย',
        `เป้าการกิน${T.kcal ? ` ${fm(T.kcal)} kcal ` : ''}รวมการขยับในแต่ละวันไว้แล้ว ยกเว้นวันที่เบิร์นเกิน 200 kcal ให้กินเพิ่มได้ราวครึ่งหนึ่งของที่เบิร์น`,
      ],
      ['คิดยังไง', `ค่าความหนักของท่า × น้ำหนัก ${fm(kgNow())} กก. × ชั่วโมง นับช่วงพักด้วย เป็นค่าประมาณ นาฬิกาอาจบอกไม่เท่ากัน`],
    ]
      .filter(Boolean)
      .map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`)
      .join('');
    // หน้าแรก
    $('mvh').innerHTML =
      `${ring(md.pct, 'var(--pro)', `<b>${md.pct}%</b>`)}<span><h3>พลังขยับ${D}</h3><small>${burnT(md)}${md.pct >= 100 ? ' เต็มหลอดแล้ว' : ` อีก ${fm(md.left)}`}<br>ไฟสัปดาห์นี้ ${fm(wkS(mon).k)} แคล<br>${c.today_ ? FOC[c.today_].n : 'พักท่าเวท'} ท่าเวทสัปดาห์นี้ ${did}/${n7}</small></span>`;
    drawEx(h, c, q);
    drawPile();
    drawFire();
  }
  // ---- น้ำหนักแนะนำ: เริ่ม = สัดส่วนน้ำหนักตัวของคนเพิ่งเริ่ม (ค่าประมาณ ตั้งใจให้เบาไว้ก่อน) แล้วปรับจากที่กดบอกว่าเบา พอดี หนัก
  const DBS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20, 22.5, 25, 27.5, 30],
    WT = {
      goblet: [0.12, 'ลูกเดียว'],
      rdl: [0.1, 'ต่อข้าง'],
      bench: [0.08, 'ต่อข้าง'],
      ohp: [0.06, 'ต่อข้าง'],
      lr: [0.04, 'ต่อข้าง'],
      lat: [0.3, 'บนเครื่อง', 1],
      row: [0.3, 'บนเครื่อง', 1],
    };
  const near5 = x => Math.max(5, Math.round(x / 5) * 5),
    wStart = k => {
      const x = WT[k][0] * kgNow() * (P().sex === 'm' ? 1.6 : 1);
      return WT[k][2] ? near5(x) : DBS.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
    },
    wStep = (k, v, d) =>
      WT[k][2]
        ? Math.max(5, d > 0 ? Math.floor(v / 5) * 5 + 5 : Math.ceil(v / 5) * 5 - 5)
        : d > 0
          ? (DBS.find(x => x > v) ?? v)
          : ([...DBS].reverse().find(x => x < v) ?? 1);
  const wLog = k =>
    mine(wos)
      .filter(x => x.d <= day && num(x.kg?.[k]) > 0)
      .sort((a, b) => b.ts - a.ts);
  function wAdv(k) {
    const a = wLog(k);
    if (!a.length) return { v: wStart(k), c: 'เริ่มที่นี่ก่อน', t: `ลองเซ็ตแรกดู ถ้าครบ ${EX[k].hi} ครั้งแล้วยังไหวอีกเกิน 4 ครั้ง คือเบาไป` };
    const v = num(a[0].kg[k]),
      f = a[0].feel?.[k],
      up = wStep(k, v, 1),
      dn = wStep(k, v, -1);
    if (a[0].d < add(day, -21)) return { v: dn, c: 'เบาลงก่อน', t: `หยุดไปเกิน 3 สัปดาห์ จาก ${v} กก. เริ่มเบาลง 1 ขั้น` };
    if (f === 'hard') return { v: dn, c: 'ลด 1 ขั้น', t: `ครั้งก่อน ${v} กก. หนักไป ครั้งนี้ลด 1 ขั้น ให้ทำได้ครบ ${EX[k].lo} ครั้งท่าสวย` };
    if (f === 'easy')
      return { v: up, c: 'เพิ่ม 1 ขั้น', t: `ครั้งก่อน ${v} กก. เบาไป ครั้งนี้เพิ่ม 1 ขั้น ถ้าทำไม่ถึง ${EX[k].lo} ครั้ง กลับมา ${v} กก.` };
    let n = 0;
    while (a[n] && num(a[n].kg[k]) === v && a[n].feel?.[k] !== 'hard') n++;
    const ds = new Set(a.slice(0, n).map(x => x.d)).size;
    if (ds >= 3 && a[n - 1].d <= add(day, -7))
      return { v: up, c: 'ถึงเวลาเพิ่ม', t: `ยก ${v} กก. มาแล้ว ${ds} วัน ครบ 1 สัปดาห์ ลองเพิ่ม 1 ขั้น` };
    return { v, c: 'คงไว้ก่อน', t: `ครั้งก่อน ${v} กก. พอดี ยกเท่าเดิมให้ครบ 3 วันและครบ 1 สัปดาห์ก่อนเพิ่ม (ตอนนี้ ${ds} วัน)` };
  }
  const kgOf = k => kgs[k] ?? wAdv(k).v;
  function drawLift() {
    const up = isUp(),
      ks = up ? ['ohp', 'lr', 'lat', 'row', 'bench', 'goblet', 'rdl'] : ['goblet', 'rdl', 'lat', 'row', 'bench', 'ohp', 'lr'];
    $('lfi').textContent =
      `เลขเริ่มต้นคิดจากน้ำหนักตัว ${fm(kgNow())} กก. ของคนเพิ่งเริ่ม เป็นค่าประมาณ ไม่ได้คิดจากแคลที่กินหรือแคลที่อยากเบิร์น เพราะยกหนักขึ้นเบิร์นเพิ่มแค่นิดเดียว แต่กล้ามขึ้นชัดกว่า`;
    $('lfl').innerHTML = ks
      .map(k => {
        const a = wLog(k)
            .slice(0, 7)
            .reverse()
            .map(x => num(x.kg[k])),
          s = wAdv(k),
          mx = Math.max(s.v, ...a);
        return `<li><h3>${EX[k].n}</h3>${a.length ? `<div class="hb" aria-hidden="true">${a.map(v => `<i style="height:${(v / mx) * 100}%"></i>`).join('')}<i class="nx" style="height:${(s.v / mx) * 100}%"></i></div><p>เริ่มที่ ${num(wLog(k).at(-1).kg[k])} ล่าสุด ${a.at(-1)} กก. ${WT[k][1]}</p>` : ''}<p><b>ครั้งหน้า ${s.v} กก. ${WT[k][1]}</b> ${s.c}</p>${a.length ? `<p class="dim">${s.t}</p>` : ''}</li>`;
      })
      .join('');
  }
  let fsub = 'pile';
  function drawFire() {
    const p = P();
    $('fseg').innerHTML = [
      ['pile', 'ไฟและของขวัญ'],
      ['plan', 'แผน'],
      ['lift', 'น้ำหนักที่ยก'],
    ]
      .map(([k, n]) => `<button data-fs="${k}" aria-pressed="${k === fsub}">${n}</button>`)
      .join('');
    for (const k of ['pile', 'plan', 'lift']) $('fs-' + k).hidden = k !== fsub;
    const u = isUp(),
      ad = age(p) >= 18,
      gk = target({ ...p, goal: 'gain' }).kcal;
    $('bfs').innerHTML = [
      ['', 'สมส่วนทั้งตัว', 'full'],
      ['up', 'ท่อนบน ไหล่กว้าง', 'up'],
    ]
      .map(
        ([k, n, m]) =>
          `<button data-bf="${k}" aria-pressed="${(k === 'up') === u}">${body(m === 'up' ? ['delt', 'lat', 'trap', 'chest'] : FM[m])}<span>${n}</span></button>`,
      )
      .join('');
    $('bft').textContent = u
      ? `ท่อนบน 2 วัน ขา 1 วันต่อสัปดาห์ เน้นไหล่ข้างกับปีกหลังซึ่งทำให้ตัวดูกว้าง ยังเก็บวันขาไว้ให้สมส่วน สัปดาห์ที่ว่างไม่ถึง 3 วันจะเป็นวันทั้งตัวที่มีท่าไหล่กับหลังด้วย ถ้าทำสม่ำเสมอ มักเริ่มเห็นความต่างราว 2 ถึง 3 เดือน`
      : 'ขา ท่อนบน และทั้งตัว อย่างละ 1 วันต่อสัปดาห์';
    $('bfg').hidden = !(u && ad && !p.kcal && p.goal === 'keep');
    $('bfg').textContent = `ตั้งเป้ากินแบบเพิ่มกล้าม ${fm(gk)} แคล (ตอนนี้ ${fm(target(p).kcal)})`;
    drawLift();
  }
  // ---- ชุดวันนี้: เลือกหลายอย่างแล้วบันทึกพร้อมกัน cart = [{plan, sp, done, kg, feel, min}]
  let cart = [];
  const nm = x => `${PL(x.plan)?.n || x.plan}${isC(x.plan) ? ` ${SP(x.sp) ? SP(x.sp)[0] + ' ' : ''}${fm(x.min)} นาที` : ''}`;
  const itK = x =>
    isC(x.plan)
      ? ((x.plan === 'run' ? TM[x.sp][2] : x.plan === 'bike' ? BK[x.sp][2] : WALK) * kgNow() * x.min) / 60
      : x.done.reduce((a, k) => a + exK(k, PL(x.plan)), 0);
  const item = () => {
    const { cur } = moveCur(),
      Q = PL(cur);
    if (isC(cur))
      return {
        plan: cur,
        ...(cur === 'run' ? { sp: spd } : cur === 'bike' ? { sp: bsp } : {}),
        done: [cur],
        kg: {},
        feel: {},
        min: wmin,
      };
    const dn = Q.e.filter(k => tick[k]);
    if (!dn.length) return null;
    const kg = Object.fromEntries(dn.filter(k => EX[k].kg && num(kgOf(k)) > 0).map(k => [k, num(kgOf(k))]));
    return { plan: cur, done: dn, kg, feel: Object.fromEntries(Object.entries(feel).filter(([k, v]) => v && kg[k])) };
  };
  const put = (a, x) => {
    const o = !isC(x.plan) && a.find(y => y.plan === x.plan);
    return o
      ? a.map(y =>
          y === o
            ? {
                ...o,
                done: PL(x.plan).e.filter(k => o.done.includes(k) || x.done.includes(k)),
                kg: { ...o.kg, ...x.kg },
                feel: { ...o.feel, ...x.feel },
              }
            : y,
        )
      : [...a, x];
  };
  // ย้ายไปแบบอื่นทั้งที่ติ๊กไว้ = เก็บลงชุดให้เอง ไม่หาย
  const stash = () => {
    const x = item();
    if (x && !isC(x.plan)) {
      cart = put(cart, x);
      toast('เก็บท่าที่ติ๊กไว้ลงชุดวันนี้แล้ว');
    }
  };
  function drawCart() {
    const x = item(),
      a = x ? put(cart, x) : cart,
      cc = isC(moveCur().cur);
    $('cart').hidden = !cart.length;
    $('cart').innerHTML = cart.length
      ? `<li style="display:block;background:none;padding:0"><b>ชุดวันนี้ ยังไม่ได้บันทึก</b></li>` +
        cart
          .map(
            (y, i) =>
              `<li>${mi(isF(y.plan) ? y.plan.slice(-1) : y.plan, 44)}<span>${esc(nm(y))}${isC(y.plan) ? '' : `<br><small>${y.done.length} ท่า</small>`}</span>${fire(itK(y), 40)}<button data-cx="${i}" aria-label="เอา ${esc(nm(y))} ออก">×</button></li>`,
          )
          .join('')
      : '';
    $('add').hidden = !x;
    $('add').textContent = cc ? 'ใส่ชุดวันนี้ แล้วเลือกอย่างอื่นต่อ' : 'เก็บท่าที่ติ๊ก แล้วเลือกอย่างอื่นต่อ';
    $('done').textContent = cart.length
      ? `บันทึก${a.length > 1 ? `ทั้ง ${a.length} อย่าง` : 'ชุดวันนี้'} ได้ ${fm(a.reduce((t, y) => t + itK(y), 0))} แคล`
      : 'บันทึกว่าขยับแล้ว';
  }
  // ---- ไฟสะสมและของขวัญ: ขั้นใหญ่ = WHO 150 นาที/สัปดาห์ คิดเป็นแคลตามน้ำหนักตัว และขยับ 3 วันขึ้นไป / ขั้นเล็ก = เป้าสัปดาห์ของแผน
  const wks = m => [...Array(7)].map((_, i) => add(m, i)),
    wGoal = m => Math.max(1, Math.round((wks(m).reduce((a, d) => a + burnGoal(d), 0) * 5) / 7)),
    r10 = x => Math.round(x / 10) * 10,
    T2 = () => r10(walkK(150)),
    T1 = m => r10(Math.min(T2() * 0.75, Math.max(walkK(50), wGoal(m))));
  const wkS = m => {
    const a = mine(wos).filter(x => x.d >= m && x.d <= add(m, 6)),
      k = Math.round(a.reduce((t, x) => t + wK(x), 0)),
      n = new Set(a.map(x => x.d)).size;
    return { k, n, a: k >= T1(m), b: k >= T2() && n >= 3 };
  };
  const RW = { a: ['ชานมไข่มุก', 'ไอติม', 'ขนมหรือเค้ก', 'ของชิ้นเล็ก'], b: ['ชาบู', 'ปิ้งย่าง', 'ซูชิ', 'ไปนวด'] },
    rwN = t => (RW[t].includes(P().rw?.[t]) ? P().rw[t] : RW[t][0]);
  function drawPile() {
    const p = P(),
      m = monOf(day),
      s = wkS(m),
      mo = day.slice(0, 7),
      ma = mine(wos).filter(x => x.d.startsWith(mo)),
      mk = ma.reduce((t, x) => t + wK(x), 0),
      dk = moveDay(day).k,
      isT = day === today(),
      tw = m === monOf(today()),
      safe = age(p) >= 18 && bmi(p, kgNow()) >= 18.5,
      F = (k, z) => fire(k, z, k ? '' : 'no');
    $('f3').innerHTML = [
      [dk, 64, isT ? 'วันนี้' : short(day), ''],
      [s.k, 80, tw ? 'สัปดาห์นี้' : 'สัปดาห์นั้น', `ขยับ ${s.n} วัน`],
      [mk, 98, 'เดือน ' + MO[+mo.slice(5) - 1], `ขยับ ${new Set(ma.map(x => x.d)).size} วัน`],
    ]
      .map(([k, z, n, t]) => `<div>${F(k, z)}<b>${n}</b><small>${t || '&nbsp;'}</small></div>`)
      .join('');
    $('f7').innerHTML = wks(m)
      .map(d => `<div class="${d === day ? 'now' : ''}">${F(moveDay(d).k, 38)}${DW[dt(d).getDay()]}</div>`)
      .join('');
    $('eatup').hidden = !(dk > 200);
    $('eatup').textContent = `วันนี้เบิร์นเยอะแล้ว กินเพิ่มได้ราว ${fm(r10(dk / 2))} แคล เน้นโปรตีน แล้วพักให้พอ`;
    const w = [3, 2, 1, 0].map(i => add(m, -7 * i)).map(x => [x, wkS(x)]),
      mx = Math.max(T2(), ...w.map(x => x[1].k));
    $('w4').innerHTML = w
      .map(
        ([x, y]) =>
          `<span>${short(x)}</span><div class="bar"><i style="width:${(y.k / mx) * 100}%"></i></div><span>${fm(y.k)} แคล</span>`,
      )
      .join('');
    $('gifts').hidden = !safe;
    if (!safe) return;
    const t1 = T1(m),
      t2 = T2(),
      used = (x, t) => !!p.rwu?.[x]?.[t],
      pos = t => Math.min(100, (t / t2) * 100),
      lm = add(m, -7),
      ls = wkS(lm),
      btn = (x, t, n) =>
        used(x, t)
          ? `<p class="dim">ใช้แล้ว อร่อยไหม <button data-un="${x}" data-g="${t}">ยังไม่ได้ใช้</button></p>`
          : `<button class="main" data-use="${x}" data-g="${t}">${n}</button>`;
    $('gifts').innerHTML =
      `<h2>ของขวัญ${tw ? 'สัปดาห์นี้' : 'ของสัปดาห์นั้น'}</h2><div class="trk"><div class="${s.a ? '' : 'no'}" style="left:${pos(t1)}%">${mi('sip', 44)}<small>${fm(t1)}</small></div><div class="${s.b ? '' : 'no'}" style="left:100%">${mi('pot', 44)}<small>${fm(t2)}</small></div><div class="bar"><i style="width:${pos(s.k)}%"></i></div></div>` +
      [
        ['a', t1, 'sip', '1 อย่าง'],
        ['b', t2, 'pot', '1 มื้อ'],
      ]
        .map(
          ([t, g, ic, u]) =>
            `<div class="gift"><h3>${rwN(t)} ${u}</h3><p>${s[t] ? 'ได้แล้ว เก่งมาก' : s.k < g ? `อีก ${fm(g - s.k)} แคล${t === 'b' && s.n < 3 ? ` และขยับให้ครบ 3 วัน (ตอนนี้ ${s.n})` : ''}` : `แคลถึงแล้ว ขยับอีก ${3 - s.n} วันให้ครบ 3 วัน เบา ๆ ก็นับ`}</p>${s[t] ? btn(m, t, 'ใช้ของขวัญนี้') : `<div class="x">${RW[t].map(r => `<button data-rw="${r}" data-g="${t}" aria-pressed="${r === rwN(t)}">${r}</button>`).join('')}</div>`}</div>`,
        )
        .join('') +
      ['a', 'b']
        .filter(t => ls[t] && !used(lm, t))
        .map(t => `<div class="gift"><h3>ค้างจากสัปดาห์ก่อน: ${rwN(t)}</h3>${btn(lm, t, 'ใช้ของขวัญนี้')}</div>`)
        .join('') +
      `<p class="err" id="gerr" role="status" style="min-height:0"></p><p class="dim">${fm(t2)} แคล คือเดินราว 150 นาทีต่อสัปดาห์ เท่าที่องค์การอนามัยโลกแนะนำ ถึงแล้วไม่ต้องเร่งต่อ ชาบูมื้อหนึ่งมักเกินพันแคล มากกว่าที่เบิร์นได้ จึงให้สัปดาห์ละมื้อ และถ้าอยากกินก่อนครบเป้าก็กินได้ ไม่ต้องออกชดเชย</p>`;
  }
  const tickK = (cur, q) => (isC(cur) ? cK(cur, wmin) : q.e.filter(k => tick[k]).reduce((a, k) => a + exK(k, q), 0));
  function live() {
    drawCart();
    const { cur } = moveCur(),
      q = PL(cur),
      md = moveDay(day),
      k = tickK(cur, q);
    $('fl').innerHTML = isC(cur)
      ? `${fire(k)}<p>${wmin} นาทีนี้<br>ได้ <b>${fm(k)}</b> แคล</p>`
      : q.e.map(x => fire(exK(x, q), 38, tick[x] ? '' : 'no')).join('') +
        `<p>เก็บไฟแล้ว<br><b>${fm(k)}</b> จาก ${fm(planK(q))} แคล</p>`;
    const p = Math.round((k / md.goal) * 100),
      tail =
        `ได้ราว ${fm(k)} kcal = ${p}% ของเป้าวันนี้` + (md.k ? ` รวมที่ทำไปแล้วเป็น ${Math.round(((k + md.k) / md.goal) * 100)}%` : '');
    $('live').textContent =
      (isC(cur)
        ? `${cur === 'run' ? 'ลู่วิ่ง ' + TM[spd][0] : cur === 'bike' ? 'จักรยาน ' + BK[bsp][0] : 'เดิน'} ${wmin} นาที `
        : `ติ๊กแล้ว ${q.e.filter(x => tick[x]).length} จาก ${q.e.length} ท่า `) + tail;
  }
  function drawEx(h, { cur }, p) {
    $('pt').textContent = p.n;
    $('pd').textContent = p.d;
    live();
    if ($('exs').contains(document.activeElement) && document.activeElement.dataset.k) return;
    const gy = cur.endsWith('-g');
    if (!endAt) $('rest').textContent = `จับเวลาพัก ${gy ? 90 : 60} วินาที`;
    $('rest').hidden = cur === 'mini' || isC(cur);
    if (isC(cur)) {
      $('exs').innerHTML =
        (cur !== 'walk'
          ? `<li><p class="q" style="margin-top:0">${cur === 'run' ? 'ความเร็ว' : 'หนักแค่ไหน'}</p><div class="x">${Object.entries(
              cur === 'run' ? TM : BK,
            )
              .map(
                ([k, x]) =>
                  `<button data-sp="${k}" aria-pressed="${k === spd || k === bsp}">${x[0]} <small style="color:inherit">${x[1]}${cur === 'run' ? ' กม./ชม.' : ''}</small></button>`,
              )
              .join('')}</div></li>`
          : '') +
        `<li class="ex">${body(XM[cur])}<div><h3>ได้ส่วนไหน</h3><p>${hit(cur)}</p></div></li><li><p class="q" style="margin-top:0">กี่นาที</p><div class="x">${[
          ...new Set([5, 10, 15, 20, 30, 45, wmin]),
        ]
          .sort((a, b) => a - b)
          .map(m => `<button data-m="${m}" aria-pressed="${m === wmin}">${m}</button>`)
          .join('')}</div></li>`;
      return;
    }
    const tot = burnGoal(day);
    $('exs').innerHTML = p.e
      .map(k => {
        const e = EX[k],
          n = h.filter(x => x.d !== day && x.plan !== 'mini' && x.done?.includes(k)).length,
          r = e.kg || cur === 'mini' ? e.lo : Math.min(e.hi, e.lo + Math.floor(n / 2) * (e.st || 2)),
          kc = exK(k, p);
        return `<li class="ex"><div class="poses"><div class="ph"><h3>${e.n}</h3>${fire(kc)}</div>${POSE[k].map(pose).join('')}</div>${body(XM[k])}<div><p><b>${e.kg ? `${e.lo} ถึง ${e.hi}` : r} ${e.u || 'ครั้ง'}${p.r > 1 ? ` × ${p.r} ${gy ? 'เซ็ต' : 'รอบ'}` : ''}</b></p><p>โดน ${hit(k)}</p><p class="dim">ทำครบได้ ~${fm(kc)} แคล = ${Math.round((kc / tot) * 100)}% ของเป้าวันนี้</p></div><div class="full">${e.m ? `<p>เครื่อง: ${e.m}</p>` : ''}<p class="dim">${e.c}</p>${
          e.kg
            ? (s =>
                `<div class="lift"><div class="lh">${mi('g', 48)}<div><small>แนะนำ ${WT[k][1]}</small><b>${s.v} กก.</b></div><b style="font-size:16px;margin-left:auto;text-align:right">${s.c}</b></div><p style="margin-top:8px">${s.t}</p><p class="q">ยกจริงกี่กิโล (${WT[k][1]})</p><div class="kg"><button data-kd="-1" data-kk="${k}" aria-label="ลดน้ำหนัก ${e.n}">−</button><input id="g-${k}" data-k="${k}" inputmode="decimal" autocomplete="off" value="${esc(kgOf(k))}" aria-label="น้ำหนักที่ใช้ ${e.n} กิโลกรัม"><button data-kd="1" data-kk="${k}" aria-label="เพิ่มน้ำหนัก ${e.n}">+</button><span>กก.</span></div><p class="q">ยกแล้วเป็นยังไง</p><div class="x">${[
                  ['easy', 'เบาไป'],
                  ['ok', 'พอดี'],
                  ['hard', 'หนักไป'],
                ]
                  .map(([v, t]) => `<button data-l="${k}" data-v="${v}" aria-pressed="${feel[k] === v}">${t}</button>`)
                  .join('')}</div></div>`)(wAdv(k))
            : ''
        }<label class="tk"><input type="checkbox" id="t-${k}" data-c="${k}" ${tick[k] ? 'checked' : ''}><span class="n">ทำครบแล้ว เก็บ ${fm(kc)} แคล</span><span class="y">เก็บแล้ว ${fm(kc)} แคล</span></label><details><summary>${e.alt ? 'ไม่มีเครื่องนี้ หรืออยากดูวิดีโอ' : 'อยากดูวิดีโอ'}</summary>${e.alt ? `<p>ใช้ดัมเบลแทน: มือข้างหนึ่งยันม้านั่ง หลังตรง ดึงดัมเบลเข้าข้างเอวทีละข้าง เริ่มที่ราว ${WT.rdl && P() ? wStart('rdl') : 5} กก.</p>` : ''}<a href="https://www.youtube.com/watch?v=${e.v}" target="_blank" rel="noopener">เปิดวิดีโอใน YouTube</a></details></div></li>`;
      })
      .join('');
  }
  let sug = null;
  function advice(p, T, W) {
    const t = today(),
      a = W.filter(x => x.d > add(t, -7)).map(x => x.kg),
      b = W.filter(x => x.d <= add(t, -7) && x.d > add(t, -14)).map(x => x.kg),
      w = a.length ? avg(a) : W.at(-1)?.kg || p.w0;
    if (bmi(p, w) < 18.5)
      return [
        'น้ำหนักต่ำกว่าเกณฑ์ ไม่ควรลดต่อ',
        `ควรกินเพิ่มวันละราว 150 ถึง 250 kcal และถ้าน้ำหนักลดลงเองโดยไม่ตั้งใจ ให้ไปพบหมอ`,
        p.kcalAt > add(t, -14) ? 0 : 150,
      ];
    if (a.length < 4 || b.length < 4)
      return [
        'ยังบอกแนวโน้มไม่ได้',
        `ต้องชั่งอย่างน้อย 4 วันต่อสัปดาห์ ติดกัน 2 สัปดาห์ ตอนนี้ 7 วันล่าสุดมี ${a.length} วัน ก่อนหน้านั้นมี ${b.length} วัน`,
        0,
      ];
    const r = ((avg(a) - avg(b)) / avg(b)) * 100,
      g = avg(a) - avg(b),
      tx = `ค่าเฉลี่ย 7 วัน ${avg(a).toFixed(1)} กก. เทียบสัปดาห์ก่อน ${Math.abs(g) < 0.05 ? 'เท่าเดิม' : (g > 0 ? '+' : '-') + Math.abs(g).toFixed(1) + ' กก.'}`,
      fresh = p.kcalAt > add(t, -14);
    const lo = p.goal === 'lean' ? -1 : -0.4,
      hi = p.goal === 'gain' ? 0.5 : p.goal === 'lean' ? 0.1 : 0.4;
    if (r < lo) return ['น้ำหนักลงเร็วไป', tx + ' ควรกินเพิ่ม', fresh ? 0 : 150];
    if (r > hi)
      return ['น้ำหนักขึ้นเร็วกว่าที่ตั้งไว้', tx + (fresh ? ' เพิ่งปรับเป้าไป รอดูอีกหน่อย' : ' ลดเป้าลงเล็กน้อยได้ แต่ไม่ต้องอดมื้อ'), fresh ? 0 : -100];
    return ['น้ำหนักอยู่ในช่วงที่ตั้งใจ', tx + ' ทำแบบเดิมต่อได้เลย', 0];
  }
  function drawPast(p, T, W) {
    const [a, b, c] = advice(p, T, W);
    $('at').textContent = a;
    $('ab').textContent = b;
    sug = c && T.kcal ? T.kcal + c : null;
    $('adj').hidden = !sug;
    $('adj').textContent = sug ? `ปรับเป้าเป็น ${fm(sug)} kcal` : '';
    $('hist').innerHTML = [...Array(14)]
      .map((_, i) => {
        const d = add(today(), -i),
          m = on(meals, d),
          k = sum(m, 'kcal');
        return `<span>${short(d)}</span><div class="bar"><i style="width:${T.kcal ? Math.min(100, (k / T.kcal / 1.4) * 100) : 0}%"></i></div><span>${m.length ? fm(k) + ' / ' + fm(sum(m, 'pro')) + ' ก.' : 'ไม่ได้จด'}</span>`;
      })
      .join('');
    chart();
  }
  function chart() {
    const s = $('wc'),
      w = s.clientWidth;
    if (!w) return;
    const t0 = add(today(), -59),
      W = mine(wts)
        .filter(x => x.d >= t0)
        .sort((a, b) => (a.d < b.d ? -1 : 1));
    if (!W.length) {
      s.innerHTML = `<text x="0" y="24">ยังไม่มีน้ำหนักที่ชั่ง</text>`;
      return;
    }
    const v = W.map(x => x.kg),
      lo = Math.floor(Math.min(...v) - 1),
      hi = Math.ceil(Math.max(...v) + 1),
      X = d => 40 + ((w - 52) * Math.round((dt(d) - dt(t0)) / 864e5)) / 59,
      Y = k => 180 - ((k - lo) / (hi - lo)) * 165;
    const A = W.map(x => [X(x.d), Y(avg(W.filter(y => y.d <= x.d && y.d > add(x.d, -7)).map(y => y.kg)))]);
    s.innerHTML =
      [lo, (lo + hi) / 2, hi]
        .map(k => `<path d="M40 ${Y(k)}H${w}" stroke="var(--line)"/><text x="0" y="${Y(k) + 5}">${k}</text>`)
        .join('') +
      `<polyline points="${A.map(a => a.join()).join(' ')}" fill="none" stroke="var(--pro)" stroke-width="3" stroke-linejoin="round"/>` +
      W.map(x => `<circle cx="${X(x.d)}" cy="${Y(x.kg)}" r="4" fill="var(--pro)"/>`).join('') +
      `<text x="40" y="204">${short(t0)}</text><text x="${w - 2}" y="204" text-anchor="end">วันนี้</text>`;
  }
  const ro = new ResizeObserver(chart);
  ro.observe($('wc'));
  function fill() {
    const p = ppl[me] || {};
    for (const k of FF) $('f-' + k).value = p[k] ?? (k === 'name' ? '' : k === 'sex' ? 'f' : k === 'goal' ? 'keep' : '');
  }
  $('pf').addEventListener('input', () => {
    dirty = true;
  });
  $('pf').onsubmit = async e => {
    e.preventDefault();
    const v = Object.fromEntries(FF.map(k => [k, $('f-' + k).value.trim()])),
      h = num(v.h),
      w0 = num(v.w0),
      kc = num(v.kcal),
      pr = num(v.prot),
      E = m => ($('ferr').textContent = m);
    if (!v.dob || v.dob > today() || v.dob < '1920') return E('ใส่วันเกิดเป็น ค.ศ.');
    if (!(h >= 100 && h <= 230)) return E('เช็กส่วนสูงอีกที');
    if (!(w0 >= 25 && w0 <= 250)) return E('เช็กน้ำหนักอีกที');
    if (kc && (kc < 1200 || kc > 5000)) return E('เป้าพลังงานต้องอยู่ระหว่าง 1,200 ถึง 5,000 ถ้าหมอสั่งต่ำกว่านี้ ให้ทำตามหมอโดยตรง');
    if (pr && (pr < 30 || pr > 300)) return E('เช็กเป้าโปรตีนอีกที');
    if (!db) return E('ยังต่อที่เก็บข้อมูลไม่ได้');
    const old = ppl[me];
    E('');
    try {
      await saveP(me, {
        name: v.name || name(),
        dob: v.dob,
        sex: v.sex,
        goal: v.goal,
        h,
        w0,
        kcal: kc || null,
        prot: pr || null,
        note: v.note,
        kcalAt: (old?.kcal || 0) !== kc ? today() : old?.kcalAt || '',
      });
      dirty = false;
      toast('บันทึกข้อมูลแล้ว');
      if (!old) go('home');
      draw();
    } catch (x) {
      E(fail(x));
    }
  };
  const saveP = (id, o) =>
    ppl[id] ? db.doc('people/' + id).update(o) : db.doc('people/' + id).set({ name: '', at: Date.now(), ...o });
  const crop = async (f, size) => {
    const im = await createImageBitmap(f, { imageOrientation: 'from-image' }),
      s = Math.min(im.width, im.height),
      c = document.createElement('canvas');
    c.width = c.height = size;
    c.getContext('2d').drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, size, size);
    im.close?.();
    return new Promise((ok, no) => c.toBlob(q => (q ? ok(q) : no(new Error('blob'))), 'image/jpeg', 0.82));
  };
  const tidy = id => {
    if (id)
      setTimeout(async () => {
        if (!meals.some(m => m.img === id) && !Object.values(ppl).some(p => p.img === id))
          try {
            await db.image.remove(id);
          } catch {}
      }, 9000);
  };
  $('pets').onclick = async e => {
    const k = e.target.closest('[data-pet]')?.dataset.pet;
    if (!k || !db) return;
    try {
      await saveP(me, { pet: k });
    } catch (x) {
      $('perr').textContent = fail(x);
    }
  };
  $('pimgb').onclick = () => $('pimg').click();
  $('pimg').onchange = async () => {
    const f = $('pimg').files[0],
      id = me;
    $('pimg').value = '';
    if (!f || !db) return;
    $('perr').textContent = 'กำลังอัปรูป';
    try {
      const u = await db.image.add(await crop(f, 256)),
        o = ppl[id]?.img;
      await saveP(id, { img: u });
      $('perr').textContent = '';
      tidy(o);
      toast('เปลี่ยนรูปแล้ว');
    } catch (x) {
      $('perr').textContent = 'อัปรูปไม่สำเร็จ ลองรูปอื่นหรือกดอีกครั้ง';
    }
  };
  $('pimgx').onclick = async () => {
    const id = me,
      o = ppl[id]?.img;
    try {
      await saveP(id, { img: '' });
      toast('เอารูปออกแล้ว', () => saveP(id, { img: o }));
      tidy(o);
    } catch (x) {
      $('perr').textContent = fail(x);
    }
  };
  $('adj').onclick = async () => {
    const p = ppl[me],
      id = me,
      o = { kcal: p.kcal ?? null, kcalAt: p.kcalAt || '' };
    try {
      await db.doc('people/' + id).update({ kcal: sug, kcalAt: today() });
      toast('ปรับเป้าแล้ว', () => db.doc('people/' + id).update(o));
    } catch (e) {
      toast(fail(e));
    }
  };
  const go = t => {
      tab = t;
      draw();
      scrollTo(0, 0);
    },
    clear = () => {
      cart = [];
      warnKg = null;
      $('kg').value = '';
      $('kg').dataset.pend = '';
      tick = {};
      kgs = {};
      feel = {};
      foc = '';
      loc = '';
      wo = 0;
      mof = 0;
    };
  $('who').onclick = e => {
    const p = e.target.closest('[data-p]')?.dataset.p;
    if (!p || p === me) return;
    me = p;
    plan = null;
    dirty = false;
    $('ferr').textContent = '';
    clear();
    draw();
  };
  $('tabs').onclick = e => {
    if (e.target.closest('#plus')) return openAdd();
    const t = e.target.closest('[data-t]')?.dataset.t;
    if (t) go(t);
  };
  $('gear').onclick = () => go(tab === 'me' ? 'home' : 'me');
  const slotBtns = () => {
      const x = SL.map(([k, n]) => `<button data-sl="${k}" aria-pressed="${k === slot}">${n}</button>`).join('');
      $('adslot').innerHTML = $('rvslot').innerHTML = x;
    },
    pickSlot = e => {
      const k = e.target.closest('[data-sl]')?.dataset.sl;
      if (k) {
        slot = k;
        slotBtns();
      }
    };
  $('adslot').onclick = $('rvslot').onclick = pickSlot;
  function openAdd(k) {
    if (!P()) {
      go('me');
      return;
    }
    const m = on(meals, day);
    slot = k || (day === today() ? slotAt(new Date().getHours()) : SL.find(s => !m.some(x => slotOf(x) === s[0]))?.[0] || 's');
    slotBtns();
    $('adh').textContent = `จดให้ ${name()} (${$('dname').textContent})`;
    $('ad').showModal();
  }
  $('adx').onclick = () => $('ad').close();
  $('slots').onclick = e => {
    const k = e.target.closest('[data-s]')?.dataset.s;
    if (k) on(meals, day).some(x => slotOf(x) === k) ? go('food') : openAdd(k);
  };
  $('week').onclick = e => {
    const d = e.target.closest('[data-d]')?.dataset.d;
    if (d && d <= today()) {
      day = d;
      clear();
      draw();
      scrollTo(0, 0);
    }
  };
  $('prev').onclick = () => {
    day = add(day, -1);
    clear();
    draw();
  };
  $('next').onclick = () => {
    if (day < today()) {
      day = add(day, 1);
      clear();
      draw();
    }
  };
  $('kg').oninput = () => {
    warnKg = null;
    $('kg').dataset.pend = $('kg').value;
  };
  $('wf').onsubmit = async e => {
    e.preventDefault();
    const k = Math.round(num($('kg').value) * 10) / 10,
      m = $('wmsg');
    if (!(k >= 25 && k <= 250)) {
      m.textContent = 'ใส่น้ำหนักเป็นกิโลกรัม';
      return;
    }
    if (!db) return;
    const l =
      mine(wts)
        .filter(x => x.d < day)
        .sort((a, b) => (a.d < b.d ? 1 : -1))[0]?.kg || P().w0;
    if (Math.abs(k - l) > 3 && warnKg !== k) {
      warnKg = k;
      m.textContent = `ต่างจากครั้งก่อน ${Math.abs(k - l).toFixed(1)} กก. ถ้าถูกแล้วกดบันทึกอีกครั้ง`;
      return;
    }
    const ref = db.doc(`weights/${me}_${day}`),
      o = on(wts, day)[0];
    warnKg = null;
    try {
      await ref.set({ p: me, d: day, kg: k, ts: Date.now() });
      $('kg').dataset.pend = '';
      $('kg').blur();
      toast('บันทึกน้ำหนักแล้ว', () => (o ? ref.set({ p: o.p, d: o.d, kg: o.kg, ts: o.ts }) : ref.delete()));
      draw();
    } catch (x) {
      m.textContent = fail(x);
    }
  };
  // ---- รูปอาหาร
  const r1 = n => Math.round(num(n) * 10) / 10,
    mac = x => Object.fromEntries(MAC.map(k => [k, Math.max(0, k === 'kcal' ? Math.round(num(x[k])) : r1(x[k]))])),
    scale = r => Object.assign(r, mac(Object.fromEntries(MAC.map(k => [k, num(r.b[k]) * r.m])))),
    SZ = { 0.5: 'กินครึ่งเดียว', 2: 'กิน 2 ที่' };
  const blank = () => ({ n: '', amt: '', ask: '', kcal: '', pro: '', carb: '', fat: '', sug: '' });
  function review() {
    $('rt').textContent = editing ? 'แก้รายการ' : `เช็กก่อนบันทึกให้ ${name()} (${day === today() ? 'วันนี้' : short(day)})`;
    for (const r of rows) {
      r.b ??= Object.fromEntries(MAC.map(k => [k, num(r[k])]));
      r.m ??= 1;
    }
    $('rows').innerHTML = rows
      .map(
        (
          r,
          i,
        ) => `<div class="edit"><div class="row"><input class="grow" id="r-${i}-n" data-i="${i}" data-f="n" value="${esc(r.n)}" placeholder="กินอะไร" aria-label="ชื่ออาหาร">${editing ? '' : `<button data-del="${i}">ไม่ได้กิน</button>`}</div><p style="margin-top:8px"><b>${fm(num(r.kcal))} kcal</b> โปรตีน ${fm(num(r.pro))} ก. <small>${esc(r.amt)}</small></p>
${r.ask && r.opts?.length ? `<p class="q">${esc(r.ask)} <small>ไม่แน่ใจข้ามได้</small></p><div class="x">${r.opts.map((o, j) => `<button data-i="${i}" data-o="${j}" aria-pressed="${r.o === j}">${esc(o.l)}</button>`).join('')}</div>` : ''}
<p class="q">กินเท่าไหร่</p><div class="x">${[
          [0.5, 'ครึ่งเดียว'],
          [1, 'เท่านี้'],
          [2, '2 ที่'],
        ]
          .map(([m, l]) => `<button data-i="${i}" data-x="${m}" aria-pressed="${r.m === m}">${l}</button>`)
          .join('')}</div>
<details data-i="${i}" ${r.op || !num(r.kcal) ? 'open' : ''}><summary>แก้ตัวเลขเอง</summary><div class="g">${MAC.map(k => `<label>${ML[k]}<input id="r-${i}-${k}" data-i="${i}" data-f="${k}" inputmode="decimal" value="${esc(r[k])}"></label>`).join('')}</div></details></div>`,
      )
      .join('');
    $('tlt').textContent = rows.length
      ? 'มีอะไรเพิ่มหรือผิด พิมพ์ตรงนี้ (ไม่พิมพ์ก็ได้)'
      : 'กินอะไรไป เช่น ข้าวกะเพราหมูสับไข่ดาว โกโก้เย็นหวาน 50 แก้ว 22 ออนซ์';
    $('fr').textContent = rows.length ? 'เพิ่มรายการที่พิมพ์' : 'คิดเลขให้เลย';
    $('fr').className = rows.length ? 'wide' : 'main wide';
    $('fr').hidden = !!editing;
    $('re').textContent = 'ใส่ตัวเลขเอง';
    $('rs').hidden = !rows.length;
    $('rs').textContent = editing ? 'บันทึกที่แก้' : `บันทึก ${rows.length} รายการ`;
    $('tl').hidden = $('re').hidden = !!editing;
    $('stb').hidden = !rows.length;
    $('stb').textContent = shot ? 'แนบรูปแล้ว แตะเพื่อเปลี่ยน' : rows.some(q => q.img) ? 'เปลี่ยนรูปแสตมป์' : 'แนบรูปทำแสตมป์';
    slotBtns();
    $('ad').close();
    if (!$('rv').open) $('rv').showModal();
  }
  let unk = '';
  let shot = null;
  const openNew = r => {
    shot = null;
    $('rx').textContent = 'ปิด';
    unk = '';
    editing = null;
    rows = r;
    $('tell').value = '';
    $('rerr').textContent = '';
    $('rs').disabled = false;
    review();
  };
  $('stb').onclick = () => $('stf').click();
  $('stf').onchange = () => {
    const f = $('stf').files[0];
    $('stf').value = '';
    if (f) {
      shot = f;
      review();
    }
  };
  const upShot = async () => db.image.add(await crop(shot, 320));
  $('typed').onclick = () => {
    openNew([]);
    $('tell').focus();
  };
  $('fr').onclick = () => {
    const t = $('tell').value.trim();
    if (!t) {
      $('rerr').textContent = 'พิมพ์ก่อนว่ากินอะไร';
      return;
    }
    const g = freeFood(
      t,
      mine(meals).sort((a, b) => b.ts - a.ts),
    );
    rows = [...rows, ...g.rows];
    // ไม่เจอเลยสักเมนู: คงข้อความเดิมไว้ทั้งก้อน จะได้เอาไปเป็นชื่อตอนใส่ตัวเลขเอง
    unk = g.rows.length ? g.un.join(' ') : g.un.length ? t : '';
    $('tell').value = unk;
    $('rerr').textContent = unk
      ? `ในแอปยังไม่มี "${unk}" ลองเรียกชื่ออื่น หรือกดใส่ตัวเลขเอง ครั้งหน้าพิมพ์ชื่อเดิม แอปจะจำให้`
      : g.rows.length
        ? ''
        : 'ไม่เจอชื่ออาหารในข้อความนี้';
    review();
  };
  $('re').onclick = () => {
    rows = [...rows, { ...blank(), n: $('tell').value.trim().slice(0, 80) }];
    $('tell').value = '';
    unk = '';
    $('rerr').textContent = '';
    review();
    $(`r-${rows.length - 1}-${rows.at(-1).n ? 'kcal' : 'n'}`).focus();
  };
  const pick = x => ({
    img: x.img || '',
    n: x.n,
    amt: x.amt || '',
    ask: '',
    ...Object.fromEntries(MAC.map(k => [k, num(x[k])])),
  });
  $('again').onclick = e => {
    const x = meals.find(m => m.id === e.target.closest('[data-a]')?.dataset.a);
    if (x) openNew([pick(x)]);
  };
  $('stamps').onclick = $('meals').onclick = async e => {
    const k = e.target.closest('[data-s]')?.dataset.s;
    if (k) return openAdd(k);
    const x = meals.find(m => m.id === e.target.closest('[data-m]')?.dataset.m);
    if (!x) return;
    openNew([pick(x)]);
    editing = x.id;
    slot = slotOf(x);
    review();
    $('rx').textContent = 'ลบรายการนี้';
  };
  $('rows').addEventListener('input', e => {
    const { i, f } = e.target.dataset;
    if (f) {
      const r = rows[i];
      r[f] = e.target.value;
      if (f !== 'n') r.b[f] = num(e.target.value) / r.m;
    }
  });
  $('rows').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.del) {
      rows.splice(+b.dataset.del, 1);
      review();
    } else if (b.dataset.x) {
      const r = rows[b.dataset.i];
      r.m = +b.dataset.x;
      scale(r);
      review();
    } else if (b.dataset.o) {
      const r = rows[b.dataset.i];
      r.o = +b.dataset.o;
      if (r.opts[r.o].amt) r.amt = r.opts[r.o].amt;
      r.b = mac(r.opts[r.o]);
      scale(r);
      review();
    }
  };
  $('rows').addEventListener(
    'toggle',
    e => {
      if (e.target.dataset.i && rows[e.target.dataset.i]) rows[e.target.dataset.i].op = e.target.open;
    },
    true,
  );
  $('rv').addEventListener('close', () => {
    if ($('rv').open) return;
    rows = [];
    editing = null;
    $('rx').textContent = 'ปิด';
  });
  $('rx').onclick = async () => {
    if (!editing) {
      $('rv').close();
      return;
    }
    const x = meals.find(m => m.id === editing);
    if (!x) {
      $('rv').close();
      return;
    }
    const { id, ...b } = x,
      ref = db.doc('meals/' + id);
    try {
      await ref.delete();
      $('rv').close();
      toast('ลบแล้ว', () => ref.set(b));
      tidy(b.img);
    } catch (y) {
      $('rerr').textContent = fail(y);
    }
  };
  $('rs').onclick = async () => {
    if (busy) return;
    if (rows.some(r => !String(r.n).trim() || !String(r.kcal).trim())) {
      $('rerr').textContent = 'ใส่ชื่อกับ kcal ให้ครบทุกรายการ';
      return;
    }
    if (!db) {
      $('rerr').textContent = 'ยังต่อที่เก็บข้อมูลไม่ได้';
      return;
    }
    busy = true;
    $('rs').disabled = true;
    const body = r => ({
        n: String(r.n).trim(),
        amt: (r.amt || '') + (SZ[r.m] ? ` (${SZ[r.m]})` : ''),
        ...Object.fromEntries(MAC.map(k => [k, Math.max(0, num(r[k]))])),
      }),
      done = [];
    try {
      if (editing) {
        const { id, ...o } = meals.find(m => m.id === editing),
          ref = db.doc('meals/' + id);
        let im = '',
          bad = '';
        if (shot)
          try {
            im = await upShot();
          } catch {
            bad = ' แต่เก็บรูปไม่ได้';
          }
        await ref.set({ ...o, ...(im ? { img: im } : {}), ...body(rows[0]), slot });
        $('rv').close();
        toast('แก้แล้ว' + bad, () => ref.set(o));
        if (im) tidy(o.img);
      } else {
        const ts = Date.now(),
          p = me,
          d = day,
          sl = slot;
        let miss = 0,
          sid = '';
        if (shot)
          try {
            sid = await upShot();
            shot = null;
            for (const q of rows) q.img = sid;
          } catch {
            miss = 1;
          }
        while (rows.length) {
          const q = rows[0],
            ref = db.doc('meals');
          await ref.set({ p, d, slot: sl, ...(q.img ? { img: q.img } : {}), ts: ts + done.length, ...body(rows[0]) });
          done.push(ref);
          rows.shift();
        }
        $('rv').close();
        toast(`บันทึก ${done.length} รายการแล้ว` + (miss ? ' แต่เก็บรูปไม่ได้' : ''), async () => {
          for (const r of done) await r.delete();
        });
      }
    } catch (x) {
      $('rerr').textContent = fail(x);
      if (!editing) review();
    }
    busy = false;
    $('rs').disabled = false;
  };
  // ---- หน้าตาราง
  let rfc = 'ทั้งหมด',
    rfo = 'near',
    rfk = '';
  const left = () => {
    const T = target(P()),
      m = on(meals, day);
    return T.kcal ? Math.round(T.kcal - sum(m, 'kcal')) : null;
  };
  function drawRef() {
    const p = P();
    if (!p || $('s-ref').hidden) return;
    const L = left(),
      T = target(p),
      pl = Math.max(0, T.pro - sum(on(meals, day), 'pro')),
      own = rfk !== '',
      mx = own ? num(rfk) : L === null ? 0 : L >= 80 ? L : 150;
    $('rfl').textContent =
      L === null
        ? 'ใส่จำนวนแคลที่อยากดู'
        : L > 0
          ? `${day === today() ? 'วันนี้' : short(day)}กินได้อีก ${fm(L)} kcal ขาดโปรตีน ${fm(pl)} ก.` +
            (L < 80 ? ' ใกล้ครบแล้ว ถ้ายังหิวเลือกของเบา ๆ' : '')
          : `กินครบเป้าแล้ว เกินมา ${fm(-L)} kcal วันเดียวไม่เป็นไร ถ้ายังหิวเลือกของเบา ๆ ได้`;
    if (document.activeElement !== $('rfk')) $('rfk').value = own ? (mx ? rfk : '') : mx || '';
    $('rfk').placeholder = 'ไม่จำกัด';
    $('rfq').innerHTML = (L >= 80 ? [[`ที่เหลือวันนี้`, '']] : [])
      .concat([
        [200, 200],
        [300, 300],
        [500, 500],
        ['ไม่จำกัด', 0],
      ])
      .map(([l, v]) => `<button data-k="${v}" aria-pressed="${v === '' ? !own : own && num(rfk) === v}">${l}</button>`)
      .join('');
    $('rfc').innerHTML = ['ทั้งหมด', ...Object.keys(REFS)]
      .map(c => `<button data-c="${c}" ${c === rfc ? 'aria-pressed="true" class="main"' : ''}>${c}</button>`)
      .join('');
    $('rfo').innerHTML = [
      ['near', 'แคลมากไปน้อย'],
      ['low', 'แคลน้อยไปมาก'],
      ['pro', 'โปรตีนเยอะก่อน'],
    ]
      .map(([k, l]) => `<button data-o="${k}" aria-pressed="${k === rfo}">${l}</button>`)
      .join('');
    const fnd = $('rfs').value.trim().toLowerCase().replace(/\s+/g, ''),
      a = refList()
        .map((x, i) => ({ x, i }))
        .filter(
          ({ x }) =>
            (rfc === 'ทั้งหมด' || x.c === rfc) &&
            (!mx || x.kcal <= mx) &&
            (!fnd || x.n.toLowerCase().replace(/\s+/g, '').includes(fnd)),
        )
        .sort((u, v) => (rfo === 'pro' ? v.x.pro - u.x.pro : rfo === 'low' ? u.x.kcal - v.x.kcal : v.x.kcal - u.x.kcal));
    $('rfh').textContent = mx ? `${a.length} เมนู ไม่เกิน ${fm(mx)} kcal` : `${a.length} เมนู`;
    $('rfl2').innerHTML =
      a
        .map(
          ({ x, i }) =>
            `<li><button class="item" data-r="${i}"><span>${esc(x.n)}${x.ref ? ' ★' : ''}</span><b>${fm(x.kcal)} kcal</b><small>${esc(x.amt)}</small><small>โปรตีน ${fm(x.pro)} ก.</small></button></li>`,
        )
        .join('') || '<li>ไม่มีเมนูที่ตรง ลองเพิ่มแคลหรือเลือกทั้งหมด</li>';
  }
  $('rfk').oninput = () => {
    rfk = $('rfk').value.trim();
    drawRef();
  };
  $('rfs').oninput = drawRef;
  $('rfq').onclick = e => {
    const b = e.target.closest('[data-k]');
    if (b) {
      rfk = b.dataset.k;
      drawRef();
    }
  };
  $('rfc').onclick = e => {
    const b = e.target.closest('[data-c]');
    if (b) {
      rfc = b.dataset.c;
      const x = $('rfc').scrollLeft;
      drawRef();
      $('rfc').scrollLeft = x;
    }
  };
  $('rfo').onclick = e => {
    const b = e.target.closest('[data-o]');
    if (b) {
      rfo = b.dataset.o;
      drawRef();
    }
  };
  $('rfl2').onclick = e => {
    const b = e.target.closest('[data-r]');
    if (!b) return;
    slot = day === today() ? slotAt(new Date().getHours()) : slot;
    openNew(refList()[b.dataset.r].rows);
  };
  $('fromref').onclick = () => {
    $('ad').close();
    go('ref');
  };
  $('nref').onclick = () => go('ref');
  // ---- ขยับ
  let endAt = 0,
    rt = null;
  const restLen = () => (document.querySelector('#plans [aria-pressed=true]')?.dataset.w?.endsWith('-g') ? 90 : 60);
  const restDraw = () => {
    const l = Math.ceil((endAt - Date.now()) / 1000);
    if (endAt && l <= 0) {
      clearInterval(rt);
      endAt = 0;
      $('restm').textContent = 'ครบเวลาพักแล้ว เริ่มเซ็ตต่อไป';
    }
    $('rest').textContent = endAt ? `เหลือ ${l} วินาที แตะเพื่อหยุด` : `จับเวลาพัก ${restLen()} วินาที`;
  };
  $('rest').onclick = () => {
    clearInterval(rt);
    $('restm').textContent = '';
    if (endAt) endAt = 0;
    else {
      endAt = Date.now() + restLen() * 1000;
      rt = setInterval(restDraw, 250);
    }
    restDraw();
  };
  $('plans').onclick = e => {
    const w = e.target.closest('[data-w]')?.dataset.w;
    if (w) {
      if (w === moveCur().cur) return;
      stash();
      if (isF(w)) {
        loc = w.slice(-1);
        plan = null;
      } else plan = w;
      tick = {};
      kgs = {};
      feel = {};
      drawMove();
    }
  };
  let fxBusy = false;
  // เลือกส่วนในหน้าขยับ = เปลี่ยนแผนของวันนั้น แล้วสลับกับวันที่จะเล่นส่วนนั้นในสัปดาห์เดียวกัน สัดส่วนของสัปดาห์จึงเท่าเดิม
  // ไม่แตะแผนเมื่อ: ดูวันย้อนหลัง, วันไม่ว่าง, เล่นท่าเวทไปแล้ว, มีท่าในชุดวันนี้แล้ว หรือวันพักที่ไม่มีวันให้ย้ายมา (นับเป็นเล่นเพิ่ม)
  async function pickFoc(k) {
    const d = day,
      who = me,
      c = focAt(d),
      fin = x => on(wos, x).some(y => isF(y.plan));
    $('foer').textContent = '';
    if (k === c) {
      foc = '';
      return;
    }
    if (fxBusy || !db || d < today() || cart.length || fin(d)) return;
    const w = wk7(d),
      o = [...w.filter(x => x > d), ...w.filter(x => x < d).reverse()].find(x => focAt(x) === k && !fin(x));
    if (!c && !o) return;
    const ch = { [d]: k, ...(o ? { [o]: c || 'x' } : {}) },
      old = Object.fromEntries(Object.keys(ch).map(x => [x, P().fx?.[x] || null])),
      N = x => (x === today() ? 'วันนี้' : 'วัน' + FULLD[dt(x).getDay()]);
    fxBusy = true;
    try {
      await saveP(who, { fx: { ...P().fx, ...ch } });
      if (me === who && day === d) foc = '';
      draw();
      toast(
        o && c
          ? `${N(d)}เล่น${FOC[k].n} สลับกับ${N(o)}แล้ว`
          : o
            ? `ย้าย${FOC[k].n}จาก${N(o)}มา${N(d)}แล้ว`
            : `${N(d)}เปลี่ยนเป็น${FOC[k].n} แผนเปลี่ยนตามแล้ว`,
        async () => {
          if (!ppl[who]) return;
          foc = '';
          await saveP(who, { fx: { ...ppl[who].fx, ...old } });
          draw();
        },
      );
    } catch (x) {
      $('foer').textContent = fail(x);
    } finally {
      fxBusy = false;
    }
  }
  $('foall').onclick = () => {
    fsub = 'plan';
    go('fire');
  };
  $('forst').onclick = async () => {
    $('foer').textContent = '';
    try {
      foc = '';
      await saveP(me, fxNo(wk7(day)));
      draw();
    } catch (x) {
      $('foer').textContent = fail(x);
    }
  };
  $('focs').onclick = e => {
    const k = e.target.closest('[data-fo]')?.dataset.fo;
    if (k) {
      stash();
      foc = k;
      if (plan === 'mini' || isC(plan)) plan = null;
      tick = {};
      kgs = {};
      feel = {};
      pickFoc(k);
      drawMove();
    }
  };
  $('exs').onclick = e => {
    const q = e.target.closest('[data-kd],[data-l]');
    if (q) {
      const { kd, kk, l, v } = q.dataset;
      if (kd) kgs[kk] = String(wStep(kk, num(kgOf(kk)), +kd));
      else feel[l] = feel[l] === v ? '' : v;
      drawMove();
      document
        .querySelector(kd ? `[data-kd="${kd}"][data-kk="${kk}"]` : `[data-l="${l}"][data-v="${v}"]`)
        ?.focus({ preventScroll: true });
      return;
    }
    const m = e.target.closest('[data-m]')?.dataset.m,
      v = e.target.closest('[data-sp]')?.dataset.sp;
    if (m) wmin = +m;
    if (TM[v]) spd = v;
    if (BK[v]) bsp = v;
    if (m || v) {
      drawMove();
    }
  };
  $('eb').onclick = e => {
    if (e.target.closest('[data-eat]')) openAdd();
  };
  $('wkpv').onclick = () => {
    wo--;
    drawMove();
  };
  $('wknx').onclick = () => {
    wo++;
    drawMove();
  };
  $('capv').onclick = () => {
    mof--;
    drawMove();
  };
  $('canx').onclick = () => {
    mof++;
    drawMove();
  };
  $('bgs').onclick = async e => {
    const b = e.target.closest('[data-bg]');
    if (!b) return;
    try {
      await saveP(me, { burn: +b.dataset.bg || null });
      draw();
    } catch (x) {
      $('bger').textContent = fail(x);
    }
  };
  $('mvh').onclick = () => go('move');
  $('wds').onclick = async e => {
    const b = e.target.closest('[data-wd]');
    if (!b) return;
    const i = +b.dataset.wd,
      a = wdOf(),
      n = a.includes(i) ? a.filter(x => x !== i) : [...a, i],
      er = $('wderr');
    er.textContent = '';
    if (!n.length) {
      er.textContent = 'เหลือไว้อย่างน้อย 1 วัน';
      return;
    }
    if (n.length > 5) {
      er.textContent = 'เลือกได้ไม่เกิน 5 วัน ร่างกายต้องมีวันพัก';
      return;
    }
    try {
      foc = '';
      await saveP(me, { wd: n, ...fxFrom(monOf(today())) });
      draw();
    } catch (x) {
      er.textContent = fail(x);
    }
  };
  $('exs').addEventListener('input', e => {
    const { c, k, l } = e.target.dataset;
    if (c) {
      tick[c] = e.target.checked;
      live();
    }
    if (k) kgs[k] = e.target.value;
  });
  const reset = () => {
    plan = null;
    foc = '';
    tick = {};
    kgs = {};
    feel = {};
  };
  $('add').onclick = () => {
    const x = item();
    if (!x) return;
    cart = put(cart, x);
    reset();
    $('merr').textContent = '';
    toast(`ใส่ชุดวันนี้แล้ว รวม ${fm(cart.reduce((t, y) => t + itK(y), 0))} แคล`);
    drawMove();
    $('focs').scrollIntoView({ block: 'center' });
  };
  $('cart').onclick = e => {
    const b = e.target.closest('[data-cx]');
    if (!b) return;
    const i = +b.dataset.cx,
      o = cart;
    cart = cart.filter((_, n) => n !== i);
    drawMove();
    toast('เอาออกแล้ว', () => {
      cart = o;
      drawMove();
    });
  };
  let saving = false;
  $('done').onclick = async () => {
    if (saving || !db) return;
    const x = item(),
      todo = x ? put(cart, x) : [...cart],
      d = day,
      who = me,
      now = Date.now(),
      undo = [];
    if (!todo.length) {
      $('merr').textContent = 'ติ๊กท่าที่ทำอย่างน้อย 1 ท่า';
      return;
    }
    $('merr').textContent = '';
    saving = true;
    $('done').disabled = true;
    const recs = todo.map((y, i) => {
      const C = isC(y.plan),
        Q = PL(y.plan),
        id = `${who}_${d}_${y.plan}` + (C ? '_' + (now + i) : ''),
        o = wos.find(w => w.id === id),
        al = o ? Q.e.filter(k => y.done.includes(k) || o.done?.includes(k)) : y.done;
      return {
        y,
        id,
        o,
        b: {
          p: who,
          d,
          plan: y.plan,
          ...(y.sp ? { sp: y.sp } : {}),
          done: al,
          kg: { ...o?.kg, ...y.kg },
          feel: { ...o?.feel, ...y.feel },
          r: Q.r,
          min: Math.round(C ? y.min : al.length * exMin(Q)),
          kcal: Math.round(itK({ ...y, done: al })),
          ts: now + i,
        },
      };
    });
    cart = todo;
    reset();
    let left = todo;
    try {
      for (const r of recs) {
        const ref = db.doc('workouts/' + r.id);
        await ref.set(r.b);
        left = left.filter(z => z !== r.y);
        undo.push(() => {
          if (!r.o) return ref.delete();
          const { id: _, ...b } = r.o;
          return ref.set(b);
        });
      }
    } catch (e) {
      $('merr').textContent = fail(e);
    }
    saving = false;
    $('done').disabled = false;
    if (me === who && day === d) cart = left;
    draw();
    if (undo.length) {
      toast(`บันทึกแล้ว ${undo.length > 1 ? undo.length + ' อย่าง ' : ''}พลังวันนี้ ${moveDay(day).pct}%`, async () => {
        for (const u of undo) await u();
      });
      if (!left.length && tab === 'move') {
        fsub = 'pile';
        go('fire');
      }
    }
  };
  $('cplk').onclick = async () => {
    const u = location.href.split('#')[0];
    $('cpmsg').textContent = u;
    try {
      await navigator.clipboard.writeText(u);
      toast('คัดลอกแล้ว');
    } catch {
      toast('คัดลอกเองไม่ได้ กดค้างที่ลิงก์ใต้ปุ่ม');
    }
  };
  $('fseg').onclick = e => {
    const k = e.target.closest('[data-fs]')?.dataset.fs;
    if (k) {
      fsub = k;
      drawFire();
    }
  };
  $('bfs').onclick = async e => {
    const b = e.target.closest('[data-bf]');
    if (!b) return;
    $('bfer').textContent = '';
    try {
      stash();
      foc = '';
      plan = null;
      tick = {};
      kgs = {};
      feel = {};
      await saveP(me, { bf: b.dataset.bf, ...fxFrom(monOf(today())) });
      draw();
    } catch (x) {
      $('bfer').textContent = fail(x);
    }
  };
  $('bfg').onclick = async () => {
    try {
      await saveP(me, { goal: 'gain' });
      toast('ปรับเป้ากินแล้ว', () => saveP(me, { goal: 'keep' }));
      draw();
    } catch (x) {
      $('bfer').textContent = fail(x);
    }
  };
  $('gifts').onclick = async e => {
    const b = e.target.closest('button');
    if (!b) return;
    const { g, rw, use, un } = b.dataset,
      p = P(),
      w = use || un;
    try {
      if (rw) await saveP(me, { rw: { ...p.rw, [g]: rw } });
      else if (w) await saveP(me, { rwu: { ...p.rwu, [w]: { ...p.rwu?.[w], [g]: use ? 1 : 0 } } });
      draw();
    } catch (x) {
      $('gerr').textContent = fail(x);
    }
  };
  $('wos').onclick = async e => {
    const x = wos.find(w => w.id === e.target.closest('[data-x]')?.dataset.x);
    if (!x) return;
    const { id, ...b } = x,
      ref = db.doc('workouts/' + id);
    try {
      await ref.delete();
      toast('ลบแล้ว', () => ref.set(b));
    } catch (y) {
      toast(fail(y));
    }
  };
  let shown = today();
  const roll = () => {
    const t = today();
    if (document.documentElement.dataset.tod !== tod()) draw();
    if (t !== shown) {
      if (day === shown) {
        day = t;
        clear();
      }
      shown = t;
      draw();
    }
  };
  setInterval(roll, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) roll();
  });
  // ---- คนในแอป
  $('padd').onclick = () => {
    me = 'p' + Date.now().toString(36);
    plan = null;
    dirty = false;
    clear();
    draw();
    scrollTo(0, 0);
  };
  // ปุ่มที่ย้อนไม่ได้: แตะครั้งแรกถาม แตะครั้งที่สองทำ
  const twice = (b, ask, f) => {
    const old = b.textContent;
    let t;
    b.onclick = async () => {
      if (!t) {
        b.textContent = ask;
        t = setTimeout(() => {
          t = 0;
          b.textContent = old;
        }, 5000);
        return;
      }
      clearTimeout(t);
      t = 0;
      b.textContent = old;
      await f();
    };
  };
  twice($('pdel'), 'แตะอีกครั้ง ลบแล้วกู้ไม่ได้', async () => {
    const id = me;
    try {
      for (const [c, a] of [
        ['meals', meals],
        ['weights', wts],
        ['workouts', wos],
      ])
        for (const x of a.filter(x => x.p === id)) await db.doc(c + '/' + x.id).delete();
      if (ppl[id]) await db.doc('people/' + id).delete();
      me = Object.values(ppl).sort((a, b) => num(a.at) - num(b.at))[0]?.id || 'p1';
      dirty = false;
      clear();
      draw();
      scrollTo(0, 0);
      toast('ลบแล้ว');
    } catch (x) {
      $('bkm').textContent = fail(x);
    }
  });
  // ---- สำรองข้อมูล
  $('bk').onclick = async () => {
    const m = $('bkm');
    m.textContent = 'กำลังเตรียมไฟล์';
    try {
      const f = new File([await db.backup()], `kin-kayab-${today()}.json`, { type: 'application/json' });
      if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] });
      else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(f);
        a.download = f.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      }
      m.textContent = 'ได้ไฟล์แล้ว เก็บไว้ในที่ปลอดภัย ในไฟล์มีข้อมูลสุขภาพของคุณ';
    } catch (e) {
      m.textContent = e?.name === 'AbortError' ? '' : 'ทำไฟล์ไม่สำเร็จ ลองอีกครั้ง';
    }
  };
  let incoming = null;
  $('rsb').onclick = () => $('rsf').click();
  $('rsf').onchange = async () => {
    const f = $('rsf').files[0],
      m = $('bkm');
    $('rsf').value = '';
    if (!f) return;
    try {
      incoming = db.clean(await f.text());
      const n = c => Object.keys(incoming.docs).filter(k => k.startsWith(c + '/')).length;
      m.textContent = `ในไฟล์มี ${n('people')} คน ${n('meals')} มื้อ ${n('workouts')} ครั้งที่ขยับ ของในเครื่องนี้จะถูกแทนที่ทั้งหมด`;
      $('rsok').hidden = false;
    } catch {
      incoming = null;
      $('rsok').hidden = true;
      m.textContent = 'ไฟล์นี้ไม่ใช่ไฟล์สำรองของกินขยับ';
    }
  };
  $('rsok').onclick = async () => {
    const x = incoming;
    if (!x) return;
    try {
      await db.replaceAll(x);
      incoming = null;
      $('rsok').hidden = true;
      me = people()[0].id;
      dirty = false;
      clear();
      draw();
      $('bkm').textContent = 'กู้ข้อมูลเสร็จแล้ว';
    } catch (e) {
      $('bkm').textContent = fail(e);
    }
  };
  async function start() {
    draw();
    try {
      await Store.open();
    } catch {
      say('เบราว์เซอร์นี้เก็บข้อมูลไม่ได้ ถ้าเปิดแบบส่วนตัวอยู่ ให้เปิดหน้าต่างปกติ');
      return;
    }
    Store.watch('meals', a => {
      meals = a;
      if (db) draw();
    });
    Store.watch('weights', a => {
      wts = a;
      if (db) draw();
    });
    Store.watch('workouts', a => {
      wos = a;
      if (db) draw();
    });
    Store.watch('people', a => {
      ppl = Object.fromEntries(a.map(x => [x.id, x]));
      if (!ppl[me] && !dirty && a.length && !db) me = people()[0].id;
      if (db) draw();
    });
    db = Store;
    ready.people = 1;
    say('');
    draw();
    Store.image.sweep().catch(() => {});
  }
  start();
}
