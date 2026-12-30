(function(){
"use strict";

/* ================= 내장 자료 (생성 스크립트가 채움) ================= */
const TERM_Y0 = 1930, TERM_Y1 = 2035;
const LUNAR_Y0 = 1930, LUNAR_Y1 = 2026;
const TERM_B36 = "60r4cf6b55g169r6ha82k8il8ms9c18ck8036ak4m56kq5pk6ja6qu8c68s98wh9lr8ma89s6k94vt5qd4v65ov5wg7hs7xw8238ra7rq7f65pn4195zv54q5yi6657rk87q8bx91481j7oz5zg4b469q5ek6876fp8108h48lc9al8b37yl6924kp6ja5o26ho6p68ai8qo8v09kc8ku8896in4u55op4tj5n95uv7ga7wj80x8q87qr7e65ok4025yk53d5x364n7py8618ab8zn8077nq5y749r68a5d166n6e77zj8fp8k099d8a07xm6844jm6i25mp6g96ns8968pf8tu9j98jw87h6i04tk5o04sn5m45tk7ew7v37zh8ou7pf7cy5ng3z25xm52d5vy63f7or84y89c8yq7zc7mw5xe49167l5cc65v6d97yg8ei8iu98a88z7wn6774is6hb5lz6fh6mv8838o78sj9hy8in8696gr4sb5ms4ri5l45sn7e07u77yk8nx7oj7c45mm3y75wq51g5v162h7nr83t8828xd7xy7lk5w447s66d5b364l6c17xb8dg8hr97587r7vc65u4he6fw5kk6e36lj86w8n58rl9h18ho8586fo4r65lm4q95js5r87cj7sq7x58mk7n77aq5l53wn5v34zs5td60v7m882f86u8wb7x07kl5v346l64z59k6316af7vp8bv8ga95s86k7ua64u4gd6er5j96cl6jx8568ld8pu9fc8g383q6ea4pt5k74or5i65pk7ax7r77vq8l87ly79k5k23vm5u24yp5s45zg7kn80r8558um7vd7j15tl45763p58b61q6917u78ab8eq9498537ss63c4eu6d75hr6b66ij83u8k28ok9e48ex82n6d64oo5j04nj5gy5oc79m7ps7u78jo7ke7825im3u75sm4x75qm5y17jc7zk8408ti7u87hw5sg44162h57060d67o7sx8958dn9378407rq62a4du6c95gr6a36hc82k8is8nc9cy8dq81d6bu4nb5ho4m85fn5n178d7oo7t98ix7jq77e5hv3ta5rn4w65pl5wy7i77yc82t8sf7ta7h25rn43561h55y5z966j7rr87y8cf92282z7qt61e4cw6b55fj68s6g281e8hp8mc9c08cw80p6ba4mt5h44li5er5m07787ng7rz8hm7if7655gq3sa5qp4v75oi5vq7gx7x581o8rb7s77fy5qi42260f54w5y665e7qj86p8b890x81v7pq60c4bv6a65el67t6f08058gb8ku9ah8bd7z569q4l75fi4jx5d85kj75u7m37qn8ga7h574w5fh3qz5pb4tr5n25ub7fk7vq8078pt7qn7ef5p240m5yy53e5wm63s7oz85689q8ze80a7o15yl4a168b5co65w6d57yf8es8ji99b8a97y068i4jw5e44ih5bp5iy7477kg7p38eu7fr73j5e13pg5np4s25la5sj7dr7u17yn8of7pg7da5nw3zc5xj51t5uy6247nb83l8898y37z67n55xu49b67i5bq64r6bu7wz8d98hx97q88r7wm6794ir5d04ha5ae5hj72r7j27ns8dm7en72h5d33ol5mw4ra5kg5rk7co7su7xg8n87oa7c75mv3yf5wq5135u961b7md82i8728wv7xy7lw5wk4806685ai63n6at7w18cb8h096u87x7vu66h4hx5c44gf59k5gs7207i97mt8cj7di71d5c13nj5lt4q55jb5qh7bo7rx7wj8ma7n87b35lr3x95vj4zt5sw6007l781i8688w27x47l05vn47465b59k62n69q7uv8b68fw95r86s7um6554gj5ap4ey5835f970h7gu7lm8bj7cm70g5az3mc5kg4oq5hv5p07a77qg7v58l17m57a45ks3w85uc4yi5rj5yk7jp7zy84n8uj7vp7jp5ud45s63u57w60u67v7t389h8ec94c85i7tg6444fj59n4dr56q5dr6yx7f87k089x7b16yy59m3l35ja4ni5gi5nh78j7os7ti8jf7km78l5j93uq5sv4x15pz5wy7i07ya8318t27uc7ie5t444k62o56t5zr66q7rt8818cr92p83w7rw62l4e05844c95595ca6xg7dr7ii88f79l6xk5893jp5hv4m15f25m37787ni7s88i47ja77a5i03tj5rq4vw5ou5vt7gv7x481v8rt7t07gz5rm4316145585y66567qd86s8bp91r8307qy61j4cw56y4b25425b56wc7cp7hi87j78r6wq57c3iq5gs4kw5dv5kx7617mc7r58h57if76h5h63sl5ql4ul5nf5ud7fi7vw80s8qw7s87ge5r542l60m54l5xd6497pd85q8am90o81y7pz60p4c45674a853259z6v27bf7gb86e77o6vp56d3ht5fw4k05cx5ju74v7l47py8g17hd75h5g83ro5ps4tu5mp5tl7ek7ur7zj8pl7qy7f25ps4155z55345vy62w7o084c8988zd80p7ot5zj4aw54w48v51q58q6tv7a87f185176b6ud5533gj5el4im5bh5ie73h7jr7ol8el7fu73x5en3q35o54s45kv5rp7cr7t57y38o97pn7dr5og3zu5xu51t5uk61f7mi82v87t8xz7zc7ne5y149c53b47a5035706s378g7de83l74z6t253q3f25d04gy59r5gn71p7i17my8d47ek72s5dl3p05my4qv5jk5qd7be7rp7wl8mq7o77ce5n73yl5wi50c5sz5zr7ku81986a8wj7xz7m55ww48a5294664yw55q6qt7777c582c73q6rv52m3e15c34g258u5fn70n7gw7ls8bz7de71l5cc3nr5lq4pn5ib5p37a37qe7vd8lo7n77bg5m93xm5vk4zf5s55yy7k080d85c8vj7wz7l55vw47a5184544xu54p6pr7657b381972o6qt51k3cy5ax4et57j5ed6zf7fs7kr8ay7ce70l5bd3mt5ks4op5hd5o57967pj7ui8kr7m87ae5l33we5ua4y35qr5xi7il7z18458ui7w07k75uu4634zx43q4wf53a6oe74u79w80771q6py50n3bz59u4dn56b5d46y57ei7jh89r7bb6zl5ae3lr5jk4n85fq5me77e7nt7sw8ja7ky79a5k53vj5tc4x15pj5w67h77xn82r8t47uo7ix5tp4534yz42q4va51y6mw73978b7yo7086oh4z93am58j4cd54x5bl6wh7cs7hs88579s6y558z3ke5ib4m45ep5lc7697mj7rh8ht7jg77t5im3ty5rs4vi5o15uq7fp7w38148rh7t37he5s743j4xd4134to50g6li71x76y7x96yr6n14xu3995764ay53k5aa6va7bo7go86y78h6wq57j3iw5gr4kh5cy5jl74j7kz7q58gl7i976k5hb3sm5qf4u45mn5tc7ed7uv8028qj7s67gf5r442d4w43zu4se4z46k570l75q7w66xu6m54ww38655w49k52258p6tp7a47f885q77h6vx56t3i55fw4ji5bx5ij73i7jx7p28fj7ha75p5gk3rw5pm4t65lj5s37d17ti7yr8pa7r07fe";
const LUNAR_B36 = "1q0k7q2902tm1y02w51m1vop26014l1w00ja1k1pri2301ta1r23652b02hh2002mi1n207e2702951x012l1m1rob2500gt1u01t91i08x72202391p0or929028a1y028l1n1vf92600yj1w00gr1k1pp324010r1r0rdn2b01at2001be1o0l4a2702451x00xi1l0er225021j1u010n1i0aw62102ol1q0ng529012i1y01wt1n0grh2700xa1v021a1j0f9p2302lh1r0rx52a028k1z02ne1o1zdm2801uj1x00wr1l0eqj2502171u0xt32c01b92101ck1p0l852a00ja1y01uj1n0gqf2700wn1w018r1j0ax62202w51r0qmx2b014d2000ja1o0hny2801ta1x02hi1k0fit2402mi1t02p11i07rp21012k1p0o8r2a00gt1z01t91m0iaz2602391v028a1j1qa222028l1r0ti52b00xm20021n1o0guv28010r1x02391l0exh2401be1t02511i07n92200xi1p0l0u29021j";

/* ================= 기본 상수 ================= */
const STEM_H = ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
const STEM_K = ["갑","을","병","정","무","기","경","신","임","계"];
const BRANCH_H = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
const BRANCH_K = ["자","축","인","묘","진","사","오","미","신","유","술","해"];
const EL_K = ["목","화","토","금","수"];
const EL_H = ["木","火","土","金","水"];
const EL_FULL = ["나무(木)","불(火)","흙(土)","쇠(金)","물(水)"];
const STEM_ELEM = [0,0,1,1,2,2,3,3,4,4];          // 갑을목 병정화 무기토 경신금 임계수
const BRANCH_ELEM = [4,2,0,0,2,1,1,2,3,3,2,4];    // 자수 축토 인목 묘목 진토 사화 오화 미토 신금 유금 술토 해수
const HOUR_NAMES = ["자시 子時 · 밤 11시~새벽 1시","축시 丑時 · 새벽 1시~3시","인시 寅時 · 새벽 3시~5시","묘시 卯時 · 새벽 5시~7시","진시 辰時 · 아침 7시~9시","사시 巳時 · 오전 9시~11시","오시 午時 · 낮 11시~오후 1시","미시 未時 · 오후 1시~3시","신시 申時 · 오후 3시~5시","유시 酉時 · 오후 5시~7시","술시 戌時 · 저녁 7시~9시","해시 亥時 · 저녁 9시~11시"];
const EL_NUM = ["3 · 8","2 · 7","5 · 0","4 · 9","1 · 6"];
const EL_COLOR = ["초록·청록","빨강·주황","노랑·황토","흰색·금색","검정·파랑"];
const EL_DIR = ["동쪽","남쪽","중앙·남서","서쪽","북쪽"];
const EL_GLOSS = {
  "용신":"용신(꼭 필요한 기운)","희신":"희신(도움을 주는 기운)","한신":"한신(무난한 기운)",
  "구신":"구신(조금 부담인 기운)","기신":"기신(피하는 게 좋은 기운)"
};

/* ================= 자료 풀기 ================= */
const TERMS = (function(){
  const out = [];
  let i = 0;
  for (let y = TERM_Y0; y <= TERM_Y1; y++) {
    const row = [];
    for (let k = 0; k < 12; k++) {
      const code = parseInt(TERM_B36.substr(i, 3), 36); i += 3;
      row.push({ day: Math.floor(code / 1440) + 1, min: code % 1440 });
    }
    out.push(row);
  }
  return out;
})();

const LUNAR = (function(){
  const out = [];
  let i = 0;
  for (let y = LUNAR_Y0; y <= LUNAR_Y1; y++) {
    const tok = LUNAR_B36.substr(i, 6); i += 6;
    const ny = parseInt(tok.substr(0, 2), 36);
    out.push({ nyM: Math.floor(ny / 32), nyD: ny % 32, bits: parseInt(tok.substr(2, 4), 36) });
  }
  return out;
})();

/* ================= 날짜 도우미 ================= */
function mod(n, m){ return ((n % m) + m) % m; }
function dayNum(y, m, d){ return Math.round(Date.UTC(y, m - 1, d) / 86400000); }
function termKey(y, i){
  const t = TERMS[y - TERM_Y0][i];
  return dayNum(y, i + 1, t.day) * 1440 + t.min;
}
function termDateTime(y, i){
  const t = TERMS[y - TERM_Y0][i];
  return { m: i + 1, d: t.day, hh: Math.floor(t.min / 60), mm: t.min % 60 };
}

/* 음력 → 양력 */
function lunarToSolar(ly, lm, ld, isLeap){
  if (ly < LUNAR_Y0 || ly > LUNAR_Y1) return null;
  const r = LUNAR[ly - LUNAR_Y0];
  const leapMonth = (r.bits >> 12) & 15;
  const leap30 = (r.bits >> 16) & 1;
  if (isLeap && leapMonth !== lm) return null;
  let off = 0;
  for (let m = 1; m < lm; m++) off += ((r.bits >> (12 - m)) & 1) ? 30 : 29;
  if (leapMonth && leapMonth < lm) off += leap30 ? 30 : 29;
  if (isLeap) off += ((r.bits >> (12 - lm)) & 1) ? 30 : 29;
  off += ld - 1;
  const d = new Date(Date.UTC(ly, r.nyM - 1, r.nyD) + off * 86400000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}

/* 양력 → 음력 (표시용) */
function solarToLunar(y, m, d){
  const t = dayNum(y, m, d);
  let ly = null;
  for (let c = Math.min(y, LUNAR_Y1); c >= Math.max(y - 1, LUNAR_Y0); c--) {
    const r = LUNAR[c - LUNAR_Y0];
    const start = dayNum(c, r.nyM, r.nyD);
    if (t < start) continue;
    let nextStart = Infinity;
    if (c + 1 <= LUNAR_Y1) nextStart = dayNum(c + 1, LUNAR[c + 1 - LUNAR_Y0].nyM, LUNAR[c + 1 - LUNAR_Y0].nyD);
    if (t < nextStart) { ly = c; break; }
  }
  if (ly === null) return null;
  const r = LUNAR[ly - LUNAR_Y0];
  let off = t - dayNum(ly, r.nyM, r.nyD);
  const leapMonth = (r.bits >> 12) & 15, leap30 = (r.bits >> 16) & 1;
  for (let mo = 1; mo <= 12; mo++) {
    const dim = ((r.bits >> (12 - mo)) & 1) ? 30 : 29;
    if (off < dim) return { y: ly, m: mo, d: off + 1, leap: false };
    off -= dim;
    if (leapMonth === mo) {
      const ldim = leap30 ? 30 : 29;
      if (off < ldim) return { y: ly, m: mo, d: off + 1, leap: true };
      off -= ldim;
    }
  }
  return null;
}

/* ================= 사주 계산 ================= */
/* hourBranch: null(모름) 또는 0..11 (子..亥). 자시(0)는 그날 밤 23시로 보고 일주를 다음 날로 넘김 */
function computePillars(sy, sm, sd, hourBranch){
  const hh = hourBranch === null ? 12 : (hourBranch === 0 ? 23 : hourBranch * 2 - 1);
  const key = dayNum(sy, sm, sd) * 1440 + hh * 60;

  let t = -1;
  for (let i = 0; i < 12; i++) if (termKey(sy, i) <= key) t = i;
  if (t === -1) t = 11;                    // 1월 초, 소한 이전 → 전년 대설(子月)
  const branch = (t + 1) % 12;             // 소한→丑, 입춘→寅 ...
  const kOff = mod(branch - 2, 12);        // 寅月 기준 몇 달째

  const sajuYear = key >= termKey(sy, 1) ? sy : sy - 1;   // 입춘 기준 년주
  const yi = mod(sajuYear - 1984, 60);
  const ys = yi % 10, yb = yi % 12;
  const mStart = ((ys % 5) * 2 + 2) % 10;  // 五虎遁
  const ms = (mStart + kOff) % 10;

  // 일주: 2000-01-01 = 戊午(54) 기준, Julian Day Number
  let dy = sy, dm = sm, dd = sd;
  if (hourBranch === 0) {
    const nx = new Date(Date.UTC(sy, sm - 1, sd + 1));
    dy = nx.getUTCFullYear(); dm = nx.getUTCMonth() + 1; dd = nx.getUTCDate();
  }
  const jdn = dayNum(dy, dm, dd) + 2440588;
  const di = mod(jdn - 2451545 + 54, 60);
  const ds = di % 10, db = di % 12;

  let hour = null;
  if (hourBranch !== null) {
    const hs = ((ds % 5) * 2 + hourBranch) % 10;   // 五鼠遁
    hour = { s: hs, b: hourBranch };
  }
  return {
    year: { s: ys, b: yb },
    month: { s: ms, b: branch },
    day: { s: ds, b: db },
    hour: hour,
    sajuYear: sajuYear
  };
}

/* 십성: 일간(dmStem) 기준 다른 천간(otherStem) */
function tenGod(dmStem, otherStem){
  const de = STEM_ELEM[dmStem], oe = STEM_ELEM[otherStem];
  const samePol = (dmStem % 2) === (otherStem % 2);
  const rel = mod(oe - de, 5); // 0 나와 같음, 1 내가 생, 2 내가 극, 3 나를 극, 4 나를 생
  if (rel === 0) return samePol ? "비견" : "겁재";
  if (rel === 1) return samePol ? "식신" : "상관";
  if (rel === 2) return samePol ? "편재" : "정재";
  if (rel === 3) return samePol ? "편관" : "정관";
  return samePol ? "편인" : "정인";
}
function tenGodByElem(dmStem, elem, isYang){
  const de = STEM_ELEM[dmStem];
  const samePol = ((dmStem % 2) === 0) === isYang;
  const rel = mod(elem - de, 5);
  if (rel === 0) return samePol ? "비견" : "겁재";
  if (rel === 1) return samePol ? "식신" : "상관";
  if (rel === 2) return samePol ? "편재" : "정재";
  if (rel === 3) return samePol ? "편관" : "정관";
  return samePol ? "편인" : "정인";
}
const TEN_GOD_H = { "비견":"比肩","겁재":"劫財","식신":"食神","상관":"傷官","편재":"偏財","정재":"正財","편관":"偏官","정관":"正官","편인":"偏印","정인":"正印" };

/* 사주 전체 풀이 자료 만들기 */
function buildSaju(input){
  // input: { solar:{y,m,d}, lunar:{y,m,d,leap}|null, hourBranch:null|0..11, gender:'m'|'f' }
  const { y, m, d } = input.solar;
  const p = computePillars(y, m, d, input.hourBranch);

  const chars = [];   // {pos, stem|branch}
  const elems = [0,0,0,0,0];
  const weights = [0,0,0,0,0];
  const W = { ys:1.0, yb:0.8, ms:1.0, mb:1.6, db:1.2, hs:0.8, hb:0.9 };
  function addStem(s, w){ elems[STEM_ELEM[s]]++; weights[STEM_ELEM[s]] += w; }
  function addBranch(b, w){ elems[BRANCH_ELEM[b]]++; weights[BRANCH_ELEM[b]] += w; }
  elems[STEM_ELEM[p.day.s]]++;      // 일간(나 자신)은 분포에 넣고, 세력(가중치) 계산에서는 제외
  addStem(p.year.s, W.ys); addBranch(p.year.b, W.yb);
  addStem(p.month.s, W.ms); addBranch(p.month.b, W.mb);
  addBranch(p.day.b, W.db);
  if (p.hour) { addStem(p.hour.s, W.hs); addBranch(p.hour.b, W.hb); }

  const dmS = p.day.s, dmE = STEM_ELEM[dmS];
  const totalW = weights.reduce((a,b)=>a+b, 0);
  const support = weights[dmE] + weights[(dmE + 4) % 5];  // 비겁 + 인성
  const ratio = totalW > 0 ? support / totalW : 0.5;

  let strengthKey, strengthLabel, strengthLine;
  if (ratio >= 0.55) {
    strengthKey = "신강"; strengthLabel = "신강(身强)";
    strengthLine = "사주에 나를 돕는 기운이 넉넉해 기운이 넘칩니다. 배운 것을 밖으로 펼치고 재물·활동으로 뻗어 나갈 때 크게 이룹니다.";
  } else if (ratio <= 0.42) {
    strengthKey = "신약"; strengthLabel = "신약(身弱)";
    strengthLine = "나를 돕는 기운이 적어 기운이 분산되기 쉽습니다. 무리한 확장보다 배움·귀인·휴식으로 내실을 다지는 편이 이롭습니다.";
  } else {
    strengthKey = "중화"; strengthLabel = "중화(中和)";
    strengthLine = "기운이 비교적 고르게 균형을 이룹니다. 한쪽으로 치우치지 않아 꾸준함이 가장 큰 무기가 됩니다.";
  }

  // 용신 오행 고르기
  let X;
  const pickMin = (list) => {
    let best = list[0];
    for (const e of list) if (weights[e] < weights[best]) best = e;
    return best;
  };
  if (strengthKey === "신약") {
    const inE = (dmE + 4) % 5, biE = dmE;
    X = weights[inE] <= weights[biE] ? inE : biE;   // 인성·비겁 중 더 부족한 쪽
  } else if (strengthKey === "신강") {
    X = pickMin([(dmE + 1) % 5, (dmE + 2) % 5, (dmE + 3) % 5]);  // 식상·재성·관성 중 가장 약한 쪽
  } else {
    X = pickMin([(dmE + 1) % 5, (dmE + 2) % 5, (dmE + 3) % 5, (dmE + 4) % 5, dmE]);
  }
  const yong = { X: X, xi: (X + 4) % 5, gi: (X + 3) % 5, gu: (X + 2) % 5, han: (X + 1) % 5 };
  function relOf(e){
    if (e === yong.X) return "용신";
    if (e === yong.xi) return "희신";
    if (e === yong.gi) return "기신";
    if (e === yong.gu) return "구신";
    return "한신";
  }

  // 2027 정미년 세운 (丁未)
  const YEAR_2027_STEM = 3;  // 丁
  const YEAR_2027_BRANCH = 7; // 未
  const tg2027 = tenGod(dmS, YEAR_2027_STEM);
  const tg2027Branch = tenGodByElem(dmS, BRANCH_ELEM[YEAR_2027_BRANCH], false); // 未는 음토
  const rel2027 = relOf(STEM_ELEM[YEAR_2027_STEM]);

  // 2027년 12달 월주와 날짜 범위
  const months = [];
  for (let mo = 1; mo <= 12; mo++) {
    const mp = computePillars(2027, mo, 15, null).month;
    let startStr, endStr;
    if (mo === 1) startStr = "1/1";
    else { const t0 = termDateTime(2027, mo - 1); startStr = mo + "/" + t0.d; }
    if (mo === 12) endStr = "12/31";
    else { const t1 = termDateTime(2027, mo); const ed = new Date(Date.UTC(2027, mo, t1.d - 1)); endStr = (ed.getUTCMonth() + 1) + "/" + ed.getUTCDate(); }
    const bE = BRANCH_ELEM[mp.b], sE = STEM_ELEM[mp.s];
    const val = (e) => e === yong.X ? 1 : e === yong.xi ? 0.6 : e === yong.gi ? -1 : e === yong.gu ? -0.5 : 0;
    months.push({
      m: mo, pillar: mp, startStr: startStr, endStr: endStr,
      bE: bE, sE: sE, score: val(bE) * 2 + val(sE), rel: relOf(bE)
    });
  }
  const byScore = months.slice().sort((a,b) => b.score - a.score || a.m - b.m);
  const goodMonths = byScore.slice(0, 3).sort((a,b) => a.m - b.m);
  const goodSet = new Set(goodMonths.map(x => x.m));
  const careMonths = byScore.slice().reverse().filter(x => !goodSet.has(x.m)).slice(0, 2).sort((a,b) => a.m - b.m);

  // 양력/음력 표시
  const lunarOut = input.lunar ? input.lunar : solarToLunar(y, m, d);

  return {
    solar: { y, m, d }, lunar: lunarOut, hourBranch: input.hourBranch, gender: input.gender,
    pillars: p, elems, weights, dmS, dmE, ratio, strengthKey, strengthLabel, strengthLine,
    yong, relOf, tg2027, tg2027Branch, rel2027,
    months, goodMonths, careMonths
  };
}

/* ================= 풀이 문장 자료 ================= */
const DAY_MASTER = [
  { title:"갑목(甲木) · 곧게 자라는 큰 나무",
    desc:"키 크고 곧은 나무처럼 앞장서 이끄는 기운입니다. 새로운 일을 시작하고 판을 키우는 데 능하며, 의리가 있고 한번 한 약속은 지키려 합니다.",
    good:"리더십 · 추진력 · 넓은 도량",
    watch:"융통성이 부족해 고집을 부리거나, 남에게 기대기를 잘 못해 혼자 짊어지기 쉽습니다. 중간중간 쉬어 가며 힘을 나누세요." },
  { title:"을목(乙木) · 유연한 풀과 덩굴",
    desc:"부드럽게 휘어지면서도 어디든 뿌리내리는 기운입니다. 상황에 맞추는 적응력과 인내심이 뛰어나고, 사람들 사이를 잘 이어 줍니다.",
    good:"유연함 · 인내 · 섬세한 배려",
    watch:"남의 눈치를 보다 결정을 미루기 쉽습니다. 하루에 한 번은 내가 원하는 것을 먼저 물어 주세요." },
  { title:"병화(丙火) · 온 세상을 밝히는 태양",
    desc:"환하게 비추는 태양처럼 열정이 넘치고 표현이 솔직합니다. 사람을 끌어들이는 힘이 있어 어디서든 분위기를 살립니다.",
    good:"열정 · 표현력 · 사교성",
    watch:"기세가 오르면 쉬지 않고 달리다 금세 식을 수 있습니다. 시작한 일을 마무리하는 습관이 재물을 지켜 줍니다." },
  { title:"정화(丁火) · 어둠을 밝히는 등불과 촛불",
    desc:"작지만 어둠을 꿰뚫는 등불처럼 섬세하고 따뜻합니다. 눈치와 직관이 빠르고, 한 사람에게 깊이 정을 쏟습니다.",
    good:"섬세함 · 통찰 · 따뜻한 다정함",
    watch:"생각이 많아 예민해지기 쉽습니다. 마음을 혼자 삭이지 말고 믿는 사람에게 말로 꺼내 보세요." },
  { title:"무토(戊土) · 묵묵히 자리를 지키는 큰 산",
    desc:"큰 산처럼 묵직하고 믿음직합니다. 쉽게 흔들리지 않아 주변의 의지가 되고, 중재와 포용에 능합니다.",
    good:"신뢰 · 포용력 · 꾸준함",
    watch:"변화를 받아들이는 속도가 느려 기회를 놓칠 수 있습니다. 작은 변화부터 시도해 보세요." },
  { title:"기토(己土) · 온갖 생명을 키우는 밭흙",
    desc:"곡식을 키우는 밭흙처럼 현실적이고 성실합니다. 배려가 깊어 사람들이 기대고, 살림과 관리에 재주가 있습니다.",
    good:"성실 · 현실감각 · 배려",
    watch:"걱정이 많아 마음이 무거워지기 쉽습니다. 내 몫도 챙기며 '아니요'라고 말하는 연습이 필요합니다." },
  { title:"경금(庚金) · 단단하게 벼려진 강철과 칼",
    desc:"강철처럼 결단이 빠르고 의리가 있습니다. 옳고 그름이 분명해 불의를 참지 못하며, 어려운 일을 뚝심으로 해냅니다.",
    good:"결단력 · 추진력 · 의리",
    watch:"말이 날카로워 관계에 상처를 낼 수 있습니다. 결론을 말하기 전에 한 박자 참고 부드럽게 다듬어 보세요." },
  { title:"신금(辛金) · 정교하게 다듬어진 보석",
    desc:"보석처럼 맑고 섬세하며 완성도에 대한 감각이 뛰어납니다. 미적인 안목과 정밀함으로 자기 분야를 빛냅니다.",
    good:"감각 · 정밀함 · 자존심",
    watch:"완벽을 바라다 스스로를 몰아붙이기 쉽습니다. 80점에 만족하고 다음으로 넘어가는 연습이 필요합니다." },
  { title:"임수(壬水) · 넓게 흐르는 큰 강과 바다",
    desc:"바다처럼 넓고 깊은 지혜를 지녔습니다. 생각이 유연하고 포용력이 커서 큰 일을 도맡으며, 흐름을 읽는 눈이 있습니다.",
    good:"지혜 · 포용력 · 활동성",
    watch:"흥미가 바뀌면 방향을 자주 틀 수 있습니다. 목표는 눈앞의 세 걸음만 정해 꾸준히 가세요." },
  { title:"계수(癸水) · 조용히 스며드는 이슬비",
    desc:"이슬과 가을비처럼 조용하고 섬세합니다. 직관이 밝고 끈기 있게 스며들어 결국 해내는 힘이 있습니다.",
    good:"직관 · 인내 · 섬세함",
    watch:"생각을 안에 담아 두어 오해를 살 수 있습니다. 하고 싶은 말은 미리 짧게라도 표현해 두세요." }
];

const TEN_GOD_TEXT = {
  "비견": {
    keyword:"내 편이 늘고 주관이 세지는 해",
    line:"혼자보다 함께, 내 몫은 글로 남겨요.",
    total:"2027년은 丁火가 나와 같은 기운인 비견으로 들어옵니다. 2026년의 뜨거운 불기운을 이어받아 자기 주장과 활동력이 강해지는 해입니다. 내 뜻대로 밀어붙이고 싶은 마음이 크지만, 힘을 나눌 동료를 만들면 더 멀리 갑니다.",
    money:"들어오는 돈도 있지만 함께 벌고 나누며 나가는 돈이 함께 늘기 쉽습니다. 동업이나 공동 지출은 말로만 하지 말고 글로 남겨 두세요.",
    health:"기운이 넘쳐 무리하기 쉽습니다. 잠과 혈압, 눈의 피로를 평소보다 자주 확인하세요.",
    relation:"친구·형제·동료와의 만남이 잦아집니다. 윗사람보다 같은 또래와의 관계가 힘이 됩니다.",
    action:["내 이름으로 된 일 하나를 끝까지 마무리하기","돈이 오가는 약속은 반드시 글로 남기기"]
  },
  "겁재": {
    keyword:"경쟁이 붙고 지출이 새는 해",
    line:"큰 지출은 3일 생각하고 결정해요.",
    total:"2027년은 丁火가 나와 같은 기운이되 음양이 반대인 겁재로 들어옵니다. 경쟁과 변화의 기운이 강해 새로운 기회가 보이지만, 조급하게 달려들면 재물이 새기 쉽습니다. 서두르지 않고 실속을 챙기는 것이 관건입니다.",
    money:"큰돈 욕심에 서두르거나 보증·투자를 권하는 말에 넘어가지 마세요. 지출을 주마다 적어 보는 것만으로도 새는 돈을 막습니다.",
    health:"사고와 무리한 운전, 과로를 조심하세요. 피로가 쌓이면 감정 기복이 커집니다.",
    relation:"오랜 인연이라도 돈 문제로 틀어지기 쉬운 해입니다. 빌려주고 빌리는 일은 정중히 거절하세요.",
    action:["큰 지출은 3일 생각하고 결정하기","새로운 제안은 서류와 조건부터 확인하기"]
  },
  "식신": {
    keyword:"표현이 살아나고 복이 따르는 해",
    line:"하고 싶은 것을 하나 배우고 즐겨요.",
    total:"2027년은 丁火가 식신으로 들어옵니다. 하고 싶은 말과 재능이 자연스럽게 드러나고, 몸과 마음에 여유가 생기는 해입니다. 새로운 도전도 기분 좋게 시작할 수 있습니다.",
    money:"꾸준한 일감과 건강한 소비로 살림이 안정됩니다. 좋아하는 것을 팔거나 부업으로 삼으면 작은 수입이 더해집니다.",
    health:"입맛이 좋아지고 소화기가 편안해집니다. 다만 과식과 단 음식은 조절하세요.",
    relation:"유머와 표현이 관계를 부드럽게 만듭니다. 모임에서 인기가 오르고 손아래 사람이 잘 따릅니다.",
    action:["배우고 싶었던 것을 한 가지 배우기","한 달에 한 번 가족과 맛있는 밥 한 끼 챙기기"]
  },
  "상관": {
    keyword:"재능이 폭발하고 변화를 부르는 해",
    line:"아이디어는 메모하고, 말은 부드럽게.",
    total:"2027년은 丁火가 상관으로 들어옵니다. 머리와 입이 트이고 새로운 아이디어가 샘솟는 해입니다. 조직의 틀이나 낡은 방식이 답답하게 느껴지며, 바꾸고 싶은 마음이 강해집니다.",
    money:"기술·재주·말로 돈을 버는 기회가 열립니다. 다만 말 한마디로 금전 문제가 틀어질 수 있어 계약서를 꼼꼼히 보세요.",
    health:"생각이 많아 잠이 얕아지고 신경이 곤두설 수 있습니다. 목과 어깨, 가슴 답답함을 풀어 주세요.",
    relation:"말이 앞서 윗사람이나 가족과 부딪칠 수 있습니다. 옳아도 부드럽게, 한 번 더 생각하고 말하세요.",
    action:["떠오른 아이디어는 바로 메모하고 하나만 시험하기","고칠 것이 있으면 사람이 아닌 방식부터 고치기"]
  },
  "편재": {
    keyword:"활동반경이 넓어지고 큰 기회가 보이는 해",
    line:"발로 뛰되, 아는 일에만 베팅해요.",
    total:"2027년은 丁火가 편재로 들어옵니다. 발로 뛰고 사람을 만나며 기회를 잡는 해입니다. 한 곳에 앉아 있기보다 새로운 길을 찾아 나설 때 재물과 인연이 따라옵니다.",
    money:"큰 수입의 기회가 보이지만 씀씀이도 함께 커집니다. 투기·도박·무리한 사업 확장은 금물, 아는 일에만 베팅하세요.",
    health:"바쁘게 움직이는 해라 발과 무릎, 허리를 조심하세요. 이동 중 안전이 가장 큰 재물입니다.",
    relation:"사람을 가리지 않는 활달함이 귀인을 부릅니다. 다만 돈을 좇는 인연과는 선을 지키세요.",
    action:["아는 사람을 통해 새 일감 한 번 문의하기","수입의 20%는 자동으로 적금에 넣기"]
  },
  "정재": {
    keyword:"성실함이 돈이 되는 안정된 해",
    line:"하던 일을 더 단단하게 다져요.",
    total:"2027년은 丁火가 정재로 들어옵니다. 땀 흘린 만큼 꼭 돌아오는 해이며, 가정과 살림이 안정됩니다. 새로운 모험보다 하던 일을 더 단단하게 다지는 것이 이롭습니다.",
    money:"월급·사업 수입이 고르게 들어오고 저축이 쌓입니다. 부동산이나 계약 같은 큰일도 차분히 검토하면 좋은 결과가 있습니다.",
    health:"생활 리듬이 고르고 몸이 편안합니다. 다만 앉아 있는 시간이 길지 않게 걸어 주세요.",
    relation:"가족과 배우자에게 마음을 쓰는 해입니다. 소소한 지출과 다정한 말이 관계를 넓힙니다.",
    action:["가계부를 한 달만 써 보고 새는 돈 줄이기","오래 미뤄 둔 서류·계약 하나 정리하기"]
  },
  "편관": {
    keyword:"시험과 압박을 넘어 강해지는 해",
    line:"어려운 일 하나, 정면으로 마주해요.",
    total:"2027년은 丁火가 편관(칠살)으로 들어옵니다. 변화무쌍한 상황이 몰아쳐 긴장되지만, 그만큼 실력과 담력이 크게 자라는 해입니다. 피하지 않고 정면으로 마주할 때 운이 열립니다.",
    money:"예상치 못한 지출이나 관재·벌금을 조심하세요. 계약서와 세금 문제는 전문가에게 한 번 더 확인받으세요.",
    health:"스트레스가 몸으로 나타나기 쉬운 해입니다. 위장과 혈압, 수면을 특히 챙기세요.",
    relation:"어른이나 윗사람의 압박이 있지만, 예의를 갖추면 오히려 후원자가 됩니다. 감정 대응은 삼가세요.",
    action:["올해 가장 어려운 일 하나를 정해 차근차근 풀기","건강검진과 치과 검진 예약해 두기"]
  },
  "정관": {
    keyword:"명예와 책임이 함께 오는 해",
    line:"자격과 책임, 이름을 걸고 해내요.",
    total:"2027년은 丁火가 정관으로 들어옵니다. 규칙과 질서 속에서 인정받는 해입니다. 직장·자격·시험·명예와 관련해 좋은 소식이 있고, 사람들에게 신뢰를 얻습니다.",
    money:"안정된 방식으로 돈이 들어옵니다. 직급 상승이나 자격으로 수입이 늘 수 있으니 실력을 쌓아 두세요.",
    health:"평온하지만 책임감 때문에 스스로를 조이지 않도록 주의하세요. 어깨와 눈의 피로를 풀어 주세요.",
    relation:"윗사람과의 인연이 좋고, 공적인 자리에서 신망을 얻습니다. 체면을 앞세우다 속을 쓰지 않게 하세요.",
    action:["자격증·시험 하나를 정해 접수하기","공적인 일에 이름을 걸고 끝까지 책임지기"]
  },
  "편인": {
    keyword:"생각이 깊어지고 길을 바꿀 수 있는 해",
    line:"배움과 휴식으로 나를 다시 세워요.",
    total:"2027년은 丁火가 편인으로 들어옵니다. 남다른 생각과 직관이 살아나는 해입니다. 지금까지와 다른 분야를 배우거나, 한 발 물러나 자신을 돌아보게 될 수 있습니다.",
    money:"갑작스러운 지출이나 계획의 변경이 생기기 쉽습니다. 고정비를 줄이고, 확실하지 않은 투자는 거르세요.",
    health:"밤 생각이 많아지고 잠이 얕아질 수 있습니다. 두통·소화불량·우울감을 조심하고 낮에 햇볕을 쬐세요.",
    relation:"혼자 있고 싶은 마음이 커져 가족에게도 무심해지기 쉽습니다. 한 주에 한 번은 먼저 연락해 보세요.",
    action:["새로 배워 보고 싶던 분야 한 가지를 온라인으로 시작하기","잠들기 전 화면을 끄고 30분은 산책이나 독서로 채우기"]
  },
  "정인": {
    keyword:"귀인과 배움이 나를 돕는 해",
    line:"고마운 사람에게 고맙다고 전해요.",
    total:"2027년은 丁火가 정인으로 들어옵니다. 나를 지켜 주는 어머니 같은 기운이 들어와 마음이 편안해지고, 어려운 일도 주위의 도움으로 풀립니다. 배움과 자격, 문서에 길한 해입니다.",
    money:"큰 횡재보다 안정적입니다. 고정비를 정리하고 저축·연금을 점검하면 나중에 큰 힘이 됩니다.",
    health:"병이 있어도 회복이 빠른 해입니다. 규칙적인 식사와 잠이 보약이 됩니다.",
    relation:"가족·스승·윗사람의 도움이 큽니다. 고마운 마음을 표현하면 인연이 더 깊어집니다.",
    action:["배움이나 공부에 작은 돈을 투자하기","도와준 사람에게 고맙다는 말을 직접 전하기"]
  }
};

const REL_LINE_2027 = {
  "용신":"2027년의 丁火는 당신 사주에 꼭 필요한 용신 기운이라, 올해의 흐름이 한층 힘을 실어 줍니다.",
  "희신":"2027년의 丁火는 당신에게 이로운 희신 기운으로, 올해의 흐름을 부드럽게 도와줍니다.",
  "한신":"2027년의 丁火는 당신에게 무난하게 흐르는 한신 기운입니다. 자신의 페이스를 지키면 됩니다.",
  "구신":"다만 2027년의 丁火는 당신에게 부담이 되는 구신 기운이라, 좋은 기회도 무리하면 탈이 납니다. 속도 조절이 필요합니다.",
  "기신":"다만 2027년의 丁火는 당신 사주에 부딪히는 기신 기운이라, 좋은 기회도 욕심을 내면 탈이 납니다. 한 박자 쉬어 가는 지혜가 필요합니다."
};

/* 달빛사주 만세력 엔진 — mini-apps/saju-2027/index.html 에서 추출 (2026-12-30, 계산 부분 그대로) */
window.__saju = {
  computePillars, lunarToSolar, solarToLunar, buildSaju, tenGod, tenGodByElem,
  STEM_H, STEM_K, BRANCH_H, BRANCH_K, EL_K, EL_H, EL_FULL, STEM_ELEM, BRANCH_ELEM,
  HOUR_NAMES, EL_NUM, EL_COLOR, EL_DIR, EL_GLOSS, TEN_GOD_H, REL_LINE_2027,
  DAY_MASTER, TEN_GOD_TEXT, TERM_Y0, TERM_Y1, LUNAR_Y0, LUNAR_Y1
};
})();
