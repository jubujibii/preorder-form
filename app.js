(function () {
  'use strict';
  var CFG = window.APP_CONFIG || {};
  var params = new URLSearchParams(location.search);
  var MOCK = params.get('mock') === '1';
  var OA_URL = 'https://lin.ee/XYolAcG';
  var OA_ID = '@841hdioo';
  var OA_QR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 33 33" role="img" aria-label="QR code เพิ่มเพื่อน PRE2PET"><path fill="#fff" d="M0 0h33v33h-33z"/><path class="qrline" stroke="#000" d="M2 2.5h7m1 0h1m3 0h4m2 0h1m1 0h1m1 0h7m-29 1h1m5 0h1m2 0h2m4 0h1m1 0h2m3 0h1m5 0h1m-29 1h1m1 0h3m1 0h1m1 0h2m2 0h2m3 0h1m1 0h2m1 0h1m1 0h3m1 0h1m-29 1h1m1 0h3m1 0h1m8 0h1m1 0h1m2 0h1m1 0h1m1 0h3m1 0h1m-29 1h1m1 0h3m1 0h1m2 0h1m5 0h4m3 0h1m1 0h3m1 0h1m-29 1h1m5 0h1m1 0h2m2 0h3m3 0h1m1 0h1m1 0h1m5 0h1m-29 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-19 1h1m1 0h2m4 0h3m-21 1h1m1 0h1m3 0h2m1 0h2m2 0h1m1 0h2m1 0h1m1 0h1m2 0h1m2 0h1m1 0h1m-27 1h3m4 0h2m1 0h1m5 0h2m2 0h1m4 0h2m-29 1h3m1 0h6m3 0h3m1 0h1m1 0h1m4 0h3m1 0h1m-29 1h2m2 0h1m2 0h1m1 0h4m1 0h3m5 0h2m1 0h1m-21 1h5m1 0h1m1 0h2m1 0h1m1 0h1m1 0h1m1 0h2m4 0h1m-29 1h1m1 0h1m6 0h8m1 0h3m1 0h2m3 0h2m-28 1h2m2 0h2m4 0h1m3 0h1m1 0h4m2 0h1m4 0h1m-29 1h3m1 0h2m2 0h1m1 0h2m1 0h1m1 0h2m3 0h2m1 0h2m-24 1h1m1 0h1m2 0h1m2 0h2m2 0h1m2 0h1m1 0h2m2 0h2m4 0h1m-28 1h2m4 0h4m1 0h1m2 0h6m1 0h2m2 0h3m-29 1h3m2 0h2m5 0h4m1 0h3m2 0h1m1 0h2m2 0h1m-26 1h3m4 0h2m2 0h1m4 0h3m2 0h1m-25 1h2m1 0h2m1 0h1m2 0h2m1 0h3m1 0h1m1 0h1m1 0h6m1 0h1m-20 1h9m1 0h1m1 0h1m3 0h3m1 0h1m-29 1h7m1 0h1m1 0h1m4 0h3m2 0h1m1 0h1m1 0h1m3 0h1m-29 1h1m5 0h1m2 0h2m1 0h2m2 0h1m3 0h1m3 0h1m3 0h1m-29 1h1m1 0h3m1 0h1m2 0h2m1 0h2m1 0h2m1 0h8m1 0h2m-29 1h1m1 0h3m1 0h1m2 0h1m1 0h3m1 0h2m1 0h1m1 0h1m3 0h3m1 0h1m-29 1h1m1 0h3m1 0h1m1 0h1m3 0h1m2 0h7m2 0h1m2 0h2m-29 1h1m5 0h1m2 0h1m2 0h1m1 0h1m3 0h2m1 0h2m2 0h1m-26 1h7m1 0h2m6 0h1m3 0h1m4 0h1m2 0h1"/></svg>';
  var MAX_QTY = 99;
  var app = document.getElementById('app');
  var memberEl = document.getElementById('member');

  var S = {
    screen: 'loading', products: [], memberCode: '', qty: {}, friend: true, friendUnknown: false, lineName: '',
    busy: false, sheet: '', open: {}, cat: {}, openMy: {}, myTab: '', myMore: false, pending: { count: 0, totalSatang: 0 }, payDetail: {}, slipBusy: '', slipErr: {}, confirmCancel: '', edit: null, refreshing: false, notice: '', error: '', fieldErrors: {}, form: { recipientName: '', phone: '', address: '', oldCode: '' },
    requestId: null, requestKey: '', receipt: null, my: null,
  };

  // ---------- ตัวช่วย ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // ราคาที่แสดง: ถ้าตัวเลือกราคาต่างกันแสดงเป็นช่วง เช่น ฿70 – ฿80
  function priceLabel(p) { var b = priceBounds(p); return b.lo === b.hi ? baht(b.lo * 100) : baht(b.lo * 100) + ' – ' + baht(b.hi * 100); }
  function baht(satang) {
    var s = formatSatang(satang);
    return '฿' + (s.slice(-3) === '.00' ? s.slice(0, -3) : s);
  }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var a = new Uint8Array(16);
    crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  function closeText(iso) {
    return new Date(iso).toLocaleString('th-TH', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' น.';
  }
  function dueText(iso) {
    return new Date(iso).toLocaleString('th-TH', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ' น.';
  }
  // เลยกำหนดโอนแล้วต้องบอกตรง ๆ ไม่ใช่ยังเขียนว่า "ภายใน"
  function duePrefix(iso) { return new Date(iso).getTime() < Date.now() ? 'เลยกำหนด ' : 'ภายใน '; }
  // หัวข้อย่อยของแท็บที่แบ่งตามสถานะ: มีขั้นเดียว = แสดงเฉพาะคำอธิบาย (ชื่อซ้ำกับแท็บ/ป้ายอยู่แล้ว) มีหลายขั้น = หัวข้อ + คำอธิบาย
  function secHead(title, dot, note, count) {
    return (count > 1 ? '<h2 class="tab-title"><span class="tab-dot ' + dot + '"></span>' + esc(title) + '</h2>' : '') + '<p class="small muted sec-note">' + note + '</p>';
  }
  // ไอคอนวงกลมสีตามแท็บ (ตรงกับหน้าว่างใน Design)
  var EMPTY_ICONS = {
    all: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h4"/>',
    pay: '<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5l3 3 6-7"/>',
    verify: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'new': '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>',
    ship: '<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
    inbound: '<path d="M2 7h12v9H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    done: '<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8L12 3z"/>',
    refund: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4h4"/><path d="M12 8v4l2.5 1.5"/>',
    cancel: '<circle cx="12" cy="12" r="9"/><path d="M8 8l8 8M16 8l-8 8"/>'
  };
  function emptyBlock(title, sub, kind) {
    var ic = EMPTY_ICONS[kind] ? '<div class="es-ic es-' + kind + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + EMPTY_ICONS[kind] + '</svg></div>' : '';
    return '<div class="center empty">' + ic + '<h2 class="es-t">' + esc(title) + '</h2>' + (sub ? '<p class="es-s">' + esc(sub) + '</p>' : '') + '</div>';
  }
  // เส้นไทม์ไลน์ 4 ขั้นของ Lot: ขั้นที่ช้าที่สุดของรายการที่ยังไม่ถูกคืนเงิน; ชำระรอบ 1 แล้วแต่ร้านยังไม่สั่งของ (รับออเดอร์) = ยังไม่ถึงขั้นแรก; ยังไม่ชำระ = ไม่แสดง
  function lotTimeline(live, paid) {
    var RANK = { 'รับออเดอร์': -1, 'สั่งของแล้ว': 0, 'ออกจากจีน': 1, 'ถึงไทย': 2, 'แพ็กแล้ว': 3, 'ส่งแล้ว': 3, 'สำเร็จ': 3 };
    var items = live.filter(function (o) { return o.status !== 'คืนเงิน'; });
    if (!items.length) return '';
    var min = 9;
    for (var i = 0; i < items.length; i++) { var r = RANK[items[i].status]; if (r === undefined) return ''; min = Math.min(min, r); }
    if (min < 0 && !paid) return '';
    var names = ['สั่งของแล้ว', 'ออกจากจีน', 'ถึงไทย', 'ส่งแล้ว'], done = items.every(function (o) { return o.status === 'สำเร็จ'; });
    return '<div class="tl" aria-label="สถานะ: ' + (min < 0 ? 'ชำระแล้ว รอร้านสั่งของ' : names[min]) + '">' + names.map(function (n, k) {
      var cls = done || k < min ? ' done' : k === min ? ' now' : '';
      return '<div class="st' + cls + '"><i>' + (done || k < min ? CHECK_ICON : '') + '</i>' + n + '</div>';
    }).join('') + '</div>' + tlCaption(items, min);
  }
  // ---------- กล่องส่ง ("ถึงไทยพร้อมส่ง") ----------
  function withBoxState(res) {
    var by = {};
    (res.boxes || []).forEach(function (b) { by[b.boxNo] = b.tracking ? '' : b.paid ? 'ship' : b.slipAt ? 'verify' : 'pay'; });
    (res.orders || []).forEach(function (o) { o.boxState = o.boxNo ? by[o.boxNo] || '' : ''; });
    return res;
  }
  var ARRIVED_SET = { 'ถึงไทย': 1, 'แพ็กแล้ว': 1, 'ส่งแล้ว': 1, 'สำเร็จ': 1 };
  // จำนวนชิ้นที่ถึงไทยแล้ว/ยังรอ ของ Lot; partial = มีทั้งสองแบบ
  function arrival(items) {
    var a = 0, w = 0;
    items.forEach(function (o) { if (o.status === 'ยกเลิก' || o.status === 'คืนเงิน') return; if (ARRIVED_SET[o.status]) a += o.qty; else w += o.qty; });
    return { arrived: a, waiting: w, partial: a > 0 && w > 0 };
  }
  function arrivalBar(items, noTag) {
    var n = arrival(items);
    if (!n.partial) return '';
    return '<div class="arr">' + (noTag ? '' : '<span class="arr-tag">ถึงไทยบางส่วน</span>') + '<div class="arr-bar"><i style="width:' + Math.round(n.arrived * 100 / (n.arrived + n.waiting)) + '%"></i></div><div class="arr-txt"><span>ถึงไทยแล้ว ' + n.arrived + ' ชิ้น</span><span>รออีก ' + n.waiting + ' ชิ้น</span></div></div>';
  }
  function itemTag(o, partial) {
    if (o.status === 'ยกเลิก' || o.status === 'คืนเงิน') return '';
    if (o.boxState === 'pay' || o.boxState === 'verify') return '<span class="itag ready">ถึงไทยพร้อมส่ง</span>';
    if (o.boxState === 'ship') return '<span class="itag ready">ชำระแล้ว รอจัดส่ง</span>';
    if (o.status === 'ส่งแล้ว') return '<span class="itag ready">ส่งแล้ว</span>';
    if (!partial) return '';
    return ARRIVED_SET[o.status] ? '<span class="itag ready">ถึงไทยแล้ว</span>' : '<span class="itag wait">ยังไม่ถึงไทย</span>';
  }
  // ชีตอาจตัดเลข 0 หน้ารหัสสินค้าที่เป็นตัวเลขล้วน (041102 -> 41102) ต้องยังจับคู่กันได้
  function sameCode(a, b) { function n(v) { v = String(v); return /^\d+$/.test(v) ? v.replace(/^0+/, '') : v; } return n(a) === n(b); }
  function boxCard(d, box) { return groupBoxCard(d, [box]); }
  // หน้าจ่ายเงินรูปแบบเดียวทุกกรณี (กล่องเดียว หลายกล่อง กล่องรวมหลาย Lot): ค่านำเข้ารายสินค้า ค่าส่งในไทย ยอดโอน แนบสลิปใบเดียว
  function groupBoxCard(d, boxes) {
    var due = boxes.filter(function (b) { return !b.slipAt; }), sent = boxes.filter(function (b) { return b.slipAt; }), partial = due.length > 0 && sent.length > 0;
    var nos = boxes.map(function (b) { return b.boxNo; });
    var sk = (due.length ? due : boxes).map(function (b) { return b.boxNo; }).join(',') + '|2', busy = S.slipBusy === sk, total = sumBoxes(boxes);
    var dueAt = due.map(function (b) { return b.dueAt; }).filter(Boolean).sort()[0];
    var urgent = dueAt && new Date(dueAt).getTime() - Date.now() < 24 * 3600 * 1000;
    var lines = mergeOrderLines(d.orders).filter(function (o) { return nos.indexOf(o.boxNo) >= 0; });
    var pieces = lines.reduce(function (n, o) { return n + o.qty; }, 0), lots = [];
    lines.forEach(function (o) { if (lots.indexOf(o.preorderCode) < 0) lots.push(o.preorderCode); });
    var rows = importRows(d, boxes);
    var importSum = boxes.reduce(function (n, b) { return n + b.importSatang; }, 0), shipSum = boxes.reduce(function (n, b) { return n + b.shipSatang; }, 0);
    var inp = '<input type="file" accept="image/*" class="slip-input" data-slip="' + esc(sk) + '"' + (busy ? ' disabled' : '') + '>';
    var act = !due.length
      ? '<div class="slip-done">✓ ส่งสลิปแล้ว · รอร้านตรวจสอบ<small>' + esc(closeText(boxes[0].slipAt)) + '</small></div><label class="slip-redo' + (busy ? ' is-busy' : '') + '">' + (busy ? '<span class="spin"></span>กำลังส่งสลิป…' : 'ส่งผิด? แนบสลิปใหม่') + inp + '</label>'
      : (partial && !S.slipErr[sk] ? '<p class="dv-note">ร้านได้รับสลิปของ ' + esc(sent.map(function (b) { return b.boxNo; }).join(', ')) + ' แล้ว แนบรูปเดิมอีกครั้ง ไม่ต้องโอนเพิ่ม</p>' : '') + payInfoBox(d.paymentInfo) + '<label class="btn slip-btn' + (busy ? ' is-busy' : '') + '">' + (busy ? '<span class="spin"></span>กำลังส่งสลิป…' : 'แนบสลิป · ' + baht(total)) + inp + '</label>';
    return '<section class="bxcard" aria-label="ถึงไทยพร้อมส่ง ' + esc(nos.join(', ')) + '"><div class="bx-head"><h2>ยอดรอบ 2 (ค่านำเข้า)</h2><span class="stage s-' + (due.length ? 'pay' : 'verify') + '">' + (due.length ? 'รอชำระ' : 'รอตรวจสอบ') + '</span></div>' +
      '<div class="bx-meta"><span>' + esc(nos.join(', ')) + ' · ' + pieces + ' ชิ้น</span>' + (dueAt ? '<span class="pay-due' + (urgent ? ' urgent' : '') + '">' + duePrefix(dueAt) + esc(dueText(dueAt)) + '</span>' : '') + '</div>' +
      (lots.length ? '<p class="bx-lots">Lot ' + esc(lots.join(', ')) + '</p>' : '') +
      '<div class="bx-sec">ค่านำเข้า</div>' + rows +
      '<div class="bx-row sum"><span>ค่านำเข้ารวม</span><b>' + baht(importSum) + '</b></div><div class="bx-row"><span>ค่าส่งในไทย' + (boxes.length > 1 ? ' (' + boxes.length + ' กล่อง)' : '') + '</span><b>' + baht(shipSum) + '</b></div>' +
      '<div class="bx-total"><span>ยอดโอน</span><strong>' + baht(total) + '</strong></div>' +
      (S.slipErr[sk] && !busy ? '<div class="slip-fail" role="alert"><strong>⚠ แนบสลิปไม่สำเร็จ</strong><span>' + esc(S.slipErr[sk]) + '</span></div>' : '') + act + '</section>';
  }
  // ---------- การจัดส่งของ Lot: แยกเป็นช่องละพัสดุ ----------
  function dayText(iso) { return iso ? new Date(iso).toLocaleDateString('th-TH', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'short' }) : ''; }
  function lotHasBox(lines) { return lines.some(function (o) { return o.boxNo; }); }
  // ป้ายสถานะของ Lot ที่มีกล่องแล้ว (แทนป้ายรอบ 2 แบบเดิม); Lot ที่ไม่มีกล่องคืน null
  function boxLotTag(code) {
    var live = lotMine(code).filter(isLive);
    if (!lotHasBox(live)) return null;
    function some(f) { return live.some(f); }
    var gone = function (o) { return o.status === 'ส่งแล้ว' || o.status === 'สำเร็จ'; };
    if (some(function (o) { return o.boxState === 'pay'; })) return { key: 'pay', label: 'รอชำระ' };
    if (some(function (o) { return o.boxState === 'verify'; })) return { key: 'verify', label: 'รอตรวจสอบ' };
    if (live.every(function (o) { return o.status === 'สำเร็จ'; })) return { key: 'done', label: 'สำเร็จ' };
    if (live.every(gone)) return { key: 'inbound', label: 'ส่งแล้ว' };
    if (some(gone)) return { key: 'ship', label: 'ส่งแล้วบางส่วน' };
    if (arrival(live).partial) return { key: 'ship', label: 'ถึงไทยบางส่วน' };
    return { key: 'ship', label: 'รอจัดส่ง' };
  }
  function deliveryGroups(d, lines) {
    var groups = [], byKey = {};
    lines.forEach(function (o) {
      var box = o.boxNo ? (d.boxes || []).filter(function (b) { return b.boxNo === o.boxNo; })[0] : null, key, g;
      if (box) { key = box.boxNo; g = box.tracking ? { title: 'ส่งแล้ว ' + dayText(box.sentAt), pct: 100 } : box.paid ? { title: 'ชำระแล้ว รอร้านจัดส่ง', pct: 75 } : box.slipAt ? { title: 'รอร้านตรวจสลิป', pct: 70 } : { title: 'ถึงไทยพร้อมส่ง', pct: 65 }; g.box = box; g.rank = 0; }
      else if (o.status === 'ส่งแล้ว' || o.status === 'สำเร็จ') { key = 'sent'; g = { title: 'ส่งแล้ว', pct: 100, rank: 1 }; }
      else if (o.status === 'ถึงไทย' || o.status === 'แพ็กแล้ว') { key = 'th'; g = { title: 'ถึงไทยแล้ว', pct: 55, rank: 2 }; }
      else if (o.status === 'ออกจากจีน') { key = 'cn' + (o.etaAt || ''); g = { title: o.etaAt ? 'คาดว่าถึงไทย ' + etaText(o.etaAt) : 'กำลังเดินทางมาไทย', pct: 35, rank: 3 }; }
      else { key = 'wait'; g = { title: 'รอของออกจากจีน', pct: 15, rank: 4 }; }
      if (!byKey[key]) { g.items = []; byKey[key] = g; groups.push(g); }
      byKey[key].items.push(o.productName + (o.option ? ' ' + o.option : '') + ' × ' + o.qty);
    });
    return groups.sort(function (x, y) { return x.rank - y.rank || String(x.box ? x.box.boxNo : '').localeCompare(String(y.box ? y.box.boxNo : '')); });
  }
  function trackRows(box) {
    var list = box.trackings && box.trackings.length ? box.trackings : box.tracking ? [box.tracking] : [];
    return (list.length > 1 ? '<p class="dv-note">กล่องนี้แยกส่ง ' + list.length + ' พัสดุ อาจมาถึงไม่พร้อมกัน</p>' : '') + list.map(function (t, i) {
      return '<div class="trk"><div class="trk-txt"><small>SPX Express' + (list.length > 1 ? ' · พัสดุ ' + (i + 1) + '/' + list.length : '') + '</small><b>' + esc(t) + '</b></div><div class="trk-acts"><button type="button" class="trk-btn" data-act="copy-track" data-no="' + esc(t) + '">คัดลอกเลข</button><a class="trk-btn main" target="_blank" rel="noopener" href="https://spx.co.th/track?' + encodeURIComponent(t) + '">ติดตามพัสดุ</a></div></div>';
    }).join('');
  }
  function boxLotCount(boxNo) {
    var seen = {};
    ((S.my && S.my.orders) || []).forEach(function (o) { if (o.boxNo === boxNo) seen[o.preorderCode] = 1; });
    return Object.keys(seen).length;
  }
  // กล่องที่รวมหลาย Lot: บอกชัดว่ายอดนี้เป็นยอดทั้งกล่อง จ่ายครั้งเดียว
  function payBoxBtn(box) {
    return '<button type="button" class="btn block bx-go' + (box.slipAt ? ' is-sent' : '') + '" data-act="box-open" data-no="' + esc(box.boxNo) + '">' + (box.slipAt ? 'ดูรายละเอียดการโอน' : 'ชำระเงิน ' + baht(box.totalSatang)) + '</button>';
  }
  // หลายกล่องในสถานะเดียวกันรวมเป็นปุ่มเดียว โอนครั้งเดียว (data-no = เลขกล่องคั่นด้วย ,)
  function payButtons(boxes) {
    var open = boxes.filter(function (b) { return !b.paid && !b.tracking; });
    return [open.filter(function (b) { return !b.slipAt; }), open.filter(function (b) { return b.slipAt; })].map(function (g) {
      if (!g.length) return '';
      if (g.length === 1) return payBoxBtn(g[0]);
      return payBoxBtn({ boxNo: g.map(function (b) { return b.boxNo; }).join(','), slipAt: g[0].slipAt, totalSatang: sumBoxes(g) });
    }).join('');
  }
  function sumBoxes(list) { return list.reduce(function (n, b) { return n + b.totalSatang; }, 0); }
  function deliverySection(d, lines) {
    var groups = deliveryGroups(d, lines);
    return '<section class="dcard dv"><h2 class="dtitle">การจัดส่ง</h2>' + arrivalBar(lines, true) + groups.map(function (g, i) {
      return '<div class="dv-item">' + (groups.length > 1 ? '<small>ชุดที่ ' + (i + 1) + ' จาก ' + groups.length + '</small>' : '') + '<strong>' + esc(g.title) + '</strong><p>' + g.items.map(esc).join('<br>') + '</p>' +
        (g.box && g.box.tracking ? trackRows(g.box) : '') + '</div>';
    }).join('') + '</section>';
  }
  function roundTag(r) { return r.paid ? ['done', 'จ่ายแล้ว'] : r.slipAt ? ['verify', 'รอตรวจสอบ'] : ['pay', 'รอชำระ']; }
  function dueHtml(iso) {
    if (!iso) return '';
    var urgent = new Date(iso).getTime() - Date.now() < 24 * 3600 * 1000;
    return '<span class="pay-due' + (urgent ? ' urgent' : '') + '">' + duePrefix(iso) + esc(dueText(iso)) + '</span>';
  }
  // ปุ่มจ่ายรอบ 1 ใต้ยอดรวม: รูปแบบเดียวกับรอบ 2 กดแล้วไปหน้ารายละเอียดการโอน
  function round1Button(r, code) {
    if (r.paid) return '';
    return '<div class="dv r1pay"><button type="button" class="btn block bx-go' + (r.slipAt ? ' is-sent' : '') + '" data-act="box-open" data-no="R1:' + esc(code) + '">' + (r.slipAt ? 'ดูรายละเอียดการโอน' : 'ชำระเงิน ' + baht(r.totalSatang)) + '</button></div>';
  }
  // หน้ารายละเอียดการโอนรอบ 1 (ค่าสินค้า + ส่งในจีน) หน้าตาเดียวกับรอบ 2
  function round1Card(d, code) {
    var bd = (d.billing || []).filter(function (x) { return x.preorderCode === code; })[0], r = bd && bd.round1;
    if (!r) return '<p class="muted center">ไม่พบยอดนี้</p>';
    var lines = lotMine(code).filter(isLive), pieces = 0, goods = 0;
    var rows = lines.map(function (o) {
      pieces += o.qty;
      var sum = (o.priceThb || 0) * o.qty * 100;
      goods += sum;
      return amountRow([o], o.productName, baht((o.priceThb || 0) * 100) + ' × ' + o.qty, sum);
    }).join('');
    var sk = code + '|1', busy = S.slipBusy === sk, tag = roundTag(r);
    var inp = '<input type="file" accept="image/*" class="slip-input" data-slip="' + esc(sk) + '"' + (busy ? ' disabled' : '') + '>';
    var act = r.paid ? '' : r.slipAt
      ? '<div class="slip-done">✓ ส่งสลิปแล้ว · รอร้านตรวจสอบ<small>' + esc(closeText(r.slipAt)) + '</small></div><label class="slip-redo' + (busy ? ' is-busy' : '') + '">' + (busy ? '<span class="spin"></span>กำลังส่งสลิป…' : 'ส่งผิด? แนบสลิปใหม่') + inp + '</label>'
      : payInfoBox(d.paymentInfo) + '<label class="btn slip-btn' + (busy ? ' is-busy' : '') + '">' + (busy ? '<span class="spin"></span>กำลังส่งสลิป…' : 'แนบสลิป · ' + baht(r.totalSatang)) + inp + '</label>';
    return '<section class="bxcard" aria-label="ยอดรอบ 1"><div class="bx-head"><h2>ยอดรอบ 1 (ค่าสินค้า)</h2><span class="stage s-' + tag[0] + '">' + tag[1] + '</span></div>' +
      '<div class="bx-meta"><span>Lot ' + esc(code) + ' · ' + pieces + ' ชิ้น</span>' + (!r.paid && !r.slipAt ? dueHtml(r.dueAt) : '') + '</div>' +
      '<div class="bx-sec">ค่าสินค้า</div>' + rows +
      (goods > 0 && r.totalSatang > goods ? '<div class="bx-row sum"><span>ค่าสินค้ารวม</span><b>' + baht(goods) + '</b></div><div class="bx-row"><span>ค่าส่งในจีน</span><b>' + baht(r.totalSatang - goods) + '</b></div>' : '') +
      '<div class="bx-total"><span>ยอดโอน</span><strong>' + baht(r.totalSatang) + '</strong></div>' +
      (S.slipErr[sk] && !busy ? '<div class="slip-fail" role="alert"><strong>⚠ แนบสลิปไม่สำเร็จ</strong><span>' + esc(S.slipErr[sk]) + '</span></div>' : '') + act + '</section>';
  }
  function round1FoldBar(r, code, count, open) {
    return '<div class="fold-sum"><span>ชำระแล้ว <b>' + baht(r.totalSatang) + '</b></span><button type="button" data-act="r1-toggle" data-code="' + esc(code) + '" aria-expanded="' + open + '">' + (open ? 'ซ่อนรายการ ⌃' : 'ดูรายการ (' + count + ') ⌄') + '</button></div>';
  }
  // หัวกล่องรายการของ Lot ที่แจ้งยอดรอบ 1 แล้ว: ชื่อยอด + ป้ายสถานะการจ่าย
  function round1Head(r) {
    var t = roundTag(r);
    return '<div class="r1-head"><h2 class="dtitle">ยอดรอบ 1 (ค่าสินค้า)</h2><span class="stage s-' + t[0] + '">' + t[1] + '</span></div>' + (!r.paid && !r.slipAt && r.dueAt ? '<div class="r1-due">' + dueHtml(r.dueAt) + '</div>' : '');
  }
  // แถวสินค้าในยอดต่าง ๆ ใช้หน้าตาเดียวกับกล่องรายการสินค้า: รูป ชื่อ ตัวเลือก จำนวน ป้ายสถานะ ราคาชิดขวา
  function amountRow(ls, name, unit, satang) {
    var first = ls[0] || {}, u = first.optionImageUrl || first.imageUrl;
    var img = u ? '<img class="pimg my-pimg" src="' + esc(u) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '';
    var opts = ls.filter(function (o) { return o.option; });
    var title = opts.length === 1 && ls.length === 1 ? '<div class="dsmall">' + esc(name) + '</div><div class="dname dopt">' + esc(opts[0].option) + '</div>'
      : '<div class="dname">' + esc(name) + '</div>' + (opts.length ? '<div class="dsmall">' + esc(opts.map(function (o) { return o.option + ' × ' + o.qty; }).join(', ')) + '</div>' : '');
    return '<div class="drow">' + img + '<div class="dbody">' + title + '<div class="dunit">' + esc(unit) + '</div>' + (first.status ? itemTag(first, false) : '') + '</div><div class="dprice">' + baht(satang) + '</div></div>';
  }
  // "฿ต่อชิ้น × จำนวน" แบบเดียวกับรายการสินค้า; ค่านำเข้าปัดรายสินค้า ถ้าหารไม่ลงตัวบอกว่าเป็นค่าเฉลี่ย
  function unitText(satang, qty) {
    if (!qty) return '× 0';
    var each = satang / qty;
    return (each % 1 === 0 ? baht(each) : 'เฉลี่ย ' + baht(Math.round(each))) + ' × ' + qty;
  }
  // ค่านำเข้ารายสินค้าของกล่อง (ใช้ในกล่องยอดรอบ 2)
  function importRows(d, boxes) {
    var all = mergeOrderLines(d.orders);
    return boxes.map(function (box) {
      return box.items.map(function (it) {
        var ls = all.filter(function (o) { return o.boxNo === box.boxNo && sameCode(o.productId, it.productId); }), first = ls[0] || {};
        var qty = ls.reduce(function (n, o) { return n + o.qty; }, 0);
        return amountRow(ls, first.productName || it.productId, unitText(it.importSatang, qty), it.importSatang);
      }).join('');
    }).join('');
  }
  // กล่อง "ยอดรอบ 2" ของ Lot: แยกจากยอดรอบ 1 บอกที่มาของยอด กำหนดโอน และปุ่มของตัวเอง
  function boxPayCard(d, lines) {
    var mine = (d.boxes || []).filter(function (b) { return lines.some(function (o) { return o.boxNo === b.boxNo; }); });
    var groups = [
      { key: 'pay', label: 'รอชำระ', list: mine.filter(function (b) { return !b.paid && !b.tracking && !b.slipAt; }) },
      { key: 'verify', label: 'รอตรวจสอบ', list: mine.filter(function (b) { return !b.paid && !b.tracking && b.slipAt; }) },
      { key: 'done', label: 'จ่ายแล้ว', list: mine.filter(function (b) { return b.paid || b.tracking; }) },
    ];
    return groups.map(function (g) {
      if (!g.list.length) return '';
      var imp = g.list.reduce(function (n, b) { return n + b.importSatang; }, 0), ship = g.list.reduce(function (n, b) { return n + b.shipSatang; }, 0);
      var due = g.key === 'pay' ? g.list.map(function (b) { return b.dueAt; }).filter(Boolean).sort()[0] : '';
      var urgent = due && new Date(due).getTime() - Date.now() < 24 * 3600 * 1000;
      var lots = [];
      mergeOrderLines(d.orders).forEach(function (o) { if (g.list.some(function (b) { return b.boxNo === o.boxNo; }) && lots.indexOf(o.preorderCode) < 0) lots.push(o.preorderCode); });
      return '<section class="dcard dv r2card"><div class="r2-head"><h2 class="dtitle">ยอดรอบ 2 (ค่านำเข้า)</h2><span class="stage s-' + g.key + '">' + g.label + '</span></div>' +
        (due ? '<span class="pay-due' + (urgent ? ' urgent' : '') + '">' + duePrefix(due) + esc(dueText(due)) + '</span>' : '') +
        (lots.length > 1 ? '<p class="r2-lots">ยอดนี้รวม Lot ' + esc(lots.join(', ')) + '</p>' : '') +
        '<div class="bx-sec">ค่านำเข้า</div>' + importRows(d, g.list) +
        '<div class="bx-row sum"><span>ค่านำเข้ารวม</span><b>' + baht(imp) + '</b></div><div class="bx-row"><span>ค่าส่งในไทย</span><b>' + baht(ship) + '</b></div>' +
        '<div class="bx-total"><span>' + (g.key === 'done' ? 'ยอดที่ชำระ' : g.key === 'verify' ? 'ยอดที่โอน' : 'ยอดที่ต้องชำระ') + '</span><strong>' + baht(imp + ship) + '</strong></div>' +
        (g.key === 'done' ? '' : payButtons(g.list)) + '</section>';
    }).join('');
  }
  // ยอดค้างทุกยอดเลยกำหนดหรือแค่บางยอด (แบนเนอร์ต้องไม่ทำให้เข้าใจว่าเลยกำหนดทั้งก้อน)
  function allOverdue(d) {
    var dues = openBoxes(d).filter(function (b) { return !b.slipAt; }).map(function (b) { return b.dueAt; });
    (d.billing || []).forEach(function (b) { [b.round1, b.round2].forEach(function (r) { if (r && !r.paid && !r.slipAt) dues.push(r.dueAt); }); });
    return dues.every(function (x) { return x && new Date(x).getTime() < Date.now(); });
  }
  function openBoxes(d) { return (d.boxes || []).filter(function (b) { return !b.paid; }); }
  function etaText(day) {
    var m = String(day).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12)).toLocaleDateString('th-TH', { timeZone: 'UTC', day: 'numeric', month: 'short' }) : '';
  }
  // ข้อความใต้ไทม์ไลน์: รอร้านสั่งของ / ออกจากจีน (+ วันที่คาดว่าจะถึง ถ้าทุกรายการมีวันที่ ใช้วันที่ช้าที่สุด)
  function tlCaption(items, min) {
    if (min < 0) return '<p class="tl-cap">ชำระแล้ว รอร้านสั่งของจากจีน</p>';
    if (min === 0) return '<p class="tl-cap">ร้านสั่งของจากจีนแล้ว รอของออกจากจีน</p>';
    if (min !== 1) return '';
    var etas = items.map(function (o) { return o.etaAt || ''; });
    var late = etas.every(Boolean) ? etas.slice().sort().pop() : '';
    return '<p class="tl-cap">ของออกจากจีน กำลังเดินทางมาไทย' + (late ? ' · คาดว่าถึง ' + esc(etaText(late)) : '') + '</p>';
  }
  // ป้ายสถานะของ Lot: ขั้น "รอจัดส่ง" ที่ร้านยังไม่แจ้งยอดรอบ 2 ให้แสดงเป็น "รอแจ้งยอดรอบ 2" (ลูกค้ารออะไรอยู่ชัดกว่า)
  // ป้ายสถานะของ Lot ในแท็บ รอจัดส่ง/รอรับของ: ขั้นที่ช้าที่สุดของรายการ (ตรงกับไทม์ไลน์)
  function statusTag(items) {
    var LAB = { 'สั่งของแล้ว': 'สั่งของแล้ว', 'ออกจากจีน': 'ออกจากจีนแล้ว', 'ถึงไทย': 'ถึงไทยแล้ว', 'แพ็กแล้ว': 'แพ็กแล้ว', 'ส่งแล้ว': 'ส่งแล้ว', 'สำเร็จ': 'สำเร็จ', 'รับออเดอร์': 'รอร้านสั่งของ' };
    var ORDER = ['รับออเดอร์', 'สั่งของแล้ว', 'ออกจากจีน', 'ถึงไทย', 'แพ็กแล้ว', 'ส่งแล้ว', 'สำเร็จ'], min = 99, pick = '';
    items.forEach(function (o) { var r = ORDER.indexOf(o.status); if (r >= 0 && r < min) { min = r; pick = o.status; } });
    return pick ? '<span class="g-tags"><span class="stage s-ship">' + esc(LAB[pick]) + '</span></span>' : '';
  }
  function stageTagLabel(key, label, billing, code) {
    var b = (billing || []).filter(function (x) { return x.preorderCode === code; })[0];
    if (key === 'new' && !(b && b.round1 && b.round1.paid)) return label + ' รอบ 1';
    if (key === 'pay') return 'รอชำระ'; // ตาม Design: ป้ายเทาน้ำตาล รอชำระ
    if (key !== 'new' && key !== 'ship') return label;
    if (b && b.round2) return label;
    var lv = lotMine(code).filter(isLive), n = arrival(lv); // ของถึงไทยแล้ว (รอยอดรอบ 2) ให้ป้ายบอกว่าถึงแล้ว; ยังอยู่ระหว่างทางใช้ป้ายเดิม
    if (n.partial) return 'ถึงไทยบางส่วน';
    if (n.arrived) return 'ถึงไทยแล้ว';
    return lv.length && lv.every(function (o) { return o.status === 'รับออเดอร์'; }) ? 'รอสั่งของ' : 'รอแจ้งยอดรอบ 2';
  }
  // ป้ายคืนเงิน: ร้านโอนคืนแล้ว = คืนเงินแล้ว, ยังไม่โอน = รอร้านโอนคืน (ตรงกับรายการในแท็บคืนเงิน)
  function refundLabel(code) {
    var b = ((S.my && S.my.billing) || []).filter(function (x) { return x.preorderCode === code; })[0];
    return b && b.refund && b.refund.paid ? 'คืนเงินแล้ว' : 'รอร้านโอนคืน';
  }
  function lotPaid(billing, code) {
    var b = (billing || []).filter(function (x) { return x.preorderCode === code; })[0];
    return !!(b && b.round1 && b.round1.paid);
  }
  function qtyKey(productId, option) { return productId + '\u0001' + option; }
  function productsById() {
    var m = new Map();
    S.products.forEach(function (p) { m.set(p.productId, p); });
    return m;
  }
  function cartLines() {
    var out = [];
    S.products.forEach(function (p) {
      var opts = p.options.length ? p.options : [''];
      opts.forEach(function (o) {
        var q = S.qty[qtyKey(p.productId, o)] || 0;
        if (q > 0) out.push({ productId: p.productId, option: o, qty: q });
      });
    });
    return out;
  }

  // ---------- LIFF / API (มีโหมดจำลอง ?mock=1) ----------
  var L = window.liff;
  var mockDb = { registered: params.get('registered') === '1', orders: [], member: 'P2P-N00000', slip: {} };
  if (params.get('seed') === '1') mockDb.orders = [{ productId: '090426-P01', option: 'ฟ้า', qty: 10, status: 'รับออเดอร์', at: new Date().toISOString() }, { productId: '090426-P02', option: '', qty: 1, status: 'รับออเดอร์', at: new Date().toISOString() }, { productId: '090426-P01', option: 'เทา', qty: 1, status: 'รับออเดอร์', at: new Date().toISOString() }];
  if (MOCK) {
    L = {
      init: function () { return Promise.resolve(); }, isLoggedIn: function () { return true; }, login: function () {},
      getAccessToken: function () { return 'mock-token'; },
      isInClient: function () { return params.get('noshare') !== '1'; }, isApiAvailable: function () { return true; },
      shareTargetPicker: function (m) { console.log('shareTargetPicker', JSON.stringify(m)); window.__shared = m; return Promise.resolve({ status: 'success' }); },
      getProfile: function () { return Promise.resolve({ displayName: 'ลูกค้าทดสอบ' }); },
      getFriendship: function () { return params.get('friend') === '0' ? Promise.resolve({ friendFlag: false }) : params.get('friend') === 'err' ? Promise.reject(new Error('x')) : Promise.resolve({ friendFlag: true }); },
    };
  }
  function mockApi(p) {
    var closeAt = new Date(Date.now() + 5 * 86400000).toISOString();
    var products = params.get('empty') === '1' ? [] : [
      { orders: 12, productId: '090426-P01', preorderCode: '090426', name: 'ที่นอนแมวทรงโดนัท', priceThb: 66, optionPrices: { 'เทา': 80 }, options: ['ฟ้า', 'ชมพู', 'เทา'], closeAt: closeAt, imageUrl: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#9ad1cc"/><text x="300" y="210" font-size="40" text-anchor="middle" fill="#134">รูปสินค้าตัวอย่าง</text></svg>') },
      { orders: 7, productId: '090426-P02', preorderCode: '090426', name: 'ของเล่นกระดิ่งปลาทูน่า', priceThb: 58, options: [], closeAt: closeAt, imageUrl: 'https://invalid.invalid/x.jpg' },
      { isNew: true, orders: 5, productId: '311226-P01', preorderCode: '311226-2', name: 'สินค้ารอบ 2', priceThb: 100, options: [], closeAt: closeAt },
      { productId: '311226-P00', preorderCode: '311226-1', name: 'สินค้ารอบ 1', priceThb: 90, options: [], closeAt: closeAt },
      { isNew: true, orders: 4, productId: '011126-P01', preorderCode: '011126', name: 'ปิดก่อน', priceThb: 50, options: [], closeAt: new Date(Date.now() + 2 * 86400000).toISOString() },
    ];
    if (params.get('desc') && products[0]) products[0].description = 'ผ้านุ่มหนา ซักเครื่องได้\nขนาด 60 × 45 ซม. เหมาะกับแมวน้ำหนักไม่เกิน 6 กก.\nสีอาจต่างจากภาพเล็กน้อย';
    if (params.get('multiimg') && products[0]) products[0].imageUrls = [products[0].imageUrl, 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#e8b4a0"/><text x="300" y="210" font-size="40" text-anchor="middle">รูปที่ 2</text></svg>'), 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#c9d6a3"/><text x="300" y="210" font-size="40" text-anchor="middle">รูปที่ 3</text></svg>')];
    if (params.get('optimg') && products[0]) products[0].optionImages = [products[0].imageUrl, '', products[0].imageUrl];
    var res;
    products.forEach(function (x) { x.category = /นอน/.test(x.name) ? 'ที่นอน' : /ของเล่น/.test(x.name) ? 'ของเล่น' : 'อาหาร'; });
    if (p.action === 'bootstrap') res = { ok: true, registered: mockDb.registered, memberCode: mockDb.registered ? mockDb.member : undefined, products: products, pendingPay: params.get('pay') === '1' ? { count: 2, totalSatang: 83000, dueAt: new Date(Date.now() + 26 * 3600 * 1000).toISOString() } : { count: 0, totalSatang: 0 } };
    else if (p.action === 'register') { mockDb.registered = true; res = { ok: true, memberCode: mockDb.member }; }
    else if (p.action === 'placeOrder') {
      if (params.get('fail') === '1') { params.delete('fail'); res = { ok: false, error: 'server_error', message: 'x' }; }
      else { mockDb.orders = mockDb.orders.concat(p.lines.map(function (l) { return { productId: l.productId, option: l.option, qty: l.qty, status: 'รับออเดอร์', at: new Date().toISOString() }; })); res = { ok: true, goodsTotalSatang: p.lines.reduce(function (s, l) { var pr = products.filter(function (x) { return x.productId === l.productId; })[0]; return s + unitPriceThb(pr, l.option) * l.qty * 100; }, 0) }; }
    } else if (p.action === 'myOrders') {
      res = { ok: true, orders: mockDb.orders.map(function (l) { return { preorderCode: '090426', productId: l.productId, productName: l.productId === '090426-P01' ? 'ที่นอนแมวทรงโดนัท' : 'ของเล่นกระดิ่งปลาทูน่า', option: l.option, qty: l.qty, status: l.status || 'รับออเดอร์', priceThb: l.productId === '090426-P01' ? 66 : 58, imageUrl: l.productId === '090426-P01' && products[0] ? products[0].imageUrl : '', at: l.at || null, etaAt: l.status === 'ออกจากจีน' && !params.get('noeta') ? '2026-11-20' : '', closeAt: new Date(Date.now() + 36 * 3600 * 1000).toISOString(), canCancel: (l.status || 'รับออเดอร์') === 'รับออเดอร์' }; }),
        customer: { recipientName: 'Kunyakrit Changhin (Mint)', phone: '081 234 5678', address: '123/45 ซ.สุขุมวิท 21 เขตวัฒนา กรุงเทพฯ 10110' },
        billing: [{ preorderCode: '090426', orderNo: '090426-012', round1: { totalSatang: 90000, paid: false, slipAt: mockDb.slip[1] || null, dueAt: new Date(Date.now() + 26 * 3600 * 1000).toISOString() }, round2: null }], paymentInfo: 'ธนาคารตัวอย่าง\nเลขที่บัญชี 123-4-56789-0\nชื่อบัญชี ทดสอบ' };
      if (params.get('nobill')) res.billing = [];
      if (params.get('box') && res.orders.length > 2) {
        res.billing[0].round1 = { totalSatang: 90000, paid: true, slipAt: null };
        res.orders[0].status = res.orders[1].status = 'ถึงไทย'; res.orders[0].boxNo = res.orders[1].boxNo = 'BOX001';
        res.orders[2].status = 'ออกจากจีน'; res.orders.forEach(function (o) { o.canCancel = false; });
        res.boxes = [{ boxNo: 'BOX001', totalSatang: 51300, importSatang: 47400, shipSatang: 3900, items: [{ productId: '090426-P01', importSatang: 23000 }, { productId: '090426-P02', importSatang: 24400 }], paid: params.get('box') === 'paid', slipAt: mockDb.slip[2] || null, dueAt: mockDb.slip[2] ? null : new Date(Date.now() + 20 * 3600 * 1000).toISOString() }];
        if (params.get('lots')) res.orders[1].preorderCode = '080426';
        if (params.get('box') === 'sent') { res.boxes[0].paid = true; res.boxes[0].tracking = 'TH12345678901X'; res.boxes[0].sentAt = new Date().toISOString(); if (params.get('two')) res.boxes[0].trackings = ['TH12345678901X', 'TH99999999999Y']; res.orders[0].status = res.orders[1].status = 'ส่งแล้ว'; }
      }
      if (params.get('refund')) {
        res.billing[0].round1 = { totalSatang: 54000, paid: true, slipAt: null };
        res.orders.push({ preorderCode: '090426', productId: 'x1', productName: 'ที่นอนแมวทรงโดนัท', option: 'ฟ้า', qty: 2, status: 'คืนเงิน', priceThb: 66, at: '2026-10-25T01:00:00Z', canCancel: false },
          { preorderCode: '090426', productId: 'x2', productName: 'อาหารแมว', option: 'ไก่', qty: 1, status: 'คืนเงิน', priceThb: 55, at: '2026-10-25T01:00:00Z', canCancel: false },
          { preorderCode: '090426', productId: 'x3', productName: 'ที่นอนแมวทรงโดนัท', option: 'ชมพู', qty: 3, status: 'ยกเลิก', priceThb: 66, at: '2026-10-25T01:00:00Z', canCancel: false });
        res.billing[0].refund = params.get('refund') === 'paid' ? { paid: true, amountSatang: 18700, at: '2026-10-26T03:00:00Z' } : { paid: false, amountSatang: 18700, at: null };
      }
      res.orders.forEach(function (o) { if (!o.imageUrl && String(o.productName).indexOf('นอน') >= 0 && products[0]) o.imageUrl = products[0].imageUrl; });
    } else if (p.action === 'uploadSlip') {
      if (params.get('slipfail') === '1') res = { ok: false, error: 'server_error', message: 'x' };
      else { mockDb.slip[p.round] = new Date().toISOString(); res = { ok: true, slipAt: mockDb.slip[p.round] }; }
    } else if (p.action === 'cancelOrders') {
      var cn = 0;
      (p.items || []).forEach(function (it) { mockDb.orders.forEach(function (l) { if (l.productId === it.productId && l.option === it.option && (l.status || 'รับออเดอร์') === 'รับออเดอร์') { l.status = 'ยกเลิก'; l.cancelReason = p.reason; cn++; } }); });
      res = { ok: true, cancelled: cn };
    } else if (p.action === 'cancelOrder') {
      var n = 0;
      mockDb.orders.forEach(function (l) { if (l.productId === p.productId && l.option === p.option && (l.status || 'รับออเดอร์') === 'รับออเดอร์') { l.status = 'ยกเลิก'; n++; } });
      res = { ok: true, cancelled: n };
    } else if (p.action === 'reduceOrder') {
      var lines = mockDb.orders.filter(function (l) { return l.productId === p.productId && l.option === p.option && (l.status || 'รับออเดอร์') === 'รับออเดอร์'; });
      var cur = lines.reduce(function (n, l) { return n + l.qty; }, 0), left = Math.max(0, cur - p.qty);
      for (var i = lines.length - 1; i >= 0 && left > 0; i--) { if (lines[i].qty <= left) { left -= lines[i].qty; lines[i].status = 'ยกเลิก'; } else { lines[i].qty -= left; left = 0; } }
      res = { ok: true, removed: Math.max(0, cur - p.qty), qty: Math.min(cur, p.qty) };
    } else res = { ok: false, error: 'bad_request', message: 'x' };
    return new Promise(function (r) { setTimeout(function () { r(res); }, params.get('slow') ? 1800 : 150); });
  }
  function api(action, body) {
    var payload = Object.assign({ action: action, accessToken: L.getAccessToken() }, body || {});
    var req = MOCK ? mockApi(payload) : fetch(CFG.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }).then(function (r) { return r.json(); });
    return req.then(function (res) {
      if (res && res.error === 'invalid_token' && !MOCK) { L.login(); return new Promise(function () {}); }
      return res;
    });
  }

  // ---------- หน้าจอ ----------
  // กลับจากหน้ารายละเอียด/แก้ไขมาหน้าออเดอร์: คืนตำแหน่งที่เลื่อนไว้ (ไม่เด้งขึ้นบนสุด)
  function setScreen(name) {
    var restore = name === 'my' && (S.screen === 'detail' || S.screen === 'edit' || S.screen === 'box') && S.myScrollY != null ? S.myScrollY : null;
    S.screen = name; S.error = ''; S.notice = ''; render();
    window.scrollTo(0, restore != null ? restore : 0);
    if (restore != null && name === 'my') { /* คงค่าไว้จนกว่าจะเปิดหน้ารายละเอียดครั้งต่อไป */ } else if (name !== 'detail' && name !== 'edit') S.myScrollY = null;
  }

  function render() {
    document.body.setAttribute('data-screen', S.screen);
    var ttl = document.querySelector('.top-title'); if (ttl) ttl.textContent = S.screen === 'detail' ? 'รายละเอียดออเดอร์' : S.screen === 'cancel' ? 'ยกเลิกออเดอร์' : S.screen === 'edit' ? 'แก้ไขออเดอร์' : 'ออเดอร์ของฉัน';
    var onDetail = S.screen === 'detail' && S.detailCode && S.my;
    if (onDetail && ttl) ttl.textContent = 'Lot ' + S.detailCode;
    if (S.screen === 'box' && ttl) ttl.textContent = 'ชำระเงิน';
    memberEl.hidden = onDetail ? false : !S.memberCode;
    memberEl.textContent = onDetail ? (S.detailTab === 'cancel' ? 'ยกเลิกแล้ว' : S.detailTab === 'refund' ? refundLabel(S.detailCode) : lotStageLabel(S.detailCode)) : S.memberCode;
    memberEl.classList.toggle('is-stage', !!onDetail);
    if (S.screen !== 'order' && S.sheet) closeSheet();
    var fn = SCREENS[S.screen] || SCREENS.error;
    var prevTabs = app.querySelector('.stickytabs'), prevLeft = prevTabs ? prevTabs.scrollLeft : null;
    app.innerHTML = fn();
    var navTabs = app.querySelector('.stickytabs');
    if (navTabs) {
      var actChip = navTabs.querySelector('.st.active');
      if (prevLeft != null) navTabs.scrollLeft = prevLeft;
      if (actChip) {
        var cl = actChip.offsetLeft, cr = cl + actChip.offsetWidth;
        if (prevLeft == null) navTabs.scrollLeft = cl - (navTabs.clientWidth - actChip.offsetWidth) / 2;
        else if (cl < navTabs.scrollLeft + 12) navTabs.scrollLeft = cl - 16;
        else if (cr > navTabs.scrollLeft + navTabs.clientWidth - 12) navTabs.scrollLeft = cr - navTabs.clientWidth + 16;
      }
    }
    if (S.screen === 'order' || S.screen === 'my') app.insertAdjacentHTML('beforeend', tabbarHtml(S.screen));
    document.body.classList.remove('st-on');
    var hd = document.querySelector('header.top'); if (hd) document.documentElement.style.setProperty('--hdr-h', hd.offsetHeight + 'px');
    if (S.screen === 'order') {
      var sm = app.querySelector('.group > summary'); if (sm) document.documentElement.style.setProperty('--sum-h', sm.offsetHeight + 'px');
      var tt = app.querySelector('.titlerow-order'); document.documentElement.style.setProperty('--ttl-h', (tt ? tt.offsetHeight : 0) + 'px');
    }
    syncLotNow(); requestAnimationFrame(syncLotNow);
    var at = app.querySelector('.tab.active'), tb = app.querySelector('.tabs');
    if (at && tb) tb.scrollLeft = at.offsetLeft - (tb.clientWidth - at.offsetWidth) / 2;
  }

  function errBanner() {
    return S.error ? '<div class="notice bad" role="alert">' + esc(S.error) + '</div>' : '';
  }

  function adminBtn() {
    // ใช้ลิงก์ <a> ธรรมดา (LINE รับลิงก์ line.me/R/... จากการกดของผู้ใช้โดยตรง) เปิดแชทร้านโดยไม่มีข้อความให้
    return '<a class="btn block admin-btn" href="' + esc(adminChatUrl(OA_ID)) + '">' + CHAT_ICON + '<span>ติดต่อแอดมิน</span></a>';
  }
  var EDIT_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.1 2.1 0 0 0-4-4L4 16v4zM13.5 6.5l4 4"/></svg>';
  var TRASH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
  var CART_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2l2-8H6.2M9.5 20a1 1 0 1 0 0-.01M17 20a1 1 0 1 0 0-.01"/></svg>';
  var RECEIPT_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 4h14a2 2 0 0 1 2 2v21l-3-2-3 2-3-2-3 2-3-2-3 2V6a2 2 0 0 1 2-2zM12 11h8M12 16h8M12 21h4"/></svg>';
  function myOrdersBtn() {
    return '<button type="button" class="btn block my-btn" data-act="my">' + RECEIPT_ICON + '<span>ดูออเดอร์ของฉัน</span></button>';
  }
  // แถบยอดค้างชำระบนหน้าสั่งของ: ใช้ข้อมูลจากหน้า "ออเดอร์ของฉัน" ถ้าโหลดไว้แล้ว (ล่าสุดกว่า) ไม่งั้นใช้ค่าจากตอนเปิดหน้า
  function payBanner() {
    var p = S.my && S.my.billing ? pendingPayment(S.my.billing) : S.pending;
    if (!p || !p.count) return '';
    return '<div class="paybanner" role="status"><div class="pb-card"><div class="pb-txt"><span class="pb-k">ยอดที่ต้องชำระ</span><strong>' + baht(p.totalSatang) + '</strong><span class="pb-s">' + p.count + ' รายการ' + (p.dueAt ? ' · โอน' + duePrefix(p.dueAt) + esc(dueText(p.dueAt)) : ' รอชำระ') + '</span></div>' +
      '<button type="button" class="btn pb-btn" data-act="my">ชำระ / แนบสลิป</button></div></div>';
  }
  var CHECK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
  var REFRESH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/></svg>';
  function refreshBtn(act, busy) {
    return '<button type="button" class="refresh ic' + (busy ? ' spin' : '') + '" data-act="' + act + '" aria-label="รีเฟรช"' + (busy ? ' disabled' : '') + '>' + REFRESH_ICON + '</button>';
  }
  var CHAT_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 6h22a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H15l-6 5v-5H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM10 13h12M10 18h7"/></svg>';

  // แถบกรองหมวดในแต่ละ Lot: แสดงเมื่อ Lot นั้นมีมากกว่า 1 หมวด (สินค้าที่ไม่ระบุหมวดนับเป็น "อื่น ๆ")
  // หมวดในชีตใส่ได้หลายแท็ก คั่นด้วย , เช่น "เปิดใหม่, น้ำพุ"; แท็ก "เปิดใหม่" = ขึ้นเป็นเปิดใหม่ (ไม่นับเป็นหมวดจริง)
  var NEW_TAG = 'เปิดใหม่';
  function tagsOf(p) {
    if (p._tags) return p._tags;
    var t = String(p.category || '').split(/[,،;|/]+/).map(function (x) { return x.trim(); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
    p._manualNew = t.indexOf(NEW_TAG) >= 0;
    t = t.filter(function (x) { return x !== NEW_TAG; });
    p._tags = t.length ? t : ['อื่น ๆ'];
    return p._tags;
  }
  function isNewP(p) { tagsOf(p); return !!(p.isNew || p._manualNew); }
  // ตัวกรองหมวดบนสุดของหน้าสั่งของ (ใช้กับทุก Lot พร้อมกัน)
  function allCategories() {
    var seen = [], n = {};
    S.products.forEach(function (p) { tagsOf(p).forEach(function (c) { if (seen.indexOf(c) < 0) seen.push(c); n[c] = (n[c] || 0) + 1; }); });
    seen.sort(function (a, b) { return (a === 'อื่น ๆ') - (b === 'อื่น ๆ') || a.localeCompare(b, 'th'); });
    return { list: seen, count: n };
  }
  var NEW_KEY = '__new';
  function passCat(p) { return !S.catAll || (S.catAll === NEW_KEY ? isNewP(p) : tagsOf(p).indexOf(S.catAll) >= 0); }
  function catLabel() { return S.catAll === NEW_KEY ? 'เปิดใหม่' : S.catAll; }
  // เรียงตามราคา: S.sort = '' (ตามเดิม) | 'asc' น้อยไปมาก | 'desc' มากไปน้อย
  var SORT_LABELS = { '': 'ค่าเริ่มต้น', asc: 'ราคา: น้อย → มาก', desc: 'ราคา: มาก → น้อย' };
  function sortItems(list) {
    if (!S.sort) return list;
    var dir = S.sort === 'asc' ? 1 : -1;
    return list.slice().sort(function (a, b) { return dir * ((priceBounds(a).lo || 0) - (priceBounds(b).lo || 0)); });
  }
  var SORT_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16M3.5 7.5 7 4l3.5 3.5M17 20V4M13.5 16.5 17 20l3.5-3.5"/></svg>';
  function sortButton() {
    return '<button type="button" class="sort-btn' + (S.sort ? ' on' : '') + '" data-act="sort-menu" aria-haspopup="true" aria-label="เรียงตามราคา">' + SORT_ICON + '</button>';
  }
  function openSortMenu(btn) {
    var had = document.getElementById('sort-menu');
    if (had) { had.remove(); return; }
    var m = document.createElement('div');
    m.id = 'sort-menu';
    m.innerHTML = Object.keys(SORT_LABELS).map(function (k) { return '<button type="button" class="' + ((S.sort || '') === k ? 'on' : '') + '" data-act="sort-pick" data-sort="' + k + '">' + SORT_LABELS[k] + '</button>'; }).join('');
    document.body.appendChild(m);
    var r = btn.getBoundingClientRect();
    m.style.top = (r.bottom + 6) + 'px';
    m.style.right = Math.max(8, window.innerWidth - r.right) + 'px';
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-act="sort-menu"], #sort-menu [data-act="sort-pick"]'), m = document.getElementById('sort-menu');
    if (t && t.getAttribute('data-act') === 'sort-menu') { ev.preventDefault(); openSortMenu(t); return; }
    if (t) { S.sort = t.getAttribute('data-sort') || ''; if (m) m.remove(); render(); window.scrollTo(0, 0); refreshTotal(); return; }
    if (m) m.remove();
  });

  function catButton() {
    var ac = allCategories();
    if (ac.list.length < 2) return '';
    var hasNew = S.products.some(isNewP);
    if (S.catAll === NEW_KEY ? !hasNew : (S.catAll && ac.list.indexOf(S.catAll) < 0)) S.catAll = '';
    return '<button type="button" class="cat-btn' + (S.catAll ? ' on' : '') + '" data-act="cat-menu" aria-haspopup="true"><span class="cb-t">' + esc(catLabel() || 'ทั้งหมด') + '</span><i>▾</i></button>';
  }
  function openCatMenu(btn) {
    var had = document.getElementById('cat-menu');
    if (had) { had.remove(); return; }
    var ac = allCategories(), total = S.products.length;
    var m = document.createElement('div');
    m.id = 'cat-menu';
    function item(val, label, n) { return '<button type="button" class="' + ((S.catAll || '') === val ? 'on' : '') + '" data-act="cat-pick" data-cat="' + esc(val) + '">' + esc(label) + '<small>' + n + '</small></button>'; }
    var newN = S.products.filter(isNewP).length;
    m.innerHTML = item('', 'ทั้งหมด', total) + (newN ? item(NEW_KEY, 'เปิดใหม่', newN) : '') + ac.list.map(function (c) { return item(c, c, ac.count[c]); }).join('');
    document.body.appendChild(m);
    var r = btn.getBoundingClientRect();
    m.style.top = (r.bottom + 6) + 'px';
    m.style.right = Math.max(8, window.innerWidth - r.right) + 'px';
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-act="cat-menu"], #cat-menu [data-act="cat-pick"]'), m = document.getElementById('cat-menu');
    if (t && t.getAttribute('data-act') === 'cat-menu') { ev.preventDefault(); openCatMenu(t); return; }
    if (t) { S.catAll = t.getAttribute('data-cat') || ''; if (S.catAll) S.products.forEach(function (p) { if (passCat(p)) S.open[p.preorderCode] = true; }); if (m) m.remove(); render(); window.scrollTo(0, 0); refreshTotal(); return; }
    if (m) m.remove();
  });

  function lotCategories(g) {
    var seen = [];
    g.items.forEach(function (p) { tagsOf(p).forEach(function (c) { if (seen.indexOf(c) < 0) seen.push(c); }); });
    return seen;
  }
  function catBar(g) {
    var cats = lotCategories(g);
    if (cats.length < 2) return '';
    var cur = S.cat[g.code] || '';
    var chip = function (val, label) { return '<button type="button" class="chip' + (cur === val ? ' active' : '') + '" data-act="cat" data-code="' + esc(g.code) + '" data-cat="' + esc(val) + '">' + esc(label) + '</button>'; };
    return '<div class="catbar" role="group" aria-label="กรองหมวดสินค้า">' + chip('', 'ทั้งหมด') + cats.map(function (c) { return chip(c, c); }).join('') + '</div>';
  }


  // ---------- การ์ดสินค้า / แผ่นรายละเอียด / ตราเหลือเวลา ----------
  var CLOCK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  var BAG_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>';
  // ตราเหลือเวลา แสดงเฉพาะ Lot ที่ใกล้ปิดรับ (ไม่เกิน 2 วัน): 24 ชม. ขึ้นไปนับเป็นวัน (ปัดลง) ต่ำกว่านั้นนับเป็นชั่วโมง (ปัดขึ้น)
  // ---------- แชร์สินค้า / Lot เข้ากลุ่ม (LINE share target picker) ----------
  var SHARE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>';
  function canShare() {
    try { return !!(L.isInClient && L.isInClient()); } catch (_) { return false; } // โชว์ปุ่มเมื่อเปิดใน LINE; เช็กว่าใช้แชร์ได้จริงตอนกด
  }
  function shareBtn(act, attr, label) {
    return canShare() ? '<button type="button" class="share-btn" data-act="' + act + '" ' + attr + ' aria-label="' + label + '">' + SHARE_ICON + '</button>' : '';
  }
  function lotShareIcon(code) {
    return canShare() ? '<button type="button" class="share-btn lot-share-ic" data-act="share-menu" data-type="lot" data-id="' + esc(code) + '" aria-label="แชร์ Lot นี้">' + SHARE_ICON + '</button>' : '';
  }
  function shareLink(q) { return 'https://liff.line.me/' + CFG.LIFF_ID + '?' + q; }
  // ข้อความเร่งปิดรับ: เหลือน้อยกว่า 48 ชม. เท่านั้น
  function urgencyText(iso) {
    var h = (new Date(iso).getTime() - Date.now()) / 36e5;
    if (!(h > 0) || h > 48) return '';
    return h < 24 ? 'เหลืออีกไม่ถึง ' + Math.max(1, Math.ceil(h)) + ' ชั่วโมง' : 'เหลืออีก ' + Math.floor(h / 24) + ' วัน';
  }
  function flexText(text, o) { var t = { type: 'text', text: text, wrap: true }; for (var k in o) t[k] = o[k]; return t; }
  function sharePick(messages, okMsg) {
    var avail = '?';
    try { avail = L.isApiAvailable ? String(L.isApiAvailable('shareTargetPicker')) : 'n/a'; } catch (_) {}
    L.shareTargetPicker(messages).then(function (r) { if (r && r.status === 'success') toast(okMsg); }).catch(function (e) { toast('แชร์ไม่สำเร็จ [' + avail + '] ' + (e && (e.code || e.message) ? String(e.code || '') + ' ' + String(e.message || '').slice(0, 60) : '')); });
  }
  function shareProduct(pid) {
    var p = productsById().get(pid);
    if (!p) return;
    var urgent = urgencyText(p.closeAt);
    var body = [flexText(p.name, { weight: 'bold', size: 'md' }), flexText(priceLabel(p), { weight: 'bold', size: 'lg', color: '#2F5FD0', margin: 'sm' }),
      flexText('Lot ' + p.preorderCode + ' · ปิดรับ ' + closeText(p.closeAt), { size: 'xs', color: '#56648A', margin: 'sm' })];
    if (urgent) body.push(flexText(urgent, { size: 'sm', color: '#C2362B', weight: 'bold', margin: 'sm' }));
    var bubble = { type: 'bubble', body: { type: 'box', layout: 'vertical', contents: body }, footer: { type: 'box', layout: 'vertical', contents: [{ type: 'button', style: 'primary', color: '#2F5FD0', action: { type: 'uri', label: 'สั่งเลย', uri: shareLink('p=' + encodeURIComponent(pid)) } }] } };
    if (/^https:\/\//.test(p.imageUrl || '')) bubble.hero = { type: 'image', url: p.imageUrl, size: 'full', aspectRatio: '1:1', aspectMode: 'cover' };
    sharePick([{ type: 'flex', altText: p.name + ' ' + priceLabel(p) + ' · สั่งเลยที่ PRE2PET', contents: bubble }], 'แชร์แล้ว ✓');
  }
  function shareLot(code) {
    var items = S.products.filter(function (p) { return p.preorderCode === code; });
    if (!items.length) return;
    var urgent = urgencyText(items[0].closeAt), shown = items.slice(0, 6);
    var rows = shown.map(function (p) {
      return { type: 'box', layout: 'horizontal', margin: 'sm', contents: [flexText(p.name, { size: 'sm', flex: 4 }), flexText(priceLabel(p), { size: 'sm', align: 'end', flex: 2, color: '#2F5FD0' })] };
    });
    if (items.length > shown.length) rows.push(flexText('และอีก ' + (items.length - shown.length) + ' รายการ', { size: 'xs', color: '#56648A', margin: 'sm' }));
    var body = [flexText('พรีออเดอร์ Lot ' + code, { weight: 'bold', size: 'lg' }), flexText('ปิดรับ ' + closeText(items[0].closeAt), { size: 'xs', color: '#56648A', margin: 'sm' })];
    if (urgent) body.push(flexText('ใกล้ปิดแล้ว ' + urgent, { size: 'sm', color: '#C2362B', weight: 'bold', margin: 'md' }));
    body.push({ type: 'separator', margin: 'md' });
    var bubble = { type: 'bubble', body: { type: 'box', layout: 'vertical', contents: body.concat(rows) }, footer: { type: 'box', layout: 'vertical', contents: [{ type: 'button', style: 'primary', color: '#2F5FD0', action: { type: 'uri', label: 'ดูและสั่งเลย', uri: shareLink('lot=' + encodeURIComponent(code)) } }] } };
    sharePick([{ type: 'flex', altText: 'พรีออเดอร์ Lot ' + code + (urgent ? ' · ' + urgent : '') + ' · PRE2PET', contents: bubble }], 'แชร์ Lot แล้ว ✓');
  }
  // ข้อความโพสต์สำหรับ Open Chat (LINE ไม่ให้แชร์การ์ดเข้า Open Chat ได้) คัดลอกไปวางเอง
  function postText(type, id) {
    if (type === 'p') {
      var p = productsById().get(id);
      if (!p) return '';
      return p.name + ' ' + priceLabel(p) + '\nสั่งได้ที่ลิงก์นี้: ' + shareLink('p=' + encodeURIComponent(id));
    }
    var items = S.products.filter(function (x) { return x.preorderCode === id; });
    if (!items.length) return '';
    var los = items.map(function (x) { return priceBounds(x).lo; }), his = items.map(function (x) { return priceBounds(x).hi; }), lo = Math.min.apply(null, los), hi = Math.max.apply(null, his);
    return 'สินค้าเปิดใหม่ Lot ' + id + ' ค่ะ\nราคา ' + (lo === hi ? baht(lo * 100) : baht(lo * 100) + ' - ' + baht(hi * 100)) + '\nสั่งได้ที่ลิงก์นี้: ' + shareLink('lot=' + encodeURIComponent(id));
  }
  function closeShareMenu() { var m = document.getElementById('share-menu'); if (m) m.remove(); }
  function openShareMenu(btn, type, id) {
    var open = document.getElementById('share-menu');
    var same = open && open.getAttribute('data-type') === type && open.getAttribute('data-id') === id;
    closeShareMenu();
    if (same) return;
    var m = document.createElement('div');
    m.id = 'share-menu'; m.setAttribute('data-type', type); m.setAttribute('data-id', id);
    m.innerHTML = '<button type="button" data-act="share-send">ส่งเข้าแชท/กลุ่ม LINE<small>เป็นการ์ดมีรูป</small></button><button type="button" data-act="share-copy">คัดลอกข้อความ<small>ไปวางใน Open Chat</small></button>';
    document.body.appendChild(m);
    var r = btn.getBoundingClientRect();
    m.style.top = Math.min(r.bottom + 6, window.innerHeight - m.offsetHeight - 8) + 'px';
    // ชิดขอบปุ่มด้านที่มีที่ว่าง ไม่ให้เมนูล้นจอ (ปุ่มแชร์ Lot อยู่ทางซ้าย)
    var left = r.right - m.offsetWidth < 8 ? r.left : r.right - m.offsetWidth;
    m.style.left = Math.max(8, Math.min(left, window.innerWidth - m.offsetWidth - 8)) + 'px'; m.style.right = 'auto';
  }
  document.addEventListener('click', function (ev) {
    var m = document.getElementById('share-menu');
    var t = ev.target.closest('[data-act="share-menu"], #share-menu [data-act]');
    if (t && t.getAttribute('data-act') === 'share-menu') { ev.preventDefault(); openShareMenu(t, t.getAttribute('data-type'), t.getAttribute('data-id')); return; }
    if (t && m && m.contains(t)) {
      var type = m.getAttribute('data-type'), id = m.getAttribute('data-id');
      closeShareMenu();
      if (t.getAttribute('data-act') === 'share-send') { if (type === 'p') shareProduct(id); else shareLot(id); }
      else copyText(postText(type, id), 'คัดลอกข้อความแล้ว ✓');
      return;
    }
    if (m) closeShareMenu();
  });

  // เปิดจากลิงก์ที่แชร์ (?p=รหัสสินค้า หรือ ?lot=รหัส Lot) -> กาง Lot นั้น / เปิดแผ่นสินค้า
  function linkParam(name) {
    var q = new URLSearchParams(location.search), st = q.get('liff.state');
    return q.get(name) || (st ? new URLSearchParams(st.replace(/^\?/, '')).get(name) : '') || '';
  }
  function openFromLink() {
    var pid = linkParam('p'), lot = linkParam('lot'), p = pid && productsById().get(pid);
    if (p) { S.open[p.preorderCode] = true; render(); openSheet(pid); return; }
    if (lot && S.products.some(function (x) { return x.preorderCode === lot; })) {
      S.open[lot] = true; render();
      var el = document.querySelector('details.group[data-code="' + (window.CSS && CSS.escape ? CSS.escape(lot) : lot) + '"]');
      if (el) el.scrollIntoView();
    }
  }

  function closeBadge(iso) {
    var h = (new Date(iso).getTime() - Date.now()) / 36e5;
    if (!(h > 0) || h > 48) return '';
    var hot = h < 24;
    return '<span class="g-badge' + (hot ? ' hot' : '') + '">' + CLOCK_ICON + (hot ? Math.max(1, Math.ceil(h)) + ' ชม.' : Math.floor(h / 24) + ' วัน') + '</span>';
  }
  // แถบเมนูล่าง ใช้ร่วมกันที่หน้าสั่งสินค้ากับหน้าออเดอร์ของฉัน (แท็บที่ตรงกับหน้านั้นไฮไลต์ แตะแล้วเลื่อนขึ้นบน)
  function tabbarHtml(active) {
    var pp = S.my && S.my.billing ? pendingPayment(S.my.billing) : S.pending;
    function tab(key, icon, label, act) {
      var on = key === active;
      var dot = key === 'my' && pp && pp.count ? '<i class="tdot" aria-label="มียอดค้างชำระ ' + pp.count + ' รายการ">' + pp.count + '</i>' : '';
      return '<button type="button" class="tb' + (on ? ' on' : '') + '" data-act="' + (on ? 'top' : act) + '"' + (on ? ' aria-current="page"' : '') + '><span class="pill">' + icon + dot + '</span><span>' + label + '</span></button>';
    }
    return '<nav class="tabbar" aria-label="เมนูหลัก">' + tab('order', BAG_ICON, 'สั่งสินค้า', 'more') + tab('my', RECEIPT_ICON, 'ออเดอร์ของฉัน', 'my') +
      '<a class="tb" href="' + esc(adminChatUrl(OA_ID)) + '"><span class="pill">' + CHAT_ICON + '</span><span>ติดต่อร้าน</span></a></nav>';
  }
  function variantRow(p, o, oi, hasOptImg) {
    var k = qtyKey(p.productId, o), q = S.qty[k] || 0, oimg = (p.optionImages || [])[oi] || '';
    return '<div class="variant' + (q ? ' has' : '') + (oimg ? ' with-img' : '') + '" data-k="' + esc(k) + '" data-oi="' + oi + '"><span class="variant-name">' + (oimg ? '<img class="pimg opt-img" src="' + esc(oimg) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : (hasOptImg ? '<span class="opt-img opt-img-blank" aria-hidden="true"></span>' : '')) + (o ? esc(o) : 'จำนวน') + '</span>' + (priceBounds(p).lo !== priceBounds(p).hi ? '<small class="opt-price col">' + baht(unitPriceThb(p, o) * 100) + '</small>' : '') +
      '<span class="stepper"><button type="button" data-act="dec" data-k="' + esc(k) + '" aria-label="ลด ' + esc(p.name + ' ' + o) + '"' + (q <= 0 ? ' disabled' : '') + '>−</button>' +
      '<output aria-live="off">' + q + '</output>' +
      '<button type="button" data-act="inc" data-k="' + esc(k) + '" aria-label="เพิ่ม ' + esc(p.name + ' ' + o) + '"' + (q >= MAX_QTY ? ' disabled' : '') + '>+</button></span></div>';
  }
  // ยอดค่าสินค้าของสินค้านี้ตามที่เลือกไว้ (รวมทุกตัวเลือก ตามราคาของแต่ละตัวเลือก)
  function productTotalSatang(p) {
    return (p.options.length ? p.options : ['']).reduce(function (n, o) { return n + (S.qty[qtyKey(p.productId, o)] || 0) * unitPriceThb(p, o) * 100; }, 0);
  }
  function productCount(p) {
    return (p.options.length ? p.options : ['']).reduce(function (n, o) { return n + (S.qty[qtyKey(p.productId, o)] || 0); }, 0);
  }
  // สินค้าแนะนำ: รายการที่มีคนสั่งเยอะ (เซิร์ฟเวอร์ส่งจำนวนที่สั่งมาใน orders) แสดงแถวเลื่อนแนวนอนก่อนรายการ Lot
  var POPULAR_MIN = 3, POPULAR_MAX = 10, POPULAR_SHOW = 2;
  function popularHtml() {
    var hot = sortItems(S.products.filter(function (p) { return (p.orders || 0) >= POPULAR_MIN && passCat(p); })
      .sort(function (a, b) { return (b.orders || 0) - (a.orders || 0); }).slice(0, POPULAR_MAX));
    var fresh = sortItems(S.products.filter(function (p) { return isNewP(p) && passCat(p); }).slice(0, POPULAR_MAX));
    if (!hot.length && !fresh.length) return '';
    var tab = S.popTab === 'new' ? 'new' : 'hot';
    if (tab === 'new' && !fresh.length) tab = 'hot';
    if (tab === 'hot' && !hot.length) tab = 'new';
    var list = tab === 'new' ? fresh : hot, shown = S.popAll ? list : list.slice(0, POPULAR_SHOW);
    function tabBtn(k, label, n) { return '<button type="button" class="pop-tab' + (tab === k ? ' on' : '') + '" data-act="pop-tab" data-tab="' + k + '">' + label + '<small>' + n + '</small></button>'; }
    var head = (hot.length && fresh.length) ? '<div class="pop-tabs">' + tabBtn('hot', 'ขายดี', hot.length) + tabBtn('new', 'เปิดใหม่', fresh.length) + '</div>'
      : '<h2 class="pop-h">' + (tab === 'new' ? 'เปิดใหม่' : 'สินค้าแนะนำ<small>คนสั่งเยอะ</small>') + '</h2>';
    return '<section class="pop" aria-label="สินค้าแนะนำ">' + head + '<div class="pgrid">' + shown.map(cardHtml).join('') + '</div>' +
      (list.length > POPULAR_SHOW ? '<button type="button" class="pop-more" data-act="pop-toggle">' + (S.popAll ? 'ย่อ' : 'ดูทั้งหมด (' + list.length + ')') + '</button>' : '') + '</section>';
  }

  function cardHtml(p) {
    var opts = p.options.length ? p.options : [''], n = productCount(p), ctl;
    if (opts.length > 1) {
      ctl = '<span class="pc-btn">' + (n ? n + ' ชิ้น' : 'เลือก') + '</span>';
    } else {
      var k = qtyKey(p.productId, opts[0]), q = S.qty[k] || 0;
      ctl = '<button type="button" class="pc-add" data-act="inc" data-k="' + esc(k) + '" aria-label="เพิ่ม ' + esc(p.name) + '">+</button>' +
        '<span class="stepper pc-step variant' + (q ? ' has' : '') + '" data-k="' + esc(k) + '"><button type="button" data-act="dec" data-k="' + esc(k) + '" aria-label="ลด ' + esc(p.name) + '"' + (q <= 0 ? ' disabled' : '') + '>−</button>' +
        '<output aria-live="off">' + q + '</output><button type="button" data-act="inc" data-k="' + esc(k) + '" aria-label="เพิ่ม ' + esc(p.name) + '"' + (q >= MAX_QTY ? ' disabled' : '') + '>+</button></span>';
    }
    return '<div class="pcard' + (n ? ' has' : '') + '" data-act="open-sheet" data-p="' + esc(p.productId) + '" role="button" tabindex="0" aria-label="ดูรายละเอียด ' + esc(p.name) + '">' +
      '<div class="pc-img">' + (p.imageUrl ? '<img class="pimg" src="' + esc(p.imageUrl) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '') + '</div>' +
      '<div class="pc-name">' + esc(p.name) + '</div>' +
      '<div class="pc-sub">' + (opts.length > 1 ? opts.length + ' ตัวเลือก' : '') + '</div>' +
      '<div class="pc-foot"><span class="pc-price">' + priceLabel(p) + '</span>' + ctl + '</div></div>';
  }
  // รูปหลักหลายรูป: ปัดซ้าย-ขวา + จุดบอกหน้า (รูปเดียวแสดงเหมือนเดิม)
  function shImages(p) {
    var u = p.imageUrls || [];
    if (u.length > 1) {
      return '<div class="sh-strip">' + u.map(function (s) { return '<img class="pimg" src="' + esc(s) + '" alt="' + esc(p.name) + '" referrerpolicy="no-referrer" loading="lazy">'; }).join('') + '</div>' +
        '<div class="sh-dots">' + u.map(function (_, i) { return '<i' + (i === 0 ? ' class="on"' : '') + '></i>'; }).join('') + '</div>';
    }
    return p.imageUrl ? '<img class="pimg" src="' + esc(p.imageUrl) + '" alt="' + esc(p.name) + '" referrerpolicy="no-referrer">' : '';
  }
  document.addEventListener('scroll', function (e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('sh-strip')) return;
    var i = Math.round(t.scrollLeft / Math.max(t.clientWidth, 1)), ds = t.parentNode.querySelectorAll('.sh-dots i');
    Array.prototype.forEach.call(ds, function (d, k) { d.classList.toggle('on', k === i); });
  }, true);
  function sheetHtml(pid) {
    var p = productsById().get(pid);
    if (!p) return '';
    var opts = p.options.length ? p.options : [''], hasOptImg = (p.optionImages || []).some(Boolean);
    return '<div class="sheet-ov" data-act="close-sheet"><div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(p.name) + '" tabindex="-1" data-p="' + esc(pid) + '"><div class="sh-top"><div class="sheet-grip"></div>' +
      '<div class="sh-img"><div class="sh-img-in">' + shImages(p) + '</div><span class="sh-cap" id="sh-cap" hidden></span></div>' +
      '<div class="sh-head"><span class="name">' + esc(p.name) + '</span><span class="price">' + priceLabel(p) + '</span>' + shareBtn('share-menu', 'data-type="p" data-id="' + esc(pid) + '"', 'แชร์สินค้า') + '</div></div>' +
      '<div class="sh-meta">Lot ' + esc(p.preorderCode) + ' · ปิดรับ ' + esc(closeText(p.closeAt)) + closeBadge(p.closeAt) + '</div>' +
      (p.description ? '<details class="pdesc"><summary>รายละเอียดสินค้า</summary><p>' + esc(p.description) + '</p></details>' : '') +
      (opts.length > 1 ? '<p class="sh-hint">แตะตัวเลือกเพื่อดูรูป · เลือกได้หลายตัวเลือกพร้อมกัน</p>' : '') +
      '<div class="variants">' + opts.map(function (o, oi) { return variantRow(p, o, oi, hasOptImg); }).join('') + '</div>' +
      '<div class="sh-total"' + (productTotalSatang(p) > 0 ? '' : ' hidden') + '><span>รวมสินค้านี้</span><strong id="sh-total">' + baht(productTotalSatang(p)) + '</strong></div>' +
      '<button type="button" class="btn primary block" data-act="close-sheet">เสร็จสิ้น</button></div></div>';
  }
  function openSheet(pid) {
    S.sheet = pid;
    var root = document.getElementById('sheet-root');
    if (!root) { root = document.createElement('div'); root.id = 'sheet-root'; document.body.appendChild(root); }
    root.innerHTML = sheetHtml(pid);
    document.body.classList.add('sheet-open');
    var sh = root.querySelector('.sheet');
    if (sh) sh.focus();
  }
  function closeSheet() {
    S.sheet = '';
    var root = document.getElementById('sheet-root');
    if (root) root.innerHTML = '';
    document.body.classList.remove('sheet-open');
  }
  // แตะแถวตัวเลือกในแผ่นรายละเอียด: เปลี่ยนรูปใหญ่เป็นรูปของตัวเลือกนั้น (ไม่มีรูปตัวเลือกก็กลับเป็นรูปหลัก)
  function showOptionImage(row) {
    var sh = row.closest('.sheet'), p = sh && productsById().get(sh.getAttribute('data-p'));
    if (!p) return;
    var oi = Number(row.getAttribute('data-oi')), src = (p.optionImages || [])[oi] || p.imageUrl || '';
    var box = sh.querySelector('.sh-img-in'), strip = box.querySelector('.sh-strip'), img = box.querySelector(strip ? 'img.opt-one' : 'img');
    if (strip) {
      var os = (p.optionImages || [])[oi] || '', dots = box.querySelector('.sh-dots');
      strip.hidden = !!os; if (dots) dots.hidden = !!os;
      if (os) {
        if (!img) { img = document.createElement('img'); img.className = 'pimg opt-one'; img.setAttribute('referrerpolicy', 'no-referrer'); box.appendChild(img); }
        img.style.display = ''; img.alt = p.name; img.src = os;
      } else if (img) img.style.display = 'none';
    } else if (src) {
      if (!img) { img = document.createElement('img'); img.className = 'pimg'; img.setAttribute('referrerpolicy', 'no-referrer'); box.appendChild(img); }
      img.style.display = ''; img.alt = p.name; img.src = src;
    } else if (img) img.style.display = 'none';
    Array.prototype.forEach.call(sh.querySelectorAll('.variant'), function (r) { r.classList.toggle('viewing', r === row); });
    var cap = sh.querySelector('#sh-cap'), name = (p.options || [])[oi] || '';
    cap.textContent = name; cap.hidden = !name || !(p.optionImages || [])[oi];
  }

  var SCREENS = {
    loading: function () {
      var card = '<div class="sk-card"><div class="sk sk-img"></div><div class="sk sk-l1"></div><div class="sk sk-l2"></div></div>';
      return '<div class="sk-wrap" role="status" aria-label="กำลังโหลด"><div class="sk sk-title"></div><div class="sk sk-sub"></div><div class="sk-grid">' + card + card + card + card + card + card + '</div></div>';
    },

    error: function () {
      return '<h1>เปิดหน้านี้ไม่ได้</h1>' + errBanner() +
        '<p class="muted">ปิดหน้าต่างนี้แล้วเปิดลิงก์จาก LINE อีกครั้ง</p>' +
        '<button class="btn primary block" data-act="reload">ลองอีกครั้ง</button>';
    },

    friend: function () {
      return '<h1>เพิ่มเพื่อนร้านก่อนสั่ง</h1>' +
        '<p>ร้านต้องแจ้งยอดและเลขออเดอร์ทางแชท LINE ของร้าน ลูกค้าที่ยังไม่ได้เพิ่มเพื่อนจะไม่ได้รับข้อความ</p>' +
        '<div class="qr-box">' + OA_QR + '<p>สแกน QR ด้วยแอป LINE หรือค้นหา ID <b>' + OA_ID + '</b> แล้วกดเพิ่มเพื่อน</p></div>' +
        '<a class="btn primary block" href="' + OA_URL + '">เพิ่มเพื่อน PRE2PET</a>' +
        '<button class="btn block" data-act="recheck">เพิ่มเพื่อนแล้ว ตรวจอีกครั้ง</button>';
    },

    register: function () {
      var f = S.form, e = S.fieldErrors;
      function field(id, label, input, opt) {
        return '<label for="' + id + '">' + label + (opt ? ' <span class="opt">ไม่บังคับ</span>' : '') + '</label>' + input +
          (e[id] ? '<p class="err" id="' + id + '-err">' + esc(e[id]) + '</p>' : '');
      }
      function attrs(id) { return ' id="' + id + '" name="' + id + '"' + (e[id] ? ' class="invalid" aria-invalid="true" aria-describedby="' + id + '-err"' : ''); }
      return '<h1>ลงทะเบียนผู้รับ</h1>' +
        '<p class="muted">กรอกครั้งเดียว ครั้งต่อไปสั่งได้เลย ร้านใช้ข้อมูลนี้จัดส่งของให้คุณ</p>' + errBanner() +
        (S.friendUnknown ? '<div class="notice">เช็กสถานะเพื่อนไม่ได้ ถ้ายังไม่ได้เพิ่มเพื่อน <a href="' + OA_URL + '">เพิ่มเพื่อน PRE2PET</a> เพื่อรับแจ้งยอด</div>' : '') +
        '<form id="regform" novalidate>' +
        field('recipientName', 'ชื่อผู้รับ', '<input' + attrs('recipientName') + ' autocomplete="name" value="' + esc(f.recipientName) + '">') +
        field('phone', 'เบอร์โทร', '<input' + attrs('phone') + ' type="tel" inputmode="tel" autocomplete="tel" value="' + esc(f.phone) + '">') +
        field('address', 'ที่อยู่จัดส่ง', '<textarea' + attrs('address') + ' placeholder="บ้านเลขที่ ถนน แขวง/ตำบล เขต/อำเภอ จังหวัด รหัสไปรษณีย์" autocomplete="street-address">' + esc(f.address) + '</textarea>') +
        field('oldCode', 'รหัสสมาชิกเดิม', '<input' + attrs('oldCode') + ' placeholder="P2P-N00000" value="' + esc(f.oldCode) + '">' + '<p class="small muted">ถ้าเคยสั่งกับร้านมาก่อน ใส่รหัสเดิมได้</p>', true) +
        '<button class="btn primary block" type="submit"' + (S.busy ? ' disabled' : '') + '>' + (S.busy ? 'กำลังบันทึก…' : 'บันทึกและเริ่มสั่ง') + '</button>' +
        '</form>';
    },

    order: function () {
      if (S.products.length === 0) {
        return payBanner() + '<h1>ยังไม่มี Lot ที่เปิดรับ</h1><p class="muted">เมื่อร้านเปิด Lot ใหม่ รายการจะขึ้นที่หน้านี้</p>' +
          '<button class="btn block" data-act="refresh">รีเฟรชรายการ</button>' +
          myOrdersBtn();
      }
      var groups = [];
      S.products.forEach(function (p) {
        var g = groups.filter(function (x) { return x.code === p.preorderCode; })[0];
        if (!g) { g = { code: p.preorderCode, closeAt: p.closeAt, items: [] }; groups.push(g); }
        g.items.push(p);
      });
      var html = payBanner() + '<div class="titlerow titlerow-order"><h1>สั่งพรีออเดอร์</h1>' + catButton() + sortButton() + '</div>' +
        (S.notice ? '<p class="notice" role="status">' + esc(S.notice) + '</p>' : '') +
        '<p class="price-note" role="note">ยอดที่แสดงเป็น <b>ค่าสินค้าเท่านั้น</b> <span style="white-space:nowrap">ยังไม่รวมค่าส่ง</span><span style="white-space:nowrap">และค่านำเข้า</span></p>' + errBanner();
      html += popularHtml();
      // เรียงตามเวลาปิดรับ (ปิดก่อนขึ้นก่อน) ถ้าปิดพร้อมกันเรียงตามรหัสพรี
      groups.sort(function (a, b) {
        var d = new Date(a.closeAt).getTime() - new Date(b.closeAt).getTime();
        return d || String(a.code).localeCompare(String(b.code), 'th', { numeric: true });
      });
      groups.forEach(function (g) {
        var items = sortItems(g.items.filter(passCat));
        if (!items.length) return; // เลือกหมวดแล้ว Lot ที่ไม่มีสินค้าหมวดนั้นซ่อนไป
        html += '<details class="group" data-code="' + esc(g.code) + '"' + (S.open[g.code] ? ' open' : '') + '><summary><span class="g-title">Lot ' + esc(g.code) + lotShareIcon(g.code) + '</span>' +
          '<span class="g-meta">ปิดรับ ' + esc(closeText(g.closeAt)) + (S.catAll ? ' · ' + items.length + ' รายการ' : '') + '</span>' + closeBadge(g.closeAt) + '<span class="g-cnt" data-cnt="' + esc(g.code) + '"></span></summary><div class="pgrid">';
        items.forEach(function (p) { html += cardHtml(p); });
        html += '</div></details>';
      });
      html +=
        '<div class="bar"><div class="bar-in"><div><div class="label">ค่าสินค้าเท่านั้น (ยังไม่รวมค่าส่งและค่านำเข้า)</div><strong id="total">฿0</strong></div>' +
        '<button class="btn primary" id="submit" data-act="submit" disabled>ส่งออเดอร์</button></div></div>';
      return html;
    },

    done: function () {
      var r = S.receipt;
      var rows = r.lines.map(function (l) {
        return '<div class="row"><span>' + esc(l.name) + (l.option ? ' (' + esc(l.option) + ')' : '') + ' × ' + l.qty + '</span><span>' + baht(l.lineSatang) + '</span></div>';
      }).join('');
      return '<h1>' + (r.replay ? 'ออเดอร์นี้ถูกบันทึกไว้แล้ว' : 'บันทึกออเดอร์แล้ว') + '</h1>' +
        '<p class="muted">ร้านจะแจ้งยอดรวมค่าส่งทางแชท LINE ของร้านเมื่อถึงรอบ</p>' +
        '<article class="ticket" aria-label="สรุปออเดอร์"><div class="small muted">รหัสสมาชิกของคุณ</div><div class="ticket-code">' + esc(S.memberCode) + '</div>' +
        '<dl>' + rows + '<div class="row total"><span>ค่าสินค้า</span><span>' + baht(r.totalSatang) + '</span></div></dl></article>' +
        '<button class="btn primary block" data-act="more">สั่งเพิ่ม</button>' +
        myOrdersBtn();
    },

    my: function () {
      var d = S.my;
      var html = '<h1 class="sr-only">ออเดอร์ของฉัน</h1>' + errBanner();
      if (!d) return html + (S.myFail ? '<button type="button" class="btn primary block" data-act="my-retry">ลองใหม่</button>' + adminBtn() : SCREENS.loading()); // โหลดพลาด: ห้ามแสดงว่า "ยังไม่มีออเดอร์"
      if (!d.orders.length) return html + '' + emptyBlock('ยังไม่มีออเดอร์', '', 'all') + '<button class="btn primary block" data-act="more">เริ่มสั่งของ</button>';
      var merged = mergeOrderLines(d.orders);
      var counts = tabCounts(merged, d.billing);
      if (!S.myTab) S.myTab = (counts.pay > 0 || counts.verify > 0) ? 'pay' : counts.new > 0 ? 'new' : counts.ship > 0 ? 'ship' : counts.inbound > 0 ? 'inbound' : 'all';
      var labelOf = {}; ORDER_TABS.forEach(function (t) { labelOf[t.key] = t.label; });
      var dueSatang = 0;
      d.billing.forEach(function (b) { [b.round1, b.round2].forEach(function (r) { if (r && !r.paid && !r.slipAt) dueSatang += r.totalSatang; }); });
      openBoxes(d).forEach(function (b) { if (!b.slipAt) dueSatang += b.totalSatang; });
      var ICONS = {
        pay: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 9h20a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9zm0 0 16-5v5M21 19h6v-4h-6a2 2 0 0 0 0 4z"/></svg>',
        new: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 5h14a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm3 7h8M12 17h8M12 22h5"/></svg>',
        ship: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 11 16 5l12 6v12l-12 6-12-6V11zm0 0 12 6m0 12V17m12-6-12 6M10 8l12 6"/></svg>',
        inbound: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 7h16v15H3zM19 12h6l4 5v5h-10zM9 25a2.5 2.5 0 1 0 0-.01zM24 25a2.5 2.5 0 1 0 0-.01z"/></svg>',
      };
      function tile(k, big) {
        return '<button type="button" role="tab" class="tile' + (big ? ' tile-pay' : '') + (S.myTab === k ? ' active' : '') + '" aria-selected="' + (S.myTab === k) + '" data-act="tab" data-tab="' + k + '">' +
          '<span class="tile-ico">' + ICONS[k] + (counts[k] ? '<span class="tile-n">' + counts[k] + '</span>' : '') + '</span>' +
          '<span class="tile-txt"><span class="tile-label">' + esc(labelOf[k]) + '</span>' + (big && dueSatang > 0 ? '<span class="tile-sub">ต้องโอน <b>' + baht(dueSatang) + '</b></span>' : '') + '</span></button>';
      }
      var refundPending = typeof pendingRefundCount === 'function' ? pendingRefundCount(merged, d.billing) : 0;
      // "การซื้อของฉัน": แบนเนอร์ที่ต้องชำระ (ขึ้นเมื่อมียอดค้าง/สลิปรอตรวจ) + ปุ่มกล่อง 3 ใบ; ดูเพิ่มเติม = ทั้งหมด/สำเร็จ/คืนเงิน/ยกเลิก
      var dueIso = '';
      d.billing.forEach(function (b) { [b.round1, b.round2].forEach(function (r) { if (r && !r.paid && !r.slipAt && r.dueAt && (!dueIso || r.dueAt < dueIso)) dueIso = r.dueAt; }); });
      openBoxes(d).forEach(function (b) { if (b.dueAt && (!dueIso || b.dueAt < dueIso)) dueIso = b.dueAt; });
      var moreOpen = S.myMore || ['all', 'done', 'refund', 'cancel'].indexOf(S.myTab) >= 0;
      var payShown = counts.pay > 0 || counts.verify > 0;
      function bbTile(k) {
        return '<button type="button" role="tab" class="bb-tile' + (S.myTab === k ? ' active' : '') + '" aria-selected="' + (S.myTab === k) + '" data-act="tab" data-tab="' + k + '">' + (counts[k] ? '<span class="bb-n">' + counts[k] + '</span>' : '') + ICONS[k] + '<span>' + esc(labelOf[k]) + '</span></button>';
      }
      html += '<section class="buyblock" aria-label="การซื้อของฉัน"><div class="bb-head"><h2>การซื้อของฉัน</h2><button type="button" class="bb-more" data-act="more-tabs" aria-expanded="' + moreOpen + '">' + (moreOpen ? 'ย่อ' : 'ดูเพิ่มเติม') + ' <span aria-hidden="true">' + (moreOpen ? '‹' : '›') + '</span></button></div>' +
        (payShown ? '<button type="button" role="tab" class="bb-pay' + (S.myTab === 'pay' ? ' active' : '') + '" aria-selected="' + (S.myTab === 'pay') + '" data-act="tab" data-tab="pay"><span class="bb-pay-ic">' + ICONS.pay + '</span><span class="bb-pay-txt"><b>' + (dueSatang > 0 ? 'ที่ต้องชำระ' : 'รอตรวจสลิป') + '</b><small>' + (dueSatang > 0 ? '<strong>' + baht(dueSatang) + '</strong>' + (dueIso ? ' · ' + (new Date(dueIso).getTime() < Date.now() ? (allOverdue(d) ? 'เลยกำหนด' : 'มีเลยกำหนด') : 'ภายใน ' + esc(dueText(dueIso).replace(/ \d{1,2}:\d{2} น\.$/, ''))) : '') : 'แนบสลิปแล้ว') + '</small></span><span class="bb-chev" aria-hidden="true">›</span></button>' : '') +
        '<div class="bb-tiles" role="tablist">' + bbTile('new') + bbTile('ship') + bbTile('inbound') + '</div>' +
        (moreOpen ? '<div class="bb-chips" role="tablist">' + ['all', 'done', 'refund', 'cancel'].map(function (k) {
          var n = k === 'refund' ? refundPending : 0;
          return '<button type="button" role="tab" class="bb-chip' + (S.myTab === k ? ' active' : '') + '" aria-selected="' + (S.myTab === k) + '" data-act="tab" data-tab="' + k + '">' + esc(labelOf[k]) + (n ? '<span class="bb-chip-n">' + n + '</span>' : '') + '</button>';
        }).join('') + '</div>' : '') + '</section>';
      var shown = filterMyOrders(merged, d.billing, S.myTab);
      var STAGE_ORDER = ['pay', 'verify', 'new', 'ship', 'inbound', 'done', 'refund', 'cancel'];
      var payState = paymentStateByPreorder(d.billing);
      function stageOf(o) {
        var live = o.status !== 'ยกเลิก' && o.status !== 'คืนเงิน';
        if (live && (o.boxState === 'pay' || o.boxState === 'verify')) return o.boxState;
        return (live && payState[o.preorderCode]) || lineTab(o, d.billing);
      }
      // ป้ายสถานะบนหัวการ์ด Lot (แท็บทั้งหมด): เรียง "ต้องทำ" ก่อน จบแล้วท้ายสุด แสดงไม่แสดงจำนวน
      function stageTags(list, code) {
        var bt = boxLotTag(code);
        if (bt) return '<span class="g-tags"><span class="stage s-' + bt.key + '">' + esc(bt.label) + '</span></span>';
        var n = {};
        list.forEach(function (o) { n[stageOf(o)] = true; });
        var seenLab = {};
        var keys = STAGE_ORDER.filter(function (k) { // สองขั้นที่ได้ข้อความเดียวกัน แสดงป้ายเดียว
          if (!n[k]) return false;
          var l = stageTagLabel(k, labelOf[k], d.billing, code);
          if (seenLab[l]) return false;
          seenLab[l] = true;
          return true;
        });
        var open = !!(S.tagsOpen && S.tagsOpen[code]);
        var shownKeys = keys.length > 2 && !open ? keys.slice(0, 1) : keys;
        var chips = shownKeys.map(function (k) { var tl2 = stageTagLabel(k, labelOf[k], d.billing, code); return '<span class="stage s-' + k + (tl2 !== labelOf[k] ? ' r2' : '') + '">' + esc(tl2) + '</span>'; }).join('');
        if (keys.length > 2) chips += '<button type="button" class="stage s-more" data-act="tags" data-code="' + esc(code) + '" aria-expanded="' + open + '" aria-label="' + (open ? 'ย่อสถานะ' : 'ดูสถานะทั้งหมด') + '">' + (open ? 'ย่อ' : '+' + (keys.length - 1)) + '</button>';
        return '<span class="g-tags' + (open && keys.length > 2 ? ' is-open' : '') + '">' + chips + '</span>';
      }
      function renderGroups(list) {
        var html = '';
        var codes = newestFirstCodes(list);
        var shown = list;
      codes.forEach(function (code) {
        var mine = shown.filter(function (o) { return o.preorderCode === code; });
        if (['all', 'pay', 'new', 'ship', 'inbound', 'done'].indexOf(S.myTab) >= 0 && lotHasBox(lotMine(code))) mine = lotMine(code).filter(isLive);
        var live = mine.filter(function (o) { return o.status !== 'ยกเลิก'; });
        var dead = mine.filter(function (o) { return o.status === 'ยกเลิก'; });
        var pieces = (live.length ? live : mine).reduce(function (n, o) { return n + o.qty; }, 0);
        // ยอดรวมค่าสินค้าของ Lot นี้ (ไม่นับที่ยกเลิก/คืนเงิน; ยังไม่รวมค่าส่ง)
        var lotSatang = live.filter(function (o) { return o.status !== 'คืนเงิน' && o.priceThb != null; }).reduce(function (n, o) { return n + o.priceThb * o.qty * 100; }, 0);
        var goodsSatang = lotSatang;
        var b1 = (d.billing || []).filter(function (x) { return x.preorderCode === code; })[0];
        if (b1 && b1.round1 && b1.round1.totalSatang > 0 && live.some(function (o) { return o.status !== 'คืนเงิน'; })) lotSatang = b1.round1.totalSatang; // ยอดรอบ 1 = ค่าสินค้า + ค่าส่งจีน
        var lotClose = (mine.filter(function (o) { return o.closeAt; })[0] || {}).closeAt || '';
        html += '<details class="group" data-scope="my" data-code="' + esc(code) + '"' + ' open' + '><summary><span class="g-title">Lot ' + esc(code) + '</span><span class="g-meta">' + (pieces + ' ชิ้น' + (S.myTab === 'pay' && b1 && b1.orderNo ? ' · ออเดอร์ ' + esc(b1.orderNo) : lotSatang > 0 ? ' · ยอดรวม ' + baht(lotSatang) : '')) + '</span>' + (['all', 'pay', 'new', 'ship', 'inbound'].indexOf(S.myTab) >= 0 ? stageTags(mine, code) : '') + '</summary>' + (['all', 'ship', 'inbound', 'done'].indexOf(S.myTab) >= 0 && !lotHasBox(lotMine(code)) ? lotTimeline(live, lotPaid(d.billing, code)) : '');
        var b = d.billing.filter(function (x) { return x.preorderCode === code; })[0];
        if (b && live.length && (S.myTab === 'all' || (S.myTab === 'pay' && paymentStateByPreorder(d.billing)[code]))) html += billHtml(d, code, live, goodsSatang, S.myTab === 'pay', false);
        var refLines = mine.filter(function (o) { return o.status === 'คืนเงิน'; });
        if (b && b.refund && refLines.length && (S.myTab === 'refund' || S.myTab === 'all')) {
          var refSum = refLines.reduce(function (n, o) { return n + (o.priceThb || 0) * o.qty * 100; }, 0);
          var refAmt = b.refund.amountSatang != null ? b.refund.amountSatang : refSum;
          html += '<div class="refundbox' + (b.refund.paid ? ' done' : '') + '"><div class="ref-order"><span>เลขออเดอร์</span><strong>' + esc(b.orderNo) + '</strong></div><div class="ref-top"><div><div class="ref-label">ยอดที่ร้านคืนให้</div><div class="ref-amt">' + baht(refAmt) + '</div></div>' +
            '<span class="badge ' + (b.refund.paid ? 'ok' : 'warn') + '">' + (b.refund.paid ? 'คืนเงินแล้ว' : 'รอร้านโอนคืน') + '</span></div>' +
            (b.refund.paid ? (b.refund.at ? '<div class="ref-note">คืนเงินเมื่อ ' + esc(closeText(b.refund.at)) + '</div>' : '') : '<div class="ref-note">ร้านค้าจะคืนเงินเข้าบัญชีที่แจ้งไว้ โดยวันที่คืนเงินจะแสดงที่นี่เมื่อดำเนินการแล้ว</div>') + '</div>';
        }
        // รูปของตัวเลือก (ไม่มีรูปตัวเลือกใช้รูปสินค้าหลักแทน)
        function optThumb(o) { var u = o.optionImageUrl || o.imageUrl; return u ? '<img class="pimg my-pimg othumb" src="' + esc(u) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<span class="my-pimg othumb ph"></span>'; }
        function thumb(o) { var u = o.imageUrl; return u ? '<img class="pimg my-pimg" src="' + esc(u) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : ''; }
        // การ์ด Lot เป็นภาพรวม: บรรทัดสรุปสินค้า แตะแล้วไปหน้ารายละเอียด (รายการเต็มและปุ่มแก้ไข/ลบอยู่ที่หน้ารายละเอียด)
        var sumRows = live.length ? live : mine, prodNames = [], seenP = {};
        sumRows.forEach(function (o) { if (!seenP[o.productId]) { seenP[o.productId] = 1; prodNames.push(o); } });
        var sumText = 'ดูรายละเอียด · ' + prodNames.length + ' รายการ';
        var lotBoxes = (d.boxes || []).filter(function (bx) { return lotMine(code).some(function (o) { return o.boxNo === bx.boxNo; }); });
        var sentPieces = lotMine(code).filter(isLive).reduce(function (n, o) { return n + (lotBoxes.some(function (bx) { return bx.tracking && bx.boxNo === o.boxNo; }) ? o.qty : 0); }, 0);
        if (!sentPieces) html += arrivalBar(lotMine(code), lotHasBox(lotMine(code)));
        // 4: จ่ายแล้วแต่ยังไม่ส่ง ต้องบอกบนการ์ดด้วย
        var paidPieces = lotMine(code).filter(isLive).reduce(function (n, o) { return n + (lotBoxes.some(function (bx) { return bx.paid && !bx.tracking && bx.boxNo === o.boxNo; }) ? o.qty : 0); }, 0);
        if (paidPieces) html += '<p class="dv-sent">ชำระแล้ว รอร้านจัดส่ง ' + paidPieces + ' ชิ้น</p>';
        if (sentPieces) html += '<p class="dv-sent">ส่งแล้ว ' + sentPieces + ' ชิ้น · ดูเลขพัสดุในรายละเอียด</p>';
        var payHtml = payButtons(lotBoxes);
        if (payHtml) html += '<div class="dv-pay">' + payHtml + '</div>';
        html += '<button type="button" class="sumline' + (live.length ? '' : ' is-ended') + '" data-act="open-detail" data-code="' + esc(code) + '"><span>' + esc(sumText) + '</span><span class="chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button>';
        html += '</details>';
      });
        return html;
      }
      var emptyMsg = { pay: 'ไม่มียอดที่ต้องชำระ', verify: 'ไม่มีสลิปที่รอตรวจสอบ', 'new': 'ไม่มีออเดอร์ที่รอแจ้งยอด', ship: 'ยังไม่มีสินค้าที่อยู่ระหว่างสั่ง', inbound: 'ยังไม่มีพัสดุที่กำลังส่งถึงคุณ', done: 'ยังไม่มีออเดอร์ที่สำเร็จ', refund: 'ไม่มีรายการคืนเงิน', cancel: 'ไม่มีรายการที่ยกเลิก', all: 'ยังไม่มีออเดอร์' };
      var emptySub = { pay: 'เมื่อร้านแจ้งยอดโอนรอบ 1 หรือรอบ 2 ยอดจะขึ้นที่นี่ พร้อมปุ่มแนบสลิป', verify: 'สลิปที่แนบแล้วและรอร้านตรวจ จะขึ้นที่นี่', 'new': 'ออเดอร์ที่ร้านยังไม่แจ้งยอด จะขึ้นที่นี่', ship: 'เมื่อชำระยอดแล้ว ร้านจะสั่งของจากจีนให้ ความคืบหน้าจะแสดงที่นี่', inbound: 'เมื่อของออกจากจีนและกำลังเดินทางมาไทย จะขึ้นที่นี่', done: 'ออเดอร์ที่ได้รับของครบแล้ว จะย้ายมาอยู่ที่นี่', refund: 'ถ้ามีสินค้าที่ร้านจีนไม่ส่ง ยอดคืนจะแสดงที่นี่', cancel: 'รายการที่ถูกยกเลิกจะแสดงที่นี่', all: 'กดปุ่มด้านล่างเพื่อเริ่มสั่งได้เลย' };
      function emptyHtml(k, title) { return emptyBlock(title || emptyMsg[k] || 'ไม่มีรายการในหัวข้อนี้', '', k); } // ตาม Design ที่เจ้าของร้านแก้: ไอคอน + หัวข้อ ไม่มีบรรทัดอธิบาย
      var empty = emptyHtml(S.myTab);
      // แท็บที่แบ่งหัวข้อย่อยเอง (รอแจ้งยอด/ที่ต้องจัดส่ง) ไม่ต้องมีหัวข้อซ้อนกันสองชั้น
      // (ไม่มีหัวข้อซ้ำกับชิปที่เลือก: ตาม Design)
      if (S.myTab === 'pay') {
        // รอตรวจสอบ (แนบสลิปแล้ว) วางต่อจากที่ต้องชำระในหน้าเดียวกัน ไม่รวมในตัวเลขของที่ต้องชำระ
        var waiting = filterMyOrders(merged, d.billing, 'verify');
        html += shown.length ? renderGroups(shown) : (waiting.length ? '' : empty); // มีแต่รอตรวจสอบ: ไม่แสดงหน้าว่างเต็มจอ เพื่อไม่ให้ดูเหมือนรายการหาย
        if (waiting.length) html += '<h2 class="tab-title"><span class="tab-dot wait"></span>รอตรวจสอบ</h2><p class="small muted sec-note">แนบสลิปแล้ว รอร้านตรวจสอบยอด</p>' + renderGroups(waiting);
      } else if (S.myTab === 'new' && shown.length) {
        var secCount = (shown.some(function (o) { return o.status !== 'ถึงไทย'; }) ? 1 : 0) + (shown.some(function (o) { return o.status === 'ถึงไทย'; }) ? 1 : 0);
        // รอแจ้งยอด แยกเป็นรอบ 1 (สั่งแล้ว รอร้านแจ้งยอดสินค้า+ส่งจีน) และรอบ 2 (ของถึงไทยแล้ว รอร้านแจ้งค่านำเข้า+ส่งไทย)
        [['round1', 'รอแจ้งยอดรอบ 1', 'รับออเดอร์แล้ว ร้านจะแจ้งยอดค่าสินค้า + ส่งในจีนทางแชท LINE เมื่อปิดพรี', function (o) { return o.status !== 'ถึงไทย'; }],
         ['round2', 'รอแจ้งยอดรอบ 2', 'ของถึงไทยแล้ว ร้านจะแจ้งยอดค่านำเข้า + ส่งในไทยทางแชท LINE', function (o) { return o.status === 'ถึงไทย'; }]].forEach(function (g) {
          var part = shown.filter(g[3]);
          if (part.length) html += secHead(g[1], 'wait', g[2], secCount) + renderGroups(part);
        });
      } else {
        html += shown.length ? renderGroups(shown) : empty;
      }
      return html + delDialog(); // ปุ่ม สั่งของ/ติดต่อร้าน อยู่ที่แถบล่างอยู่แล้ว
    },

    // หน้า "รายละเอียดออเดอร์" ของ Lot หนึ่ง (แตะหัวการ์ด Lot ในหน้าออเดอร์ของฉัน)
    box: function () {
      var d = S.my;
      if (!d) return SCREENS.loading();
      if (String(S.boxNo).indexOf('R1:') === 0) return errBanner() + round1Card(d, S.boxNo.slice(3)) + '<button class="btn block" data-act="detail-back">กลับ</button>';
      var nos = String(S.boxNo).split(',');
      if (nos.length > 1) {
        var group = (d.boxes || []).filter(function (x) { return nos.indexOf(x.boxNo) >= 0; });
        var unpaid = group.filter(function (x) { return !x.paid && !x.tracking; });
        return errBanner() + (unpaid.length ? groupBoxCard(d, unpaid) : group.some(function (x) { return x.tracking; }) ? group.map(trackRows).join('') : '<p class="muted center">ชำระแล้ว รอร้านจัดส่ง</p>') + '<button class="btn block" data-act="detail-back">กลับ</button>';
      }
      var b = (d.boxes || []).filter(function (x) { return x.boxNo === S.boxNo; })[0];
      var card = !b ? '<p class="muted center">ไม่พบกล่องนี้</p>' : b.tracking ? trackRows(b) : b.paid ? '<p class="muted center">ชำระแล้ว รอร้านจัดส่ง</p>' : boxCard(d, b);
      return errBanner() + card + '<button class="btn block" data-act="detail-back">กลับ</button>';
    },
    detail: function () {
      var d = S.my, code = S.detailCode;
      if (!d) return SCREENS.loading();
      var mine = lotMine(code), live = mine.filter(isLive), ended = !live.length;
      if (!mine.length) return '<p class="muted center">ไม่พบรายการของ Lot นี้</p><button class="btn block" data-act="detail-back">กลับ</button>';
      var deadTab = S.detailTab === 'cancel' ? 'ยกเลิก' : S.detailTab === 'refund' ? 'คืนเงิน' : '';
      if (deadTab && mine.some(function (o) { return o.status === deadTab; })) { live = mine.filter(function (o) { return o.status === deadTab; }); ended = true; } // เปิดจากแท็บยกเลิก/คืนเงิน: แสดงเฉพาะรายการที่ยกเลิก/คืนเงิน
      else { deadTab = ''; if (ended) live = mine; } // Lot ที่ยกเลิก/คืนเงินทั้งหมด: ยังแสดงรายการ (ขีดฆ่า) แต่ไม่นับยอด
      var pieces = 0, total = 0, prods = {};
      live.forEach(function (o) { pieces += o.qty; prods[o.productId] = 1; if (o.priceThb != null && (!ended || deadTab)) total += o.priceThb * o.qty * 100; });
      var goodsTotal = total;
      var bd = (d.billing || []).filter(function (x) { return x.preorderCode === code; })[0];
      if (!ended && !deadTab && bd && bd.round1 && bd.round1.totalSatang > 0) total = bd.round1.totalSatang; // รวมค่าส่งจีน
      var me = d.customer;
      // Lot ที่มีทั้งรายการปกติและที่ยกเลิก/คืนเงิน: แสดงรายการที่ยกเลิก/คืนเงินแยกต่อท้าย (ขีดฆ่า ไม่มีปุ่ม) ให้ตรงกับป้ายที่หัวการ์ด
      function deadRow(o) {
        var oi = o.optionImageUrl || o.imageUrl, img = oi ? '<img class="pimg my-pimg" src="' + esc(oi) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '';
        return '<div class="drow is-ended">' + img + '<div class="dbody">' + (o.option ? '<div class="dsmall">' + esc(o.productName) + '</div><div class="dname dopt">' + esc(o.option) + '</div>' : '<div class="dname">' + esc(o.productName) + '</div>') +
          '<div class="dunit">' + (o.priceThb != null ? baht(o.priceThb * 100) + ' × ' + o.qty : '× ' + o.qty) + '</div></div><div class="dprice">' + (o.priceThb != null ? baht(o.priceThb * o.qty * 100) : '') + '</div></div>';
      }
      var deadSecs = '';
      if (!ended && !deadTab) {
        [['ยกเลิก', 'รายการที่ยกเลิก'], ['คืนเงิน', 'รายการที่คืนเงิน']].forEach(function (g) {
          var ls = mine.filter(function (o) { return o.status === g[0]; });
          if (ls.length) deadSecs += '<section class="dcard"><h2 class="dtitle">' + g[1] + ' (' + ls.length + ' รายการ)</h2>' + ls.map(deadRow).join('') + '</section>';
        });
      }
      var refundCard = '', refLines = mine.filter(function (o) { return o.status === 'คืนเงิน'; });
      if (bd && bd.refund && refLines.length && deadTab !== 'ยกเลิก') { // มีเงินรอคืน/คืนแล้ว ต้องเห็นในหน้ารายละเอียดด้วย
        var refAmt = bd.refund.amountSatang != null ? bd.refund.amountSatang : refLines.reduce(function (n, o) { return n + (o.priceThb || 0) * o.qty * 100; }, 0);
        refundCard = '<div class="refundbox' + (bd.refund.paid ? ' done' : '') + '"><div class="ref-top"><div><div class="ref-label">ยอดที่ร้านคืนให้</div><div class="ref-amt">' + baht(refAmt) + '</div></div><span class="badge ' + (bd.refund.paid ? 'ok' : 'warn') + '">' + (bd.refund.paid ? 'คืนเงินแล้ว' : 'รอร้านโอนคืน') + '</span></div>' +
          (bd.refund.paid && bd.refund.at ? '<div class="ref-note">คืนเงินเมื่อ ' + esc(closeText(bd.refund.at)) + '</div>' : '') + '</div>';
      }
      var part = arrival(mine).partial;
      var rows = live.map(function (o) {
        var oi = o.optionImageUrl || o.imageUrl, img = oi ? '<img class="pimg my-pimg" src="' + esc(oi) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '';
        return '<div class="drow' + (ended ? ' is-ended' : '') + '">' + img + '<div class="dbody">' + (o.option ? '<div class="dsmall">' + esc(o.productName) + '</div><div class="dname dopt">' + esc(o.option) + '</div>' : '<div class="dname">' + esc(o.productName) + '</div>') +
          '<div class="dunit">' + (o.priceThb != null ? baht(o.priceThb * 100) + ' × ' + o.qty : '× ' + o.qty) + '</div>' + (ended ? '' : itemTag(o, part)) + '</div>' +
          '<div class="dprice">' + (o.priceThb != null ? baht(o.priceThb * o.qty * 100) : '') + '</div>' +
          (!ended && o.canCancel ? '<div class="dact">' + (o.qty > 1 ? '<button type="button" class="ibtn edit" data-act="edit-open" data-code="' + esc(code) + '" aria-label="แก้จำนวน">' + EDIT_ICON + '</button>' : '<button type="button" class="ibtn edit" disabled aria-label="แก้จำนวนไม่ได้ (สั่งชิ้นเดียว)">' + EDIT_ICON + '</button>') +
            '<button type="button" class="ibtn del" data-act="cancel-ask" data-k="' + esc(qtyKey(o.productId, o.option)) + '" data-code="' + esc(code) + '" data-label="' + esc(o.option || o.productName) + '" aria-label="ลบรายการนี้">' + TRASH_ICON + '</button></div>' : '') + '</div>';
      }).join('');
      // รอบที่ยังไม่จ่ายและยังไม่แนบสลิป: การ์ดเดียว (ยอด + กำหนดโอน + บัญชี) และปุ่มแนบสลิปติดล่าง ตาม Design หน้า 38
      var primary = null, primaryHtml = '', payBar = '';
      if (!ended && !deadTab && bd) {
        [[2, bd.round2]].some(function (x) { if (x[1] && !x[1].paid && !x[1].slipAt) { primary = { n: x[0], r: x[1] }; return true; } return false; });
        if (primary) {
          var pr = primary.r, psk = code + '|' + primary.n, pbusy = S.slipBusy === psk;
          var pUrgent = pr.dueAt && new Date(pr.dueAt).getTime() - Date.now() < 24 * 3600 * 1000;
          primaryHtml = '<div class="dpaycard"><div class="dp-top"><div class="dp-row"><span>ยอดโอนรอบ ' + primary.n + '</span>' + (pr.dueAt ? '<span class="pay-due' + (pUrgent ? ' urgent' : '') + '">' + duePrefix(pr.dueAt) + esc(dueText(pr.dueAt)) + '</span>' : '') + '</div><div class="dp-amt">' + baht(pr.totalSatang) + '</div></div>' + payInfoBox(d.paymentInfo) + '</div>' +
            (S.slipErr[psk] && !pbusy ? '<div class="slip-fail" role="alert"><strong>⚠ แนบสลิปไม่สำเร็จ</strong><span>' + esc(S.slipErr[psk]) + '</span></div>' : '');
          payBar = '<div class="bar dpay-bar"><label class="btn slip-btn' + (pbusy ? ' is-busy' : '') + '">' + (pbusy ? '<span class="spin"></span>กำลังส่งสลิป…' : 'แนบสลิป · ' + baht(pr.totalSatang)) + '<input type="file" accept="image/*" class="slip-input" data-slip="' + esc(psk) + '"' + (pbusy ? ' disabled' : '') + '></label></div>';
        }
      }
      var splitHtml = !ended && !deadTab && bd && bd.round1 && goodsTotal > 0 && bd.round1.totalSatang > goodsTotal ? '<div class="pay-split dsplit"><div><span>ค่าสินค้า (' + live.length + ' รายการ)</span><b>' + baht(goodsTotal) + '</b></div><div><span>ค่าส่งในจีน</span><b>' + baht(bd.round1.totalSatang - goodsTotal) + '</b></div></div>' : '';
      var boxed = !deadTab && lotHasBox(live);
      // จ่ายรอบ 1 แล้วและมียอดรอบ 2: พับรอบ 1 ไว้ ให้เหลือยอดที่ต้องจัดการยอดเดียว
      var r1Fold = !!(boxed && !ended && bd && bd.round1 && bd.round1.paid && boxPayCard(d, live));
      var r1Open = !r1Fold || !!(S.r1Open && S.r1Open[code]);
      // แถบสถานะ 4 ขั้นอยู่บนสุดทุก Lot (Lot ที่มีกล่อง: แถบจำนวนชิ้นที่ถึงอยู่ในการจัดส่งแล้ว)
      return refundCard + (boxed ? '' : arrivalBar(mine)) + (function () { var t = lotTimeline(live, lotPaid(d.billing, code)); return t ? '<section class="dcard dtl">' + t + '</section>' : ''; })() +
        (function () {
          if (ended) return '';
          var pb = billHtml(d, code, live, goodsTotal, true, true, primary ? primary.n : 0);
          return (primaryHtml || pb) ? '<section class="dpay">' + primaryHtml + pb + '</section>' : '';
        })() +
        '<section class="dcard' + (r1Fold ? ' r1fold' : '') + '">' + (!ended && !deadTab && bd && bd.round1 ? round1Head(bd.round1) : '<h2 class="dtitle">' + (deadTab === 'ยกเลิก' ? 'รายการที่ยกเลิก' : deadTab ? 'รายการที่คืนเงิน' : 'รายการสินค้า') + ' (' + live.length + ' รายการ)</h2>') + (r1Fold ? round1FoldBar(bd.round1, code, live.length, r1Open) : '') +
        (r1Open ? rows +
        splitHtml + '<div class="lotfoot"><span>รวม ' + live.length + ' รายการ (' + pieces + ' ชิ้น)</span><span class="lf-r">' + (deadTab === 'ยกเลิก' ? 'ยอดที่ยกเลิก' : deadTab ? 'ยอดที่คืนเงิน' : 'ยอดรวม') + ' <strong>' + baht(total) + '</strong></span></div>' + (!ended && !deadTab && bd && bd.round1 ? round1Button(bd.round1, code) : '') : '') + '</section>' +
        (boxed ? boxPayCard(d, live) : '') +
        deadSecs +
        (me && (me.recipientName || me.phone || me.address) ? '<section class="dcard"><h2 class="dtitle">ข้อมูลจัดส่ง</h2>' +
          '<div class="dgrid">' + (me.recipientName ? '<span class="sub">ผู้รับ</span><span>' + esc(me.recipientName) + '</span>' : '') + (me.phone ? '<span class="sub">เบอร์โทร</span><span>' + esc(me.phone) + '</span>' : '') + (me.address ? '<span class="sub">ที่อยู่</span><span>' + esc(me.address) + '</span>' : '') + '</div>' +
          '<p class="small muted">ต้องการแก้ไขข้อมูลจัดส่ง แจ้งแอดมินทางแชท</p></section>' : '') +
        (boxed ? deliverySection(d, live) : '') + // กล่อง "การจัดส่ง" อยู่ล่างสุด ใต้ข้อมูลจัดส่ง
        (payBar || '<button class="btn block" data-act="detail-back">กลับ</button>') + delDialog();
    },

    // หน้า "แก้ไขออเดอร์": ปรับลดจำนวนของทุกรายการใน Lot (เพิ่มกลับได้ไม่เกินจำนวนที่สั่งไว้เดิม) แล้วบันทึกทีเดียว
    edit: function () {
      var d = S.my, e = S.editPage;
      if (!d || !e) return SCREENS.loading();
      var all = lotMine(e.code).filter(isLive), rows = all.filter(function (o) { return o.canCancel; });
      var html = errBanner();
      if (!rows.length) return html + '<p class="muted center">ไม่มีรายการที่แก้ไขได้ (Lot นี้อาจปิดรับหรือร้านแจ้งยอดแล้ว) กรุณาติดต่อแอดมินทางแชท</p><button class="btn block" data-act="ep-cancel">กลับ</button>' + adminBtn();
      var pieces = 0, total = 0, prods = {}, dirty = false;
      all.forEach(function (o) {
        var k = qtyKey(o.productId, o.option), q = e.qty[k] !== undefined ? e.qty[k] : o.qty;
        pieces += q; prods[o.productId] = 1; if (o.priceThb != null) total += o.priceThb * q * 100;
      });
      Object.keys(e.qty).forEach(function (k) { if (e.qty[k] !== e.orig[k]) dirty = true; });
      var body = '', last = '';
      rows.forEach(function (o) {
        var k = qtyKey(o.productId, o.option), q = e.qty[k], orig = e.orig[k];
        if (o.productId !== last) {
          if (last) body += '</div>';
          body += '<div class="pblock"><div class="phead">' + (o.imageUrl ? '<img class="pimg my-pimg" src="' + esc(o.imageUrl) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '') + '<div class="pname">' + esc(o.productName) + '</div></div>';
          last = o.productId;
        }
        var oi = o.optionImageUrl || o.imageUrl;
        body += '<div class="eprow' + (o.option ? '' : ' noimg') + '">' + (o.option ? (oi ? '<img class="pimg my-pimg othumb" src="' + esc(oi) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<span class="my-pimg othumb ph"></span>') : '') +
          '<div class="eptxt">' + (o.option ? '<div class="oname">' + esc(o.option) + '</div>' : '') + '<div class="osub">' + (o.priceThb != null ? baht(o.priceThb * 100) + ' / ชิ้น' : '') + '</div></div>' +
          '<span class="stepper ep-step"><button type="button" data-act="ep-dec" data-k="' + esc(k) + '" aria-label="ลดจำนวน"' + (e.busy || q <= 1 ? ' disabled' : '') + '>−</button><output>' + q + '</output>' +
          '<button type="button" data-act="ep-inc" data-k="' + esc(k) + '" aria-label="เพิ่มจำนวน"' + (e.busy || q >= orig ? ' disabled' : '') + '>+</button></span>' +
          '<div class="eprice">' + (o.priceThb != null ? baht(o.priceThb * q * 100) : '') + '</div></div>';
      });
      if (last) body += '</div>';
      return html + '<section class="dcard"><div class="dhead"><span class="dico"><svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="7" cy="13" rx="3" ry="4"/><ellipse cx="25" cy="13" rx="3" ry="4"/><ellipse cx="12.5" cy="7" rx="3" ry="4.2"/><ellipse cx="19.5" cy="7" rx="3" ry="4.2"/><path d="M16 14c-5 0-9 4.5-9 8.5C7 26 9.5 28 12 28c1.8 0 2.6-.9 4-.9s2.2.9 4 .9c2.5 0 5-2 5-5.5 0-4-4-8.5-9-8.5z"/></svg></span>' +
        '<div><div class="dlot">Lot ' + esc(e.code) + '</div><div class="dmeta">' + pieces + ' ชิ้น<span class="g-sep"></span><strong class="g-sum">' + baht(total) + '</strong></div></div></div>' +
        body +
        '<div class="ep-note"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg><span>ปรับลดจำนวนได้อย่างเดียว ถ้าต้องการเพิ่ม ให้สั่งเพิ่มจากหน้าสั่งสินค้า</span></div>' +
        '<div class="lotfoot"><span>รวม ' + all.length + ' รายการ (' + pieces + ' ชิ้น)</span><span class="lf-r">ยอดรวม <strong>' + baht(total) + '</strong></span></div></section>' +
        '<div class="cx-btns"><button type="button" class="btn" data-act="ep-cancel"' + (e.busy ? ' disabled' : '') + '>ยกเลิก</button><button type="button" class="btn primary" data-act="ep-save"' + (e.busy || !dirty ? ' disabled' : '') + '>' + (e.busy ? '<span class="spin"></span>กำลังบันทึก…' : 'บันทึกการแก้ไข') + '</button></div>';
    },

  };

  // ---------- เหตุการณ์ ----------
  function refreshTotal() {
    var el = document.getElementById('total');
    if (!el) return;
    var sum = cartSummary(cartLines(), productsById());
    el.textContent = baht(sum.totalSatang);
    var counts = {};
    sum.lines.forEach(function (l) { var p = productsById().get(l.productId); if (p) counts[p.preorderCode] = (counts[p.preorderCode] || 0) + l.qty; });
    Array.prototype.forEach.call(app.querySelectorAll('[data-cnt]'), function (el) {
      var n = counts[el.getAttribute('data-cnt')] || 0;
      el.textContent = n ? 'เลือกแล้ว ' + n + ' ชิ้น' : '';
    });
    var btn = document.getElementById('submit');
    if (btn) btn.disabled = S.busy || sum.lines.length === 0 || !S.friend;
  }

  function bump(k, delta) {
    var q = Math.max(0, Math.min(MAX_QTY, (S.qty[k] || 0) + delta));
    S.qty[k] = q;
    // การ์ดในกริดกับแผ่นรายละเอียดอาจแสดงตัวเลือกเดียวกันพร้อมกัน จึงอัปเดตทุกแถวที่ตรงกัน
    Array.prototype.forEach.call(document.querySelectorAll('.variant[data-k="' + k.replace(/"/g, '\\"') + '"]'), function (row) {
      row.classList.toggle('has', q > 0);
      row.querySelector('output').textContent = q;
      row.querySelector('[data-act=dec]').disabled = q <= 0;
      row.querySelector('[data-act=inc]').disabled = q >= MAX_QTY;
    });
    var p = productsById().get(k.split('\u0001')[0]);
    if (p) {
      var n = productCount(p);
      var shT = document.getElementById('sh-total');
      if (shT && S.sheet === p.productId) { shT.textContent = baht(productTotalSatang(p)); shT.parentNode.hidden = !(n > 0); }
      Array.prototype.forEach.call(document.querySelectorAll('.pcard[data-p="' + p.productId.replace(/"/g, '\\"') + '"]'), function (card) {
        card.classList.toggle('has', n > 0);
        var b = card.querySelector('.pc-btn');
        if (b) b.textContent = n ? n + ' ชิ้น' : 'เลือก';
      });
    }
    refreshTotal();
  }

  // ไปหน้าสั่งสินค้าทันทีด้วยรายการที่มีอยู่ แล้วค่อยโหลดรายการใหม่เงียบ ๆ ด้านหลัง (ไม่ให้ค้างอยู่หน้าเดิมระหว่างรอเครือข่าย)
  function goOrder() {
    setScreen('order'); refreshTotal();
    loadBootstrap().then(function () {
      if (S.screen !== 'order') return;
      var y = window.scrollY; render(); window.scrollTo(0, y); refreshTotal();
    }).catch(function () {});
  }

  function loadBootstrap() {
    return api('bootstrap').then(function (res) {
      if (!res.ok) throw new Error(res.message || res.error);
      S.products = res.products;
      S.memberCode = res.memberCode || '';
      S.pending = res.pendingPay || { count: 0, totalSatang: 0 };
      return res;
    });
  }

  function submitOrder() {
    var lines = cartLines();
    if (!lines.length || S.busy) return;
    var key = JSON.stringify(lines);
    if (key !== S.requestKey) { S.requestKey = key; S.requestId = uuid(); } // รายการเดิม = ใช้ requestId เดิมซ้ำ
    S.busy = true; S.error = '';
    var btn = document.getElementById('submit');
    if (btn) { btn.disabled = true; btn.textContent = 'กำลังส่ง…'; }
    api('placeOrder', { requestId: S.requestId, lines: lines }).then(function (res) {
      S.busy = false;
      if (res.ok) {
        var byId = productsById();
        var sum = cartSummary(lines, byId);
        S.receipt = { replay: !!res.replay, totalSatang: res.goodsTotalSatang, lines: sum.lines.map(function (l) { return { name: byId.get(l.productId).name, option: l.option, qty: l.qty, lineSatang: l.lineSatang }; }) };
        S.qty = {}; S.requestKey = ''; S.requestId = null;
        return setScreen('done');
      }
      if (res.error === 'closed') { S.error = 'Lot นี้ปิดรับแล้ว ออเดอร์ของคุณยังไม่ถูกบันทึก'; return loadBootstrap().then(function () { render(); }); }
      if (res.error === 'not_registered') return setScreen('register');
      S.error = res.error === 'bad_request' ? (res.message || 'ส่งออเดอร์ไม่ได้ เพราะข้อมูลบางอย่างไม่ถูกต้อง ลองเช็กรายการที่เลือกแล้วส่งอีกครั้ง') : 'ส่งออเดอร์ไม่สำเร็จ กดส่งอีกครั้งได้ ระบบจะไม่บันทึกซ้ำ';
      render(); refreshTotal();
    }).catch(function () {
      S.busy = false;
      S.error = 'เชื่อมต่อไม่ได้ กดส่งอีกครั้งได้ ระบบจะไม่บันทึกซ้ำ';
      render(); refreshTotal();
    });
  }

  function submitRegister(form) {
    var v = { recipientName: form.recipientName.value.trim(), phone: form.phone.value.trim(), address: form.address.value.trim(), oldCode: form.oldCode.value.trim() };
    S.form = v;
    var e = {};
    if (!v.recipientName) e.recipientName = 'กรอกชื่อผู้รับ';
    if (!normalizePhone(v.phone)) e.phone = 'เบอร์โทรไม่ถูกต้อง ใช้ 9-10 หลัก ขึ้นต้นด้วย 0';
    if (v.address.length < 10) e.address = 'กรอกที่อยู่ให้ครบ (บ้านเลขที่ ถนน แขวง/ตำบล เขต/อำเภอ จังหวัด รหัสไปรษณีย์)';
    if (v.oldCode.length > 30) e.oldCode = 'รหัสเดิมยาวเกินไป';
    S.fieldErrors = e;
    if (Object.keys(e).length) { render(); var first = app.querySelector('.invalid'); if (first) first.focus(); return; }
    S.busy = true; S.error = ''; render();
    api('register', Object.assign({ lineName: S.lineName }, v)).then(function (res) {
      S.busy = false;
      if (res.ok) { S.memberCode = res.memberCode; return setScreen('order'); }
      if (res.errors) S.fieldErrors = res.errors;
      S.error = res.errors ? 'ตรวจข้อมูลที่ทำเครื่องหมายไว้' : 'บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง';
      render();
    }).catch(function () { S.busy = false; S.error = 'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง'; render(); });
  }

  // ---------- หน้ารายละเอียด/ยกเลิกออเดอร์ ----------
  // รายการของ Lot นี้ เรียงให้สินค้าเดียวกันอยู่ติดกัน (ตามลำดับที่เจอก่อน)
  function lotMine(code) {
    if (!S.my) return [];
    var list = mergeOrderLines(S.my.orders).filter(function (o) { return o.preorderCode === code; }), order = [];
    list.forEach(function (o) { if (order.indexOf(o.productId) < 0) order.push(o.productId); });
    return list.map(function (o, i) { return { o: o, i: i }; }).sort(function (x, y) { return order.indexOf(x.o.productId) - order.indexOf(y.o.productId) || x.i - y.i; }).map(function (e) { return e.o; });
  }
  function isLive(o) { return o.status !== 'ยกเลิก' && o.status !== 'คืนเงิน'; }
  // Lot ที่มีชิ้นอยู่ในกล่องที่ยังไม่ปิดยอด: ป้ายตามกล่อง
  function boxStage(items) {
    var has = {};
    items.forEach(function (o) { has[o.boxState] = true; });
    return has.pay ? 'pay' : has.verify ? 'verify' : '';
  }
  function lotStageKey(code) {
    var d = S.my, all0 = lotMine(code), mine = all0.filter(isLive);
    if (d && all0.length && !mine.length) return all0.some(function (o) { return o.status === 'คืนเงิน'; }) ? 'refund' : 'cancel';
    if (!d || !mine.length) return '';
    var tag = boxLotTag(code);
    if (tag) return tag.key;
    var st = paymentStateByPreorder(d.billing)[code] || lineTab(mine[0], d.billing);
    var b = (d.billing || []).filter(function (x) { return x.preorderCode === code; })[0];
    return st + (st === 'ship' && !(b && b.round2) ? ' r2' : '');
  }
  function lotStageLabel(code) {
    var d = S.my, all0 = lotMine(code), mine = all0.filter(isLive);
    if (d && all0.length && !mine.length) return all0.some(function (o) { return o.status === 'คืนเงิน'; }) ? refundLabel(code) : 'ยกเลิกแล้ว';
    if (!d || !mine.length) return '';
    var lab = {};
    ORDER_TABS.forEach(function (t) { lab[t.key] = t.label; });
    var tag = boxLotTag(code);
    if (tag) return tag.label;
    if (!paymentStateByPreorder(d.billing)[code] && arrival(mine).partial) return 'ถึงไทยบางส่วน';
    var st = paymentStateByPreorder(d.billing)[code] || lineTab(mine[0], d.billing);
    return stageTagLabel(st, lab[st] || '', d.billing, code);
  }
  function openDetail(code) { if (S.screen === 'my') { S.myScrollY = window.scrollY; S.detailTab = S.myTab; } S.detailCode = code; setScreen('detail'); }
  function openEdit(code) {
    var qty = {}, orig = {};
    lotMine(code).filter(function (o) { return isLive(o) && o.canCancel; }).forEach(function (o) { var k = qtyKey(o.productId, o.option); qty[k] = o.qty; orig[k] = o.qty; });
    S.editPage = { code: code, qty: qty, orig: orig, busy: false };
    if (S.screen === 'my') S.myScrollY = window.scrollY;
    S.error = ''; setScreen('edit');
  }
  function saveEditPage() {
    var e = S.editPage;
    var changes = Object.keys(e.qty).filter(function (k) { return e.qty[k] !== e.orig[k]; });
    if (!changes.length) return;
    e.busy = true; S.error = ''; render();
    var chain = Promise.resolve(), fail = '';
    changes.forEach(function (k) {
      chain = chain.then(function () {
        if (fail) return;
        var p = k.split('\u0001');
        return api('reduceOrder', { productId: p[0], option: p[1] || '', qty: e.qty[k] }).then(function (res) { if (!res.ok) fail = res.message || 'บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง'; });
      });
    });
    chain.catch(function () { fail = fail || 'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง'; })
      .then(function () { return api('myOrders').then(function (m) { if (m.ok) S.my = withBoxState(m); }).catch(function () {}); })
      .then(function () {
        if (fail) { openEdit(e.code); S.error = fail + ' (บางรายการอาจบันทึกแล้ว ตรวจจำนวนอีกครั้ง)'; render(); window.scrollTo(0, 0); return; }
        S.editPage = null; S.edit = null; setScreen('my'); toast('บันทึกการแก้ไขแล้ว ✓');
      });
  }
  // ลบรายการ (ยกเลิกทั้งแถว) หลังกดยืนยันในป๊อปอัป
  function deleteLine() {
    var a = S.delAsk;
    if (!a || a.busy) return;
    var p = a.k.split('\u0001');
    a.busy = true; keepScroll();
    api('cancelOrders', { items: [{ productId: p[0], option: p[1] || '' }], reason: 'ลูกค้าลบรายการเอง' }).then(function (res) {
      if (!res.ok) throw new Error(res.message || 'ลบไม่สำเร็จ ลองใหม่อีกครั้ง');
      return api('myOrders').then(function (m) { if (m.ok) S.my = withBoxState(m); }).catch(function () {});
    }).then(function () { S.delAsk = null; S.edit = null; keepScroll(); toast('ลบรายการแล้ว ✓'); })
      .catch(function (e) { S.delAsk = null; S.error = (e && e.message) || 'ลบไม่สำเร็จ ลองใหม่อีกครั้ง'; keepScroll(); });
  }
  function delDialog() {
    var a = S.delAsk;
    if (!a) return '';
    return '<div class="dlg-ov" data-act="del-bg"><div class="dlg" role="dialog" aria-modal="true"><button type="button" class="dlg-x" data-act="del-no" aria-label="ปิด">×</button>' +
      '<div class="dlg-ico">' + TRASH_ICON + '</div><h2>ยืนยันการลบรายการนี้?</h2><p>ต้องการลบ “' + esc(a.label) + '” ออกจากออเดอร์ใช่หรือไม่ ลบแล้วกู้คืนไม่ได้</p>' +
      '<div class="dlg-btns"><button type="button" class="btn" data-act="del-no"' + (a.busy ? ' disabled' : '') + '>ไม่ลบ</button>' +
      '<button type="button" class="btn primary" data-act="del-yes"' + (a.busy ? ' disabled' : '') + '>' + (a.busy ? '<span class="spin"></span>กำลังลบ…' : 'ลบรายการ') + '</button></div></div></div>';
  }

  function showMy() {
    var cached = S.my; // มีข้อมูลเดิมอยู่แล้วให้แสดงทันที แล้วโหลดใหม่เงียบ ๆ ข้างหลัง
    S.my = cached || null; S.myFail = false; S.myTab = ''; S.myMore = false;
    if (linkTab && ORDER_TABS.some(function (t) { return t.key === linkTab; })) { S.myTab = linkTab; S.myMore = MORE_TAB_KEYS.indexOf(linkTab) >= 0; }
    linkTab = ''; S.edit = null; S.confirmCancel = ''; setScreen('my');
    api('myOrders').then(function (res) {
      if (!res.ok) throw new Error('server:' + (res.error || 'unknown'));
      S.my = withBoxState(res); var y = window.scrollY; render(); if (cached) window.scrollTo(0, y);
    }).catch(function (e) { if (cached) return; S.error = 'โหลดออเดอร์ไม่สำเร็จ ลองใหม่อีกครั้ง (รหัส: ' + String((e && e.message) || e || 'unknown').slice(0, 80) + ')'; S.my = null; S.myFail = true; try { render(); } catch (e2) { /* ไม่ให้ error ซ้อน */ } });
  }

  function cancelLine(k) {
    var parts = k.split('\u0001');
    S.busy = true; S.error = ''; render();
    api('cancelOrder', { productId: parts[0], option: parts[1] || '' }).then(function (res) {
      S.busy = false; S.confirmCancel = '';
      if (!res.ok) { S.error = res.message || 'ยกเลิกไม่สำเร็จ ลองใหม่อีกครั้ง'; } else toast('ยกเลิกรายการแล้ว ✓');
      return api('myOrders').then(function (m) { if (m.ok) S.my = withBoxState(m); });
    }).catch(function () { S.busy = false; S.error = 'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง'; }).then(function () {
      var y = window.scrollY; render(); window.scrollTo(0, y);
    });
  }

  function saveEdit(k) {
    var parts = k.split('\u0001'), target = S.edit.qty;
    S.busy = true; S.error = ''; render();
    api('reduceOrder', { productId: parts[0], option: parts[1] || '', qty: target }).then(function (res) {
      S.busy = false;
      if (res.ok) { S.edit = null; toast('บันทึกแล้ว ✓'); } else S.error = res.message || 'แก้จำนวนไม่สำเร็จ ลองใหม่อีกครั้ง';
      return api('myOrders').then(function (m) { if (m.ok) S.my = withBoxState(m); });
    }).catch(function () { S.busy = false; S.error = 'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง'; }).then(function () {
      var y = window.scrollY; render(); window.scrollTo(0, y);
    });
  }

  function copyText(txt, msg) {
    function ok() { toast(msg); }
    function fallback() {
      var t = document.createElement('textarea'); t.value = txt; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (_) { toast(txt); }
      document.body.removeChild(t);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fallback); else fallback();
  }
  var COPY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
  // กล่องยอดโอน (รอบ 1/2) ของ Lot: ใช้ทั้งในรายการและหน้ารายละเอียด (หน้ารายละเอียดแสดงเฉพาะรอบที่ยังไม่จ่าย พร้อมบัญชีและปุ่มแนบสลิป)
  function billHtml(d, code, live, goodsSatang, withBank, onlyUnpaid, skipRound) {
    var html = '';
    var b = d.billing.filter(function (x) { return x.preorderCode === code; })[0];
    if (onlyUnpaid && !(b && [b.round1, b.round2].some(function (r) { return r && !r.paid; }))) return '';
        if (b && live.length) {
                    [['รอบ 1', b.round1, 1], ['รอบ 2', b.round2, 2]].forEach(function (x) {
            var r = x[1];
            if (!r || (onlyUnpaid && (r.paid || x[2] === 1)) || skipRound === x[2]) return; // หน้ารายละเอียด: รอบ 1 จ่ายผ่านปุ่มในกล่องรายการ
            if (!onlyUnpaid && !r.paid && r.slipAt) return; // รอตรวจสอบ: ในรายการแสดงแบบย่อ (ป้าย + ดูรายละเอียด) รายละเอียดสลิปอยู่ในหน้ารายละเอียด
            var sk = code + '|' + x[2];
            var dueUrgent = r.dueAt && new Date(r.dueAt).getTime() - Date.now() < 24 * 3600 * 1000;
            var dueLine = !r.paid && !r.slipAt && r.dueAt ? '<span class="pay-due' + (dueUrgent ? ' urgent' : '') + '">' + duePrefix(r.dueAt) + esc(dueText(r.dueAt)) + '</span>' : '';
            var badge = r.paid ? '<span class="badge ok">จ่ายแล้ว</span>' : '';
            html += '<div class="billbox' + (r.paid ? ' all-paid' : '') + '"><div class="pay-round"><div class="pay-top"><div class="pay-name">ยอดโอน' + x[0] + (x[2] === 1 ? '<small>ค่าสินค้า + ส่งในจีน' + (r.paid && b.orderNo ? ' · ' + esc(b.orderNo) : '') + '</small>' : '') + '</div>' + (badge || dueLine) + '</div>' +
              '<div class="pay-amt">' + baht(r.totalSatang) + '</div>' +
              (x[2] === 1 && goodsSatang > 0 && r.totalSatang > goodsSatang ? '<div class="pay-split"><div><span>ค่าสินค้า</span><b>' + baht(goodsSatang) + '</b></div><div><span>ค่าส่งในจีน</span><b>' + baht(r.totalSatang - goodsSatang) + '</b></div></div>' : '');
            // แท็บที่ต้องชำระ/หน้ารายละเอียด: กล่องยอดสีชมพูจบที่นี่ บัญชีและปุ่มแนบสลิปอยู่ใต้กล่องตาม Design; แท็บทั้งหมด: ปุ่มอยู่ในกล่อง
            if (withBank || r.paid) html += '</div></div>';
            if (!r.paid) {
              html += '<div class="pay-acts' + (withBank ? '' : ' in-box') + '">';
              var busy = S.slipBusy === sk;
              if (S.slipErr[sk] && !busy) html += '<div class="slip-fail" role="alert"><strong>⚠ แนบสลิปไม่สำเร็จ</strong><span>' + esc(S.slipErr[sk]) + '</span><span class="small">สลิปยังไม่ถูกส่งถึงร้าน กดแนบสลิปอีกครั้ง หรือติดต่อแอดมิน</span></div>';
              var inp = '<input type="file" accept="image/*" class="slip-input" data-slip="' + esc(sk) + '"' + (busy ? ' disabled' : '') + '>';
              if (r.slipAt) {
                html += '<div class="slip-done">✓ ส่งสลิปแล้ว · รอร้านตรวจสอบ<small>' + esc(closeText(r.slipAt)) + '</small></div>' +
                  '<label class="slip-redo' + (busy ? ' is-busy' : '') + '">' + (busy ? '<span class="spin"></span>กำลังส่งสลิป…' : 'ส่งผิด? แนบสลิปใหม่') + inp + '</label>';
              } else {
                html += (withBank ? payInfoBox(d.paymentInfo) + '<p class="small muted pay-note">โอนแล้ว แนบสลิปที่นี่ได้เลย ร้านจะตรวจสอบให้</p>' : '') +
                  '<label class="btn slip-btn' + (busy ? ' is-busy' : '') + '">' + (busy ? '<span class="spin"></span>กำลังส่งสลิป…' : 'แนบสลิป') + inp + '</label>';
              }
            }
            if (!r.paid) html += withBank ? '</div>' : '</div></div></div>';
          });
        }
    return html;
  }

  function payInfoBox(info) {
    if (!info) return '';
    // แยกข้อความบัญชีเป็น ธนาคาร / เลขบัญชี / ชื่อบัญชี ตาม Design; แยกไม่ได้ก็แสดงข้อความเดิม
    var lines = String(info).split(/\n+/).map(function (x) { return x.replace(/^[^\wก-๙]+/, '').trim(); }).filter(Boolean);
    var acct = (String(info).match(/\d[\d\- ]{6,}\d/) || [''])[0].trim();
    var name = '', bank = '';
    lines.forEach(function (l) {
      if (/ชื่อบัญชี/.test(l)) name = l.replace(/^ชื่อบัญชี\s*[:：]?\s*/, '');
      else if (acct && l.indexOf(acct) >= 0) { /* บรรทัดเลขบัญชี */ }
      else if (!bank && !/\d{6,}/.test(l)) bank = l;
    });
    var body = acct ? '<div class="pb-bank">' + esc(bank) + '</div><div class="pb-row"><span class="pb-no">' + esc(acct) + '</span><button type="button" class="pb-copy" data-act="copy-acct">คัดลอก</button></div>' + (name ? '<div class="pb-name">ชื่อบัญชี ' + esc(name) + '</div>' : '') : '<div class="pi-txt">' + esc(info) + '</div><button type="button" class="pb-copy" data-act="copy-acct">คัดลอก</button>';
    return '<div class="payinfo pbox"><div class="pb-head">โอนเข้าบัญชี</div>' + body + '</div>';
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.className = 'show';
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.className = ''; }, 2600);
  }

  // ย่อรูปสลิปเป็น JPEG ด้านยาวไม่เกิน 1400px ให้ base64 ไม่เกิน ~1.2MB (ส่งผ่าน Apps Script ได้เร็วและเก็บใน Drive ไม่หนัก)
  function slipToJpegBase64(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var scale = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * scale)); c.height = Math.max(1, Math.round(img.naturalHeight * scale));
        var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        var q = 0.85, out = '';
        for (var i = 0; i < 5; i++) {
          out = c.toDataURL('image/jpeg', q).split(',')[1] || '';
          if (out.length <= 1200000) break;
          q -= 0.15;
        }
        if (!out || out.length > 1400000) return reject(new Error('too_big'));
        resolve(out);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('bad_image')); };
      img.src = url;
    });
  }

  // จดในเครื่องว่าส่งสลิปของกล่อง/รอบนี้แล้ว (key = เลขกล่อง หรือรหัสพรี)
  function markSlipSent(key, round, at) {
    var d = S.my;
    if (!d) return;
    (d.boxes || []).forEach(function (b) { if (round === 2 && b.boxNo === key) { b.slipAt = at; b.dueAt = null; } });
    (d.billing || []).forEach(function (b) { var r = b.preorderCode === key && b['round' + round]; if (r) r.slipAt = at; });
    withBoxState(d);
  }

  function sendSlip(sk, file) {
    var parts = sk.split('|'), keys = parts[0].split(','), sent = 0; // จ่ายรวมหลายกล่อง: ส่งรูปเดียวกันให้ทีละกล่อง
    S.slipBusy = sk; S.error = ''; delete S.slipErr[sk]; keepScroll();
    slipToJpegBase64(file).then(function (b64) {
      return keys.reduce(function (chain, key) {
        return chain.then(function () { return api('uploadSlip', { preorderCode: key, round: Number(parts[1]), image: b64 }); }).then(function (res) {
          if (!res.ok) { var er = new Error(res.message || 'upload_failed'); er.code = res.error || 'unknown'; er.fromServer = true; throw er; }
          sent++;
          markSlipSent(key, Number(parts[1]), res.slipAt || new Date().toISOString());
        });
      }, Promise.resolve());
    }).then(function () {
      toast('ส่งสลิปแล้ว ✓ ร้านจะตรวจสอบ');
      // สลิปถึงร้านแล้ว: ถ้าโหลดออเดอร์ซ้ำไม่ได้ ห้ามขึ้นว่าแนบไม่สำเร็จ (ลูกค้าจะส่งซ้ำ/โอนซ้ำ)
      return api('myOrders').then(function (m) { if (m.ok) { S.my = withBoxState(m) } }).catch(function (e) { if (window.console) console.error('myOrders after uploadSlip failed', e); });
    }).catch(function (e) {
      var code = e && (e.code || (e instanceof TypeError ? 'network' : ''));
      // ส่งได้บางกล่อง: ข้อความต้องไปอยู่กับปุ่มของกล่องที่เหลือ และห้ามให้ลูกค้าโอนซ้ำ
      var rest = keys.slice(sent), unsent = ((S.my && S.my.boxes) || []).some(function (x) { return rest.indexOf(x.boxNo) >= 0 && !x.slipAt; });
      var at = sent && unsent ? rest.join(',') + '|' + parts[1] : sk;
      S.slipErr[at] = sent ? 'ส่งสลิปได้บางกล่อง ลองแนบรูปเดิมอีกครั้ง ไม่ต้องโอนเพิ่ม' : e && e.message === 'bad_image' ? 'เปิดรูปนี้ไม่ได้ ลองเลือกรูปสลิปอีกครั้ง' : e && e.message === 'too_big' ? 'รูปใหญ่เกินไป ลองแคปหน้าจอสลิปแล้วแนบใหม่' : 'ส่งสลิปไม่สำเร็จ ลองอีกครั้ง ถ้ายังไม่ได้ให้ติดต่อแอดมิน' + (code ? ' พร้อมแจ้งรหัส: ' + code : '');
      if (window.console) console.error('uploadSlip failed', e);
    }).then(function () { S.slipBusy = ''; keepScroll(); });
  }

  app.addEventListener('change', function (ev) {
    var t = ev.target;
    if (t && t.matches && t.matches('input[data-slip]') && t.files && t.files[0]) sendSlip(t.getAttribute('data-slip'), t.files[0]);
  });

  // แถบชื่อ Lot ตอนเลื่อน (บรรทัดเดียว ลอยเต็มความกว้าง): โผล่ใต้หัวเว็บ/แถวหัวข้อ เมื่อเลื่อนผ่านหัว Lot ที่กางอยู่ไปแล้ว กดเพื่อหุบ Lot นั้น
  function shortClose(txt) { return String(txt).replace(/\s*\d{1,2}:\d{2}.*$/, '').replace(/\s*25\d\d/, ''); }
  function syncLotNow() {
    var el = document.getElementById('lot-now');
    if (S.screen !== 'order') { if (el) el.hidden = true; return; }
    var hd = document.querySelector('header.top'), tt = document.querySelector('.titlerow-order');
    var hidden = document.body.classList.contains('ttl-hide');
    var line = (hd ? hd.getBoundingClientRect().bottom : 0) + (hidden || !tt ? 0 : tt.offsetHeight);
    var cur = null;
    Array.prototype.forEach.call(document.querySelectorAll('details.group[open]'), function (g) {
      var sm = g.querySelector('summary'), r = g.getBoundingClientRect();
      if (sm && sm.getBoundingClientRect().bottom < line && r.bottom > line + 50) cur = g;
    });
    if (!cur) { if (el) el.hidden = true; return; }
    if (!el) { el = document.createElement('div'); el.id = 'lot-now'; el.setAttribute('role', 'button'); document.body.appendChild(el); }
    var meta = cur.querySelector('.g-meta');
    var metaText = meta ? meta.textContent.replace(/\s*·\s*\d+ รายการ\s*$/, '') : '';
    el.setAttribute('data-code', cur.getAttribute('data-code'));
    el.innerHTML = '<span class="ln-code">Lot ' + esc(cur.getAttribute('data-code')) + '</span><span class="ln-txt">' + esc(shortClose(metaText)) + '</span><span class="ln-x" aria-hidden="true"></span>';
    el.style.top = line + 'px';
    el.hidden = false;
  }
  // กดแถบชื่อ Lot = หุบ Lot นั้น แล้วเลื่อนไปที่หัว Lot ให้เห็นว่าหุบแล้ว
  document.addEventListener('click', function (ev) {
    var bar = ev.target.closest && ev.target.closest('#lot-now');
    if (!bar) return;
    var code = bar.getAttribute('data-code');
    var g = Array.prototype.filter.call(document.querySelectorAll('details.group'), function (x) { return x.getAttribute('data-code') === code; })[0];
    if (!g) return;
    g.open = false; S.open[code] = false;
    var hd = document.querySelector('header.top'), tt = document.querySelector('.titlerow-order');
    var line = (hd ? hd.getBoundingClientRect().bottom : 0) + (document.body.classList.contains('ttl-hide') || !tt ? 0 : tt.offsetHeight);
    window.scrollTo(0, g.getBoundingClientRect().top + window.scrollY - line - 8);
    lastScrollY = window.scrollY;
    syncLotNow();
  });

  var lotNowTick = false;
  window.addEventListener('scroll', function () {
    if (lotNowTick) return;
    lotNowTick = true;
    requestAnimationFrame(function () { lotNowTick = false; syncLotNow(); });
  }, { passive: true });

  // แถวหัวข้อ + ปุ่มหมวด/เรียง: ซ่อนตอนเลื่อนลง โผล่ตอนเลื่อนขึ้น (ใกล้บนสุดแสดงเสมอ)
  var lastScrollY = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY, dy = y - lastScrollY;
    if (y < 80) document.body.classList.remove('ttl-hide');
    else if (dy > 6) document.body.classList.add('ttl-hide');
    else if (dy < -6) document.body.classList.remove('ttl-hide');
    if (Math.abs(dy) > 6 || y < 80) lastScrollY = y;
    setTimeout(syncLotNow, 220); // รอแถวหัวข้อซ่อน/โผล่ก่อน แล้วค่อยย้ายแถบชื่อ Lot ตาม
  }, { passive: true });

  // แถบหมวดออเดอร์แบบลอย: โผล่เมื่อเลื่อนผ่านกล่อง "การซื้อของฉัน" ไปแล้ว
  function syncStickyTabs() {
    var mb = S.screen === 'my' ? document.querySelector('.mybuy') : null;
    document.body.classList.toggle('st-on', !!mb && mb.getBoundingClientRect().bottom < 0);
    var a = document.querySelector('.stickytabs .st.active');
    if (a && document.body.classList.contains('st-on')) { var bar = a.parentNode; bar.scrollLeft = a.offsetLeft - (bar.clientWidth - a.offsetWidth) / 2; }
  }
  window.addEventListener('scroll', syncStickyTabs, { passive: true });

  // เปลี่ยนหมวดแล้วพากลับไปที่สินค้าแรกของ Lot นั้น (ถ้าลูกค้าเลื่อนลงมาไกลแล้ว) ไม่ต้องเลื่อนขึ้นเอง
  function scrollToLotTop(code) {
    var g = Array.prototype.filter.call(document.querySelectorAll('details.group'), function (x) { return x.getAttribute('data-code') === code; })[0];
    var grid = g && g.querySelector('.pgrid'), bar = g && g.querySelector('.catbar'), sm = g && g.querySelector('summary');
    if (!grid) return;
    var hd = document.querySelector('header.top');
    var stick = (hd ? hd.offsetHeight : 0) + (sm ? sm.offsetHeight : 0) + (bar ? bar.offsetHeight : 0) + 6;
    var top = grid.getBoundingClientRect().top;
    if (top < stick) window.scrollTo(0, top + window.scrollY - stick);
  }

  function keepScroll() { var y = window.scrollY; render(); window.scrollTo(0, y); lastScrollY = window.scrollY; syncLotNow(); }

  // ลิงก์จากข้อความแจ้งยอด (?page=my) เปิดหน้า "ออเดอร์ของฉัน" ตรงๆ; LIFF อาจห่อพารามิเตอร์ไว้ใน liff.state
  function wantsMyPage() {
    var q = new URLSearchParams(location.search);
    var st = q.get('liff.state');
    if (st && new URLSearchParams(st.replace(/^\?/, '')).get('page') === 'my') return true;
    return q.get('page') === 'my';
  }

  // ?tab=refund ในลิงก์ข้อความ -> เปิดแท็บนั้นครั้งเดียว (ใช้ตอนเข้าจากลิงก์เท่านั้น)
  var linkTab = (function () {
    var q = new URLSearchParams(location.search);
    var st = q.get('liff.state');
    return q.get('tab') || (st ? new URLSearchParams(st.replace(/^\?/, '')).get('tab') : '') || '';
  })();

  function gateAfterBootstrap(registered) {
    if (!S.friend) return setScreen('friend');
    if (registered && wantsMyPage()) return showMy();
    setScreen(registered ? 'order' : 'register');
    if (registered) { refreshTotal(); openFromLink(); }
  }

  function recheckFriend() {
    return L.getFriendship().then(function (f) { S.friend = !!f.friendFlag; S.friendUnknown = false; }, function () { S.friend = true; S.friendUnknown = true; });
  }

  function refreshMy() {
    if (S.refreshingMy) return;
    S.refreshingMy = true; S.error = ''; render();
    api('myOrders').then(function (m) { if (m.ok) { S.my = withBoxState(m); toast('อัปเดตแล้ว ✓'); } else throw new Error('x'); })
      .catch(function () { S.error = 'รีเฟรชไม่สำเร็จ ลองใหม่อีกครั้ง'; })
      .then(function () { S.refreshingMy = false; var y = window.scrollY; render(); window.scrollTo(0, y); });
  }

  // ดึงหน้าจอลงเพื่อรีเฟรช (เฉพาะตอนอยู่บนสุดของหน้าสั่งของ/ออเดอร์ของฉัน)
  (function () {
    var y0 = null, dy = 0, ind = null;
    function reset() { y0 = null; dy = 0; if (ind) { ind.style.transform = 'translate(-50%,-60px)'; ind.style.opacity = '0'; } }
    document.addEventListener('touchstart', function (e) {
      if ((S.screen !== 'order' && S.screen !== 'my') || S.sheet || window.scrollY > 0 || e.touches.length !== 1) { y0 = null; return; }
      y0 = e.touches[0].clientY; dy = 0;
    }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      if (y0 === null) return;
      dy = e.touches[0].clientY - y0;
      if (dy <= 0 || window.scrollY > 0) { dy = 0; return; }
      if (!ind) { ind = document.createElement('div'); ind.className = 'ptr'; ind.innerHTML = REFRESH_ICON; document.body.appendChild(ind); }
      var p = Math.min(dy, 110) / 2;
      ind.style.opacity = String(Math.min(1, dy / 70));
      ind.style.transform = 'translate(-50%,' + (p - 40) + 'px) rotate(' + (dy * 3) + 'deg)';
    }, { passive: true });
    document.addEventListener('touchend', function () {
      var go = y0 !== null && dy > 70;
      reset();
      if (go) { if (S.screen === 'my') refreshMy(); else refreshProducts(); }
    }, { passive: true });
    document.addEventListener('touchcancel', reset, { passive: true });
  })();

  function refreshProducts() {
    if (S.refreshing) return;
    var before = productsById(), had = cartLines().length;
    S.refreshing = true; S.notice = ''; S.error = ''; render();
    loadBootstrap().then(function () {
      var added = 0;
      productsById().forEach(function (p, id) { if (!before.has(id)) added++; });
      var lost = had - cartLines().length;
      S.notice = (added ? 'มีสินค้าใหม่ ' + added + ' รายการ' : 'ไม่มีสินค้าใหม่') +
        (lost > 0 ? ' · สินค้า ' + lost + ' รายการในตะกร้าปิดรับแล้วจึงถูกเอาออก' : '');
    }).catch(function () { S.error = 'รีเฟรชไม่สำเร็จ ลองใหม่อีกครั้ง'; }).then(function () {
      S.refreshing = false;
      var y = window.scrollY; render(); window.scrollTo(0, y); refreshTotal();
    });
  }

  // รูปโหลดไม่ขึ้น (ลิงก์เสีย/ไม่ได้แชร์สาธารณะ) ให้ซ่อน ไม่ให้เห็นไอคอนรูปแตก
  app.addEventListener('error', function (ev) { if (ev.target && ev.target.classList && ev.target.classList.contains('pimg')) ev.target.style.display = 'none'; }, true);

  // จำสถานะเปิด/ปิดของแต่ละรอบพรี ไว้ใช้ตอนรีเฟรช/วาดหน้าใหม่
  app.addEventListener('toggle', function (ev) {
    var d = ev.target;
    if (d && d.classList && d.classList.contains('group')) (d.getAttribute('data-scope') === 'my' ? S.openMy : S.open)[d.getAttribute('data-code')] = d.open;
  }, true);

  var topBack = document.querySelector('[data-top-back]');
  if (topBack) topBack.addEventListener('click', function () { if (S.screen === 'box' && S.boxFrom === 'detail') { setScreen('detail'); return; } if (S.screen === 'detail' || S.screen === 'cancel' || S.screen === 'edit' || S.screen === 'box') { S.cancel = null; S.editPage = null; setScreen('my'); return; } setScreen('order'); refreshTotal(); loadBootstrap().then(function () { if (S.screen === 'order') { render(); refreshTotal(); } }).catch(function () {}); });
  // ปัดจากขอบซ้ายไปขวา = ย้อนกลับ (เหมือนปุ่ม ‹) ใช้ในหน้าออเดอร์ของฉัน/รายละเอียด/แก้ไข/ยกเลิก
  (function () {
    var sx = 0, sy = 0, st = 0, tracking = false;
    document.addEventListener('touchstart', function (e) {
      var t = e.touches[0]; tracking = e.touches.length === 1 && t.clientX <= 32 && ['my', 'detail', 'edit', 'cancel'].indexOf(S.screen) >= 0 && !document.querySelector('dialog[open], .modal.show');
      sx = t.clientX; sy = t.clientY; st = Date.now();
    }, { passive: true });
    document.addEventListener('touchend', function (e) {
      if (!tracking) return; tracking = false;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = Math.abs(t.clientY - sy);
      if (dx >= 70 && dy < dx * 0.6 && Date.now() - st < 800 && topBack) topBack.click();
    }, { passive: true });
  })();

  // แผ่นรายละเอียดสินค้าอยู่นอก #app (วาดหน้าใหม่แล้วไม่หาย) จึงมีตัวฟังเหตุการณ์ของตัวเอง
  document.addEventListener('click', function (ev) {
    var root = document.getElementById('sheet-root');
    if (!root || !root.contains(ev.target)) return;
    var row = ev.target.closest('.variant');
    if (row && !ev.target.closest('.stepper')) { showOptionImage(row); return; }
    var t = ev.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'inc') bump(t.getAttribute('data-k'), 1);
    else if (act === 'dec') bump(t.getAttribute('data-k'), -1);
    else if (act === 'close-sheet' && (!t.classList.contains('sheet-ov') || ev.target === t)) closeSheet();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && S.sheet) closeSheet();
    else if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList && ev.target.classList.contains('pcard')) { ev.preventDefault(); openSheet(ev.target.getAttribute('data-p')); }
  });

  app.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'pop-toggle') { S.popAll = !S.popAll; keepScroll(); }
    else if (act === 'pop-tab') { S.popTab = t.getAttribute('data-tab'); S.popAll = false; keepScroll(); }
    else if (act === 'tags') { ev.preventDefault(); var tc = t.getAttribute('data-code'); S.tagsOpen = S.tagsOpen || {}; S.tagsOpen[tc] = !S.tagsOpen[tc]; keepScroll(); }
    else if (act === 'open-sheet') openSheet(t.getAttribute('data-p'));
    else if (act === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
    else if (act === 'inc') bump(t.getAttribute('data-k'), 1);
    else if (act === 'dec') bump(t.getAttribute('data-k'), -1);
    else if (act === 'submit') submitOrder();
    else if (act === 'more') goOrder();
    else if (act === 'refresh') refreshProducts();
    else if (act === 'refresh-my') refreshMy();
    else if (act === 'copy-track') { copyText(t.getAttribute('data-no'), 'คัดลอกเลขพัสดุแล้ว ✓'); }
    else if (act === 'copy-acct') { var pi = (S.my && S.my.paymentInfo) || ''; var m = pi.match(/\d[\d\- ]{6,}\d/); copyText(m ? m[0].replace(/[\s-]/g, '') : pi, m ? 'คัดลอกเลขบัญชีแล้ว ✓' : 'คัดลอกข้อมูลชำระเงินแล้ว ✓'); }
    else if (act === 'my-retry') { showMy(); }
    else if (act === 'r1-toggle') { var fc = t.getAttribute('data-code'); S.r1Open = S.r1Open || {}; S.r1Open[fc] = !S.r1Open[fc]; keepScroll(); }
    else if (act === 'more-tabs') { S.myMore = !S.myMore; keepScroll(); }
    else if (act === 'pay-detail') { var pc = t.getAttribute('data-code'); S.payDetail[pc] = !S.payDetail[pc]; keepScroll(); }
    else if (act === 'cat') { var cc = t.getAttribute('data-code'); S.cat[cc] = t.getAttribute('data-cat') || ''; keepScroll(); scrollToLotTop(cc); }
    else if (act === 'tab') { var fromBar = !!t.closest('.stickytabs') && document.body.classList.contains('st-on'); S.myTab = t.getAttribute('data-tab'); if (MORE_TAB_KEYS.indexOf(S.myTab) >= 0) S.myMore = true; S.edit = null; S.confirmCancel = ''; render(); if (fromBar) { var mb = document.querySelector('.mybuy'); if (mb) window.scrollTo(0, mb.getBoundingClientRect().bottom + window.scrollY - 46); } syncStickyTabs(); }
    else if (act === 'edit-open') { openEdit(t.getAttribute('data-code')); }
    else if (act === 'open-detail') { openDetail(t.getAttribute('data-code')); }
    else if (act === 'ep-cancel') { S.editPage = null; setScreen('my'); }
    else if (act === 'ep-dec' || act === 'ep-inc') {
      var epk = t.getAttribute('data-k'), epq = S.editPage.qty[epk] + (act === 'ep-inc' ? 1 : -1);
      S.editPage.qty[epk] = Math.max(1, Math.min(S.editPage.orig[epk], epq)); keepScroll();
    }
    else if (act === 'ep-save') saveEditPage();
    else if (act === 'edit-dec') { S.edit.qty = Math.max(1, S.edit.qty - 1); keepScroll(); }
    else if (act === 'edit-inc') { S.edit.qty += 1; keepScroll(); }
    else if (act === 'edit-cancel') { S.edit = null; keepScroll(); }
    else if (act === 'edit-save') saveEdit(t.getAttribute('data-k'));
    else if (act === 'cancel-ask') { S.delAsk = { k: t.getAttribute('data-k'), label: t.getAttribute('data-label') || '', busy: false }; keepScroll(); }
    else if (act === 'del-no') { S.delAsk = null; keepScroll(); }
    else if (act === 'del-bg') { if (ev.target === t) { S.delAsk = null; keepScroll(); } }
    else if (act === 'del-yes') deleteLine();
    else if (act === 'detail-back') { if (S.screen === 'box' && S.boxFrom === 'detail') setScreen('detail'); else setScreen('my'); }
    else if (act === 'box-open') { S.boxFrom = S.screen; if (S.screen === 'my') S.myScrollY = window.scrollY; S.boxNo = t.getAttribute('data-no'); setScreen('box'); }
    else if (act === 'cancel-no') { S.confirmCancel = ''; var y2 = window.scrollY; render(); window.scrollTo(0, y2); }
    else if (act === 'cancel-yes') cancelLine(t.getAttribute('data-k'));
    else if (act === 'my') showMy();
    else if (act === 'reload') location.reload();
    else if (act === 'recheck') location.reload();
  });
  // แตะหัวการ์ด Lot (ยกเว้นลูกศรขวา/ป้ายสถานะ) = เปิดหน้ารายละเอียดออเดอร์ ลูกศรขวายังใช้ย่อ/ขยายเหมือนเดิม
  app.addEventListener('click', function (ev) {
    var sm = ev.target.closest('details.group[data-scope="my"] > summary');
    if (!sm || ev.target.closest('[data-act]')) return;
    var r = sm.getBoundingClientRect();
    ev.preventDefault();
    openDetail(sm.parentNode.getAttribute('data-code'));
  });
  app.addEventListener('submit', function (ev) {
    if (ev.target.id === 'regform') { ev.preventDefault(); submitRegister(ev.target); }
  });

  // ---------- เริ่มทำงาน ----------
  function start() {
    var registered = false;
    return Promise.resolve(L.getProfile()).catch(function () { return {}; }).then(function (p) {
      S.lineName = (p && p.displayName) || '';
      return recheckFriend();
    }).then(function () {
      return loadBootstrap();
    }).then(function (res) {
      registered = res.registered;
      gateAfterBootstrap(registered);
    });
  }

  Promise.resolve(L.init({ liffId: CFG.LIFF_ID })).then(function () {
    if (!L.isLoggedIn()) { L.login(); return null; }
    return start();
  }).catch(function (e) {
    S.error = 'ไม่สามารถเริ่มระบบได้ (' + (e && e.message ? e.message : 'ไม่ทราบสาเหตุ') + ')';
    setScreen('error');
  });
})();
