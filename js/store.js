// ที่เก็บข้อมูล: ทุกอย่างอยู่ใน IndexedDB ของเบราว์เซอร์เครื่องนี้ ไม่มีเซิร์ฟเวอร์ ไม่ส่งข้อมูลออกไปไหน
//
// โครงข้อมูล (คอลเลกชัน/id):
//   people/<คน>                 name, dob, sex, goal, h, w0, kcal, prot, note, pet, wd, burn, bf, rw, rwu, img, at
//   meals/<สุ่ม>                p (คน), d (วัน), ts, slot (b/l/d/s), n, amt, kcal, pro, carb, fat, sug, img
//   weights/<คน>_<วัน>          p, d, kg, ts
//   workouts/<คน>_<วัน>_<ท่า>   p, d, plan, sp, done, kg, feel, r, min, kcal, ts
//   รูปเก็บแยกในช่อง img แล้วอ้างด้วย id
const Store = (() => {
  const COLS = ['people', 'meals', 'weights', 'workouts'];
  const mem = Object.fromEntries(COLS.map(c => [c, {}]));
  const watchers = [];
  const urls = {};
  let idb = null;
  let channel = null;

  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  const copy = o => JSON.parse(JSON.stringify(o));
  const tx = (names, mode, work) =>
    new Promise((ok, no) => {
      const t = idb.transaction(names, mode);
      let out;
      const r = work(t);
      if (r) r.onsuccess = () => (out = r.result);
      t.oncomplete = () => ok(out);
      t.onerror = t.onabort = () => no(t.error || new Error('storage'));
    });

  const list = c => Object.entries(mem[c]).map(([id, v]) => ({ ...copy(v), id }));
  const fire = c => watchers.filter(w => w[0] === c).forEach(w => w[1](list(c)));

  async function load() {
    for (const c of COLS) mem[c] = {};
    const [keys, vals] = [
      await tx(['docs'], 'readonly', t => t.objectStore('docs').getAllKeys()),
      await tx(['docs'], 'readonly', t => t.objectStore('docs').getAll()),
    ];
    keys.forEach((k, i) => {
      const [c, id] = k.split('/');
      if (mem[c]) mem[c][id] = vals[i];
    });
  }

  async function open() {
    idb = await new Promise((ok, no) => {
      const r = indexedDB.open('kin-kayab', 1);
      r.onupgradeneeded = () => {
        r.result.createObjectStore('docs');
        r.result.createObjectStore('img');
      };
      r.onsuccess = () => ok(r.result);
      r.onerror = r.onblocked = () => no(r.error || new Error('blocked'));
    });
    await load();
    navigator.storage?.persist?.().catch(() => {});
    // เปิดไว้หลายแท็บ: แท็บอื่นแก้แล้วแท็บนี้อัปเดตตาม
    if (window.BroadcastChannel) {
      channel = new BroadcastChannel('kin-kayab');
      channel.onmessage = async () => {
        await load();
        COLS.forEach(fire);
      };
    }
  }

  const doc = path => {
    const [c, given] = path.split('/');
    const id = given || newId();
    const key = c + '/' + id;
    const put = async v => {
      const val = copy(v);
      await tx(['docs'], 'readwrite', t => t.objectStore('docs').put(val, key));
      mem[c][id] = val;
      fire(c);
      channel?.postMessage(c);
    };
    return {
      id,
      set: put,
      update: v => put({ ...mem[c][id], ...v }),
      delete: async () => {
        await tx(['docs'], 'readwrite', t => t.objectStore('docs').delete(key));
        delete mem[c][id];
        fire(c);
        channel?.postMessage(c);
      },
    };
  };

  // ---- รูป
  const image = {
    async add(blob) {
      const id = newId();
      // เก็บเป็น ArrayBuffer เพราะ Safari บางรุ่นเก็บ Blob ใน IndexedDB แล้วอ่านกลับไม่ได้
      const buf = await blob.arrayBuffer();
      await tx(['img'], 'readwrite', t => t.objectStore('img').put({ type: blob.type, buf }, id));
      return id;
    },
    async remove(id) {
      await tx(['img'], 'readwrite', t => t.objectStore('img').delete(id));
      if (urls[id]) URL.revokeObjectURL(urls[id]);
      delete urls[id];
    },
    async url(id) {
      if (urls[id]) return urls[id];
      const v = await tx(['img'], 'readonly', t => t.objectStore('img').get(id));
      return v ? (urls[id] ??= URL.createObjectURL(new Blob([v.buf], { type: v.type }))) : '';
    },
    // ลบรูปที่ไม่มีรายการไหนใช้แล้ว
    async sweep() {
      const used = new Set([...list('meals'), ...list('people')].map(x => x.img).filter(Boolean));
      const keys = await tx(['img'], 'readonly', t => t.objectStore('img').getAllKeys());
      for (const k of keys) if (!used.has(k)) await image.remove(k);
    },
  };
  // <img data-img="id"> ที่โผล่ในหน้าจะถูกเติมรูปให้เอง
  const fill = el =>
    image
      .url(el.dataset.img)
      .then(u => u && (el.src = u))
      .catch(() => {});
  new MutationObserver(ms => {
    for (const m of ms)
      for (const n of m.addedNodes) {
        if (n.nodeType !== 1) continue;
        if (n.dataset.img) fill(n);
        n.querySelectorAll('img[data-img]').forEach(fill);
      }
  }).observe(document.documentElement, { childList: true, subtree: true });

  // ---- สำรองข้อมูล
  const toB64 = buf => {
    let s = '';
    const b = new Uint8Array(buf);
    for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
    return btoa(s);
  };
  async function backup() {
    const keys = await tx(['img'], 'readonly', t => t.objectStore('img').getAllKeys());
    const vals = await tx(['img'], 'readonly', t => t.objectStore('img').getAll());
    const img = Object.fromEntries(keys.map((k, i) => [k, { type: vals[i].type, b64: toB64(vals[i].buf) }]));
    return JSON.stringify({ app: 'kin-kayab', v: 1, at: new Date().toISOString(), docs: mem, img });
  }

  // ไฟล์สำรองอาจถูกแก้มาจากที่อื่น จึงรับเฉพาะช่องที่รู้จักและชนิดถูกต้อง
  const ID = /^[\w-]{1,80}$/;
  const DAY = /^\d{4}-\d\d-\d\d$/;
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const T = {
    n: v => (Number.isFinite(v) ? v : undefined),
    nn: v => (v === null || Number.isFinite(v) ? v : undefined),
    s: v => (typeof v === 'string' ? v.slice(0, 400) : undefined),
    id: v => (typeof v === 'string' && ID.test(v) ? v : undefined),
    d: v => (typeof v === 'string' && DAY.test(v) ? v : undefined),
    ids: v => (Array.isArray(v) ? v.filter(x => T.id(x)) : undefined),
    ns: v => (Array.isArray(v) ? v.filter(Number.isFinite) : undefined),
    map: f => v =>
      isObj(v)
        ? Object.fromEntries(
            Object.entries(v)
              .map(([k, x]) => [k, f(x)])
              .filter(([k, x]) => ID.test(k) && x !== undefined),
          )
        : undefined,
  };
  const SHAPE = {
    people: {
      name: T.s,
      dob: T.d,
      sex: T.id,
      goal: T.id,
      h: T.n,
      w0: T.n,
      kcal: T.nn,
      prot: T.nn,
      note: T.s,
      kcalAt: T.s,
      pet: T.id,
      wd: T.ns,
      burn: T.nn,
      bf: T.s,
      rw: T.map(T.s),
      rwu: T.map(T.map(T.n)),
      img: T.id,
      at: T.n,
    },
    meals: {
      p: T.id,
      d: T.d,
      ts: T.n,
      slot: T.id,
      n: T.s,
      amt: T.s,
      kcal: T.n,
      pro: T.n,
      carb: T.n,
      fat: T.n,
      sug: T.n,
      img: T.id,
    },
    weights: { p: T.id, d: T.d, kg: T.n, ts: T.n },
    workouts: {
      p: T.id,
      d: T.d,
      plan: T.id,
      sp: T.id,
      done: T.ids,
      kg: T.map(T.n),
      feel: T.map(T.id),
      r: T.n,
      min: T.n,
      kcal: T.n,
      ts: T.n,
    },
  };
  const NEED = {
    people: [],
    meals: ['p', 'd', 'ts', 'n'],
    weights: ['p', 'd', 'kg'],
    workouts: ['p', 'd', 'plan', 'done', 'ts'],
  };
  function clean(text) {
    const j = JSON.parse(text);
    if (j?.app !== 'kin-kayab' || !isObj(j.docs)) throw new Error('not-backup');
    const docs = {};
    const img = {};
    for (const c of COLS)
      for (const [id, v] of Object.entries(j.docs[c] || {})) {
        if (!ID.test(id) || !isObj(v)) continue;
        const o = {};
        for (const [k, f] of Object.entries(SHAPE[c])) {
          const x = f(v[k]);
          if (x !== undefined) o[k] = x;
        }
        // คนที่กรอกส่วนสูงแล้วต้องมีวันเกิดกับน้ำหนักด้วย ไม่งั้นคิดเลขไม่ได้
        if (c === 'people' && o.h && !(o.dob && o.w0)) delete o.h;
        if (NEED[c].every(k => o[k] !== undefined)) docs[c + '/' + id] = o;
      }
    for (const [id, v] of Object.entries(j.img || {}))
      if (ID.test(id) && /^image\/(jpeg|png|webp)$/.test(v?.type) && typeof v.b64 === 'string')
        img[id] = { type: v.type, buf: Uint8Array.from(atob(v.b64), x => x.charCodeAt(0)).buffer };
    return { docs, img };
  }
  // แทนที่ข้อมูลทั้งหมดในครั้งเดียว ถ้าพลาดกลางทาง ของเดิมยังอยู่ครบ
  async function replaceAll({ docs, img }) {
    await tx(['docs', 'img'], 'readwrite', t => {
      const [d, i] = [t.objectStore('docs'), t.objectStore('img')];
      d.clear();
      i.clear();
      for (const [k, v] of Object.entries(docs)) d.put(v, k);
      for (const [k, v] of Object.entries(img)) i.put(v, k);
    });
    for (const k of Object.keys(urls)) {
      URL.revokeObjectURL(urls[k]);
      delete urls[k];
    }
    await load();
    COLS.forEach(fire);
    channel?.postMessage('all');
  }

  return {
    open,
    doc,
    image,
    backup,
    clean,
    replaceAll,
    wipe: () => replaceAll({ docs: {}, img: {} }),
    watch(c, f) {
      watchers.push([c, f]);
      f(list(c));
    },
  };
})();
