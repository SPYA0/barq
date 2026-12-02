/* =====================================================================
   app.js — منطق موقع البرق للحاسبات (بدون مكتبات)
   ---------------------------------------------------------------------
   الأقسام:
     1) أدوات عامة (تنسيق السعر، روابط واتساب)
     2) مختار الميزانية (الهيرو) + جدول المقارنة
     3) الشاشات + الفلاتر
     4) نافذة التفاصيل
     5) السلة (localStorage) + إرسال الطلب للواتساب
     6) نموذج "تجميعة حسب الطلب"
   البيانات كلها من products.js (SHOP, PRODUCTS, SPEC_LABELS).
   ===================================================================== */
(function () {
  "use strict";
  const S = window.SHOP, P = window.PRODUCTS, L = window.SPEC_LABELS;
  const $ = (s, r = document) => r.querySelector(s);
  const byId = Object.fromEntries(P.map(p => [p.id, p]));
  const pcs = P.filter(p => p.type === "pc").sort((a, b) => a.price - b.price);
  const mons = P.filter(p => p.type === "mon").sort((a, b) => a.price - b.price);

  /* ---------- 1) أدوات ---------- */
  const fmt = n => n == null ? "السعر بالخاص" : n.toLocaleString("en-US");
  const millions = n => String(parseFloat((n / 1e6).toFixed(3))); // 2415000 → "2.415"
  const waLink = text => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BOLT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2 4 13.5h6.2L9 22l10-12.2h-6.4z"/></svg>';

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  // روابط ومعلومات المحل الثابتة
  $("#factHours").textContent = S.hours;
  $("#visitAddr").textContent = S.address;
  $("#visitHours").textContent = S.hours;
  $("#visitPhone").textContent = S.phoneShow; $("#visitPhone").href = "tel:" + S.phoneIntl;
  $("#visitCall").href = "tel:" + S.phoneIntl;
  $("#visitWa").textContent = S.whatsappShow; $("#visitWa").href = waLink("مرحبا، عندي استفسار");
  $("#visitMap").href = S.maps;
  $("#fbLink").href = S.facebook;
  $("#waFloat").href = waLink("مرحبا مكتب البرق، عندي استفسار");
  $("#instAsk").href = waLink("مرحبا، أريد أعرف تفاصيل الأقساط (كي كارد / ماستر كارد الرافدين)");

  /* ---------- 2) مختار الميزانية ---------- */
  const stops = $("#railStops");
  stops.innerHTML = pcs.map((p, i) => `
    <button class="stop" type="button" role="radio" aria-checked="false" data-i="${i}"
      aria-label="${fmt(p.price)} دينار — ${p.short}">
      <span class="stop__dot">${BOLT}</span>
      <span class="stop__num">${millions(p.price)}</span>
      <span class="stop__unit">مليون</span>
    </button>`).join("");
  const stopBtns = [...stops.children];
  let cur = -1;

  function selectBuild(i, focus) {
    i = Math.max(0, Math.min(pcs.length - 1, i));
    if (i === cur) return;
    const first = cur === -1; cur = i;
    const p = pcs[i];
    stopBtns.forEach((b, k) => {
      b.setAttribute("aria-checked", k === i); b.tabIndex = k === i ? 0 : -1;
      b.classList.toggle("is-passed", k < i);
    });
    if (focus) stopBtns[i].focus();
    $("#railFill").style.width = (i / (pcs.length - 1) * 100) + "%";
    $("#buildName").textContent = p.name;
    $("#buildUse").textContent = p.use;
    $("#buildPrice").textContent = fmt(p.price);
    $("#buildSpecs").innerHTML = Object.entries(p.specs)
      .map(([k, v]) => `<div><dt>${L[k]}</dt><dd>${v}</dd></div>`).join("");
    // تبديل الصورة مع ومضة "برق" وحدة على الهالة (الحركة الوحيدة المقصودة بالصفحة)
    const img = $("#buildImg");
    if (first || reduceMotion) { img.src = p.img; img.alt = p.name; }
    else {
      img.classList.add("swap");
      const halo = $("#halo"); halo.classList.remove("flash"); void halo.offsetWidth; halo.classList.add("flash");
      setTimeout(() => { img.src = p.img; img.alt = p.name; img.onload = () => img.classList.remove("swap"); }, 180);
    }
    document.querySelectorAll("#compareTable [data-col]").forEach(c => c.classList.toggle("is-cur", +c.dataset.col === i));
  }
  stops.addEventListener("click", e => { const b = e.target.closest(".stop"); if (b) selectBuild(+b.dataset.i); });
  // كيبورد: الأسهم (بالـ RTL السهم الأيسر = أغلى)
  stops.addEventListener("keydown", e => {
    const map = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 };
    if (e.key in map) { e.preventDefault(); selectBuild(cur + map[e.key], true); }
    if (e.key === "Home") { e.preventDefault(); selectBuild(0, true); }
    if (e.key === "End") { e.preventDefault(); selectBuild(pcs.length - 1, true); }
  });
  $("#buildAdd").addEventListener("click", () => addToCart(pcs[cur].id));
  $("#buildMore").addEventListener("click", () => openModal(pcs[cur].id));

  // جدول المقارنة: عمود لكل تجميعة
  (function buildTable() {
    const keys = Object.keys(pcs[0].specs);
    const head = `<thead><tr><th scope="col"><span class="sr">المواصفة</span></th>${pcs.map((p, i) =>
      `<th scope="col" data-col="${i}"><button class="col-btn" type="button" data-pick="${i}">${p.short}<small>${fmt(p.price)} د.ع</small></button></th>`).join("")}</tr></thead>`;
    const body = `<tbody>${keys.map(k => `<tr><th scope="row">${L[k]}</th>${pcs.map((p, i) =>
      `<td data-col="${i}">${p.specs[k]}</td>`).join("")}</tr>`).join("")}</tbody>`;
    const foot = `<tfoot><tr><th></th>${pcs.map((p, i) =>
      `<td data-col="${i}"><button class="btn btn--ghost" type="button" data-add="${p.id}">أضف للسلة</button></td>`).join("")}</tr></tfoot>`;
    const t = $("#compareTable"); t.innerHTML = head + body + foot;
    t.querySelector("th span.sr").style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)";
    t.addEventListener("click", e => {
      const pick = e.target.closest("[data-pick]");
      if (pick) { selectBuild(+pick.dataset.pick); $("#pick").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
      const add = e.target.closest("[data-add]"); if (add) addToCart(add.dataset.add);
    });
  })();

  // ابدأ بالتجميعة الثانية (i5 + RTX 5060) لأنها الوسط الأكثر طلباً
  selectBuild(1);

  /* ---------- 3) الشاشات ---------- */
  const grid = $("#monGrid");
  grid.innerHTML = mons.map(p => `
    <article class="mon" data-tags="${p.tags.join(" ")}">
      <button class="mon__media" type="button" data-more="${p.id}" aria-label="تفاصيل ${p.name}">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </button>
      <div class="mon__body">
        <h3 class="mon__name">${p.name}</h3>
        <p class="mon__use">${p.use}</p>
        <ul class="tags"><li>${p.size}"</li><li>${p.res}</li><li>${p.hz}Hz</li><li>${p.panel}</li></ul>
        <div class="mon__foot">
          <p class="price"><span class="price__num">${fmt(p.price)}</span> <span class="price__cur">د.ع</span></p>
          <button class="btn btn--bolt" type="button" data-add="${p.id}">أضف</button>
        </div>
      </div>
    </article>`).join("");
  grid.addEventListener("click", e => {
    const m = e.target.closest("[data-more]"); if (m) openModal(m.dataset.more);
    const a = e.target.closest("[data-add]"); if (a) addToCart(a.dataset.add);
  });
  $("#monFilter").addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    document.querySelectorAll("#monFilter .chip").forEach(x => { const on = x === c; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on); });
    const f = c.dataset.f;
    grid.querySelectorAll(".mon").forEach(card => { card.hidden = f !== "all" && !card.dataset.tags.includes(f); });
  });

  /* ---------- 4) نافذة التفاصيل ---------- */
  const modal = $("#modal"); let modalId = null;
  function openModal(id) {
    const p = byId[id]; modalId = id;
    $("#modalTitle").textContent = p.name;
    $("#modalUse").textContent = p.use;
    $("#modalPoster").src = p.poster; $("#modalPoster").alt = "إعلان " + p.name + " من صفحة البرق";
    $("#modalSpecs").innerHTML = Object.entries(p.specs).map(([k, v]) => `<div><dt>${L[k]}</dt><dd>${v}</dd></div>`).join("");
    $("#modalPrice").textContent = fmt(p.price);
    const d = new Date(p.src);
    $("#modalSrc").textContent = "السعر من منشور الصفحة بتاريخ " + d.toLocaleDateString("ar-IQ", { day: "numeric", month: "long", year: "numeric" }) + " — أكده ويانا قبل الطلب.";
    $("#modalAsk").href = waLink(`مرحبا، أريد أسأل عن: ${p.name} (${fmt(p.price)} د.ع)`);
    modal.showModal();
  }
  $("#modalClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  $("#modalAdd").addEventListener("click", () => { addToCart(modalId); modal.close(); });

  /* ---------- 5) السلة ---------- */
  const KEY = "barq-cart-v1";
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { cart = {}; }
  Object.keys(cart).forEach(id => { if (!byId[id]) delete cart[id]; }); // منتج انحذف من الكتالوج
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (_) {} };

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1; save(); renderCart();
    const b = $("#cartOpen"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    toast("انضافت للسلة: " + byId[id].name);
  }
  function renderCart() {
    const ids = Object.keys(cart);
    const count = ids.reduce((s, id) => s + cart[id], 0);
    const total = ids.reduce((s, id) => s + (byId[id].price || 0) * cart[id], 0);
    $("#cartCount").textContent = count;
    $("#cartLines").innerHTML = ids.map(id => { const p = byId[id]; return `
      <li class="line">
        <img src="${p.img}" alt="">
        <div><div class="line__name">${p.name}</div><div class="line__price">${fmt(p.price)} د.ع</div></div>
        <div class="qty" aria-label="الكمية">
          <button type="button" data-dec="${id}" aria-label="نقّص">−</button>
          <output>${cart[id]}</output>
          <button type="button" data-inc="${id}" aria-label="زيد">+</button>
        </div>
      </li>`; }).join("");
    $("#cartEmpty").hidden = count > 0;
    $("#checkout").hidden = count === 0;
    $("#cartTotal").textContent = fmt(total) + " د.ع";
  }
  $("#cartLines").addEventListener("click", e => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
    if (inc) cart[inc.dataset.inc]++;
    if (dec) { const id = dec.dataset.dec; if (--cart[id] <= 0) delete cart[id]; }
    if (inc || dec) { save(); renderCart(); }
  });

  // فتح/سد الدرج مع حبس الفوكس البسيط
  const drawer = $("#drawer"), scrim = $("#scrim"); let lastFocus = null;
  function openCart() { lastFocus = document.activeElement; drawer.hidden = scrim.hidden = false; document.body.style.overflow = "hidden"; $("#cartClose").focus(); }
  function closeCart() { drawer.hidden = scrim.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !drawer.hidden) closeCart(); });

  // المحافظات
  const GOVS = ["بغداد","البصرة","نينوى","أربيل","النجف","كربلاء","بابل","ذي قار","الأنبار","ديالى","كركوك","صلاح الدين","واسط","ميسان","المثنى","القادسية","السليمانية","دهوك","حلبجة"];
  $("#govSelect").innerHTML = GOVS.map(g => `<option>${g}</option>`).join("");
  const form = $("#checkout");
  form.addEventListener("change", e => { if (e.target.name === "ship") $("#shipFields").hidden = e.target.value === "pickup"; });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(form), err = $("#formErr");
    const name = (f.get("name") || "").trim();
    const phone = (f.get("phone") || "").replace(/[\s-]/g, "").replace(/^\+?964/, "0");
    form.name.setAttribute("aria-invalid", !name);
    const phoneOk = /^0?7\d{9}$/.test(phone);
    form.phone.setAttribute("aria-invalid", !phoneOk);
    if (!name) { err.textContent = "اكتب اسمك حتى نعرف منو صاحب الطلب."; form.name.focus(); return; }
    if (!phoneOk) { err.textContent = "رقم الهاتف لازم يبدي بـ 07 ويكون 11 رقم."; form.phone.focus(); return; }
    const ship = f.get("ship");
    if (ship === "delivery" && !(f.get("addr") || "").trim()) { err.textContent = "اكتب العنوان حتى نوصلك الطلب."; form.addr.focus(); return; }
    err.textContent = "";
    const ids = Object.keys(cart);
    const total = ids.reduce((s, id) => s + (byId[id].price || 0) * cart[id], 0);
    const lines = ids.map(id => `• ${byId[id].name} × ${cart[id]} — ${fmt((byId[id].price || 0) * cart[id])} د.ع`);
    const msg = [
      "طلب جديد من موقع البرق للحاسبات ⚡",
      "",
      ...lines,
      "",
      `المجموع: ${fmt(total)} د.ع`,
      `الدفع: ${f.get("pay")}`,
      ship === "delivery" ? `توصيل إلى: ${f.get("gov")} — ${f.get("addr").trim()}` : "الاستلام: من المكتب (المنصور)",
      `الاسم: ${name}`,
      `الهاتف: ${phone}`,
      (f.get("note") || "").trim() ? `ملاحظات: ${f.get("note").trim()}` : "",
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n").trim();
    window.open(waLink(msg), "_blank", "noopener");
    toast("فتحنالك واتساب بالطلب. دوس إرسال.");
  });

  /* ---------- 6) تجميعة حسب الطلب ---------- */
  $("#customForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const uses = f.getAll("use");
    const budget = (f.get("budget") || "").trim();
    const msg = [
      "مرحبا مكتب البرق، أريد تجميعة حسب الطلب ⚡",
      budget ? `الميزانية: ${budget} د.ع` : "الميزانية: أريد اقتراحكم",
      uses.length ? `الاستخدام: ${uses.join("، ")}` : "",
      (f.get("notes") || "").trim() ? `ملاحظات: ${f.get("notes").trim()}` : "",
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  });

  renderCart();
})();
