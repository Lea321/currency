import { DragDropManager, KeyboardSensor, PointerActivationConstraints, PointerSensor } from './vendor/dnd-kit/dom.js';
import { Sortable, isSortable } from './vendor/dnd-kit/dom-sortable.js';

'use strict';

/* ================= 货币元数据 =================
   [代码, 中文名, 国旗, 符号, 小数位] */
const META_LIST = [
  ['CNY','人民币','🇨🇳','¥',2],
  ['USD','美元','🇺🇸','$',2],
  ['EUR','欧元','🇪🇺','€',2],
  ['GBP','英镑','🇬🇧','£',2],
  ['JPY','日元','🇯🇵','¥',0],
  ['HKD','港元','🇭🇰','HK$',2],
  ['SGD','新加坡元','🇸🇬','S$',2],
  ['KRW','韩元','🇰🇷','₩',0],
  ['TWD','新台币','🇼🇸','NT$',2],
  ['THB','泰铢','🇹🇭','฿',2],
  ['MYR','马来西亚林吉特','🇲🇾','RM',2],
  ['AUD','澳大利亚元','🇦🇺','A$',2],
  ['CAD','加拿大元','🇨🇦','C$',2],
  ['CHF','瑞士法郎','🇨🇭','Fr',2],
  ['NZD','新西兰元','🇳🇿','NZ$',2],
  ['RUB','俄罗斯卢布','🇷🇺','₽',2],
  ['INR','印度卢比','🇮🇳','₹',2],
  ['AED','阿联酋迪拉姆','🇦🇪','د.إ',2],
  ['MOP','澳门元','🇲🇴','MOP$',2],
  ['VND','越南盾','🇻🇳','₫',0],
  ['IDR','印尼盾','🇮🇩','Rp',0],
  ['PHP','菲律宾比索','🇵🇭','₱',2],
  ['AFN','阿富汗尼','🇦🇫','',2],
  ['ALL','阿尔巴尼亚列克','🇦🇱','',2],
  ['AMD','亚美尼亚德拉姆','🇦🇲','',2],
  ['ANG','荷属安的列斯盾','🇨🇼','',2],
  ['AOA','安哥拉宽扎','🇦🇴','',2],
  ['ARS','阿根廷比索','🇦🇷','',2],
  ['AWG','阿鲁巴弗罗林','🇦🇼','',2],
  ['AZN','阿塞拜疆马纳特','🇦🇿','',2],
  ['BAM','波黑可兑换马克','🇧🇦','',2],
  ['BBD','巴巴多斯元','🇧🇧','',2],
  ['BDT','孟加拉塔卡','🇧🇩','',2],
  ['BGN','保加利亚列弗','🇧🇬','',2],
  ['BHD','巴林第纳尔','🇧🇭','',3],
  ['BIF','布隆迪法郎','🇧🇮','',0],
  ['BMD','百慕大元','🇧🇲','',2],
  ['BND','文莱元','🇧🇳','',2],
  ['BOB','玻利维亚诺','🇧🇴','',2],
  ['BRL','巴西雷亚尔','🇧🇷','R$',2],
  ['BSD','巴哈马元','🇧🇸','',2],
  ['BTN','不丹努尔特鲁姆','🇧🇹','',2],
  ['BWP','博茨瓦纳普拉','🇧🇼','',2],
  ['BYN','白俄罗斯卢布','🇧🇾','',2],
  ['BZD','伯利兹元','🇧🇿','',2],
  ['CDF','刚果法郎','🇨🇩','',2],
  ['CLP','智利比索','🇨🇱','',0],
  ['COP','哥伦比亚比索','🇨🇴','',2],
  ['CRC','哥斯达黎加科朗','🇨🇷','',2],
  ['CUP','古巴比索','🇨🇺','',2],
  ['CVE','佛得角埃斯库多','🇨🇻','',2],
  ['CZK','捷克克朗','🇨🇿','Kč',2],
  ['DJF','吉布提法郎','🇩🇯','',0],
  ['DKK','丹麦克朗','🇩🇰','kr',2],
  ['DOP','多米尼加比索','🇩🇴','',2],
  ['DZD','阿尔及利亚第纳尔','🇩🇿','',2],
  ['EGP','埃及镑','🇪🇬','',2],
  ['ERN','厄立特里亚纳克法','🇪🇷','',2],
  ['ETB','埃塞俄比亚比尔','🇪🇹','',2],
  ['FJD','斐济元','🇫🇯','',2],
  ['FKP','福克兰群岛镑','🇫🇰','',2],
  ['GEL','格鲁吉亚拉里','🇬🇪','',2],
  ['GGP','根西岛镑','🇬🇬','',2],
  ['GHS','加纳塞地','🇬🇭','',2],
  ['GIP','直布罗陀镑','🇬🇮','',2],
  ['GMD','冈比亚达拉西','🇬🇲','',2],
  ['GNF','几内亚法郎','🇬🇳','',0],
  ['GTQ','危地马拉格查尔','🇬🇹','',2],
  ['GYD','圭亚那元','🇬🇾','',2],
  ['HNL','洪都拉斯伦皮拉','🇭🇳','',2],
  ['HRK','克罗地亚库纳','🇭🇷','',2],
  ['HTG','海地古德','🇭🇹','',2],
  ['HUF','匈牙利福林','🇭🇺','Ft',0],
  ['ILS','以色列新谢克尔','🇮🇱','₪',2],
  ['IMP','马恩岛镑','🇮🇲','',2],
  ['IQD','伊拉克第纳尔','🇮🇶','',3],
  ['IRR','伊朗里亚尔','🇮🇷','',2],
  ['ISK','冰岛克朗','🇮🇸','',0],
  ['JEP','泽西岛镑','🇯🇪','',2],
  ['JMD','牙买加元','🇯🇲','',2],
  ['JOD','约旦第纳尔','🇯🇴','',3],
  ['KES','肯尼亚先令','🇰🇪','',2],
  ['KGS','吉尔吉斯斯坦索姆','🇰🇬','',2],
  ['KHR','柬埔寨瑞尔','🇰🇭','',2],
  ['KMF','科摩罗法郎','🇰🇲','',0],
  ['KPW','朝鲜圆','🇰🇵','',2],
  ['KWD','科威特第纳尔','🇰🇼','',3],
  ['KYD','开曼群岛元','🇰🇾','',2],
  ['KZT','哈萨克斯坦坚戈','🇰🇿','₸',2],
  ['LAK','老挝基普','🇱🇦','',0],
  ['LBP','黎巴嫩镑','🇱🇧','',2],
  ['LKR','斯里兰卡卢比','🇱🇰','',2],
  ['LRD','利比里亚元','🇱🇷','',2],
  ['LSL','莱索托洛蒂','🇱🇸','',2],
  ['LYD','利比亚第纳尔','🇱🇾','',3],
  ['MAD','摩洛哥迪拉姆','🇲🇦','',2],
  ['MDL','摩尔多瓦列伊','🇲🇩','',2],
  ['MGA','马达加斯加阿里亚里','🇲🇬','',0],
  ['MKD','北马其顿第纳尔','🇲🇰','',2],
  ['MMK','缅甸元','🇲🇲','',2],
  ['MNT','蒙古图格里克','🇲🇳','',2],
  ['MRU','毛里塔尼亚乌吉亚','🇲🇷','',2],
  ['MUR','毛里求斯卢比','🇲🇺','',2],
  ['MVR','马尔代夫拉菲亚','🇲🇻','',2],
  ['MWK','马拉维克瓦查','🇲🇼','',2],
  ['MXN','墨西哥比索','🇲🇽','MX$',2],
  ['MZN','莫桑比克梅蒂卡尔','🇲🇿','',2],
  ['NAD','纳米比亚元','🇳🇦','',2],
  ['NGN','尼日利亚奈拉','🇳🇬','₦',2],
  ['NIO','尼加拉瓜科尔多瓦','🇳🇮','',2],
  ['NOK','挪威克朗','🇳🇴','kr',2],
  ['NPR','尼泊尔卢比','🇳🇵','',2],
  ['OMR','阿曼里亚尔','🇴🇲','',3],
  ['PAB','巴拿马巴波亚','🇵🇦','',2],
  ['PEN','秘鲁索尔','🇵🇪','',2],
  ['PGK','巴布亚新几内亚基那','🇵🇬','',2],
  ['PKR','巴基斯坦卢比','🇵🇰','',2],
  ['PLN','波兰兹罗提','🇵🇱','zł',2],
  ['PYG','巴拉圭瓜拉尼','🇵🇾','',0],
  ['QAR','卡塔尔里亚尔','🇶🇦','',2],
  ['RON','罗马尼亚列伊','🇷🇴','',2],
  ['RSD','塞尔维亚第纳尔','🇷🇸','',2],
  ['RWF','卢旺达法郎','🇷🇼','',0],
  ['SAR','沙特里亚尔','🇸🇦','﷼',2],
  ['SBD','所罗门群岛元','🇸🇧','',2],
  ['SCR','塞舌尔卢比','🇸🇨','',2],
  ['SDG','苏丹镑','🇸🇩','',2],
  ['SEK','瑞典克朗','🇸🇪','kr',2],
  ['SHP','圣赫勒拿镑','🇸🇭','',2],
  ['SLE','塞拉利昂利昂','🇸🇱','',2],
  ['SOS','索马里先令','🇸🇴','',2],
  ['SRD','苏里南元','🇸🇷','',2],
  ['SSP','南苏丹镑','🇸🇸','',2],
  ['STN','圣多美和普林西比多布拉','🇸🇹','',2],
  ['SVC','萨尔瓦多科朗','🇸🇻','',2],
  ['SYP','叙利亚镑','🇸🇾','',2],
  ['SZL','斯威士兰里兰吉尼','🇸🇿','',2],
  ['TJS','塔吉克斯坦索莫尼','🇹🇯','',2],
  ['TMT','土库曼斯坦马纳特','🇹🇲','',2],
  ['TND','突尼斯第纳尔','🇹🇳','',3],
  ['TOP','汤加潘加','🇹🇴','',2],
  ['TRY','土耳其里拉','🇹🇷','₺',2],
  ['TTD','特立尼达和多巴哥元','🇹🇹','',2],
  ['TZS','坦桑尼亚先令','🇹🇿','',2],
  ['UAH','乌克兰格里夫纳','🇺🇦','₴',2],
  ['UGX','乌干达先令','🇺🇬','',0],
  ['UYU','乌拉圭比索','🇺🇾','',2],
  ['UZS','乌兹别克斯坦苏姆','🇺🇿','',2],
  ['VES','委内瑞拉玻利瓦尔','🇻🇪','',2],
  ['VUV','瓦努阿图瓦图','🇻🇺','',0],
  ['WST','萨摩亚塔拉','🇼🇸','',2],
  ['XAF','中非法郎','🇨🇲','',0],
  ['XCD','东加勒比元','🇦🇬','',2],
  ['XDR','特别提款权','🌐','',2],
  ['XOF','西非法郎','🇸🇳','',0],
  ['XPF','太平洋法郎','🇵🇫','',0],
  ['YER','也门里亚尔','🇾🇪','',2],
  ['ZAR','南非兰特','🇿🇦','R',2],
  ['ZMW','赞比亚克瓦查','🇿🇲','',2],
];

const META = {};
for (const [code, name, flag, sym, dec] of META_LIST) {
  META[code] = { code, name, flag, sym: sym || '', dec };
}

const DEFAULT_CODES = ['CNY', 'USD', 'GBP', 'EUR', 'JPY', 'HKD', 'SGD'];
const RECOMMENDED = ['CNY', 'USD', 'EUR', 'GBP', 'JPY', 'HKD', 'SGD', 'KRW', 'TWD', 'THB', 'MYR', 'AUD'];

const FALLBACK_DATE = '2026-12-21';
const FALLBACK_RAW = {

aed:3.67250275,afn:66.50113826,all:83.78363019,amd:359.51493313,ang:1.7904036,aoa:918.00028457,ars:1623.88890439,aud:1.54397096,awg:1.80000112,azn:1.70127474,bam:1.83204655,bbd:2.00822525,bdt:124.93097044,bgn:1.81371081,bhd:0.37789714,bif:3016.48248519,bmd:1,bnd:1.30482844,bob:11.79055337,brl:5.67870141,bsd:1.00231584,btn:92.58024742,bwp:14.47411485,byn:3.04368078,bzd:2.00962842,cad:1.44058576,cdf:2315.00112141,chf:0.86755543,clp:1012.44047155,cny:6.70595322,cop:3435.25148929,crc:442.54844631,cup:24.05480035,cve:103.28794735,czk:22.91603451,djf:178.48830287,dkk:6.99787325,dop:61.5638222,dzd:140.44597752,egp:54.24683047,ern:15.00000655,etb:162.22647188,eur:0.93607015,fjd:2.34255113,fkp:0.78310787,gbp:0.78267072,gel:2.58498768,ggp:0.78310787,ghs:12.01630447,gip:0.78310787,gmd:73.99985116,gnf:8974.59677468,gtq:7.68207875,gyd:210.5382394,hkd:7.83407314,hnl:26.92528382,hrk:6.98704292,htg:131.5213892,huf:342.45464927,idr:18419.35798692,ils:3.322098,imp:0.78310787,inr:92.34654347,iqd:1521.24088268,irr:2032334.38062672,isk:127.67977695,jep:0.78310787,jmd:159.25194703,jod:0.70901604,jpy:161.73804264,kes:130.3899584,kgs:87.44933801,khr:4082.14997342,kmf:459.99997566,kpw:900.00074043,krw:1335.57080154,kwd:0.30903982,kyd:0.83621393,kzt:465.58963527,lak:22670.0821542,lbp:89755.98130574,lkr:334.06326149,lrd:162.06273729,lsl:17.74329212,lyd:6.55121427,mad:10.38097026,mdl:18.6507438,mga:4634.12781289,mkd:57.70692392,mmk:2099.51594408,mnt:3623.74974632,mop:8.09789141,mru:41.14390674,mur:47.19826153,mvr:15.40987142,mwk:1738.00844429,mxn:20.10270843,myr:4.18930147,mzn:63.54963044,nad:17.76423388,ngn:1378.3406275,nio:36.8826739,nok:9.96406427,npr:147.95339588,nzd:1.86600624,omr:0.38509177,pab:1.00351307,pen:3.48246179,pgk:4.53401679,php:64.19301205,pkr:277.31132289,pln:4.14623194,pyg:6278.04221489,qar:3.65800396,ron:4.996603,rsd:110.28996364,rub:83.45428421,rwf:1482.20982855,sar:3.76139853,sbd:8.139935,scr:14.69237178,sdg:601.50279043,sek:10.52744932,sgd:1.30213536,shp:0.78137239,sle:23.50109239,sos:572.78680534,srd:37.61951837,ssp:6047.13635079,stn:22.92269933,svc:8.78085755,syp:13002.00597494,szl:17.73850974,thb:34.15951291,tjs:9.28219239,tmt:3.51000191,tnd:3.09343946,top:2.40776152,try:51.44090215,ttd:6.80289545,twd:33.04700102,tzs:2774.40920962,uah:45.35784745,ugx:4339.8454492,usd:1,uyu:41.91842991,uzs:12205.52259861,ves:938.74555741,vnd:26102.51131896,vuv:122.53579626,wst:2.85628796,xaf:614.02176925,xcd:2.70255154,xdr:0.70705217,xof:614.02176925,xpf:111.70288197,yer:236.52513255,zar:17.731258,zmw:22.02554255

};

/* ================= 状态 ================= */
const LS_KEY = 'fx.v1';
const state = {
  codes: DEFAULT_CODES.slice(),
  anchor: 'CNY',
  amount: '1',
  rates: {},
  rateDate: FALLBACK_DATE,
  ts: 0,
  loading: false,
  failed: false,
};

for (const k in FALLBACK_RAW) state.rates[k.toUpperCase()] = FALLBACK_RAW[k];
state.rates.USD = 1;

/* ================= 小工具 ================= */
const $ = (sel, root = document) => root.querySelector(sel);

function decimalsOf(code) { return META[code] ? META[code].dec : 2; }

function fmtAmount(v, code) {
  if (!isFinite(v)) return '';
  let d = decimalsOf(code);
  if (v !== 0) {
    if (Math.abs(v) < 1) d = Math.max(d, 4);
    while (d < 8 && Math.abs(v) < Math.pow(10, -d)) d++;
  }
  return new Intl.NumberFormat('zh-CN', { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
}

function fmtRate(v) {
  if (!isFinite(v) || v <= 0) return '—';
  const d = v >= 10 ? 2 : v >= 0.01 ? 4 : 6;
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: d }).format(v);
}

/* 双列卡片中金额输入框占满整行，由 CSS 控制宽度 */
function fitAmt(el) {
  if (el) el.style.width = '';
}

function sanitize(raw) {
  let s = String(raw).replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
  s = s.replace(/[，。．]/g, '.').replace(/[^\d.]/g, '');
  const i = s.indexOf('.');
  if (i >= 0) s = s.slice(0, i + 1) + s.slice(i + 1).replace(/\./g, '');
  s = s.replace(/^0+(?=\d)/, '');
  if (s.charAt(0) === '.') s = '0' + s;
  return s.slice(0, 18);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

let toastTimer = null;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1700);
}

/* ================= 持久化 ================= */
function save() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({
      codes: state.codes,
      anchor: state.anchor,
      amount: state.amount,
      rates: state.rates,
      rateDate: state.rateDate,
      ts: state.ts,
    }));
  } catch (e) { /* 隐私模式等场景忽略 */ }
}

function loadSaved() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch (e) {}
  if (!saved || typeof saved !== 'object') return;
  if (Array.isArray(saved.codes)) {
    const codes = saved.codes.filter(c => META[c]);
    if (codes.length) state.codes = Array.from(new Set(codes));
  }
  if (META[saved.anchor] && state.codes.includes(saved.anchor)) state.anchor = saved.anchor;
  else if (!state.codes.includes(state.anchor)) state.anchor = state.codes[0];
  if (typeof saved.amount === 'string') {
    const a = sanitize(saved.amount);
    const n = parseFloat(a);
    if (a !== '' && isFinite(n) && n > 0) state.amount = a;
  }
  if (saved.rates && typeof saved.rates === 'object') {
    const merged = Object.assign({}, state.rates);
    for (const code in META) {
      const v = saved.rates[code];
      if (typeof v === 'number' && isFinite(v) && v > 0) merged[code] = v;
    }
    merged.USD = 1;
    state.rates = merged;
  }
  if (typeof saved.rateDate === 'string') state.rateDate = saved.rateDate;
  if (typeof saved.ts === 'number') state.ts = saved.ts;
}

/* ================= 渲染 ================= */
const cardsEl = $('#cards');
const wrapEl = code => $('.card-wrap[data-code="' + code + '"]');
const amtEl = code => { const w = wrapEl(code); return w ? w.querySelector('.amt') : null; };
const rateEl = code => { const w = wrapEl(code); return w ? w.querySelector('.rate-line') : null; };

/* ---------- 滑动删除 ---------- */
const ACTION_W = 62;
let openedWrap = null;
let editing = null; // 正在编辑的金额框（点击后先清空，不换算）

function setSwipe(wrap, x, animate) {
  const card = wrap && wrap.querySelector('.card');
  if (!card) return;
  card.style.transition = animate ? '' : 'none';
  card.style.transform = x ? 'translate3d(' + x + 'px,0,0)' : 'translate3d(0,0,0)';
  const p = Math.max(0, Math.min(1, Math.abs(x) / ACTION_W));
  wrap.style.setProperty('--s', (0.3 + 0.7 * p).toFixed(3));
  wrap.classList.toggle('reveal', p > 0.01);
}

function closeSwipeAll() {
  if (!openedWrap) return;
  setSwipe(openedWrap, 0, true);
  openedWrap = null;
}

function attachSwipe(wrap) {
  const card = wrap.querySelector('.card');
  const code = wrap.dataset.code;
  let pid = null, sx = 0, sy = 0, base = 0, axis = '', moved = false, t0 = 0, suppressClick = false;

  card.addEventListener('pointerdown', e => {
    if (dragSort || wrap.classList.contains('active')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('.drag-handle, .desk-del')) return;
    if (openedWrap && openedWrap !== wrap) closeSwipeAll();
    pid = e.pointerId; sx = e.clientX; sy = e.clientY;
    base = (wrap === openedWrap) ? -ACTION_W : 0;
    axis = ''; moved = false; t0 = Date.now();
  });

  card.addEventListener('pointermove', e => {
    if (pid === null || e.pointerId !== pid || dragSort) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!axis) {
      if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
      axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (axis === 'x') {
        try { card.setPointerCapture(pid); } catch (err) {}
        if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      }
    }
    if (axis !== 'x') return;
    moved = true;
    const raw = base + dx;
    const x = raw > 0 ? 0 : Math.max(raw, -ACTION_W);
    setSwipe(wrap, x, false);
  });

  function finish(e) {
    if (pid === null || e.pointerId !== pid) return;
    if (dragSort) { pid = null; axis = ''; return; }
    const dx = e.clientX - sx;
    const dt = Date.now() - t0;
    const wasAxis = axis;
    pid = null; axis = '';
    if (wasAxis === 'x' && moved) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 80);
      const cur = base + dx;
      const open = cur < -ACTION_W * 0.42 || (dx < -22 && dt < 280);
      if (open) {
        if (openedWrap && openedWrap !== wrap) setSwipe(openedWrap, 0, true);
        setSwipe(wrap, -ACTION_W, true);
        openedWrap = wrap;
      } else {
        setSwipe(wrap, 0, true);
        if (openedWrap === wrap) openedWrap = null;
      }
    }
  }
  card.addEventListener('pointerup', finish);
  card.addEventListener('pointercancel', e => {
    if (pid === null || e.pointerId !== pid) return;
    pid = null; axis = '';
    if (dragSort) return;
    setSwipe(wrap, openedWrap === wrap ? -ACTION_W : 0, true);
  });

  // 拖动结束后不触发输入框聚焦；点已展开的卡片则收起
  card.addEventListener('click', e => {
    if (suppressClick) { suppressClick = false; e.preventDefault(); e.stopPropagation(); return; }
    if (openedWrap && openedWrap !== wrap) {
      closeSwipeAll();
      return;
    }
    if (openedWrap === wrap) {
      e.preventDefault(); e.stopPropagation();
      setSwipe(wrap, 0, true); openedWrap = null;
    }
  }, true);

  card.addEventListener('focusin', () => {
    if (openedWrap === wrap) { setSwipe(wrap, 0, true); openedWrap = null; }
    else if (openedWrap) closeSwipeAll();
  });

  wrap.querySelector('.swipe-del').addEventListener('click', () => requestRemove(code));
  const desk = wrap.querySelector('.desk-del');
  if (desk) desk.addEventListener('click', () => requestRemove(code));
}

/* ---------- 拖拽排序（dnd-kit，常驻手柄，无需开启排序模式） ---------- */
let dndManager = null;
let dndSortables = [];
let dragSort = null; // 正在拖动时非空，供滑动删除等忽略事件

function destroySorting() {
  if (dragSort) {
    dragSort = null;
    document.body.classList.remove('reordering');
  }
  for (const sortable of dndSortables) {
    try { sortable.destroy(); } catch (err) {}
  }
  dndSortables = [];
  if (dndManager) {
    try { dndManager.destroy(); } catch (err) {}
    dndManager = null;
  }
}

function blockPageScroll(e) {
  if (dragSort) e.preventDefault();
}
document.addEventListener('touchmove', blockPageScroll, { passive: false });

function setupSorting() {
  destroySorting();
  const wraps = Array.from(cardsEl.children).filter(el => el.classList.contains('card-wrap') && !el.classList.contains('active'));
  if (!wraps.length) return;

  const pointerSensor = PointerSensor.configure({
    activationConstraints(event) {
      // 鼠标在拖动柄上按下即可开始；触摸/触控笔移动 5px 即开始，避免必须长按
      if (event.pointerType === 'mouse') return undefined;
      return [new PointerActivationConstraints.Distance({ value: 5 })];
    },
  });

  dndManager = new DragDropManager({ sensors: [pointerSensor, KeyboardSensor] });

  dndManager.monitor.addEventListener('dragstart', event => {
    const source = event.operation.source;
    if (!source) return;
    closeSwipeAll();
    dragSort = { wrap: source.element || null };
    document.body.classList.add('reordering');
    if (source.element) source.element.classList.add('dragging');
  });

  dndManager.monitor.addEventListener('dragend', event => {
    const source = event.operation.source;
    if (source && source.element) source.element.classList.remove('dragging');
    dragSort = null;
    document.body.classList.remove('reordering');
    if (event.canceled || !source || !isSortable(source)) return;
    const { initialIndex, index } = source;
    if (initialIndex === index) return;
    const visible = state.codes.filter(c => c !== state.anchor);
    if (initialIndex < 0 || initialIndex >= visible.length || index < 0 || index >= visible.length) return;
    const [moved] = visible.splice(initialIndex, 1);
    visible.splice(index, 0, moved);
    state.codes = [state.anchor, ...visible];
    save();
  });

  wraps.forEach((wrap, index) => {
    const sortable = new Sortable({
      id: wrap.dataset.code,
      index,
      group: 'currencies',
      element: wrap,
      handle: wrap.querySelector('.drag-handle'),
      transition: { duration: 180, easing: 'cubic-bezier(.2,.8,.2,1)' },
    }, dndManager);
    dndSortables.push(sortable);
  });
}

/* ---------- 卡片 ---------- */
function buildCard(code) {
  const m = META[code];
  const wrap = document.createElement('div');
  wrap.className = 'card-wrap';
  wrap.dataset.code = code;
  wrap.innerHTML =
    '<div class="swipe-actions">' +
      '<button class="swipe-del" type="button" aria-label="删除 ' + escapeHtml(m.name) + '">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>' +
        '<span>删除</span>' +
      '</button>' +
    '</div>' +
    '<div class="card">' +
      '<div class="top-row">' +
        '<span class="flag" aria-hidden="true">' + m.flag + '</span>' +
        '<em class="base-tag">基准</em>' +
        '<button class="desk-del" type="button" aria-label="删除 ' + escapeHtml(m.name) + '" title="删除">×</button>' +
        '<button class="drag-handle" type="button" aria-label="拖动排序" title="拖动排序">≡</button>' +
      '</div>' +
      '<div class="code-line">' +
        '<span class="cur-name">' + escapeHtml(m.name) + '</span>' +
        '<span class="cur-meta">' + escapeHtml((m.sym ? m.sym + ' ' : '') + code) + '</span>' +
      '</div>' +
      '<input class="amt" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="' + escapeHtml(m.name) + '金额">' +
      '<div class="rate-line"></div>' +
    '</div>';

  const input = wrap.querySelector('.amt');
  input.addEventListener('focus', () => {
    // 点击后先清空，方便输入新数字：此时不换算，不输入就失焦则还原
    editing = { code, input, prevAnchor: state.anchor, prevAmount: state.amount };
    input.value = '';
    fitAmt(input);
  });
  input.addEventListener('input', () => {
    // 即使输入框原本已经获得焦点，也要建立编辑快照，保证输入 0/空值后失焦可恢复
    if (!editing || editing.input !== input) {
      editing = { code, input, prevAnchor: state.anchor, prevAmount: state.amount };
    }
    const clean = sanitize(input.value);
    if (clean !== input.value) {
      input.value = clean;
      try { input.setSelectionRange(clean.length, clean.length); } catch (err) {}
    }
    fitAmt(input);
    // 空值或 0 期间先不换算（金额必须大于 0）
    const n = parseFloat(clean);
    if (clean === '' || !isFinite(n) || n <= 0) return;
    if (!editing) editing = { code, input, prevAnchor: state.anchor, prevAmount: state.amount };
    const prevAnchor = state.anchor;
    state.anchor = code;
    state.amount = clean;
    recalc(code);
    if (prevAnchor !== code) setupSorting();
  });
  function finishEdit() {
    if (!editing || editing.input !== input || editing.code !== code) return;
    const raw = sanitize(input.value);
    const num = parseFloat(raw);
    if (raw === '' || !isFinite(num) || num <= 0) {
      // 没有输入有效数字（空或 0）→ 还原原数字
      const prevAnchor = editing.prevAnchor, prevAmount = editing.prevAmount;
      const changed = state.anchor !== prevAnchor;
      editing = null;
      state.anchor = prevAnchor;
      state.amount = prevAmount;
      recalc(null);
      if (changed) setupSorting();
      return;
    }
    const finalRaw = raw.replace(/\.$/, '');
    editing = null;
    state.anchor = code;
    state.amount = finalRaw;
    recalc(null);
    save();
  }
  // blur 在部分 WebView/软键盘切换场景不一定按预期触发，focusout 作为兜底；重复调用会自动无害返回
  input.addEventListener('blur', finishEdit);
  input.addEventListener('focusout', finishEdit);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') input.blur(); });

  attachSwipe(wrap);
  return wrap;
}

function renderCards() {
  openedWrap = null;
  cardsEl.innerHTML = '';
  for (const code of state.codes) cardsEl.appendChild(buildCard(code));
  recalc(null);
  setupSorting();
}

function recalc(skipCode) {
  const { anchor, amount, rates, codes } = state;
  const num = parseFloat(amount);
  const valid = amount !== '' && isFinite(num);
  for (const code of codes) {
    const el = amtEl(code);
    if (!el) continue;
    if (code === skipCode || (editing && editing.code === code)) { fitAmt(el); continue; }
    if (code === anchor) { el.value = amount; fitAmt(el); continue; }
    if (!valid || !rates[anchor] || !rates[code]) { el.value = ''; fitAmt(el); continue; }
    el.value = fmtAmount(num / rates[anchor] * rates[code], code);
    fitAmt(el);
  }
  updateRateLines();
  updateActive();
}

function updateActive() {
  const wraps = cardsEl.children;
  for (let i = 0; i < wraps.length; i++) {
    wraps[i].classList.toggle('active', wraps[i].dataset.code === state.anchor);
  }
}

function updateRateLines() {
  const { anchor, rates } = state;
  const unit = rates[anchor];
  for (const code of state.codes) {
    const el = rateEl(code);
    if (!el) continue;
    let txt = '';
    if (code === anchor) {
      if (code === 'CNY') txt = '基准货币 · 1 CNY';
      else if (unit && rates.CNY) txt = '1 ' + code + ' = ' + fmtRate(rates.CNY / unit) + ' CNY';
    } else if (unit && rates[code]) {
      txt = '1 ' + anchor + ' = ' + fmtRate(rates[code] / unit) + ' ' + code;
    }
    el.textContent = txt;
  }
}

/* ================= 增删货币 ================= */
function addCode(code) {
  if (!META[code] || state.codes.includes(code)) return;
  closeSwipeAll();
  state.codes.push(code);
  renderCards();
  save();
  if (!sheet.hidden) renderSheet(searchEl.value);
  toast('已添加 ' + META[code].name + ' ' + code);
}

function requestRemove(code) {
  if (state.codes.length <= 1) {
    toast('至少保留一种货币');
    closeSwipeAll();
    return;
  }
  const wrap = wrapEl(code);
  if (!wrap || wrap.classList.contains('removing')) return;
  if (openedWrap === wrap) openedWrap = null;
  wrap.classList.add('removing');
  setTimeout(() => removeCode(code), 170);
}

function removeCode(code) {
  if (state.codes.length <= 1) { toast('至少保留一种货币'); return; }
  const idx = state.codes.indexOf(code);
  if (idx < 0) return;
  const wasAnchor = state.anchor === code;
  state.codes.splice(idx, 1);
  if (wasAnchor) {
    const next = state.codes[0];
    const el = amtEl(next);
    state.anchor = next;
    state.amount = sanitize(el ? el.value : '');
  }
  renderCards();
  save();
  if (!sheet.hidden) renderSheet(searchEl.value);
  toast('已移除 ' + code);
}

/* ================= 汇率数据 ================= */
const SOURCES = [
  {
    url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json',
    parse: d => ({ date: d && d.date, rates: pickRates(d && d.usd, false) }),
  },
  {
    url: 'https://latest.currency-api.pages.dev/v1/currencies/usd.json',
    parse: d => ({ date: d && d.date, rates: pickRates(d && d.usd, false) }),
  },
  {
    url: 'https://api.frankfurter.app/latest?from=USD',
    parse: d => ({ date: d && d.date, rates: pickRates(d && d.rates, true) }),
  },
];

function pickRates(obj, upper) {
  const out = { USD: 1 };
  if (!obj) return out;
  for (const code in META) {
    const v = obj[upper ? code : code.toLowerCase()];
    if (typeof v === 'number' && isFinite(v) && v > 0) out[code] = v;
  }
  return out;
}

async function fetchJson(url, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function setLoading(on) {
  state.loading = on;
  updateStatus();
}

function updateStatus(override) {
  const el = $('#status');
  if (override) { el.textContent = override; return; }
  if (state.loading) {
    el.className = 'loading';
    el.textContent = '正在更新汇率…';
    return;
  }
  const short = /^\d{4}-\d{2}-\d{2}$/.test(state.rateDate) ? state.rateDate.slice(5) : state.rateDate;
  let s = '汇率 ' + short;
  if (state.failed) {
    el.className = 'offline';
    s += state.ts ? ' · 离线缓存' : ' · 内置备用';
  } else {
    el.className = '';
    if (state.ts) {
      const t = new Date(state.ts);
      const pad = n => String(n).padStart(2, '0');
      s += ' · ' + pad(t.getHours()) + ':' + pad(t.getMinutes()) + ' 更新';
    }
  }
  el.textContent = s;
}

let fetchRun = 0;
async function fetchRates(manual) {
  if (state.loading) return;
  const run = ++fetchRun;
  state.failed = false;
  setLoading(true);
  let ok = false;
  for (const src of SOURCES) {
    if (run !== fetchRun) return;
    try {
      const data = await fetchJson(src.url, 8000);
      if (run !== fetchRun) return;
      const parsed = src.parse(data);
      if (!parsed || !parsed.rates || Object.keys(parsed.rates).length < 5) continue;
      const merged = Object.assign({}, state.rates);
      for (const code in parsed.rates) merged[code] = parsed.rates[code];
      merged.USD = 1;
      state.rates = merged;
      if (parsed.date) state.rateDate = parsed.date;
      state.ts = Date.now();
      save();
      recalc(state.anchor);
      ok = true;
      break;
    } catch (e) { /* 尝试下一个数据源 */ }
  }
  if (!ok) state.failed = true;
  setLoading(false);
  if (manual) toast(ok ? '汇率已更新' : '刷新失败，已使用缓存汇率');
}

/* ================= 添加货币面板 ================= */
const sheet = $('#sheet');
const searchEl = $('#search');

function openSheet() {
  closeSwipeAll();
  searchEl.value = '';
  renderSheet('');
  sheet.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeSheet() {
  sheet.hidden = true;
  document.body.style.overflow = '';
  searchEl.blur();
}

function renderSheet(q) {
  const query = String(q || '').trim().toLowerCase();
  $('#recWrap').style.display = query ? 'none' : '';
  $('#allTitle').textContent = query ? '搜索结果' : '全部货币';

  const recEl = $('#recList');
  recEl.innerHTML = RECOMMENDED.map(code => {
    const m = META[code];
    return '<button class="rec-chip' + (state.codes.includes(code) ? ' on' : '') + '" type="button" data-code="' + code + '">' +
      '<span class="flag" aria-hidden="true">' + m.flag + '</span><b>' + code + '</b></button>';
  }).join('');

  const items = META_LIST.filter(([code, name]) =>
    !query || code.toLowerCase().indexOf(query) >= 0 || name.toLowerCase().indexOf(query) >= 0
  );
  const listEl = $('#curList');
  if (!items.length) {
    listEl.innerHTML = '<div class="empty">没有找到相关货币</div>';
    return;
  }
  listEl.innerHTML = items.map(([code, name, flag]) => {
    const added = state.codes.includes(code);
    return '<div class="cur-row' + (added ? ' added' : '') + '" data-code="' + code + '">' +
      '<span class="flag" aria-hidden="true">' + flag + '</span>' +
      '<div class="meta"><b>' + code + '</b><span>' + escapeHtml(name) + '</span></div>' +
      '<span class="state">' + (added ? '已添加' : '添加') + '</span></div>';
  }).join('');
}

/* 清除本地缓存：恢复默认币种/金额/基准，并重新拉取汇率 */
function clearLocalCache() {
  try { localStorage.removeItem(LS_KEY); } catch (err) {}
  const wasLoading = state.loading;
  fetchRun++;
  editing = null;
  closeSwipeAll();
  closeSheet();
  state.codes = DEFAULT_CODES.slice();
  state.anchor = 'CNY';
  state.amount = '1';
  state.rates = {};
  for (const k in FALLBACK_RAW) state.rates[k.toUpperCase()] = FALLBACK_RAW[k];
  state.rates.USD = 1;
  state.rateDate = FALLBACK_DATE;
  state.ts = 0;
  state.failed = false;
  setLoading(false);
  renderCards();
  updateStatus();
  toast('已重置为默认');
  if (!wasLoading) fetchRates(false);
}

/* ================= 事件绑定 ================= */
$('#addBtn').addEventListener('click', openSheet);
$('#clearBtn').addEventListener('click', clearLocalCache);
window.addEventListener('resize', () => { document.querySelectorAll('.amt').forEach(el => fitAmt(el)); });
$('#sheetMask').addEventListener('click', closeSheet);
$('#sheetClose').addEventListener('click', closeSheet);
searchEl.addEventListener('input', () => renderSheet(searchEl.value));

sheet.addEventListener('click', e => {
  const row = e.target.closest('.cur-row');
  if (row) {
    const code = row.dataset.code;
    if (state.codes.includes(code)) removeCode(code);
    else addCode(code);
    return;
  }
  const chip = e.target.closest('.rec-chip');
  if (chip) {
    const code = chip.dataset.code;
    if (state.codes.includes(code)) { toast('已在列表中'); return; }
    addCode(code);
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !sheet.hidden) closeSheet();
});

/* ================= 启动 ================= */
(function boot() {
  loadSaved();
  renderCards();
  setLoading(false);
  const stale = !state.ts || Date.now() - state.ts > 12 * 3600 * 1000;
  if (stale && navigator.onLine !== false) fetchRates(false);
})();
