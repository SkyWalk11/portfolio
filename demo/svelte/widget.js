var e = 1024, t = 2048, n = 4096, r = 8192, i = 32768, a = 1 << 25, o = 65536, s = 1 << 19, c = 1 << 20, l = 1 << 25, u = 1 << 21, d = 1 << 22, f = 1 << 23, p = 1 << 27, m = 1 << 26, h = Symbol("$state"), g = Symbol("component"), _ = Symbol("legacy props"), v = Symbol(""), y = Symbol("attributes"), b = Symbol("class"), x = Symbol("style"), S = Symbol("text"), C = new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ee = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), w = {}, T = Symbol("uninitialized");
function te() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function ne(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function re() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/hydration.js
var E = !1;
function ie(e) {
	E = e;
}
var D;
function O(e) {
	if (e === null) throw ne(), w;
	return D = e;
}
function ae() {
	return O(/* @__PURE__ */ Or(D));
}
function oe(e) {
	if (E) {
		if (/* @__PURE__ */ Or(D) !== null) throw ne(), w;
		D = e;
	}
}
function se(e = 1) {
	if (E) {
		for (var t = e, n = D; t--;) n = /* @__PURE__ */ Or(n);
		D = n;
	}
}
function ce(e = !0) {
	for (var t = 0, n = D;;) {
		if (Rr(n) === 8) {
			var r = Yr(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ Or(n);
		e && Gr(n), n = i;
	}
}
function le(e) {
	if (!e || Rr(e) !== 8) throw ne(), w;
	return Yr(e) ?? "";
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/shared/utils.js
var ue = Array.isArray, de = Array.prototype.indexOf, fe = Array.prototype.includes, pe = Array.from, me = Object.keys, he = Object.defineProperty, ge = Object.getOwnPropertyDescriptor, _e = Object.getOwnPropertyDescriptors, ve = Object.prototype, ye = Array.prototype, be = Object.getPrototypeOf, xe = Object.isExtensible;
function Se(e) {
	return typeof e == "function";
}
var k = () => {};
function Ce(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function we() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/error-handling.js
function Te(e) {
	var t = q;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	Ee(e, t);
}
function Ee(e, t) {
	if (e === w) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
function De(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function Oe(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function ke() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ae(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function je() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Me() {
	throw Error("https://svelte.dev/e/hydration_failed");
}
function Ne(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function Pe() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Fe() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ie() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Le() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/context.js
var A = null;
function Re(e) {
	A = e;
}
function ze(e, t = !1, n) {
	A = {
		p: A,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: q,
		l: null
	};
}
function Be(e) {
	var t = A, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) cn(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, A = t.p, Ve(e);
}
function Ve(e = {}) {
	return he(e, g, { value: !0 }), e;
}
function He() {
	return !0;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/task.js
var Ue = [];
function We() {
	var e = Ue;
	Ue = [], Ce(e);
}
function j(e) {
	if (Ue.length === 0 && !Ft) {
		var t = Ue;
		queueMicrotask(() => {
			t === Ue && We();
		});
	}
	Ue.push(e);
}
function Ge() {
	for (; Ue.length > 0;) We();
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/equality.js
function Ke(e) {
	return e === this.v;
}
function qe(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Je(e) {
	return !qe(e, this.v);
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/custom-renderer/state.js
var Ye = null;
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/async.js
function Xe(e, t, n, r) {
	var i = q, a = t.map(He() ? rt : ct), s = e.filter((e) => !e.settled);
	if (s.length > 0) {
		var c = Ze(), l = et();
		(s.length === 1 ? s[0].promise : Promise.all(s.map((e) => e.promise))).then(() => {
			if (!(i.f & 16384)) {
				c(s[0].run.get_batch());
				try {
					u();
				} catch (e) {
					Ee(e, i);
				}
				Qe();
			}
		}).finally(l);
	} else u();
	function u() {
		if (!e.some((e) => e.failed)) {
			if (n.length === 0) r(a);
			else {
				var t = n.map((e) => /* @__PURE__ */ at(e)), s = null;
				hn(() => {
					for (var e of t) if (ot(e)) {
						Q(e);
						return;
					}
					s === null ? s = V(() => {
						try {
							r([...a, ...t]);
						} catch (e) {
							Ee(e, i);
						}
					}) : F.revalidate_branch(s);
				}, o);
			}
		}
	}
}
function Ze() {
	var e = q, t = W, n = A, r = F;
	return function(i = r) {
		jn(e), K(t), Re(n), i !== null && !(e.f & 16384) && M(i).activate();
	};
}
function Qe(e = !0) {
	jn(null), K(null), Re(null), e && F?.deactivate();
}
var $e = null;
function et() {
	for (var e = q, t = e.b, n = M(F), r = t; r && !r.is_pending;) r = r.parent;
	return n.increment(e), r?.increment(e, n), t?.update_effect_pending(1), () => {
		M(n).decrement(e), r?.decrement(e, n), t?.update_effect_pending(-1);
	};
}
function M(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/status.js
var tt = ~(t | n | e);
function N(e, t) {
	e.f = e.f & tt | t;
}
function nt(t) {
	t.f & 512 || t.edges === null ? N(t, e) : N(t, n);
}
/*#__NO_SIDE_EFFECTS__*/
function rt(e) {
	var n = 2 | t;
	return q !== null && (q.f |= s), {
		ctx: A,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Ke,
		f: n,
		fn: e,
		reactions: null,
		rv: 0,
		v: T,
		wv: 0,
		parent: q,
		ac: null
	};
}
var it = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function at(e, t, n, r) {
	var i = _t(T);
	i.f |= d;
	var a = /* @__PURE__ */ new Set(), o = $e, s = o && F, c = o && [];
	function l(e = !1) {
		var t = c;
		c = e ? null : [], e && (s = null);
		for (let e of t) e();
	}
	return fn(() => {
		var t = q, n = we();
		try {
			var u = e();
			if (u === T) return;
			var d = Promise.resolve(u), f = Z?.signal;
			d.then((e) => {
				f?.aborted || n.resolve(e);
			}, (e) => {
				f?.aborted || e === C && o === null || n.reject(e === C ? it : e);
			}).finally(Qe);
		} catch (e) {
			n.reject(e);
		}
		var p = F, m = et();
		p.async_deriveds.get(t)?.reject(it), a.add(n), p.async_deriveds.set(t, n);
		let h = (e, u = void 0) => {
			if (c !== null && u !== it && (s ??= p, M(p) !== M(s))) c.push(() => {
				var r = !!(t.f & 16384) || (p.linked ? p.async_deriveds.get(t) !== n : !M(p).linked);
				h(e, r ? it : u);
			});
			else {
				if (m(), a.delete(n), u) {
					if (c !== null && s !== null && (a.size > 0 || u === it) && M(s) === M(p) && M(p).async_deriveds.get(t) === n) {
						s = null, l();
						return;
					}
					if (u === it) return;
				}
				var d = i.equals(e) && !u && !(i.f & 8388608);
				M(p).capture(i, u ?? e, d, !!u), o !== null && (o.switch(p), o.continued.push(() => l(!0)), o = null), r?.(u), r = void 0;
			}
		};
		n.promise.then(h, (e) => h(null, e || "unknown"));
	}), on(() => {
		for (let e of a) e.reject(it);
	}), i;
}
function ot(e) {
	return (L?.get(e) ?? e).v === T;
}
/*#__NO_SIDE_EFFECTS__*/
function st(e) {
	let t = /* @__PURE__ */ rt(e);
	return Nn(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function ct(e) {
	let t = /* @__PURE__ */ rt(e);
	return t.equals = Je, t;
}
function lt(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) H(t[n]);
	}
}
function ut(e) {
	var t = q, n = e.parent;
	if (!U && n !== null && e.v !== T && n.f & 24576) return te(), nt(e), e.v;
	jn(n);
	try {
		return lt(e), er(e);
	} finally {
		jn(t);
	}
}
function dt(e) {
	var t = e;
	if (Wn(t)) {
		var n = z?.records, r = n?.get(t);
		r !== void 0 && Vn(r.deps, r.dv) ? (n.delete(t), sr(t, r)) : ut(t);
	}
}
function ft(e) {
	var t = R, n = t.get(e);
	if (n !== void 0) return n;
	var r = z, i = L.get(e), a = i ?? e, o = i === void 0 ? (e.f & m) !== 0 : i.assigned, s = r.get_record(e);
	return o && !Hn((s ?? e).deps, a.wv) ? n = a : s !== void 0 && Vn(s.deps, s.dv) ? n = s : i === void 0 && !o && e.dv !== null && Vn(e.deps, e.dv) ? n = e : (ut(e), n = r.records?.get(e) ?? e), e.f & 512 && t.set(e, n), n;
}
function pt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), Qn(t), t.fn !== null && (t.teardown = k), fr(t), _n(t));
}
function mt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && pr(t);
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dev/tracing.js
var ht = /* @__PURE__ */ new Set(), gt = !1;
function _t(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: Ke,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function vt(e, t) {
	let n = _t(e, t);
	return Nn(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function yt(e, t = !1, n = !0) {
	let r = _t(e);
	return t || (r.equals = Je), r;
}
function bt(e) {
	W !== null && (!G || W.f & 131072) && He() && W.f & 4325394 && (Mn === null || !Mn.has(e)) && Ie();
}
function xt(e, t, n = !1) {
	return bt(e), St(e, t, n);
}
function St(e, t, n = !1) {
	return Ct(e, n ? yr(t) : t, Lt);
}
function Ct(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = L?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = Ut.ensure();
		(e.f & 67110914) == 2050 && ut(e), a.capture(e, t, r, !1, n), He() && q !== null && q.f & 1024 && !(q.f & 96) && (X === null ? Pn([e]) : X.push(e));
	} else U && Mt(e);
	return t;
}
function wt() {
	gt = !1, en(Tt);
}
function Tt() {
	for (let e of ht) {
		e.f & 1024 && N(e, n);
		let t;
		try {
			t = Wn(e);
		} catch {
			t = !0;
		}
		t && pr(e);
	}
	ht.clear();
}
function Et(e) {
	xt(e, e.v + 1);
}
function Dt(e) {
	St(e, e.v + 1);
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/batch.js
var P = null, Ot = null, F = null, kt = null, I = null;
function At(e) {
	I = e;
}
function jt(e) {
	var t = I = {
		reverted_values: new Map(I?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: I
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function Mt(e) {
	for (var t = I; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var L = null, R = null, z = null, Nt = null, Pt = /* @__PURE__ */ new Set(), Ft = !1, It = null, Lt = null, Rt = 0, zt = null, Bt = 0, Vt = 1, Ht = null, Ut = class r {
	id = Vt++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = /* @__PURE__ */ new Map();
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = null;
	#i = /* @__PURE__ */ new Map();
	#a = [];
	#o = /* @__PURE__ */ new Set();
	#s = /* @__PURE__ */ new Set();
	is_fork = !1;
	merged = null;
	merge_requests = /* @__PURE__ */ new Set();
	#c = !1;
	constructor() {
		Ot === null ? P = Ot = this : (Ot.next = this, this.prev = Ot), Ot = this;
	}
	#l() {
		if (this.is_fork) return !0;
		for (let e of this.#n.keys()) if (this.is_blocked_by(e)) return !0;
		return !1;
	}
	#u(e) {
		return this.#o.has(e) || !!(e.f & 33554432) && !this.#s.has(e);
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		for (var n = e; n !== null && n !== t; n = n.parent) if (this.#u(n) || (n.f & 16512) == 128 && n.b.is_pending) return !1;
		return !0;
	}
	skip_effect(e) {
		this.#o.add(e), this.#s.delete(e);
	}
	unskip_effect(e) {
		(this.#o.delete(e) || !this.#s.has(e) && (e.f & 33554432 || this.folded.some((t) => t.#o.has(e)))) && this.revalidate_branch(e), this.#s.add(e);
	}
	unskip_new_effect(e) {
		this.#s.add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var r = t.f;
			!(r & 24576) && !this.#u(t) && (!(r & 131168) && t.fn !== null && this.schedule(t, n), this.revalidate_branch(t));
		}
	}
	#d() {
		var t = [];
		for (let a of this.#a) if (!(a.f & 16384 || !(a.f & 6144))) {
			for (var n = a, r = !1; n.parent !== null;) {
				n = n.parent;
				var i = n.f;
				if (i & 96) {
					if (!(i & 1024)) {
						r = !0;
						break;
					}
					n.f ^= e;
				}
			}
			r || t.push(n);
		}
		return this.#a = [], t;
	}
	#f() {
		for (var e = this; e !== null;) e = e.#p();
	}
	#p() {
		if (F = kt = this, I?.derived_cache.clear(), this.started = !0, Ht = this.id, this.#i.size > 0) {
			for (let [e, t] of this.#i) this.#C(e, t);
			this.#i.clear();
		}
		this.activate();
		for (var e = It = [], t = [], i = [], a = Lt = []; this.#a.length > 0;) {
			Rt++ > 1e3 && (this.#E(), Gt());
			for (let n of this.#d()) try {
				this.#h(n, e, t, i);
			} catch (e) {
				throw tn(n, !0), this.#l() || this.discard(), e;
			}
			if (this.#a.length > 0) {
				for (let e of t) this.#a.push(e);
				for (let t of e) this.#a.push(t);
				t.length = 0, e.length = 0;
			}
		}
		if (F = null, a.length > 0) {
			var o = r.ensure();
			for (let e of a) e.f & 1024 || o.schedule(e, n);
		}
		if (It = null, Lt = null, this.merge_requests.size > 0) {
			let n = Array.from(this.merge_requests, M).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), n.length > 0) {
				this.#b(t), this.#b(e);
				for (var s = this, c = n.length; c--;) {
					var l = n[c];
					l !== s && (l.#v(s), s = l);
				}
				return s;
			}
		}
		if (this.#l()) {
			this.#b(t), this.#b(e);
			for (let e of this.#o) tn(e);
			return a.length > 0 ? F : null;
		}
		let u = this.#g();
		if (u) return this.#b(t), this.#b(e), u.#v(this), u;
		for (let t of i) t.is_pending && t.is_ready(this) && t.reveal(e);
		this.#w(!0), this.#S(this.#e);
		var d = Kt, f = qt;
		try {
			Kt = !0, Zt(e, Zt(t));
		} finally {
			Kt = d, qt = f;
		}
		this.#r?.resolve();
		var p = F;
		if (this.#n.size === 0 && (this.#a.length === 0 || p !== null) && this.#E(), p !== null && I !== null) for (let [e, t] of I.reverted_values) p.previous.get(e)?.wv !== t.wv && I.reverted_values.delete(e);
		return p;
	}
	#m(e) {
		var t = new Set(e), r = /* @__PURE__ */ new Set();
		for (let e of t) {
			var i = e.reactions;
			if (i !== null) for (let e of i) {
				var a = e.f;
				if (a & 2) a & 1024 && N(e, n), t.add(e);
				else {
					var o = e;
					r.has(o) || (r.add(o), !(a & 155648) && !this.is_skipped(o) && this.schedule(o, n));
				}
			}
		}
	}
	#h(t, n, r, i) {
		t.f ^= e;
		for (var a = t.first; a !== null;) {
			var o = a.f, s = !!(o & 96);
			if (!(s && o & 1024 || o & 139264 || this.#u(a)) && a.fn !== null) {
				s ? a.f ^= e : o & 4 ? n.push(a) : Wn(a) && pr(a);
				var c = a.first;
				if (c !== null) {
					a = c;
					continue;
				}
			}
			for (; a !== null;) {
				if ((a.f & 16512) == 128) {
					var l = a.b;
					l.is_pending && l.is_ready(this) && i.push(l);
				}
				var u = a.next;
				if (u !== null) {
					a = u;
					break;
				}
				a = a.parent;
			}
		}
	}
	#g() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#_(e)) return e;
		return null;
	}
	#_(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#v(e) {
		for (let t of e.merge_requests) this.merge_requests.add(t);
		e.merge_requests.clear();
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.async_deriveds) {
			let e = this.async_deriveds.get(t);
			e && e !== n && n.promise.then(e.resolve, e.reject), this.async_deriveds.set(t, n);
		}
		for (let [n, r] of e.records ?? []) if (!(n.f & 16)) {
			var t = this.records?.get(n);
			(this.records ??= /* @__PURE__ */ new Map()).set(n, r), e.records?.delete(n), qn(n, t);
		}
		if (e.async_deriveds.clear(), e.#n.size > 0) {
			for (let [t, n] of e.#n) this.#n.set(t, (this.#n.get(t) ?? 0) + n);
			e.#n.clear();
		}
		if (e.#i.size > 0) {
			for (let [t, n] of e.#i) this.#y(t, n);
			e.#i.clear();
		}
		let n = () => e.discard();
		this.oncommit(n), this.ondiscard(n), e.merged = this, e.#E();
	}
	#y(e, t) {
		(t === 2048 || this.#i.get(e) !== 2048) && this.#i.set(e, t);
	}
	#b(r) {
		for (var i = 0; i < r.length; i += 1) {
			var a = r[i], o = a.f & (t | n);
			o !== 0 && (this.#y(a, a.dv === null ? n : o), N(a, e));
		}
	}
	capture(e, n, r, i = !1, a = null) {
		var o = this.previous.get(e), s = Qt(this, e);
		o === void 0 && (o = s?.previous.get(e), o === void 0 && e.v !== T && (o = {
			v: e.v,
			wv: e.wv,
			e: (e.f & f) !== 0,
			assigned: (e.f & m) !== 0
		}), o !== void 0 && this.previous.set(e, o)), U ? Mt(e) : o !== void 0 && (I?.reverted_values.set(e, o), I?.derived_cache.clear());
		var c = {
			v: n,
			wv: r ? e.wv : zn(),
			e: i,
			assigned: !!(e.f & 2),
			async: (e.f & d) !== 0
		};
		this.current.set(e, c), Kt && (qt ??= /* @__PURE__ */ new Set()).add(e), L?.set(e, c), R?.delete(e), !this.is_fork && s !== null && s.previous.set(e, c), !this.is_fork && !r && s === null && $t(e, c), r || (zt = null, Bt = 0, this.mark(e, t, a), zt = null, ht.size > 0 && !gt && wt());
	}
	deactivate() {
		F = kt = L = R = z = null;
	}
	flush() {
		var e = jt(this.previous);
		try {
			if (this.#f(), Pt.size > 0) for (let e of Pt) Pt.delete(e), e.linked && !e.#c && e.#f();
		} finally {
			Rt = 0, Nt = null, It = null, Lt = null, I = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#S(this.#t);
		for (let e of this.async_deriveds.values()) e.reject(it);
		this.#E(), this.#r?.resolve();
	}
	#x() {
		for (let i = P; i !== null; i = i.next) if (i !== this) {
			var e = i.id < this.id, t = [];
			for (let [r, a] of this.current) {
				var n = i.current.get(r);
				if (n !== void 0) {
					if (e && a.v !== n.v && !n.async) i.current.set(r, a);
					else continue;
				}
				t.push(r);
			}
			if (i.started && i.current.size !== 0) {
				var r = !0;
				for (let e of i.current.keys()) if (!this.current.has(e)) {
					r = !1;
					break;
				}
				r && e ? i.discard() : t.length > 0 && (i.#m(t), Pt.add(i));
			}
		}
		this.current.clear(), this.previous.clear();
	}
	commit_writes() {
		this.#x(), this.linked && this.prev !== null && this.#T();
	}
	increment(e) {
		var t = this.#n.get(e) ?? 0;
		this.#n.set(e, t + 1);
	}
	decrement(e) {
		var t = this.#n.get(e) ?? 0;
		t === 1 ? this.#n.delete(e) : this.#n.set(e, t - 1), this.#c || (this.#c = !0, j(() => {
			this.#c = !1, this.linked && this.flush();
		}));
	}
	oncommit(e) {
		this.#e.set(e, Yt?.size ? Yt : null);
	}
	ondiscard(e) {
		this.#t.set(e, Yt?.size ? Yt : null);
	}
	#S(e) {
		vr(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = jt();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					I = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#r ??= we()).promise;
	}
	static ensure() {
		if (F === null) {
			let e = F = new r();
			kt === null && !Ft && j(() => {
				e.started || e.flush();
			});
		}
		return F;
	}
	activate() {
		F = this, z = this, Ht !== this.id && (Ht = null), L = R = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, r, i = null) {
		var a = e.reactions;
		if (a !== null) {
			var o = He(), s = a.length;
			if (Bt += s, Bt > 1e5 && zt === null && (zt = /* @__PURE__ */ new Set()), zt !== null) {
				if (zt.has(e)) return;
				zt.add(e);
			}
			for (var c = 0; c < s; c++) {
				var l = a[c], u = l.f;
				if (o || l !== q) {
					var d = (u & t) === 0;
					if (u & 131072) this.is_fork || (d && N(l, r), ht.add(l));
					else if (u & 2) {
						d && N(l, r);
						var f = l;
						R?.delete(f), this.mark(f, n, i);
					} else if (d) {
						var p = l;
						u & 16 && Jt !== null && (N(p, r), Jt.add(p)), i === null ? this.schedule(p, r) : (N(p, r), i.push(p));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Nt = e, z !== null && z !== this && e !== W) this.#y(e, e.f & 2097152 ? t : n);
		else {
			if (kt !== this && W === null) {
				if (this.prev !== null || this.next !== null || this.is_fork) {
					this.#y(e, n);
					return;
				}
				t = n;
			}
			this.#C(e, t);
		}
	}
	#C(e, t) {
		e.f & 2048 || N(e, t), this.#a.push(e);
	}
	#w(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) {
				if (!(r.f & 16386)) {
					var n = !!(r.f & 4194304) && Xn(i) && !Xn(r);
					if (e && !n && (sr(r, i), r.f & 4194304)) for (let e = P; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(it);
					lr(r);
				}
				qn(r, i);
			}
		}
	}
	#T() {
		var e = this.prev, t = P;
		e.next = this.next, this.next === null ? Ot = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = P = this, this.id = t.id - 1;
	}
	#E() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? P = t : e.next = t, t === null ? Ot = e : t.prev = e, this.linked = !1, this.#w();
		}
	}
};
function Wt(e) {
	var t = Ft, n = z === F ? null : z;
	Ft = !0;
	try {
		var r;
		for (e && (Wt(), r = e());;) {
			if (Ge(), F === null) return r;
			F.flush();
		}
	} finally {
		Ft = t, z = n;
	}
}
function Gt() {
	try {
		je();
	} catch (e) {
		Ee(e, Nt);
	}
}
var Kt = !1, qt = null, Jt = null, Yt = null;
function Xt(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function Zt(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !F?.is_skipped(i) && !Xt(i) && Wn(i)) {
			Jt = /* @__PURE__ */ new Set();
			var a = Fn;
			if (pr(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && bn(i), Jt?.size > 0) {
				var o = I;
				t !== null && jt(t);
				var s = Yt;
				Yt = new Map(t);
				try {
					for (let e of Jt) {
						if (e.f & 24576 || F?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) Jt.has(n) && (Jt.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || F?.is_skipped(n) || pr(n);
						}
					}
				} finally {
					Yt = s, Jt?.clear(), I = o;
				}
			}
			if (Fn !== a && F !== null && qt !== null) for (let e of qt) {
				var c = F.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		qt?.clear();
	}
	return Jt = null, t;
}
function Qt(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function $t(e, t) {
	e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | f : e.f & ~f, e.f & 2 && (e.f |= m, nt(e));
}
function en(e) {
	var t = L, n = R, r = z;
	L = R = z = null;
	try {
		e();
	} finally {
		L = t, R = n, z = r;
	}
}
function tn(t, n = !1) {
	if (!(!n && t.f & 32 && t.f & 1024)) {
		N(t, e);
		for (var r = t.first; r !== null;) tn(r, n), r = r.next;
	}
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/effects.js
function nn(e) {
	q === null && (W === null && Ae(e), ke()), U && Oe(e);
}
function rn(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function B(e, n) {
	var i = q;
	i !== null && i.f & 8192 && (e |= r);
	var a = {
		ctx: A,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | t | 512,
		first: null,
		fn: n,
		last: null,
		next: null,
		parent: i,
		b: i && i.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: Ye
	}, s = a;
	if (e & 4) It === null ? Ut.ensure().schedule(a, t) : It.push(a);
	else if (n !== null) {
		try {
			pr(a);
		} catch (e) {
			throw H(a), e;
		}
		s.edges === null && s.teardown === null && s.nodes === null && s.first === s.last && !(s.f & 524288) && (s = s.first, e & 16 && e & 65536 && s !== null && (s.f |= o));
	}
	if (s !== null && (s.parent = i, i !== null && rn(s, i), W !== null && W.f & 2 && !(e & 64))) {
		var c = W;
		(c.effects ??= []).push(s);
	}
	return a;
}
function an() {
	return W !== null && !G;
}
function on(t) {
	let n = B(8, null);
	return N(n, e), n.teardown = t, n;
}
function sn(e) {
	nn("$effect");
	var t = q.f;
	if (!W && t & 32 && A !== null && !A.i) {
		var n = A;
		(n.e ??= []).push(e);
	} else return cn(e);
}
function cn(e) {
	return B(4 | c, e);
}
function ln(e) {
	Ut.ensure();
	let t = B(64 | s, e);
	return () => {
		H(t);
	};
}
function un(e) {
	Ut.ensure();
	let t = B(64 | s, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? xn(t, () => {
			H(t), n(void 0);
		}) : (H(t), n(void 0));
	});
}
function dn(e) {
	return B(4, e);
}
function fn(e) {
	return B(d | s, e);
}
function pn(e, t = 0) {
	return B(8 | t, e);
}
function mn(e, t = [], n = [], r = []) {
	Xe(r, t, n, (t) => {
		B(8, () => {
			e(...t.map(Q));
		});
	});
}
function hn(e, t = 0) {
	return B(16 | t, e);
}
function V(e) {
	return B(32 | s, e);
}
function gn(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = U, r = On, i = I, a = W;
		kn(!0), K(null);
		try {
			t.call(null);
		} catch (t) {
			Ee(t, e.parent);
		} finally {
			kn(n, r), At(i), K(a);
		}
	}
}
function _n(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		Qn(n);
		var r = n.next;
		n.f & 64 ? n.parent = null : H(n, t), n = r;
	}
}
function vn(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || H(t), t = n;
	}
}
function H(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (yn(e.nodes.start, e.nodes.end), n = !0), e.f |= a, _n(e, t && !n), fr(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		gn(e);
	} finally {}
	e.f ^= a, e.f |= 16384;
	var i = e.parent;
	i !== null && i.first !== null && bn(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function yn(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ Or(e);
		Gr(e), e = n;
	}
}
function bn(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function xn(e, t, n = !0) {
	var r = [];
	e.f |= 256, Sn(e, r, !0);
	var i = () => {
		n && H(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = I, s = () => {
			if (!--a) {
				var e = I;
				try {
					o && (o.derived_cache.clear(), At(o)), i();
				} finally {
					o && At(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function Sn(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= r;
		var i = e.nodes && e.nodes.t;
		if (i !== null) for (let e of i) (e.is_global || n) && t.push(e);
		for (var a = e.first; a !== null;) {
			var o = a.next;
			if (!(a.f & 64)) {
				var s = !!(a.f & 65536) || !!(a.f & 32) && !!(e.f & 16);
				Sn(a, t, s ? n : !1);
			}
			a = o;
		}
	}
}
function Cn(e) {
	e.f &= -257, wn(e, !0);
}
function wn(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= r, e.f & 1024 || Ut.ensure().schedule(e, n);
		for (var i = e.first; i !== null;) {
			var a = i.next, o = !!(i.f & 65536) || !!(i.f & 32);
			wn(i, o ? t : !1), i = a;
		}
		var s = e.nodes && e.nodes.t;
		if (s !== null) for (let e of s) (e.is_global || t) && e.in();
	}
}
function Tn(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ Or(n);
			Hr(t, n), n = i;
		}
	} finally {}
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/legacy.js
var En = null;
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Dn(e) {
	var t = W, n = q;
	K(null), jn(null);
	try {
		return e();
	} finally {
		K(t), jn(n);
	}
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/runtime.js
var U = !1, On = 0;
function kn(e, t = Fn) {
	U = e, On = t;
}
var An = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, W = null, G = !1;
function K(e) {
	W = e;
}
var q = null;
function jn(e) {
	q = e;
}
var Mn = null;
function Nn(e) {
	W !== null && (W.f & 2097152 || W.f & 2) && (Mn ??= /* @__PURE__ */ new Set()).add(e);
}
var J = null, Y = 0, X = null;
function Pn(e) {
	X = e;
}
var Fn = 1, In = 0, Ln = In;
function Rn(e) {
	Ln = e;
}
function zn() {
	return ++Fn;
}
function Bn(e) {
	return L === null ? (dt(e), e.wv) : e.f & 2 ? ft(e).wv : (L.get(e) ?? e).wv;
}
function Vn(e, t) {
	if (e !== null) {
		for (var n = 0; n < t.length; n++) if (Bn(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function Hn(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (L === null ? dt(i) : a = ft(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (Hn(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (Bn(i) > t) return !0;
	}
	return !1;
}
function Un(e) {
	return !!(e.f & 4194320) && z?.get_record(e) || e;
}
function Wn(t) {
	var n = t.f;
	if (!(n & 6144)) return !1;
	if (n & 67108864) {
		if (Hn(t.deps, t.wv)) return !0;
	} else if (n & 2048) return !0;
	else {
		var r = Un(t), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (L === null) for (var o = 0, s = a.length; o < s; o++) {
			var c = i[o];
			if (dt(c), c.wv !== a[o]) return !0;
		}
		else if (!Vn(i, a)) return !0;
	}
	return n & 512 && N(t, e), !1;
}
function Gn(e, r, i = !0) {
	var a = e.reactions;
	if (a !== null && !(Mn !== null && Mn.has(e))) for (var o = 0; o < a.length; o++) {
		var s = a[o];
		s.f & 2 ? Gn(s, r, !1) : r === s && F.schedule(s, i ? t : n);
	}
}
var Z = null;
function Kn(e) {
	e && Dn(() => e.abort(C));
}
function qn(e, t, n = !1) {
	if (t?.ac) {
		for (var r = P; r !== null; r = r.next) if (r.records?.get(e) === t && (!n || r !== z && !Zn(F, r))) return;
		Kn(t.ac), t.ac = null;
	}
}
function Jn(e, t) {
	var n = F, r = !!(t & 2);
	if (!(r && U)) {
		var i = n === null || !n.is_fork;
		qn(e, z?.records?.get(e), !0), (r ? L === null || i && Xn(e) : i) && Kn(e.ac);
		for (var a = P; a !== null; a = a.next) Zn(n, a) && qn(e, a.records?.get(e), !0);
	}
}
function Yn(e) {
	Kn(e.ac), e.ac = Z;
}
function Xn({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function Zn(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (L === null || t.previous.size === 0 || e.folded.includes(t));
}
function Qn(e) {
	if (!(e.f & 0x8000000)) return !1;
	e.f ^= p, Kn(e.ac), e.ac = null;
	for (var t = P; t !== null; t = t.next) {
		var n = t.records?.get(e);
		n?.ac && (Kn(n.ac), n.ac = null);
	}
	return !0;
}
function $n(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : z !== null && z === F;
}
function er(e) {
	let t = F;
	var n = J, r = Y, a = X, o = W, s = Mn, c = A, l = G, d = Ln, f = e.f;
	J = null, Y = 0, X = null, W = f & 96 ? null : e, Mn = null, Re(e.ctx), G = !1, Ln = ++In;
	var p = Z;
	Z = null, f & 0x8000000 && Jn(e, f);
	try {
		e.f |= u;
		var m = (0, e.fn)();
		if (e.f |= i, tr(e, f, m, !1), He() && X !== null && !G && (J !== null || Y > 0) && !(e.f & 6146)) for (var h = 0; h < X.length; h++) Gn(X[h], e);
		if (o !== null && o !== e) {
			if (In++, o.deps !== null) for (let e = 0; e < r; e += 1) o.deps[e].rv = In;
			if (n !== null) for (let e of n) e.rv = In;
			X !== null && (a === null ? a = X : a.push(...X));
		}
		return m;
	} catch (t) {
		var g = t;
		try {
			g = Te(t);
		} finally {
			tr(e, f, g, g === t);
		}
		return g;
	} finally {
		var _ = Z?.signal;
		t !== null && _ !== void 0 && _.addEventListener("abort", () => {
			if (F !== null) {
				let e = M(t);
				e !== F && e.linked && !e.is_fork && F.merge_requests.add(e);
			}
		}), e.f ^= u, J = n, Y = r, X = a, W = o, Mn = s, Re(c), G = l, Ln = d, Z = p;
	}
}
function tr(e, t, n, r) {
	var i = e.deps, a = Y + (J === null ? 0 : J.length), o = e.dv;
	if (e.f & 16384) Kn(Z);
	else if (Z !== null && !(e.f & 0x8000000) && (Kn(Z), Z = null), t & 2 && U) {
		for (var s = 0, c = 0; c < a; c++) {
			var l = c < Y ? i[c] : J[c - Y];
			s = Math.max(s, _r(l));
		}
		An = {
			v: n,
			wv: s,
			e: r,
			assigned: (t & m) !== 0
		};
	} else if (t & 2 && L === null && P !== null && P.next !== null && ir(e, t), J === null && L === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
		for (var u = 0; u < a; u++) o[u] = i[u].wv;
		o.length !== a && (o.length = a), t & 2 && nr(e, n, r), (e.ac || Z) && Yn(e);
	} else rr(e, t, a, n, r);
}
function nr(e, t, n) {
	var r = e.f & ~m;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = zn(), r = n ? r | f : r & ~f), e.f = r, nt(e);
}
function rr(e, t, n, r, i) {
	var a = $n(t);
	if (L !== null && t & 2) {
		var o = L.get(e);
		o !== void 0 && o.wv !== e.wv && (a = !0);
	}
	var s = e.deps, c = s;
	(J !== null || Y !== s?.length) && (c = Y === 0 ? J : s.slice(0, Y).concat(J ?? []));
	for (var l = !a && L === null && e.dv !== null ? e.dv : [], u = 0; u < n; u++) {
		var d = c[u];
		l[u] = ar(d), L !== null && t & 2 && (l[u] !== d.wv || (d.f & 1026) == 2) && (a = !0);
	}
	l.length !== n && (l.length = n), !a && L !== null && t & 2 && ir(e, t);
	var f = a || cr(e), p = an() && !!(e.f & 512), m = e.edges;
	if (f && m !== null) {
		if (J !== null) {
			e.edges = m = m.slice();
			for (d of J) fe.call(m, d) || (m.push(d), p && (d.reactions ??= []).push(e));
		}
	} else {
		if (m === s) {
			if (m !== null) for (u = Y; u < m.length; u++) dr(e, m[u]);
			if (p && J !== null) for (d of J) (d.reactions ??= []).push(e);
		} else {
			var h = new Set(c);
			for (d of m) h.delete(d) || dr(e, d);
			if (p) for (d of h) (d.reactions ??= []).push(e);
		}
		e.edges = c;
	}
	if (a) {
		var g = z;
		(g.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
			deps: c,
			dv: l,
			v: r,
			e: i,
			wv: or(e, g, r, i),
			ac: Z
		} : {
			deps: c,
			dv: l,
			ac: Z
		});
	} else e.deps = c, e.dv = l, (e.ac || Z) && Yn(e), t & 2 && (nr(e, r, i), z?.records?.delete(e));
}
function ir(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = e.ac, a = i !== null && F !== null && F.is_fork && !i.signal.aborted, o = P; o !== null; o = o.next) o !== z && !o.records?.has(e) && (i === null || a || Zn(F, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & f) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function ar(e) {
	return L === null ? e.wv : e.f & 2 ? R.get(e)?.wv ?? -1 : (L.get(e) ?? e).wv;
}
function or(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return zn();
}
function sr(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | f : n.f & ~f) & ~m, nt(n);
	}
	Kn(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function cr(e) {
	for (var t = P; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function lr(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || cr(e))) {
		for (var r of t) n !== null && fe.call(n, r) || dr(e, r);
		e.edges = n;
	}
}
function ur(e, t) {
	var n = e.reactions ??= [];
	fe.call(n, t) || n.push(t);
}
function dr(e, n) {
	let r = n.reactions;
	if (r !== null) {
		var i = de.call(r, e);
		if (i !== -1) {
			var a = r.length - 1;
			a === 0 ? r = n.reactions = null : (r[i] = r[a], r.pop());
		}
	}
	if (r === null && n.f & 2 && (J === null || !fe.call(J, n))) {
		var o = n;
		if (o.f & 512 && (o.f ^= 512, R?.delete(o)), o.v !== T && nt(o), Qn(o)) {
			N(o, t), o.dv = null;
			for (var s = P; s !== null; s = s.next) s.records?.delete(o);
			R?.delete(o);
		}
		pt(o), fr(o);
	}
}
function fr(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) dr(e, t[n]);
}
function pr(t) {
	var n = t.f;
	if (!(n & 16384)) {
		N(t, e);
		var r = q;
		q = t;
		try {
			n & 16777232 ? vn(t) : _n(t), gn(t);
			var i = er(t);
			t.teardown = typeof i == "function" ? i : null, t.wv = Fn;
		} finally {
			q = r;
		}
	}
}
function Q(e) {
	var t = !!(e.f & 2);
	En?.add(e);
	var n = null;
	if (W !== null && !G && !(q !== null && q.f & 16384) && (Mn === null || !Mn.has(e))) {
		var r = W.deps;
		if (W.f & 2097152) e.rv < In && (e.rv = In, J === null && r !== null && r[Y] === e ? Y++ : J === null ? J = [e] : J.push(e));
		else {
			n = W;
			var a = W.edges;
			a !== null && fe.call(a, e) || (W.edges = a === null ? [e] : [...a, e]), ur(e, W);
		}
	}
	if (U) {
		var o = gr(e);
		if (o !== void 0) {
			if (o.e) throw o.v;
			return o.v;
		}
	}
	var s;
	if (t) {
		var c = e, l = !(c.f & 512) && !G && W !== null && !!(W.f & 512), u = !(c.f & i);
		l && (c.f |= 512), L === null ? dt(c) : s = ft(c), l && !u && (mt(c), hr(c));
	} else L !== null && (s = L.get(e));
	if (n !== null && mr(n, e, s === void 0 ? e.wv : s.wv), s !== void 0 && s !== e) {
		if (s.e) throw s.v;
		return s.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function mr(e, t, n) {
	var r = Un(e), i = r.deps;
	r.dv === null || i !== null && fe.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function hr(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) ur(t, e), t.f & 2 && !(t.f & 512) && (mt(t), hr(t));
}
function gr(e) {
	var t = e.wv > On ? void 0 : I?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (I ?? jt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? L?.get(n), o = a === void 0 ? (n.f & m) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & f) !== 0,
		assigned: (n.f & m) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var p = _r(c[d]);
		l = s === null ? p <= a.wv : p === s[d];
	}
	return l ? i = a : (ut(n), i = An, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function _r(e) {
	return (gr(e) ?? L?.get(e) ?? e).wv;
}
function vr(e) {
	var t = G;
	try {
		return G = !0, e();
	} finally {
		G = t;
	}
}
function yr(e) {
	if (typeof e != "object" || !e || h in e || g in e) return e;
	let t = be(e);
	if (t !== ve && t !== ye) return e;
	var n = /* @__PURE__ */ new Map(), r = ue(e), i = /* @__PURE__ */ vt(0), a = null, o = Ln, s = (e) => {
		if (Ln === o) return e();
		var t = W, n = Ln;
		K(null), Rn(o);
		var r = e();
		return K(t), Rn(n), r;
	};
	return r && n.set("length", /* @__PURE__ */ vt(e.length, a)), new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || Pe(), bt(i);
			var o = n.get(t);
			return o === void 0 ? s(() => {
				var e = /* @__PURE__ */ vt(r.value, a);
				return n.set(t, e), e;
			}) : St(o, r.value, !0), !0;
		},
		deleteProperty(e, t) {
			bt(i);
			var r = n.get(t);
			if (r === void 0) {
				if (t in e) {
					let e = s(() => /* @__PURE__ */ vt(T, a));
					n.set(t, e), Dt(i);
				}
			} else St(r, T), Dt(i);
			return !0;
		},
		get(t, r, i) {
			if (r === h) return e;
			var o = n.get(r), c = r in t;
			if (o === void 0 && (!c || ge(t, r)?.writable) && (o = s(() => /* @__PURE__ */ vt(yr(c ? t[r] : T), a)), n.set(r, o)), o !== void 0) {
				var l = Q(o);
				return l === T ? void 0 : l;
			}
			return Reflect.get(t, r, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i !== void 0) {
				var a = Q(i);
				if (a === T) return;
				if (r && "value" in r) r.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return r;
		},
		has(e, t) {
			if (t === h) return !0;
			var r = n.get(t), i = r !== void 0 && r.v !== T || Reflect.has(e, t);
			return (r !== void 0 || (q !== null || W !== null) && (!i || ge(e, t)?.writable)) && (r === void 0 && (r = s(() => /* @__PURE__ */ vt(i ? yr(e[t]) : T, a)), n.set(t, r)), Q(r) === T) ? !1 : i;
		},
		set(e, t, o, c) {
			bt(i);
			var l = n.get(t), u = t in e;
			if (r && t === "length") for (var d = o; d < l.v; d += 1) {
				var f = n.get(d + "");
				f === void 0 ? d in e && (f = s(() => /* @__PURE__ */ vt(T, a)), n.set(d + "", f)) : St(f, T);
			}
			if (l === void 0) (!u || ge(e, t)?.writable) && (l = s(() => /* @__PURE__ */ vt(void 0, a)), St(l, yr(o)), n.set(t, l));
			else {
				u = l.v !== T;
				var p = s(() => yr(o));
				St(l, p);
			}
			var m = Reflect.getOwnPropertyDescriptor(e, t);
			if (m?.set && m.set.call(c, o), !u) {
				if (r && typeof t == "string") {
					var h = n.get("length"), g = Number(t);
					Number.isInteger(g) && g >= h.v && St(h, g + 1);
				}
				Dt(i);
			}
			return !0;
		},
		ownKeys(e) {
			Q(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || t.v !== T;
			});
			for (var [r, a] of n) a.v !== T && !(r in e) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			Fe();
		}
	});
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/operations.js
var br, xr, Sr, Cr;
function wr() {
	if (br === void 0) {
		br = window, xr = /Firefox/.test(navigator.userAgent);
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		Sr = ge(t, "firstChild").get, Cr = ge(t, "nextSibling").get, xe(e) && (e[b] = void 0, e[y] = null, e[x] = void 0, e.__e = void 0), xe(n) && (n[S] = void 0);
	}
}
function Tr() {
	return document.createTextNode("");
}
function Er() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function Dr(e) {
	return Sr.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function Or(e) {
	return Cr.call(e);
}
function kr(e, t) {
	if (!E) return /* @__PURE__ */ Dr(e);
	var n = /* @__PURE__ */ Dr(D);
	if (n === null) n = Hr(D, Tr());
	else if (t && Rr(n) !== 3) {
		var r = Tr();
		return Ur(n, r), O(r), r;
	}
	return t && Lr(n), O(n), n;
}
function Ar(e, t = !1) {
	if (!E) return /* @__PURE__ */ Dr(e);
	var n = kr(e, t);
	return oe(e), n;
}
function jr(e, t = 1, n = !1) {
	let r = E ? D : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ Or(r);
	if (!E) return r;
	if (n) {
		if (Rr(r) !== 3) {
			var a = Tr();
			return r === null ? i && Wr(i, a) : Ur(r, a), O(a), a;
		}
		Lr(r);
	}
	return O(r), r;
}
function Mr(e) {
	e.textContent = "";
}
function Nr() {
	return Yt !== null && !!(q.f & i);
}
function Pr(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Fr() {
	return document.createDocumentFragment();
}
function Ir(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function Lr(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && Rr(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Rr(e) {
	if (e != null) return e.nodeType;
}
function zr(e) {
	return e.nodeName;
}
function Br(e) {
	return e.lastChild;
}
function Vr(e) {
	return e.parentNode;
}
function Hr(e, t) {
	return e.appendChild(t);
}
function Ur(e, t) {
	e.before(t);
}
function Wr(e, t) {
	e.after(t);
}
function Gr(e) {
	e.remove();
}
function Kr(e, t) {
	return e.removeChild(t);
}
function qr(e, t) {
	e.textContent = t;
}
function Jr(e, t) {
	e.nodeValue = t;
}
function Yr(e) {
	return e.nodeValue;
}
function Xr(e, t) {
	return e.getAttribute(t);
}
function Zr(e, t) {
	e.removeAttribute(t);
}
function Qr(e, t) {
	e.innerHTML = t;
}
function $r(e, t) {
	return e.cloneNode(t);
}
function ei(e, t) {
	return document.importNode(e, t);
}
function ti(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ni(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function ri(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function ii(e, t) {
	e.style.removeProperty(t);
}
function ai(e, t) {
	e.style.cssText = t;
}
function oi(e, t, n) {
	e.classList.toggle(t, n);
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/disclose-version.js
wr(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5"), [.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var si = ["touchstart", "touchmove"];
function ci(e) {
	return si.includes(e);
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/events.js
var li = Symbol("events"), ui = Symbol("propagation stopped at"), di = /* @__PURE__ */ new Set(), fi = /* @__PURE__ */ new Set();
function pi(e, t, n, r = {}) {
	var i = Ye != null;
	function a(...e) {
		if (i) return Dn(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || yi.call(t, a), r.capture || a[ui] !== t) return Dn(() => n?.call(this, a));
	}
	return !i && (e.startsWith("pointer") || e.startsWith("touch") || e === "wheel") ? (a.__removed = !1, j(() => {
		a.__removed || ti(t, e, a, r);
	})) : ti(t, e, a, r), a;
}
function mi(e, t, n, r = {}) {
	var i = pi(t, e, n, r);
	return () => {
		i.__removed = !0, ni(e, t, i, r);
	};
}
var hi = /* @__PURE__ */ new Map();
function gi(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = ci(i);
				for (let t of [e, document]) {
					var o = hi.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), hi.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, yi, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(pe(di)), fi.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = hi.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, yi), i.delete(r), i.size === 0 && hi.delete(t)) : i.set(r, a);
		}
		fi.delete(n);
	};
}
var _i = null, vi = !1;
function yi(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[ui] === t)) {
		n || delete e[ui];
		var r = t.ownerDocument, i = e.type, a = e.composedPath?.() || [], o = a[0] || e.target;
		_i = e, vi || (vi = !0, setTimeout(() => {
			vi = !1, _i = null;
		}));
		var s = 0, c = _i === e && e[li];
		if (c) {
			var l = a.indexOf(c);
			if (l !== -1 && (t === document || t === window)) {
				e[li] = t;
				return;
			}
			var u = a.indexOf(t);
			if (u === -1) return;
			l <= u && (s = l);
		}
		if (o = a[s] || e.target, o !== t) {
			he(e, "currentTarget", {
				configurable: !0,
				get() {
					return o || r;
				}
			});
			var d = W, f = q;
			K(null), jn(null);
			try {
				for (var p, m = []; o !== null && o !== t;) {
					try {
						var h = o[li]?.[i];
						h == null || o.disabled && e.target !== o || h.call(o, e);
					} catch (e) {
						p ? m.push(e) : p = e;
					}
					if (e.cancelBubble) {
						n || (e[ui] = t);
						break;
					}
					s++, o = s < a.length ? a[s] : null;
				}
				if (p) {
					for (let e of m) queueMicrotask(() => {
						throw e;
					});
					throw p;
				}
			} finally {
				e[li] = t, delete e.currentTarget, K(d), jn(f);
			}
		}
	}
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/reconciler.js
var bi = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function xi(e) {
	return bi?.createHTML(e) ?? e;
}
function Si(e) {
	var t = Pr("template");
	return Qr(t, xi(e.replaceAll("<!>", "<!---->"))), t.content;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/template.js
function Ci(e, t) {
	var n = q;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function wi(e, t) {
	var n = !!(t & 1), r = !!(t & 2), i, a = !e.startsWith("<!>");
	return () => {
		if (E) return Ci(D, null), D;
		i === void 0 && (i = Si(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ Dr(i)));
		var t = r || xr ? ei(i, !0) : $r(i, !0);
		return n ? Ci(/* @__PURE__ */ Dr(t), Br(t)) : Ci(t, t), t;
	};
}
function Ti(e, t) {
	if (E) {
		var n = q;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = D), ae();
	} else e !== null && Ur(e, t);
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/reactivity/create-subscriber.js
function Ei(e) {
	let t = 0, n = _t(0), r;
	return () => {
		an() && (Q(n), pn(() => (t === 0 && (r = vr(() => e(() => Et(n)))), t += 1, () => {
			j(() => {
				--t, t === 0 && (r?.(), r = void 0, Et(n));
			});
		})));
	};
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var Di = o | s;
function Oi(e, t, n, r) {
	new ki(e, t, n, r);
}
var ki = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = E ? D : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	#l = 0;
	#u = !1;
	#d = [];
	#f = /* @__PURE__ */ new Map();
	#p = null;
	#m = Ei(() => (this.#p = _t(this.#l), () => {
		this.#p = null;
	}));
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = q;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = q.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = hn(() => {
			if (E) {
				let e = le(this.#t);
				ae();
				let t = e === "[!";
				if (e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#g(t);
				} else t ? this.#y() : this.#h();
			} else this.#b();
		}, Di), E && (this.#e = D);
	}
	#h() {
		try {
			this.#a = V(() => this.#r(this.#e));
		} catch (e) {
			this.error(e);
		}
	}
	#g(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#_(e);
		j(r), t && (this.#s = V(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#_(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#v() || (t ? re() : (t = !0, n && Le(), this.#s !== null && xn(this.#s, () => {
				this.#s = null;
			}), this.#x(() => {
				this.#b();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#v()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					Ee(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#v() {
		return !!(this.#i.f & 33570816);
	}
	#y() {
		let e = this.#n.pending;
		e && (this.is_pending = !0, this.#o = V(() => e(this.#e)), j(() => {
			if (!this.#v()) try {
				var e = this.#c = Fr(), t = Er();
				Hr(e, t), this.#a = this.#x(() => {
					try {
						return V(() => this.#r(t));
					} catch (e) {
						try {
							this.error(e);
						} catch (e) {
							Ee(e, this.#i.parent);
						}
						return null;
					}
				}), this.#a !== null && this.#f.size === 0 && (this.is_pending = !1, Ur(this.#e, e), this.#c = null, xn(this.#o, () => {
					this.#o = null;
				}));
			} finally {}
		}));
	}
	#b() {
		try {
			if (this.is_pending = this.has_pending_snippet(), this.#l = 0, this.#a = V(() => {
				this.#r(this.#e);
			}), this.#f.size === 0) this.is_pending = !1;
			else {
				let t = this.#n.pending;
				if (t) {
					var e = this.#c = Fr();
					Tn(this.#a, e), this.#o = V(() => t(this.#e));
				}
			}
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#d.push(e);
	}
	has_pending_snippet() {
		return !!this.#n.pending;
	}
	#x(e) {
		var t = q, n = W, r = A;
		jn(this.#i), K(this.#i), Re(this.#i.ctx);
		try {
			return Ut.ensure(), e();
		} finally {
			jn(t), K(n), Re(r);
		}
	}
	is_ready(e) {
		if (e.is_fork && this.#f.size > 0) return !1;
		for (let [t, n] of this.#f) if (!t.is_fork) {
			for (let t of n.keys()) if (e.is_blocked_by(t, this.#a)) return !1;
		}
		return !0;
	}
	reveal(e) {
		this.is_pending = !1;
		for (let n of this.#d) N(n, t), e.push(n);
		if (this.#d.length = 0, this.#o && xn(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			Ur(this.#e, this.#c), this.#c = null;
		} finally {}
	}
	increment(e, t) {
		var n = this.#f.get(t);
		n === void 0 && this.#f.set(t, n = /* @__PURE__ */ new Map());
		var r = n.get(e) ?? 0;
		n.set(e, r + 1);
	}
	decrement(e, t) {
		var r = this.#f.get(t), i = r.get(e);
		i === 1 ? (r.delete(e), r.size === 0 && this.#f.delete(t), j(() => {
			this.is_pending && !this.#v() && Ut.ensure().schedule(this.#i, n);
		})) : r.set(e, i - 1);
	}
	update_effect_pending(e) {
		this.#l += e, !this.#p || this.#u || (this.#u = !0, j(() => {
			this.#u = !1, this.#p && Ct(this.#p, this.#l);
		}));
	}
	get_effect_pending() {
		return this.#m(), Q(this.#p);
	}
	error(e) {
		if (e === w || !this.#n.onerror && !this.#n.failed) throw e;
		F?.is_fork ? (this.#a && F.skip_effect(this.#a), this.#o && F.skip_effect(this.#o), this.#s && F.skip_effect(this.#s), F.oncommit(() => {
			this.#v() || this.#S(e);
		})) : this.#S(e);
	}
	#S(e) {
		this.#a &&= (H(this.#a), null), this.#o &&= (H(this.#o), null), this.#s &&= (H(this.#s), null), E && (O(this.#t), se(), O(ce()));
		let t = this.#n.failed, n = (e) => {
			if (this.#v()) return;
			let { reset: n, invoke_onerror: r } = this.#_(e);
			r(), t && !this.#v() && (this.#s = this.#x(() => {
				try {
					return V(() => {
						var r = q;
						r.b = this, r.f |= 128, t(this.#e, () => e, () => n);
					});
				} catch (e) {
					return Ee(e, this.#i.parent), null;
				}
			}));
		};
		j(() => {
			if (!this.#v()) {
				var t;
				try {
					t = this.transform_error(e);
				} catch (e) {
					Ee(e, this.#i && this.#i.parent);
					return;
				}
				typeof t == "object" && t && typeof t.then == "function" ? t.then(n, (e) => Ee(e, this.#i && this.#i.parent)) : n(t);
			}
		});
	}
}, Ai = !0;
function ji(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[S] ??= Yr(e)) && (e[S] = n, Jr(e, `${n}`));
}
function Mi(e, t) {
	return Pi(e, t);
}
function Ni(e, t) {
	t.intro = t.intro ?? !1;
	let n = t.target, r = E, i = D;
	try {
		for (var a = /* @__PURE__ */ Dr(n); a && (Rr(a) !== 8 || Yr(a) !== "[");) a = /* @__PURE__ */ Or(a);
		if (!a) throw w;
		ie(!0), O(a);
		let r = Pi(e, {
			...t,
			anchor: a
		});
		return ie(!1), r;
	} catch (r) {
		if (r instanceof Error && r.message.split("\n").some((e) => e.startsWith("https://svelte.dev/e/"))) throw r;
		return r !== w && console.warn("Failed to hydrate: ", r), t.recover === !1 && Me(), Mr(n), ie(!1), Mi(e, t);
	} finally {
		ie(r), O(i);
	}
}
function Pi(e, t) {
	return Fi(e, t);
}
function Fi(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = un(() => {
		var u = n ?? Hr(t, Er());
		Oi(u, { pending: () => {} }, (t) => {
			ze({});
			var n = A;
			if (a && (n.c = a), i && (r.$$events = i), E && Ci(t, null), Ai = o, l = e(t, r) || Ve(), Ai = !0, E && (q.nodes.end = D, D === null || Rr(D) !== 8 || Yr(D) !== "]")) throw ne(), w;
			Be();
		}, s);
		var d = c ? null : gi(t);
		return () => {
			if (d?.(), u !== n) {
				var e = Vr(u);
				e && Kr(e, u);
			}
		};
	});
	return Ii.set(l, u), l;
}
var Ii = /* @__PURE__ */ new WeakMap();
function Li(e, t) {
	let n = Ii.get(e);
	return n ? (Ii.delete(e), n(t)) : Promise.resolve();
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/shared/attributes.js
var Ri = [..." 	\n\r\f\xA0\v﻿"];
function zi(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Ri.includes(r[o - 1])) && (s === r.length || Ri.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function Bi(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Vi(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Hi(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Vi)), i && c.push(...Object.keys(i).map(Vi));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Vi(e.substring(l, u).trim());
							if (!c.includes(p)) {
								f !== ";" && d++;
								var m = e.substring(l, d).trim();
								n += " " + m + ";";
							}
						}
						l = d + 1, u = -1;
					}
				}
			}
		}
		return r && (n += Bi(r)), i && (n += Bi(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Ui(e, t, n) {
	for (var r = [], i = t.length, a, o = 0; o < i; o++) {
		let n = t[o];
		xn(n, () => {
			if (a) {
				if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
					var t = e.outrogroups;
					Gi(e, pe(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
				}
			} else r.push(n);
		}, !1);
	}
	if (r.length === i) {
		var s = n !== null && e.pending.size === 0;
		if (s) {
			var c = n, l = Vr(c);
			Mr(l), Hr(l, c), e.items.clear();
		}
		Gi(e, t, !s);
	} else {
		a = {
			pending: new Set(t),
			done: new Set(r)
		};
		for (let e of r) a.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
	}
}
function Wi(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function Gi(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? Wi(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= l, Tn(a, Fr()), a !== e.effect.last && ($(e, a.prev, a.next), $(e, e.effect.last, a), $(e, a, null))) : H(t[i], n);
	}
}
function Ki(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var qi = /* @__PURE__ */ new WeakMap(), Ji = {};
function Yi() {
	var e = qi.get(Ye ?? Ji);
	if (e) return e;
	var t = Er();
	return qi.set(Ye ?? Ji, t), t;
}
function Xi(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = E ? O(/* @__PURE__ */ Dr(c)) : Hr(c, Er());
	}
	E && ae();
	var u = null, d = /* @__PURE__ */ ct(() => {
		var e = n();
		return ue(e) ? e : e == null ? [] : pe(e);
	}), f = /* @__PURE__ */ new Map(), p = !0;
	function m(e) {
		if (!(_.effect.f & 16384)) {
			try {
				_.pending.delete(e);
				var n = Q(d);
				_.fallback = u, Qi(_, n, o, t, r), u !== null && (n.length === 0 ? u.f & 33554432 ? (u.f ^= l, ea(u, null, o)) : Cn(u) : xn(u, () => {
					u = null;
				}));
			} finally {}
			g();
		}
	}
	function h(e) {
		_.pending.delete(e), _.effect.f & 16384 || g();
	}
	function g() {
		for (var e, t = _.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== u) {
				if (!(t.f & 33554432)) break;
				e ??= Wi(_), !e.has(t) && !Ki(_, t) && H(t);
			}
			t = n;
		}
	}
	var _ = {
		effect: hn(() => {
			var e = Q(d), c = e.length;
			let g = !1;
			E && le(o) === "[!" != (c === 0) && (o = ce(), O(o), ie(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = F, y = Nr(), b = 0; b < c; b += 1) {
				E && Rr(D) === 8 && Yr(D) === "]" && (o = D, g = !0, ie(!1));
				var x = e[b], S = r(x, b), C = p ? null : s.get(S);
				C ? (C.v && Ct(C.v, x), C.i && Ct(C.i, b), y && v.unskip_effect(C.e)) : (C = $i(s, p ? o : Yi(), x, S, b, i, t, n), p || (C.e.f |= l, y && v.unskip_new_effect(C.e)), s.set(S, C)), _.add(S);
			}
			if (c === 0 && a && !u && (p ? u = V(() => a(o)) : (u = V(() => a(Yi())), u.f |= l, y && v.unskip_new_effect(u))), y && u !== null && (c === 0 ? v.unskip_effect(u) : v.skip_effect(u)), c > _.size && De("", "", ""), E && c > 0 && O(ce()), !p) {
				if (f.set(v, _), y) {
					for (let [e, t] of s) _.has(e) || v.skip_effect(t.e);
					v.oncommit(m), v.ondiscard(h);
				} else m(v);
			}
			g && ie(!0), Q(d);
		}),
		flags: t,
		items: s,
		pending: f,
		outrogroups: null,
		fallback: u
	};
	p = !1, E && (o = D);
}
function Zi(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function Qi(e, t, n, r, i) {
	var a = !!(r & 8), o = t.length, s = e.items, c = Zi(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (a) for (v = 0; v < o; v += 1) h = t[v], g = i(h, v), _ = s.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < o; v += 1) {
		if (h = t[v], g = i(h, v), _ = s.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Cn(_), a && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= l, _ === c) ea(_, null, n);
			else {
				var y = d ? d.next : c;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), $(e, d, _), $(e, _, y), ea(_, y, n), d = _, p = [], m = [], c = Zi(d.next);
				continue;
			}
		}
		if (_ !== c) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], C = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) ea(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					$(e, S.prev, C.next), $(e, d, S), $(e, C, b), c = b, d = C, --v, p = [], m = [];
				} else u.delete(_), ea(_, c, n), $(e, _.prev, _.next), $(e, _, d === null ? e.effect.first : d.next), $(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; c !== null && c !== _;) (u ??= /* @__PURE__ */ new Set()).add(c), m.push(c), c = Zi(c.next);
			if (c === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, c = Zi(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Gi(e, pe(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (c !== null || u !== void 0) {
		var ee = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || ee.push(_);
		for (; c !== null;) !(c.f & 8192) && c !== e.fallback && ee.push(c), c = Zi(c.next);
		var w = ee.length;
		if (w > 0) {
			var T = r & 4 && o === 0 ? n : null;
			if (a) {
				for (v = 0; v < w; v += 1) ee[v].nodes?.a?.measure();
				for (v = 0; v < w; v += 1) ee[v].nodes?.a?.fix();
			}
			Ui(e, ee, T);
		}
	}
	a && j(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function $i(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? _t(n) : /* @__PURE__ */ yt(n, !1, !1) : null, l = o & 2 ? _t(i) : null;
	return {
		v: c,
		i: l,
		e: V(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function ea(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ Or(r);
		if (Ur(a, r), r === i) return;
		r = o;
	}
}
function $(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/timing.js
var ta = () => performance.now(), na = {
	tick: (e) => requestAnimationFrame(e),
	now: () => ta(),
	tasks: /* @__PURE__ */ new Set()
};
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/loop.js
function ra() {
	let e = na.now();
	na.tasks.forEach((t) => {
		t.c(e) || (na.tasks.delete(t), t.f());
	}), na.tasks.size !== 0 && na.tick(ra);
}
function ia(e) {
	let t;
	return na.tasks.size === 0 && na.tick(ra), {
		promise: new Promise((n) => {
			na.tasks.add(t = {
				c: e,
				f: n
			});
		}),
		abort() {
			na.tasks.delete(t);
		}
	};
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/transitions.js
function aa(e, t) {
	Dn(() => {
		e.dispatchEvent(new CustomEvent(t));
	});
}
function oa(e) {
	if (e === "float") return "cssFloat";
	if (e === "offset") return "cssOffset";
	if (e.startsWith("--")) return e;
	let t = e.split("-");
	return t.length === 1 ? t[0] : t[0] + t.slice(1).map((e) => e[0].toUpperCase() + e.slice(1)).join("");
}
function sa(e) {
	let t = {}, n = e.split(";");
	for (let e of n) {
		let [n, r] = e.split(":");
		if (!n || r === void 0) break;
		let i = oa(n.trim());
		t[i] = r.trim();
	}
	return t;
}
var ca = (e) => e;
function la(e, t, n, r) {
	var i = !!(e & 1), a = !!(e & 2), o = i && a, s = !!(e & 4), c = o ? "both" : i ? "in" : "out", l, u = t.inert, d = t.style.overflow, f, p;
	function m() {
		return Dn(() => l ??= n()(t, r?.() ?? {}, { direction: c }));
	}
	var h = {
		is_global: s,
		in() {
			t.inert = u, i ? (a || f?.abort(), f = ua(t, m(), p, 1, () => {
				aa(t, "introstart");
			}, () => {
				aa(t, "introend"), f?.abort(), f = l = void 0, t.style.overflow = d;
			})) : (p?.abort(), p?.reset?.());
		},
		out(e) {
			a ? (t.inert = !0, p = ua(t, m(), f, 0, () => {
				aa(t, "outrostart");
			}, () => {
				aa(t, "outroend"), e?.();
			})) : (e?.(), l = void 0);
		},
		stop: () => {
			f?.abort(), p?.abort();
		}
	}, g = q;
	if ((g.nodes.t ??= []).push(h), i && Ai) {
		var _ = s;
		if (!_) {
			for (var v = g.parent; v && v.f & 65536;) for (; (v = v.parent) && !(v.f & 16););
			_ = !v || !!(v.f & 32768);
		}
		_ && dn(() => {
			vr(() => h.in());
		});
	}
}
function ua(e, t, n, r, i, a) {
	var o = r === 1, s = !1;
	if (Se(t)) {
		var c;
		return j(() => {
			s || (c = ua(e, t({ direction: o ? "in" : "out" }), n, r, i, a));
		}), {
			abort: () => {
				s = !0, c?.abort();
			},
			deactivate: () => c?.deactivate(),
			reset: () => c?.reset(),
			t: () => c?.t() ?? 1 - r
		};
	}
	n?.deactivate();
	let { delay: l = 0, duration: u = 0, css: d, tick: f, easing: p = ca } = t ?? {};
	var m, h = () => 1 - r;
	function g() {
		h = () => r, f?.(r, 1 - r), a();
	}
	function _() {
		i();
		var t = n?.t() ?? 1 - r;
		n?.abort();
		var a = r - t, s = u * Math.abs(a);
		if (s === 0) {
			if (d && !o) {
				var c = sa(d(r, 1 - r));
				m = e.animate([c], {
					duration: 0,
					fill: "forwards"
				});
			}
			g();
		} else {
			var l = [], _ = !1;
			if (d) for (var v = Math.ceil(s / (1e3 / 60)), y = 0; y <= v; y += 1) {
				var b = t + a * p(y / v), x = sa(d(b, 1 - b));
				l.push(x), _ ||= x.overflow === "hidden";
			}
			_ && (e.style.overflow = "hidden"), h = () => {
				var e = m.currentTime;
				return t + a * p(e / s);
			}, f && ia(() => {
				if (m.playState !== "running") return !1;
				var e = h();
				return f(e, 1 - e), !0;
			}), m = e.animate(l, {
				duration: s,
				fill: "forwards"
			}), m.onfinish = g;
		}
	}
	return !u && !l ? _() : j(() => {
		if (!s) {
			var t = [];
			if (o && n === void 0 && (f && f(0, 1), d)) {
				var r = sa(d(0, 1));
				t.push(r, r);
			}
			m = e.animate(t, {
				duration: l,
				fill: "forwards"
			}), m.onfinish = () => {
				m.cancel(), _();
			};
		}
	}), {
		abort: () => {
			s = !0, m && (m.cancel(), m.effect = null, m.onfinish = k);
		},
		deactivate: () => {
			a = k;
		},
		reset: () => {
			r === 0 && f?.(1, 0);
		},
		t: () => h()
	};
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/css.js
function da(e, t) {
	dn(() => {
		e = q?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = Pr("style");
			e.id = t.hash, qr(e, t.code), Hr(r, e);
		}
	});
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/class.js
function fa(e, t, n, r, i, a) {
	var o = e[b];
	if (E || o !== n || o === void 0) {
		var s = zi(n, r, a);
		E && s === Xr(e, "class") || (s == null ? Zr(e, "class") : t ? e.className = s : Ir(e, "class", s)), e[b] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && oi(e, c, l);
	}
	return a;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/style.js
function pa(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? ii(e, i) : ri(e, i, a, r));
	}
}
function ma(e, t, n, r) {
	var i = e[x];
	if (E || i !== t) {
		var a = Hi(t, r);
		E && a === Xr(e, "style") || (a == null ? Zr(e, "style") : ai(e, a)), e[x] = t;
	} else r && (Array.isArray(r) ? (pa(e, n?.[0], r[0]), pa(e, n?.[1], r[1], "important")) : pa(e, n, r));
	return r;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var ha = Symbol("is custom element"), ga = Symbol("is html"), _a = ee ? "link" : "LINK";
function va(e, t, n, r) {
	var i = ya(e);
	if (!(E && (i[t] = Xr(e, t), t === "src" || t === "srcset" || t === "href" && zr(e) === _a))) {
		var a = i[t];
		a !== (i[t] = n) && (t === "loading" && (e[v] = n), n == null ? Zr(e, t) : typeof n != "string" && xa(e).has(t) ? e[t] = n : (!E || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && Ir(e, t, n));
	}
}
function ya(e) {
	return e[y] ??= {
		[ha]: zr(e).includes("-"),
		[ga]: Ye == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var ba = /* @__PURE__ */ new Map();
function xa(e) {
	var t = Xr(e, "is"), n = t || zr(e), r = ba.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || ba.set(n, r);
	for (var i, a = e, o = Element.prototype; o !== a;) {
		for (var s in i = _e(a), i) i[s].set && s !== "innerHTML" && s !== "textContent" && s !== "innerText" && r.add(s);
		a = be(a);
	}
	return r;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/store/utils.js
function Sa(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), k;
	let r = vr(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/store/shared/index.js
var Ca = [];
function wa(e, t) {
	return { subscribe: Ta(e, t).subscribe };
}
function Ta(e, t = k) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (qe(e, t) && (e = t, n)) {
			let t = !Ca.length;
			for (let t of r) t[1](), Ca.push(t, e);
			if (t) {
				for (let e = 0; e < Ca.length; e += 2) Ca[e][0](Ca[e + 1]);
				Ca.length = 0;
			}
		}
	}
	function a(t) {
		i(t(e));
	}
	function o(o, s = k) {
		let c = [o, s];
		return r.add(c), r.size === 1 && (n = t(i, a) || k), o(e), () => {
			r.delete(c), r.size === 0 && n && (n(), n = null);
		};
	}
	return {
		set: i,
		update: a,
		subscribe: o
	};
}
function Ea(e, t, n) {
	let r = !Array.isArray(e), i = r ? [e] : e;
	if (!i.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
	let a = t.length < 2;
	return wa(n, (e, n) => {
		let o = !1, s = [], c = 0, l = k, u = () => {
			if (c) return;
			l();
			let i = t(r ? s[0] : s, e, n);
			a ? e(i) : l = typeof i == "function" ? i : k;
		}, d = i.map((e, t) => Sa(e, (e) => {
			s[t] = e, c &= ~(1 << t), o && u();
		}, () => {
			c |= 1 << t;
		}));
		return o = !0, u(), function() {
			Ce(d), l(), o = !1;
		};
	});
}
function Da(e) {
	let t;
	return Sa(e, (e) => t = e)(), t;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/store.js
var Oa = !1, ka = Symbol("unmounted");
function Aa(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ yt(void 0),
		unsubscribe: k
	};
	if (r.store !== e && !(ka in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = k;
		else {
			var i = !0;
			r.unsubscribe = Sa(e, (e) => {
				i ? r.source.v = e : xt(r.source, e);
			}), i = !1;
		}
	}
	return e && ka in n ? Da(e) : Q(r.source);
}
function ja() {
	let e = {};
	function t() {
		on(() => {
			for (var t in e) e[t].unsubscribe();
			he(e, ka, {
				enumerable: !1,
				value: !0
			});
		});
	}
	return [e, t];
}
function Ma(e) {
	var t = Oa;
	try {
		return Oa = !1, [e(), Oa];
	} finally {
		Oa = t;
	}
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/props.js
function Na(e, t, n, r) {
	var i = !0, a = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o && i ? (l ??= /* @__PURE__ */ rt(r), Q(l)) : (c && (c = !1, s = o ? vr(r) : r), s);
	let d;
	if (a) {
		var f = h in e || _ in e;
		d = ge(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	a ? [p, m] = Ma(() => e[t]) : p = e[t], p === void 0 && r !== void 0 && (p = u(), d && (i && Ne(t), d(p)));
	var g = i ? () => {
		var n = e[t];
		return n === void 0 ? u() : (c = !0, n);
	} : () => {
		var n = e[t];
		return n !== void 0 && (s = void 0), n === void 0 ? s : n;
	};
	if (i && !(n & 4)) return g;
	if (d) {
		var v = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!i || !t || v || m) && d(t ? g() : e), e) : g();
		});
	}
	var y = !1, b = (n & 1 ? rt : ct)(() => (y = !1, g()));
	a && Q(b);
	var x = q;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? Q(b) : i && a ? yr(e) : e;
			return xt(b, n), y = !0, s !== void 0 && (s = n), e;
		}
		return U && y || x.f & 16384 ? b.v : Q(b);
	});
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/legacy/legacy-client.js
function Pa(e) {
	return new Fa(e);
}
var Fa = class {
	#e;
	#t;
	constructor(e) {
		var t = /* @__PURE__ */ new Map(), n = (e, n) => {
			var r = /* @__PURE__ */ yt(n, !1, !1);
			return t.set(e, r), r;
		};
		let r = new Proxy({
			...e.props || {},
			$$events: {}
		}, {
			get(e, r) {
				return Q(t.get(r) ?? n(r, Reflect.get(e, r)));
			},
			has(e, r) {
				return r === _ || (Q(t.get(r) ?? n(r, Reflect.get(e, r))), Reflect.has(e, r));
			},
			set(e, r, i) {
				return xt(t.get(r) ?? n(r, i), i), Reflect.set(e, r, i);
			}
		}), i = {
			target: e.target,
			anchor: e.anchor,
			props: r,
			context: e.context,
			intro: e.intro ?? !1,
			recover: e.recover,
			transformError: e.transformError
		};
		this.#t = e.hydrate ? Ni(e.component, i) : Mi(e.component, i), e?.props?.$$host && e.sync !== !1 || Wt(), this.#e = r.$$events;
		for (let e of Object.keys(this.#t)) e !== "$set" && e !== "$destroy" && e !== "$on" && he(this, e, {
			get() {
				return this.#t[e];
			},
			set(t) {
				this.#t[e] = t;
			},
			enumerable: !0
		});
		this.#t.$set = (e) => {
			Object.assign(r, e);
		}, this.#t.$destroy = () => {
			Li(this.#t);
		};
	}
	$set(e) {
		this.#t.$set(e);
	}
	$on(e, t) {
		this.#e[e] = this.#e[e] || [];
		let n = (...e) => t.call(this, ...e);
		return this.#e[e].push(n), () => {
			this.#e[e] = this.#e[e].filter((e) => e !== n);
		};
	}
	$destroy() {
		this.#t.$destroy();
	}
}, Ia;
typeof HTMLElement == "function" && (Ia = class extends HTMLElement {
	$$ctor;
	$$s;
	$$c;
	$$cn = !1;
	$$d = {};
	$$r = !1;
	$$p_d = {};
	$$l = {};
	$$l_u = /* @__PURE__ */ new Map();
	$$me;
	$$shadowRoot = null;
	constructor(e, t, n) {
		super(), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
	}
	addEventListener(e, t, n) {
		if (this.$$l[e] = this.$$l[e] || [], this.$$l[e].push(t), this.$$c) {
			let n = this.$$c.$on(e, t);
			this.$$l_u.set(t, n);
		}
		super.addEventListener(e, t, n);
	}
	removeEventListener(e, t, n) {
		if (super.removeEventListener(e, t, n), this.$$c) {
			let e = this.$$l_u.get(t);
			e && (e(), this.$$l_u.delete(t));
		}
	}
	async connectedCallback() {
		if (this.$$cn = !0, !this.$$c) {
			if (await Promise.resolve(), !this.$$cn || this.$$c) return;
			function e(e) {
				return (t) => {
					let n = Pr("slot");
					e !== "default" && (n.name = e), Ti(t, n);
				};
			}
			let t = {}, n = Ra(this);
			for (let r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
			for (let e of this.attributes) {
				let t = this.$$g_p(e.name);
				t in this.$$d || (this.$$d[t] = La(t, e.value, this.$$p_d, "toProp"));
			}
			for (let e in this.$$p_d) !(e in this.$$d) && this[e] !== void 0 && (this.$$d[e] = this[e], delete this[e]);
			this.$$c = Pa({
				component: this.$$ctor,
				target: this.$$shadowRoot || this,
				props: {
					...this.$$d,
					$$slots: t,
					$$host: this
				}
			}), this.$$me = ln(() => {
				pn(() => {
					this.$$r = !0;
					for (let e of me(this.$$c)) {
						if (!this.$$p_d[e]?.reflect) continue;
						this.$$d[e] = this.$$c[e];
						let t = La(e, this.$$d[e], this.$$p_d, "toAttribute");
						t == null ? this.removeAttribute(this.$$p_d[e].attribute || e) : this.setAttribute(this.$$p_d[e].attribute || e, t);
					}
					this.$$r = !1;
				});
			});
			for (let e in this.$$l) for (let t of this.$$l[e]) {
				let n = this.$$c.$on(e, t);
				this.$$l_u.set(t, n);
			}
			this.$$l = {};
		}
	}
	attributeChangedCallback(e, t, n) {
		this.$$r || (e = this.$$g_p(e), this.$$d[e] = La(e, n, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
	}
	disconnectedCallback() {
		this.$$cn = !1, Promise.resolve().then(() => {
			!this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
		});
	}
	$$g_p(e) {
		return me(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
	}
});
function La(e, t, n, r) {
	let i = n[e]?.type;
	if (t = i === "Boolean" && typeof t != "boolean" ? t != null : t, !r || !n[e]) return t;
	if (r === "toAttribute") switch (i) {
		case "Object":
		case "Array": return t == null ? null : JSON.stringify(t);
		case "Boolean": return t ? "" : null;
		case "Number": return t ?? null;
		default: return t;
	}
	else switch (i) {
		case "Object":
		case "Array": return t && JSON.parse(t);
		case "Boolean": return t;
		case "Number": return t == null ? t : +t;
		default: return t;
	}
}
function Ra(e) {
	let t = {};
	return e.childNodes.forEach((e) => {
		t[e.slot || "default"] = !0;
	}), t;
}
function za(e, t, n, r, i, a) {
	let o = class extends Ia {
		constructor() {
			super(e, n, i), this.$$p_d = t;
		}
		static get observedAttributes() {
			return me(t).map((e) => (t[e].attribute || e).toLowerCase());
		}
	};
	return me(t).forEach((e) => {
		he(o.prototype, e, {
			get() {
				return this.$$c && e in this.$$c ? this.$$c[e] : this.$$d[e];
			},
			set(n) {
				n = La(e, n, t), this.$$d[e] = n;
				var r = this.$$c;
				r && (ge(r, e)?.get ? r[e] = n : r.$set({ [e]: n }));
			}
		});
	}), r.forEach((e) => {
		he(o.prototype, e, { get() {
			return this.$$c?.[e];
		} });
	}), a && (o = a(o)), e.element = o, o;
}
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/reactivity/reactive-value.js
var Ba = class {
	#e;
	#t;
	constructor(e, t) {
		this.#e = e, this.#t = Ei(t);
	}
	get current() {
		return this.#t(), this.#e();
	}
}, Va = /\(.+\)/, Ha = /* @__PURE__ */ new Set([
	"all",
	"print",
	"screen",
	"and",
	"or",
	"not",
	"only"
]), Ua = /*@__PURE__*/ new class extends Ba {
	constructor(e, t) {
		let n = Va.test(e) || e.split(/[\s,]+/).some((e) => Ha.has(e.trim())) ? e : `(${e})`, r = window.matchMedia(n);
		super(() => r.matches, (e) => mi(r, "change", e));
	}
}("(prefers-reduced-motion: reduce)");
// ../../node_modules/.pnpm/svelte@5.59.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/transition/index.js
function Wa(e) {
	let t = e - 1;
	return t * t * t + 1;
}
function Ga(e) {
	let t = typeof e == "string" && e.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
	return t ? [parseFloat(t[1]), t[2] || "px"] : [e, "px"];
}
function Ka(e, { delay: t = 0, duration: n = 400, easing: r = Wa, x: i = 0, y: a = 0, opacity: o = 0 } = {}) {
	let s = getComputedStyle(e), c = +s.opacity, l = s.transform === "none" ? "" : s.transform, u = c * (1 - o), [d, f] = Ga(i), [p, m] = Ga(a);
	return {
		delay: t,
		duration: n,
		easing: r,
		css: (e, t) => `
			transform: ${l} translate(${(1 - e) * d}${f}, ${(1 - e) * p}${m});
			opacity: ${c - u * t}`
	};
}
// src/lib/feed.ts
var qa = [
	"LA",
	"TH",
	"VN",
	"JP",
	"SG",
	"DE",
	"US",
	"FR",
	"AU",
	"KR"
], Ja = [
	"/",
	"/pricing",
	"/docs",
	"/blog/static-export",
	"/signup",
	"/dashboard"
], Ya = [
	["pageview", .78],
	["signup", .1],
	["purchase", .09],
	["error", .03]
];
function Xa(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function Za(e, t, n) {
	let r = e(), i = "pageview";
	for (let [e, t] of Ya) {
		if (r < t) {
			i = e;
			break;
		}
		r -= t;
	}
	let a = (t) => t[Math.floor(e() * t.length)], o = {
		id: t,
		at: n,
		type: i,
		country: a(qa),
		path: a(Ja)
	};
	return i === "purchase" && (o.amount = Math.round((9 + e() * 191) * 100) / 100), o;
}
function Qa(e, t, n = 30) {
	let r = {
		pageview: 0,
		signup: 0,
		purchase: 0,
		error: 0
	}, i = Array.from({ length: n }, () => 0), a = /* @__PURE__ */ new Map(), o = 0, s = 0;
	for (let c of e) {
		r[c.type] += 1, o += c.amount ?? 0;
		let e = t - c.at;
		e >= 0 && e < 6e4 && (s += 1);
		let l = n - 1 - Math.floor(e / 1e3);
		e >= 0 && l >= 0 && (i[l] = (i[l] ?? 0) + 1), a.set(c.country, (a.get(c.country) ?? 0) + 1);
	}
	let c = e.length;
	return {
		total: c,
		byType: r,
		revenue: Math.round(o * 100) / 100,
		perMinute: s,
		errorRate: c ? r.error / c : 0,
		spark: i,
		topCountries: [...a].sort((e, t) => t[1] - e[1] || e[0].localeCompare(t[0])).slice(0, 5)
	};
}
var $a = 200;
function eo(e = 42) {
	let t = Xa(e), n = 1, r = Ta([]), i = Ta(!0), a = Ta(3), o = Ta(Date.now()), s, c = () => {
		let e = Date.now();
		o.set(e);
		let s = !0;
		if (i.subscribe((e) => s = e)(), !s || document.hidden) return;
		let c = 3;
		a.subscribe((e) => c = e)();
		let l = Math.floor(c / 4 + t());
		if (l === 0) return;
		let u = Array.from({ length: l }, () => Za(t, n++, e));
		r.update((e) => [...u.reverse(), ...e].slice(0, $a));
	};
	return {
		events: r,
		running: i,
		rate: a,
		summary: Ea([r, o], ([e, t]) => Qa(e, t)),
		setRate: (e) => a.set(Math.max(1, Math.min(20, e))),
		toggle: () => i.update((e) => !e),
		start: () => s ? () => void 0 : (c(), s = setInterval(c, 250), () => {
			clearInterval(s), s = void 0;
		})
	};
}
eo();
// src/widget/LiveFeed.svelte
var to = /* @__PURE__ */ wi("<li class=\"svelte-43j656\"><span> </span> <span class=\"m svelte-43j656\"> </span></li>"), no = /* @__PURE__ */ wi("<div class=\"w svelte-43j656\"><div class=\"stats svelte-43j656\"><span><strong class=\"svelte-43j656\"> </strong> events</span> <span><strong class=\"svelte-43j656\"> </strong> last 60 s</span> <span><strong class=\"svelte-43j656\"> </strong> revenue</span></div> <svg viewBox=\"0 0 300 52\" preserveAspectRatio=\"none\" role=\"img\" aria-label=\"Events per second, last 30 seconds\" class=\"svelte-43j656\"><polyline class=\"svelte-43j656\"></polyline></svg> <ol class=\"svelte-43j656\"></ol> <a class=\"svelte-43j656\">Open the full SvelteKit demo →</a></div>"), ro = {
	hash: "svelte-43j656",
	code: ".w.svelte-43j656 {font:14px/1.4 var(--pf-font-sans, system-ui);color:var(--pf-text, #0f172a);display:grid;gap:10px;}.stats.svelte-43j656 {display:flex;flex-wrap:wrap;gap:16px;color:var(--pf-muted, #475569);}.stats.svelte-43j656 strong:where(.svelte-43j656) {color:var(--pf-text, #0f172a);font-family:var(--pf-font-mono, monospace);}svg.svelte-43j656 {width:100%;height:52px;}polyline.svelte-43j656 {fill:none;stroke:var(--pf-primary, #2563eb);stroke-width:2;vector-effect:non-scaling-stroke;}ol.svelte-43j656 {list-style:none;margin:0;padding:0;position:relative;height:170px; /* 5 rows × 34px; rows move by transform, so the shell page never shifts */overflow:hidden;}li.svelte-43j656 {position:absolute;inset:0 0 auto 0;height:30px;box-sizing:border-box;transition:transform 0.25s;display:flex;align-items:center;gap:8px;background:var(--pf-surface, #fff);border:1px solid var(--pf-border, #e2e8f0);border-radius:10px;box-shadow:var(--pf-shadow-card);padding:4px 10px;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n  /* same tones as the app's pf-badge--* (see #lib/tone.ts) */.t.svelte-43j656 {padding:1px 8px;border-radius:999px;font:600 10px/1.6 var(--pf-font-sans, system-ui);color:var(--pf-info, #1d4ed8);background:var(--pf-info-soft, #dbeafe);}.t-signup.svelte-43j656 {color:var(--pf-violet, #7c3aed);background:var(--pf-violet-soft, #ede9fe);}.t-purchase.svelte-43j656 {color:var(--pf-success, #15803d);background:var(--pf-success-soft, #dcfce7);}.t-error.svelte-43j656 {color:var(--pf-danger, #b91c1c);background:var(--pf-danger-soft, #fee2e2);}.m.svelte-43j656 {color:var(--pf-muted, #475569);}a.svelte-43j656 {color:var(--pf-primary, #2563eb);font-weight:600;text-decoration:none;}a.svelte-43j656:hover {text-decoration:underline;}a.svelte-43j656:focus-visible {outline:2px solid var(--pf-accent, #0369a1);outline-offset:2px;}\n  @media (prefers-reduced-motion: reduce) {li.svelte-43j656 {\n      animation: none !important;}\n  }"
};
function io(e, t) {
	ze(t, !0), da(e, ro);
	let n = () => Aa(c, "$events", i), r = () => Aa(l, "$summary", i), [i, a] = ja(), o = Na(t, "href", 7, "/demo/svelte/"), s = eo(7), { events: c, summary: l } = s;
	sn(() => s.start());
	let u = (e) => Ua.current ? 0 : e, d = /* @__PURE__ */ st(() => n().slice(0, 5)), f = /* @__PURE__ */ st(() => Math.max(1, ...r().spark)), p = /* @__PURE__ */ st(() => r().spark.map((e, t) => `${t / 29 * 300},${48 - e / Q(f) * 44}`).join(" "));
	var m = {
		get href() {
			return o();
		},
		set href(e = "/demo/svelte/") {
			o(e), Wt();
		}
	}, h = no(), g = kr(h), _ = kr(g), v = Ar(kr(_), !0);
	se(), oe(_);
	var y = jr(_, 2), b = Ar(kr(y), !0);
	se(), oe(y);
	var x = jr(y, 2), S = Ar(kr(x));
	se(), oe(x), oe(g);
	var C = jr(g, 2), ee = Ar(C), w = jr(C, 2);
	Xi(w, 23, () => Q(d), (e) => e.id, (e, t, n) => {
		var r = to();
		let i;
		var a = kr(r), o = Ar(a, !0), s = jr(a), c = Ar(jr(s), !0);
		oe(r), mn(() => {
			i = ma(r, "", i, { transform: `translateY(${Q(n) * 34}px)` }), fa(a, 1, `t t-${Q(t).type ?? ""}`, "svelte-43j656"), ji(o, Q(t).type), ji(s, ` ${Q(t).path ?? ""} `), ji(c, Q(t).country);
		}), la(1, r, () => Ka, () => ({
			y: -10,
			opacity: 1,
			duration: u(250)
		})), Ti(e, r);
	}), oe(w);
	var T = jr(w, 2);
	oe(h), mn((e) => {
		ji(v, r().total), ji(b, r().perMinute), ji(S, `$${e ?? ""}`), va(ee, "points", Q(p)), va(T, "href", o());
	}, [() => r().revenue.toFixed(2)]), Ti(e, h);
	var te = Be(m);
	return a(), te;
}
customElements.define("svelte-live-feed", za(io, { href: {} }, [], [], { mode: "open" }));
