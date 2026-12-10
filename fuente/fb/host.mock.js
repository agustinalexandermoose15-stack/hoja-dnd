(() => {
  // fbmock.js
  var T = window.top;
  var ST = T.__FSS || (T.__FSS = { docs: /* @__PURE__ */ new Map(), lis: [], writes: 0, reads: 0 });
  var cl = (v) => v == null ? v : JSON.parse(JSON.stringify(v));
  var par = (p) => p.split("/").slice(0, -1).join("/");
  function fire(path) {
    setTimeout(() => {
      for (const l of ST.lis.slice()) {
        if (l.kind === "doc" && l.path === path) l.run();
        else if (l.kind === "col" && l.path === par(path)) l.run();
      }
    }, 0);
  }
  function initializeApp() {
    return {};
  }
  function initializeFirestore() {
    return {};
  }
  function persistentLocalCache() {
    return {};
  }
  function persistentMultipleTabManager() {
    return {};
  }
  function doc(fs2, ...s) {
    const path = s.join("/");
    return { type: "doc", path, id: s[s.length - 1] };
  }
  function collection(fs2, ...s) {
    return { type: "col", path: s.join("/"), cons: [] };
  }
  function query(c, ...cons) {
    return { type: "col", path: c.path, cons };
  }
  var orderBy = (f, d) => ({ k: "o", f, d });
  var limit = (n2) => ({ k: "l", n: n2 });
  var where = (f, op, v) => ({ k: "w", f, op, v });
  var snapD = (r) => {
    ST.reads++;
    const d = ST.docs.get(r.path);
    return { id: r.id, exists: () => d !== void 0, data: () => cl(d) };
  };
  async function getDoc(r) {
    return snapD(r);
  }
  var getDocFromServer = getDoc;
  async function setDoc(r, data) {
    ST.writes++;
    ST.docs.set(r.path, cl(data));
    fire(r.path);
  }
  async function updateDoc(r, data) {
    if (!ST.docs.has(r.path)) {
      const e = new Error("not-found");
      e.code = "not-found";
      throw e;
    }
    ST.writes++;
    ST.docs.set(r.path, Object.assign(ST.docs.get(r.path), cl(data)));
    fire(r.path);
  }
  async function deleteDoc(r) {
    ST.docs.delete(r.path);
    fire(r.path);
  }
  function runQ(q) {
    let out = [];
    for (const [p, d] of ST.docs) {
      if (par(p) === q.path) out.push({ id: p.split("/").pop(), d });
    }
    for (const c of q.cons) {
      if (c.k === "w") out = out.filter((x) => {
        const v = x.d[c.f];
        return c.op === "==" ? v === c.v : c.op === ">" ? v > c.v : true;
      });
      if (c.k === "o") out.sort((a, b) => (c.d === "desc" ? -1 : 1) * ((a.d[c.f] || 0) - (b.d[c.f] || 0)));
      if (c.k === "l") out = out.slice(0, c.n);
    }
    ST.reads += out.length;
    const docs = out.map((x) => ({ id: x.id, data: () => cl(x.d), exists: () => true }));
    return { docs, size: docs.length, empty: !docs.length };
  }
  async function getDocs(q) {
    return runQ(q);
  }
  function onSnapshot(r, cb, err) {
    const l = { kind: r.type, path: r.path, run: () => {
      try {
        cb(r.type === "doc" ? snapD(r) : runQ(r));
      } catch (e) {
        console.error(e);
      }
    } };
    ST.lis.push(l);
    setTimeout(l.run, 5);
    return () => {
      const i = ST.lis.indexOf(l);
      if (i >= 0) ST.lis.splice(i, 1);
    };
  }
  function writeBatch() {
    const ops = [];
    return { set: (r, d) => ops.push([r, d]), commit: async () => {
      for (const [r, d] of ops) await setDoc(r, d);
    } };
  }
  var n = new URLSearchParams(location.search).get("u");
  var USR = n && n !== "0" ? { uid: "uid" + n, displayName: "Jugador " + n, email: n === "1" ? "agustinalexandermoose15@gmail.com" : "p" + n + "@x.com", photoURL: "" } : null;
  function getAuth() {
    return {};
  }
  function onAuthStateChanged(a, cb) {
    setTimeout(() => cb(USR), 10);
    return () => {
    };
  }
  var GoogleAuthProvider = class {
    setCustomParameters() {
    }
    static credential(t) {
      return { t };
    }
    static credentialFromResult() {
      return { idToken: "x" };
    }
  };
  var signInWithPopup = async () => {
  };
  var signInWithRedirect = async () => {
  };
  var getRedirectResult = async () => null;
  var signInWithCredential = async () => {
  };
  var signOut = async () => {
  };
  var setPersistence = async () => {
  };
  var browserLocalPersistence = {};

  // host.js
  var CFG = window.HOJA_FB;
  var OWNER_EMAIL = (window.HOJA_OWNER || "").toLowerCase();
  if (!CFG || !CFG.apiKey) {
    window.claude = { use: async () => null };
    (window.__hq || []).forEach(([n2, r]) => r(null));
    window.__hq = [];
    throw new Error("Hoja: falta la configuraci\xF3n de Firebase");
  }
  var app = initializeApp(CFG);
  var auth = getAuth(app);
  var fs;
  try {
    fs = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  } catch (e) {
    fs = initializeFirestore(app, {});
  }
  var COLS = /* @__PURE__ */ new Set(["mesa", "config", "mapa", "mapameta", "mapafichas", "mapapos", "tiradas", "tiradasap", "gente", "voz", "vozsig"]);
  var BIG = 25e4;
  var PART = 3e5;
  var bytes = (j) => new TextEncoder().encode(j).length;
  var ME = null;
  var authReady = new Promise((res) => {
    let first = true;
    onAuthStateChanged(auth, (u) => {
      ME = u;
      if (first) {
        first = false;
        res(u);
      } else if (!!u !== !!window.__hojaWasIn) {
        location.reload();
      }
      window.__hojaWasIn = !!u;
    });
  });
  setPersistence(auth, browserLocalPersistence).catch(() => {
  });
  getRedirectResult(auth).catch(() => {
  });
  (function() {
    try {
      const u = new URL(location.href);
      const t = u.searchParams.get("gt");
      if (!t) return;
      u.searchParams.delete("gt");
      history.replaceState(null, "", u.pathname + u.search + u.hash);
      signInWithCredential(auth, GoogleAuthProvider.credential(t)).catch((e) => alert("No se pudo entrar con Google: " + (e.message || e)));
    } catch (e) {
    }
  })();
  function mapPath(p) {
    const s = String(p).replace(/^\/+|\/+$/g, "").split("/");
    if (s[0] === "data" && s[1] === "users" && s[2]) return { fs: ["users", s[2], "x", s.slice(3).join("_") || "hoja"], big: ["users", s[2], "big"], own: s[2] };
    if (s[0] === "salas" && s[1]) return { fs: ["rooms", s[1], ...s.slice(2)], big: ["rooms", s[1], "big"], room: s[1] };
    if (COLS.has(s[0])) return { fs: ["rooms", "principal", ...s], big: ["rooms", "principal", "big"], room: "principal" };
    return { fs: ["misc", ...s], big: ["misc", "x", "big"] };
  }
  var enc = (v) => JSON.stringify(v === void 0 ? null : v);
  async function packWrite(m, data) {
    const j = enc(data);
    const o = { j, at: +(data && data.at) || Date.now() };
    if (j.length > BIG && ME && bytes(j) > 9e5) {
      const key = ME.uid + "~" + m.fs.join("~").replace(/[^\w~-]/g, "_");
      const n2 = Math.ceil(j.length / PART);
      const stamp = Date.now().toString(36);
      for (let i = 0; i < n2; i += 8) {
        const b = writeBatch(fs);
        for (let k = i; k < Math.min(n2, i + 8); k++) b.set(doc(fs, ...m.big, key + "~" + k), { p: j.slice(k * PART, (k + 1) * PART), s: stamp });
        await b.commit();
      }
      o.j = "";
      o.big = { key, n: n2, s: stamp };
    }
    return o;
  }
  var bigCache = /* @__PURE__ */ new Map();
  async function unpack(m, raw) {
    if (!raw) return null;
    if (raw.big && raw.big.key) {
      const B = raw.big;
      const ck = B.key + B.s;
      if (bigCache.has(ck)) return JSON.parse(bigCache.get(ck));
      const parts = await Promise.all(Array.from({ length: B.n }, (_, i) => getDoc(doc(fs, ...m.big, B.key + "~" + i)).then((d) => d.exists() ? d.data() : null).catch(() => null)));
      if (parts.some((p) => !p || p.s !== B.s)) {
        const again = await Promise.all(Array.from({ length: B.n }, (_, i) => getDocFromServer(doc(fs, ...m.big, B.key + "~" + i)).then((d) => d.exists() ? d.data() : null).catch(() => null)));
        if (again.some((p) => !p)) return null;
        parts.splice(0, parts.length, ...again);
      }
      const j = parts.map((p) => p.p).join("");
      bigCache.set(ck, j);
      if (bigCache.size > 30) bigCache.delete(bigCache.keys().next().value);
      return JSON.parse(j);
    }
    if (typeof raw.j === "string" && raw.j) try {
      return JSON.parse(raw.j);
    } catch (e) {
      return null;
    }
    return null;
  }
  function snapDoc(id, data) {
    return { id, exists: data != null, data: () => data };
  }
  function docRef(p) {
    const m = mapPath(p);
    const r = doc(fs, ...m.fs);
    return {
      id: m.fs[m.fs.length - 1],
      async get() {
        const s = await getDoc(r);
        const d = s.exists() ? await unpack(m, s.data()) : null;
        return snapDoc(r.id, d);
      },
      async set(data, opts) {
        let v = data;
        if (opts && opts.merge) {
          let cur = null;
          try {
            const s = await getDoc(r);
            cur = s.exists() ? await unpack(m, s.data()) : null;
          } catch (e) {
          }
          v = Object.assign({}, cur || {}, data || {});
        }
        await setDoc(r, await packWrite(m, v));
        if (m.fs.length === 4 && m.fs[0] === "rooms" && m.fs[2] === "config" && m.fs[3] === "mesa" && v && "master" in v) updateDoc(doc(fs, "rooms", m.fs[1]), { master: String(v.master || "") }).catch(() => {
        });
      },
      async update(data) {
        return this.set(data, { merge: true });
      },
      async delete() {
        await deleteDoc(r);
      },
      onSnapshot(cb, err) {
        let alive = true, seq = 0;
        const un = onSnapshot(r, async (s) => {
          const my = ++seq;
          const d = s.exists() ? await unpack(m, s.data()) : null;
          if (alive && my === seq) cb(snapDoc(r.id, d));
        }, (e) => {
          if (err) err(e);
        });
        return () => {
          alive = false;
          un();
        };
      }
    };
  }
  function colRef(p) {
    const m = mapPath(p);
    const c = collection(fs, ...m.fs);
    const name = m.fs[m.fs.length - 1];
    return {
      doc: (id) => docRef(String(p).replace(/\/+$/, "") + "/" + id),
      async get() {
        const s = await getDocs(c);
        const docs = await Promise.all(s.docs.map(async (d) => snapDoc(d.id, await unpack(m, d.data()))));
        return { docs, size: docs.length, empty: !docs.length };
      },
      onSnapshot(cb, err) {
        let alive = true, seq = 0;
        const q = name === "tiradas" ? query(c, orderBy("at", "desc"), limit(200)) : name === "vozsig" ? query(c, where("at", ">", Date.now() - 3 * 36e5)) : c;
        const cache = /* @__PURE__ */ new Map();
        const un = onSnapshot(q, async (s) => {
          const my = ++seq;
          const docs = await Promise.all(s.docs.map(async (d) => {
            const raw = d.data();
            const k = d.id + "|" + (raw.j ? raw.j.length + ":" + raw.j.slice(-40) : JSON.stringify(raw.big || ""));
            if (cache.has(d.id) && cache.get(d.id).k === k) return cache.get(d.id).v;
            const v = snapDoc(d.id, await unpack(m, raw));
            cache.set(d.id, { k, v });
            return v;
          }));
          if (alive && my === seq) cb({ docs: docs.filter((x) => x.exists), size: docs.length, empty: !docs.length });
        }, (e) => {
          if (err) err(e);
        });
        return () => {
          alive = false;
          un();
        };
      }
    };
  }
  var DBCAP = { doc: docRef, collection: colRef };
  var roomDoc = (id) => doc(fs, "rooms", id);
  var memDoc = (id, uid) => doc(fs, "rooms", id, "m", uid);
  var myRoomsDoc = () => doc(fs, "users", ME.uid, "x", "rooms");
  async function sha(s) {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  var pwHash = (id, pw) => sha("hojadnd:" + id + ":" + String(pw));
  function myName() {
    const n2 = ME && (ME.displayName || ME.email || "") || "Jugador";
    return String(n2).split("@")[0].slice(0, 40);
  }
  function roomOut(id, r) {
    return { id, name: r.name || id, descr: r.descr || "", isPublic: !!r.isPublic, hasPassword: !!r.hasPassword, isOwner: !!ME && r.owner === ME.uid, members: +r.members || 0, code: r.code || "", ownerName: r.ownerName || "" };
  }
  async function myRooms() {
    try {
      const s = await getDoc(myRoomsDoc());
      return s.exists() ? s.data().ids || [] : [];
    } catch (e) {
      return [];
    }
  }
  async function setMyRooms(fn) {
    const cur = await myRooms();
    const nx = [...new Set(fn(cur))].slice(0, 50);
    await setDoc(myRoomsDoc(), { ids: nx });
  }
  async function resolveRoom(id) {
    id = String(id || "").trim();
    if (!id) return null;
    let s = await getDoc(roomDoc(id)).catch(() => null);
    if (s && s.exists()) return { id, r: s.data() };
    const low = id.toLowerCase();
    s = await getDoc(roomDoc(low)).catch(() => null);
    if (s && s.exists()) return { id: low, r: s.data() };
    const q = await getDocs(query(collection(fs, "rooms"), where("code", "==", low), limit(1))).catch(() => null);
    if (q && !q.empty) {
      const d = q.docs[0];
      return { id: d.id, r: d.data() };
    }
    return null;
  }
  async function isMember(id) {
    const s = await getDoc(memDoc(id, ME.uid)).catch(() => null);
    return !!(s && s.exists());
  }
  async function bumpCount(id) {
    try {
      const s = await getDocs(collection(fs, "rooms", id, "m"));
      await updateDoc(roomDoc(id), { members: s.size });
    } catch (e) {
    }
  }
  function slug(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 20) || "sala";
  }
  var E = (code, error) => ({ ok: false, code, error });
  var ACT = {
    async list() {
      const ids = await myRooms();
      const mine = [];
      for (const id of ids) {
        const s = await getDoc(roomDoc(id)).catch(() => null);
        if (s && s.exists()) mine.push(roomOut(id, s.data()));
      }
      const q = await getDocs(query(collection(fs, "rooms"), where("isPublic", "==", true), limit(60))).catch(() => null);
      const pub = q ? q.docs.map((d) => roomOut(d.id, d.data())).filter((r) => !ids.includes(r.id)) : [];
      return { ok: true, mine, public: pub };
    },
    async join(b) {
      let R = await resolveRoom(b.id);
      if (!R && String(b.id) === "principal" && ME.email && ME.email.toLowerCase() === OWNER_EMAIL) {
        const r2 = { name: "Los Wargreymon", descr: "", isPublic: false, hasPassword: false, owner: ME.uid, ownerName: myName(), master: "", code: "wargreymon", members: 1, created: Date.now() };
        await setDoc(roomDoc("principal"), r2);
        R = { id: "principal", r: r2 };
      }
      if (!R) return E("not_found", "La sala no existe (revis\xE1 el c\xF3digo)");
      const { id, r } = R;
      if (!await isMember(id)) {
        if (r.owner !== ME.uid) {
          const ban = await getDoc(doc(fs, "rooms", id, "ban", ME.uid)).catch(() => null);
          if (ban && ban.exists()) return E("closed", "El due\xF1o te sac\xF3 de esta sala");
        }
        let h = "";
        if (r.hasPassword && r.owner !== ME.uid) {
          if (!b.password) return E("needs_password", "Esta sala tiene contrase\xF1a");
          h = await pwHash(id, b.password);
        }
        try {
          await setDoc(memDoc(id, ME.uid), { name: myName(), avatarUrl: ME.photoURL || "", at: Date.now(), lastSeen: Date.now(), h });
        } catch (e) {
          return r.hasPassword ? E("bad_password", "Contrase\xF1a incorrecta") : E("not_member", "No pudiste entrar a la sala");
        }
        bumpCount(id);
      } else updateDoc(memDoc(id, ME.uid), { lastSeen: Date.now(), name: myName(), avatarUrl: ME.photoURL || "" }).catch(() => {
      });
      setMyRooms((l) => [id, ...l.filter((x) => x !== id)]).catch(() => {
      });
      return { ok: true, room: roomOut(id, r) };
    },
    async members(b) {
      const id = b.id;
      const R = await getDoc(roomDoc(id)).catch(() => null);
      if (!R || !R.exists()) return E("not_found", "La sala no existe");
      const r = R.data();
      const s = await getDocs(collection(fs, "rooms", id, "m")).catch(() => null);
      if (!s) return E("not_member", "No est\xE1s en esta sala");
      const now = Date.now();
      const members = s.docs.map((d) => {
        const x = d.data();
        return { userId: d.id, name: x.name || "Jugador", avatarUrl: x.avatarUrl || "", isOwner: d.id === r.owner, online: now - (+x.lastSeen || 0) < 18e4, lastSeen: +x.lastSeen || 0 };
      }).sort((a, b2) => b2.isOwner - a.isOwner || b2.online - a.online || a.name.localeCompare(b2.name));
      return { ok: true, members, masterId: r.master || "", canAssign: r.owner === ME.uid || r.master === ME.uid };
    },
    async ping(b) {
      await updateDoc(memDoc(b.id, ME.uid), { lastSeen: Date.now() }).catch(() => {
      });
      return { ok: true };
    },
    async master(b) {
      const id = b.id;
      const R = await getDoc(roomDoc(id));
      const r = R.data() || {};
      if (r.owner !== ME.uid && r.master !== ME.uid) return E("forbidden", "Solo el due\xF1o de la sala elige al m\xE1ster");
      const m = b.userId ? String(b.userId) : "";
      await updateDoc(roomDoc(id), { master: m });
      const cp = id === "principal" ? ["rooms", "principal", "config", "mesa"] : ["rooms", id, "config", "mesa"];
      await setDoc(doc(fs, ...cp), { j: enc({ master: m, owner: r.owner, at: Date.now() }), at: Date.now() }).catch(() => {
      });
      return { ok: true, masterId: m };
    },
    async kick(b) {
      const id = b.id, u = String(b.userId || "");
      const R = await getDoc(roomDoc(id));
      const r = R.data() || {};
      if (r.owner !== ME.uid && r.master !== ME.uid) return E("forbidden", "Solo el due\xF1o o el m\xE1ster pueden sacar gente");
      if (u === r.owner) return E("forbidden", "Al due\xF1o no se lo puede sacar");
      await setDoc(doc(fs, "rooms", id, "ban", u), { at: Date.now(), by: ME.uid });
      await deleteDoc(memDoc(id, u));
      bumpCount(id);
      return { ok: true };
    },
    async leave(b) {
      const id = b.id;
      const R = await getDoc(roomDoc(id));
      const r = R.data() || {};
      if (r.owner === ME.uid) return E("owner", "El due\xF1o tiene que quedarse en su sala");
      await deleteDoc(memDoc(id, ME.uid));
      await setMyRooms((l) => l.filter((x) => x !== id));
      bumpCount(id);
      return { ok: true };
    },
    async create(b) {
      const name = String(b.name || "").trim().slice(0, 40);
      if (!name) return E("bad", "Ponele un nombre");
      let id;
      for (let i = 0; i < 6; i++) {
        const c = slug(name) + "-" + Math.random().toString(36).slice(2, 5);
        const s = await getDoc(roomDoc(c)).catch(() => null);
        if (!s || !s.exists()) {
          id = c;
          break;
        }
      }
      if (!id) return E("bad", "Prob\xE1 con otro nombre");
      const pw = b.password ? String(b.password) : "";
      const r = { name, descr: String(b.descr || "").slice(0, 200), isPublic: !!b.isPublic, hasPassword: !!pw, owner: ME.uid, ownerName: myName(), master: "", code: "", members: 1, created: Date.now() };
      await setDoc(roomDoc(id), r);
      if (pw) await setDoc(doc(fs, "roomkeys", id), { h: await pwHash(id, pw) });
      await setDoc(memDoc(id, ME.uid), { name: myName(), avatarUrl: ME.photoURL || "", at: Date.now(), lastSeen: Date.now(), h: "" });
      await setMyRooms((l) => [id, ...l]);
      return { ok: true, room: roomOut(id, r) };
    },
    async update(b) {
      const id = b.id;
      const R = await getDoc(roomDoc(id));
      const r = R.data() || {};
      if (r.owner !== ME.uid) return E("forbidden", "Solo el due\xF1o puede cambiar la sala");
      const o = {};
      if (b.name) o.name = String(b.name).slice(0, 40);
      if (b.descr != null) o.descr = String(b.descr).slice(0, 200);
      if (b.isPublic != null) o.isPublic = !!b.isPublic;
      if (b.code != null) {
        const c = slug(b.code).replace(/-/g, "");
        if (c && c !== (r.code || "")) {
          const R2 = await resolveRoom(c);
          if (R2 && R2.id !== id) return E("taken", "Ese c\xF3digo ya lo usa otra sala");
        }
        o.code = c;
      }
      if (b.password) {
        o.hasPassword = true;
        await setDoc(doc(fs, "roomkeys", id), { h: await pwHash(id, b.password) });
      } else if (b.clearPassword) {
        o.hasPassword = false;
        await deleteDoc(doc(fs, "roomkeys", id)).catch(() => {
        });
      }
      await updateDoc(roomDoc(id), o);
      return { ok: true, room: roomOut(id, Object.assign({}, r, o)) };
    }
  };
  var SALAS = { async call(b) {
    await authReady;
    if (!ME) return E("no_auth", "Entr\xE1 con tu cuenta de Google");
    const f = ACT[b && b.action];
    if (!f) return E("bad", "Acci\xF3n desconocida");
    try {
      return await f(b || {});
    } catch (e) {
      const m = String(e && e.code || e && e.message || e);
      return /permission/i.test(m) ? E("not_member", "No est\xE1s en esta sala o no ten\xE9s permiso") : E("net", "No se pudo conectar: " + m);
    }
  } };
  var USER = { can: async () => true, id: async () => ME ? ME.uid : null, isOwner: async () => !!(ME && ME.email && ME.email.toLowerCase() === OWNER_EMAIL), name: async () => ME ? myName() : null, email: async () => ME ? ME.email : null };
  var USE = async function(name) {
    await authReady;
    if (!ME) return null;
    if (name === "user") return USER;
    if (name === "db") return DBCAP;
    if (name === "salas") return SALAS;
    return null;
  };
  window.claude = window.claude || {};
  window.claude.use = USE;
  (window.__hq || []).forEach(([n2, r]) => USE(n2).then(r, () => r(null)));
  window.__hq = [];
  window.__salaReload = () => location.reload();
  var inApp = () => !!(window.HojaApp || /; wv\)/.test(navigator.userAgent));
  async function login() {
    const p = new GoogleAuthProvider();
    p.setCustomParameters({ prompt: "select_account" });
    if (inApp() && window.HojaApp && window.HojaApp.openUrl) {
      window.HojaApp.openUrl(location.origin + location.pathname.replace(/[^/]*$/, "") + "login.html?app=1");
      return;
    }
    try {
      await signInWithPopup(auth, p);
    } catch (e) {
      if (/popup|cancel/i.test(String(e.code || "")) && !/closed-by-user/.test(String(e.code || ""))) await signInWithRedirect(auth, p);
      else if (!/closed-by-user|cancelled/.test(String(e.code || ""))) alert("No se pudo entrar: " + (e.message || e));
    }
  }
  window.HOJA_LOGIN = login;
  window.HOJA_LOGOUT = async () => {
    await signOut(auth);
    location.reload();
  };
  window.HOJA_TOKEN = async (t) => {
    try {
      await signInWithCredential(auth, GoogleAuthProvider.credential(String(t)));
      location.reload();
    } catch (e) {
      alert("No se pudo entrar: " + (e.message || e));
    }
  };
  window.HOJA_ME = () => ME ? { uid: ME.uid, name: myName(), email: ME.email, photo: ME.photoURL } : null;
  authReady.then((u) => {
    const draw = () => {
      if (!document.body) return setTimeout(draw, 50);
      let b = document.getElementById("hojaAuth");
      if (!b) {
        b = document.createElement("div");
        b.id = "hojaAuth";
        document.body.appendChild(b);
      }
      if (u) {
        b.className = "in";
        b.innerHTML = `<button type="button" title="Tu cuenta">${u.photoURL ? `<img src="${u.photoURL}" alt="" referrerpolicy="no-referrer">` : "\u{1F464}"}</button>`;
        b.querySelector("button").onclick = () => {
          if (confirm("Entraste como " + (u.email || myName()) + ".\n\n\xBFCerrar sesi\xF3n en este aparato?")) window.HOJA_LOGOUT();
        };
      } else {
        b.className = "out";
        b.innerHTML = `<span>\u2601\uFE0F Entr\xE1 con Google para la mesa compartida (mapa, tiradas, voz) y guardar tu hoja en la nube.</span><button type="button">Entrar con Google</button><button type="button" class="x" aria-label="Cerrar">\u2715</button>`;
        b.querySelector("button").onclick = login;
        b.querySelector(".x").onclick = () => b.remove();
      }
    };
    draw();
  });
})();
