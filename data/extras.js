// 별빛 모험: 요리 도감 · 오늘의 간식 · 납품 의뢰 · 펫 탐험 · 별자리 · 소원  (app.js보다 먼저 로드)
const DELIVERY_STARS = { N: 1500, R: 3000, SR: 6000, SSR: 15000 };   // 음식 1개당 보상
const TRIPS = [
  { name: '가까운 들판', cost: 1000,  hours: 1,  foods: 1, finds: ['네잎클로버', '반짝 조약돌', '민들레 홀씨'] },
  { name: '은빛 숲',     cost: 5000,  hours: 4,  foods: 2, finds: ['은빛 깃털', '이슬 유리병', '숲의 방울'] },
  { name: '심우주',      cost: 50000, hours: 12, foods: 3, finds: ['운석 조각', '혜성의 꼬리', '작은 행성 모형'] },
  // 여기부터 기타 지역
  { name: '루미나해안',   cost: 10000,  hours: 6,  foods: 2, finds: ['빛나는 소라껍데기', '진주 눈물', '파도 담은 병'] },
  { name: '에테르숲',     cost: 15000,  hours: 6,  foods: 2, finds: ['정령의 잎사귀', '에테르 결정', '요정의 등불'] },
  { name: '프로스트베인', cost: 20000,  hours: 8,  foods: 2, finds: ['만년설 조각', '서리꽃', '설원 늑대의 털뭉치'] },
  { name: '잿빛황무지',   cost: 30000,  hours: 8,  foods: 3, finds: ['녹슨 회중시계', '깨진 도시 표지판', '빛바랜 사진'] },
  { name: '오리진',       cost: 80000,  hours: 12, foods: 4, finds: ['원초의 코어 파편', '고대 톱니바퀴', '태초의 불씨'] },
  { name: '블랙홀로우',   cost: 150000, hours: 16, foods: 5, finds: ['검은 수정', '이름 없는 열쇠', '심연의 눈동자'] }
];
const CONSTELLATIONS = [['씨앗자리', 5000], ['코코자리', 20000], ['찻잔자리', 50000], ['등불자리', 100000], ['장미자리', 300000], ['낙원자리', 1000000], ['나비자리', 1500000], ['고래자리', 2000000], ['열쇠자리', 3000000], ['왕관자리', 4000000], ['하트자리', 5000000]]; // [이름, 전체 비용] · 별 5개로 나눠 밝혀요
const WISH_COST = 500, WISH_RATE = 0.02, WISH_PITY = 60;
const FORTUNES = ['오늘은 작은 행운이 따라와요.', '천천히 가도 별은 그 자리에 있어요.', '반가운 소식이 올 것 같아요.', '따뜻한 것을 챙겨 드세요.', '미뤄둔 일이 의외로 쉽게 풀려요.'];

const EXTRA_HINTS = [];
function addExtraTitle(id, name, icon, hint) {
  ITEM_MASTER_MAP[id] = { id, name, category: 'title', rarity: 'HIDE', icon, boxId: -12, boxName: '별빛 모험 업적', isMystery: false, description: `${name} · 별빛 모험에서 얻은 칭호입니다.` };
  EXTRA_HINTS.push(['별빛 모험', id, hint]);
}
addExtraTitle('ex_codex', '별빛 미식 기록가', '📖', '모든 음식을 펫에게 먹여 보세요.');
addExtraTitle('ex_trip', '코코의 탐험 동료', '🎒', '탐험을 10번 다녀오세요.');
addExtraTitle('ex_deep', '심우주의 개척자', '🪐', '심우주 탐험을 10번 다녀오세요.');
addExtraTitle('ex_wish', '소원이 닿은 밤', '🌠', '소원을 빌다 보면 언젠가…');
CONSTELLATIONS.forEach(([n], i) => addExtraTitle(`ex_star_${i}`, `${n}를 밝힌 자`, '✨', `${n}를 완성하세요.`));

// 지역별 기념품 3종을 모두 모으면 받는 칭호 (TRIPS와 같은 순서)
const REGION_TITLES = ['들판의 산책자', '은빛 숲의 길잡이', '우주를 건넌 여행자', '루미나의 파도지기', '정령이 반긴 손님', '설원의 발자국', '잿빛 기억의 수집가', '원초의 목격자', '심연에서 돌아온 자'];
TRIPS.forEach((t, i) => addExtraTitle(`ex_region_${i}`, REGION_TITLES[i], '🧭', `${t.name}의 기념품 3종을 모두 모으세요.`));
function grantRegionTitles() {
  const x = extra();
  TRIPS.forEach((t, i) => { if (t.finds.every(n => x.finds.includes(n))) giveTitle(`ex_region_${i}`); });
}

// 탐험 편지: 펫이 돌아올 때 한 통씩 가져와요 (TRIPS와 같은 순서, 지역마다 2통)
const TRIP_LETTERS = [
  ['들판의 흰 꽃 사이에서 낮잠을 잤어요. 꿈에도 당신이 나왔어요.', '무지개 끝까지 가 보려다 그냥 돌아왔어요. 여기가 더 좋아서요.'],
  ['은빛 나무 아래는 아주 조용해요. 당신 목소리가 조금 그리웠어요.', '물에 비친 달을 건지려다 발만 젖었어요. 비밀이에요.'],
  ['별이 너무 많아서 세다가 잊어버렸어요. 제일 밝은 별에는 당신 이름을 붙였어요.', '고리가 있는 행성을 봤어요. 다음에는 같이 보고 싶어요.'],
  ['파도가 발자국을 지워도 돌아가는 길은 기억하고 있어요.', '초승달이 배처럼 떠 있었어요. 당신 몫의 자리도 남겨 뒀어요.'],
  ['작은 정령이 길을 알려 줬어요. 답례로 간식 반쪽을 줬어요.', '빛나는 버섯을 가져가려다 참았어요. 숲에 있을 때가 더 예뻐요.'],
  ['눈이 많이 와요. 따뜻하게 입고 있죠? 저는 털이 있어서 괜찮아요.', '얼음에 비친 제 얼굴이 의젓해 보였어요. 탐험가 다 됐나 봐요.'],
  ['불 꺼진 도시에도 달은 떠요. 그래서 무섭지 않았어요.', '낡은 사진 속 사람들이 웃고 있었어요. 우리도 많이 웃어요.'],
  ['붉은 촛불이 켜진 곳을 지났어요. 당신 생각을 하며 씩씩하게 걸었어요.', '모든 것이 시작된 곳이래요. 우리가 처음 만난 날이 떠올랐어요.'],
  ['아주 깊고 어두운 곳이에요. 그래도 돌아갈 곳이 있어서 괜찮아요.', '소용돌이 가운데에 작은 별 하나가 있었어요. 꼭 당신 같았어요.']
];

function sanitizeExtra(x) {
  x = x || {};
  const n = v => Math.max(0, Math.floor(Number(v)) || 0);
  const s = v => String(v || '').slice(0, 40);
  const t = x.trip;
  return {
    codex: (Array.isArray(x.codex) ? x.codex : []).filter(id => ITEM_MASTER_MAP[id]),
    day: s(x.day), snack: s(x.snack), snackDone: !!x.snackDone, order: s(x.order), qty: n(x.qty), orderDone: !!x.orderDone, wishDay: s(x.wishDay),
    wishes: n(x.wishes), fortune: s(x.fortune), trips: n(x.trips), deep: n(x.deep), sky: CONSTELLATIONS.map((_, i) => Math.min(5, n(x.sky && x.sky[i]))),
    letters: [...new Set(Array.isArray(x.letters) ? x.letters : [])].filter(k => { const [t, i] = String(k).split('-'); return !!(TRIP_LETTERS[t] && TRIP_LETTERS[t][i]); }),
    finds: (Array.isArray(x.finds) ? x.finds : []).map(s).slice(0, 60),
    trip: t && TRIPS[t.tier] ? { tier: t.tier, end: n(t.end) } : null
  };
}

const foodIds = () => Object.keys(ITEM_MASTER_MAP).filter(id => isPetFood(ITEM_MASTER_MAP[id]));
const pickOne = list => list[Math.floor(Math.random() * list.length)];
const esc = v => String(v).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
function giveTitle(id) { if (!state.inventory[id]) state.inventory[id] = 1; }

// 하루가 바뀌면 간식과 의뢰를 새로 정해요
function extra() {
  const x = state.extra = state.extra || sanitizeExtra();
  const today = localDateStr();
  if (x.day !== today) {
    const all = foodIds(), owned = all.filter(id => state.inventory[id] > 0);
    Object.assign(x, { day: today, snack: pickOne(owned.length ? owned : all), snackDone: false, order: pickOne(owned.length ? owned : all), orderDone: false });
    x.qty = Math.max(1, Math.min(2, state.inventory[x.order] || 1));
    saveState();
  }
  return x;
}

// 먹이기 성공 때 app.js가 불러요
function onPetFed(item) {
  const x = extra(), f = ensureFarmState(), now = Date.now();
  if (!x.codex.includes(item.id)) x.codex.push(item.id);
  if (foodIds().every(id => x.codex.includes(id))) giveTitle('ex_codex');
  if (item.id === x.snack && !x.snackDone) {
    x.snackDone = true;
    f.boostUntil = Math.min(now + 6 * 3600000, Math.max(now, f.boostUntil) + 30 * 60000);
    setTimeout(() => showToast('🍪 오늘의 간식! 30분 동안 생산량 2배'), 1500);
  }
}

function spendStars(cost) {
  commitFarmProduction();
  const f = ensureFarmState();
  if (f.stars < cost) { showToast(`별이 부족해요! ⭐ ${cost.toLocaleString()} 필요`); return false; }
  f.stars -= cost;
  return true;
}

function adventureAction(type, arg) {
  const x = extra(), f = ensureFarmState();
  if (type === 'deliver') {
    if (x.orderDone || isLocked(x.order) || (state.inventory[x.order] || 0) < x.qty) return showToast('납품할 수 없어요. 수량과 잠금을 확인해 주세요.');
    const reward = (DELIVERY_STARS[ITEM_MASTER_MAP[x.order].rarity] || 1500) * x.qty;
    state.inventory[x.order] -= x.qty;
    if (!state.inventory[x.order]) delete state.inventory[x.order];
    f.stars += reward; f.totalStars += reward; x.orderDone = true;
    showToast(`📦 납품 완료! ⭐ +${reward.toLocaleString()}`);
  } else if (type === 'go') {
    if (x.trip || !spendStars(TRIPS[arg].cost)) return;
    x.trip = { tier: arg, end: Date.now() + TRIPS[arg].hours * 3600000 };
  } else if (type === 'back') {
    if (!x.trip || Date.now() < x.trip.end) return;
    const t = TRIPS[x.trip.tier], got = [];
    for (let i = 0; i < t.foods; i++) {
      const id = pickOne(foodIds());
      state.inventory[id] = Math.min(9999, (state.inventory[id] || 0) + 1);
      (state.everObtained = state.everObtained || {})[id] = 1;
      got.push(ITEM_MASTER_MAP[id].name);
    }
    const find = pickOne(t.finds);
    if (!x.finds.includes(find)) x.finds.push(find);
    // 아직 안 받은 편지를 먼저 가져와요
    const tier = x.trip.tier, keys = TRIP_LETTERS[tier].map((_, i) => `${tier}-${i}`);
    x.letters = x.letters || [];
    const fresh = keys.filter(k => !x.letters.includes(k)), key = pickOne(fresh.length ? fresh : keys);
    if (fresh.length) x.letters.push(key);
    const letter = TRIP_LETTERS[tier][key.split('-')[1]];
    x.trips++; if (x.trip.tier === 2) x.deep++;
    if (x.trips >= 10) giveTitle('ex_trip');
    if (x.deep >= 10) giveTitle('ex_deep');
    x.trip = null;
    grantRegionTitles();
    openAppDialog({ icon: '🎒', title: '탐험에서 돌아왔어요!', message: `${got.join(', ')}\n기념품: ${find}\n\n💌 ${letter}` });
  } else if (type === 'light') {
    const lit = x.sky[arg];
    if (lit >= 5 || !spendStars(CONSTELLATIONS[arg][1] / 5)) return;
    if (++x.sky[arg] === 5) giveTitle(`ex_star_${arg}`);
  } else if (type === 'wish') {
    if (x.wishDay === x.day || !spendStars(WISH_COST)) return;
    x.wishDay = x.day; x.wishes++;
    let result;
    if (!state.inventory.ex_wish && (x.wishes >= WISH_PITY || Math.random() < WISH_RATE)) { giveTitle('ex_wish'); result = '🌠 히든 칭호가 내려왔어요!'; }
    else { const r = pickOne([100, 200, 300, 500, 1500]); f.stars += r; result = `⭐ +${r.toLocaleString()}`; } // 돌려받는 별은 누적에 넣지 않아요
    x.fortune = pickOne(FORTUNES);
    openAppDialog({ icon: '🕯️', title: '소원을 빌었어요', message: `${x.fortune}\n${result}` });
  }
  playSfx('coin');
  saveState();
  renderAll();
  renderAdventure();
}

function openAdventure() {
  if (!document.getElementById('adventure-modal')) {
    const m = document.createElement('div');
    advSky = null;
    m.id = 'adventure-modal';
    m.className = 'adv-root';
    m.onclick = e => { if (e.target === m) m.remove(); };
    document.body.appendChild(m);
  }
  grantRegionTitles();
  renderAll();
  renderAdventure();
}

let advTab = 'trip', advSky = null;
// 별자리 모양 (별 5개의 좌표). 잇는 순서 = 배열 순서
const SKY_SHAPES = [
  [[50,85],[50,55],[28,35],[50,18],[72,35]], [[18,28],[32,62],[50,75],[68,62],[82,28]], [[22,35],[30,72],[62,72],[70,35],[88,52]],
  [[50,12],[28,40],[36,78],[64,78],[72,40]], [[50,48],[24,30],[50,14],[76,30],[58,86]], [[12,70],[30,28],[50,58],[70,28],[88,70]],
  [[20,22],[32,76],[50,48],[80,22],[68,76]], [[10,52],[34,34],[64,46],[80,66],[90,30]], [[20,20],[40,36],[56,54],[74,74],[86,60]],
  [[18,74],[16,28],[50,52],[84,28],[82,74]], [[50,84],[84,42],[68,20],[50,38],[24,26]]
];
function skySvg(i, lit) {
  const p = SKY_SHAPES[i], line = i === 10 ? [...p, p[0]] : p, all = line.join(' '); // 하트자리는 선을 닫아요
  const spark = (x, y, r) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}z`;
  const dust = Array.from({ length: 16 }, (_, k) => `<path class="adv-star" d="${spark((k * 37 + i * 13) % 96 + 2, (k * 53 + i * 29) % 96 + 2, k % 4 ? 1.2 : 2.4)}" fill="#cfd6ff" opacity=".55"/>`).join('');
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${dust}<polyline points="${all}" fill="none" stroke="#8f96d6" stroke-width=".5" stroke-dasharray="1.5 2.5"/>${lit > 1 ? `<polyline points="${(lit >= 5 ? line : p.slice(0, lit)).join(' ')}" fill="none" stroke="#ffe9a8" stroke-width=".9" stroke-linecap="round"/>` : ''}${p.map(([x, y], k) => k < lit
    ? `<circle cx="${x}" cy="${y}" r="9" fill="#ffd76a" opacity=".13"/><path class="adv-star" d="${spark(x, y, 11)}" fill="#ffd76a"/><path d="${spark(x, y, 5.5)}" fill="#fffbe8" transform="rotate(45 ${x} ${y})"/><circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`
    : `<path d="${spark(x, y, 6)}" fill="#2a2f6b" stroke="#aab2ee" stroke-width=".7"/>`).join('')}</svg>`;
}
// 탐험 배경: images/adventure/파일명.jpg가 있으면 그 그림을, 없으면 코드로 그린 풍경을 보여줘요 (TRIPS와 같은 순서)
const TRIP_IMAGES = ['field', 'silver_forest', 'deep_space', 'lumina', 'ether_forest', 'frostvein', 'ashen_waste', 'origin', 'blackhollow'];
function tripScene(i) {
  const trees = [30, 75, 250, 290, 325].map((x, k) => `<path d="M${x} ${40 + k % 2 * 14}l-22 60h44z" fill="${k % 2 ? '#5f7fa8' : '#46628c'}"/>`).join('');
  const dots = Array.from({ length: 30 }, (_, k) => `<circle cx="${(k * 97) % 360}" cy="${(k * 41) % 130}" r="${k % 3 ? 1 : 1.8}" fill="#fff"/>`).join('');
  const art = [
    '<rect width="360" height="130" fill="#9fd8f5"/><g class="adv-cloud" fill="#fff"><ellipse cx="80" cy="30" rx="30" ry="11"/><ellipse cx="100" cy="23" rx="18" ry="11"/></g><circle class="adv-glow" cx="300" cy="32" r="18" fill="#ffe38a"/><path d="M0 90Q90 45 190 92T360 80V130H0z" fill="#8fcf7a"/><path d="M0 112Q120 78 240 112T360 104V130H0z" fill="#5fae62"/>',
    `<rect width="360" height="130" fill="#b9c4ee"/><circle class="adv-glow" cx="180" cy="30" r="16" fill="#f4f6ff"/>${trees}<path d="M0 108Q180 88 360 108V130H0z" fill="#dfe6fb"/>`,
    `<rect width="360" height="130" fill="#171a45"/><g class="adv-twinkle">${dots}</g><g class="adv-float"><circle cx="285" cy="52" r="28" fill="#c78bd8"/><ellipse cx="285" cy="52" rx="48" ry="10" fill="none" stroke="#ffd9a0" stroke-width="3" transform="rotate(-18 285 52)"/></g>`
  ,
    // 루미나해안
    '<rect width="360" height="130" fill="#f6c6b4"/><circle class="adv-glow" cx="270" cy="46" r="22" fill="#fff0b8"/><path d="M0 62Q45 54 90 62T180 62T270 62T360 62V130H0z" fill="#4fa9c9"/><path d="M0 82Q45 74 90 82T180 82T270 82T360 82V130H0z" fill="#2f86ad"/>',
    // 에테르숲
    `<rect width="360" height="130" fill="#10382f"/>${[20,70,130,240,295,345].map((t,k)=>`<path d="M${t} ${8+k%3*10}l-28 80h56z" fill="${k%2?'#1c5c49':'#256f55'}"/>`).join('')}<g class="adv-twinkle" fill="#b9ffd9">${[[60,30],[110,60],[170,25],[190,70],[220,45],[320,35]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3"/>`).join('')}</g>`,
    // 프로스트베인
    '<rect width="360" height="130" fill="#7fa6d6"/><path d="M0 100L80 22L140 80L225 12L360 100V130H0z" fill="#e8f2ff"/><path d="M80 22L140 80L96 66zM225 12L300 61L240 56z" fill="#b4cbea"/>',
    // 잿빛황무지
    '<rect width="360" height="130" fill="#8d8079"/><circle cx="290" cy="34" r="17" fill="#d9a77a"/><path d="M20 100V42l14 8 10-18v68zM70 100V58h30V36l12 10v54zM150 100V22l10 12 12-6v72zM215 100V60l34-10v50zM300 100V66h28v34z" fill="#4b4444"/><path d="M0 92Q180 78 360 94V130H0z" fill="#655b55"/>',
    // 오리진
    '<rect width="360" height="130" fill="#241233"/><path d="M0 0H70L50 130H0zM360 0H290L310 130H360z" fill="#120a1f"/><g class="adv-float"><path d="M180 12L214 50L180 92L146 50z" fill="#ffb45e"/><path d="M180 12L180 92L146 50z" fill="#ff7f7f"/></g><ellipse class="adv-glow" cx="180" cy="50" rx="70" ry="20" fill="none" stroke="#ffd9a0" stroke-width="2"/>',
    // 블랙홀로우
    '<rect width="360" height="130" fill="#05040c"/><ellipse class="adv-glow" cx="180" cy="50" rx="110" ry="42" fill="none" stroke="#6d3fb0" stroke-width="7"/><ellipse cx="180" cy="50" rx="70" ry="28" fill="none" stroke="#b06ae0" stroke-width="2"/><ellipse cx="180" cy="50" rx="42" ry="18" fill="#000"/><path d="M0 0L40 0L18 60zM320 0H360L342 70zM90 0h30l-14 30z" fill="#1d1730"/>'
  ][i];
  const bits = Array.from({ length: 9 }, (_, k) => `<i style="left:${(k * 41 + 7) % 100}%;top:${(k * 29) % 60}%;animation-delay:-${k * 0.7}s"></i>`).join('');
  return `<svg viewBox="0 0 360 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art}</svg><img src="images/adventure/${TRIP_IMAGES[i]}.jpg" alt="" onerror="this.remove()"><div class="adv-fx fx${i}" aria-hidden="true">${bits}</div>`;
}
// 완성한 별자리를 맨 위 헤더에 둥둥 띄워요. 자리는 들어올 때마다 새로 섞여요
// 제목 위 6칸 + 아래 5칸으로 나눠서, 서로 겹치거나 제목을 가리지 않게 해요
const HEADER_SKY_SPOTS = [...Array(11).keys()].map(k => k < 6 ? { col: k, cols: 6, top: true } : { col: k - 6, cols: 5, top: false })
  .sort(() => Math.random() - 0.5)
  .map(p => ({
    x: (p.col + 0.3 + Math.random() * 0.4) / p.cols * 100,
    y: (p.top ? 'top' : 'bottom') + `:${Math.floor(Math.random() * 12)}px`,
    size: 30 + Math.floor(Math.random() * 12), time: (4 + Math.random() * 3).toFixed(1), delay: (Math.random() * 6).toFixed(1)
  }));
function headerSkySvg(i) {
  const p = SKY_SHAPES[i], line = i === 10 ? [...p, p[0]] : p;
  const spark = (x, y, r) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}z`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><polyline points="${line.join(' ')}" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".65"/>${p.map(([x, y]) => `<path d="${spark(x, y, 11)}" fill="currentColor"/>`).join('')}</svg>`;
}
function renderHeaderSky() {
  const box = document.getElementById('header-sky');
  if (!box) return;
  const sky = (state.extra && state.extra.sky) || [];
  const done = CONSTELLATIONS.map((c, i) => i).filter(i => sky[i] >= 5);
  box.classList.toggle('hidden', !done.length);
  const key = done.join();
  if (box.dataset.key === key) return;
  box.dataset.key = key;
  box.innerHTML = done.map(i => {
    const s = HEADER_SKY_SPOTS[i];
    return `<button type="button" title="${CONSTELLATIONS[i][0]}" aria-label="${CONSTELLATIONS[i][0]} 보기" onclick="openHeaderSky()" style="left:${s.x}%;${s.y};width:${s.size}px;height:${s.size}px;animation-duration:${s.time}s;animation-delay:-${s.delay}s">${headerSkySvg(i)}</button>`;
  }).join('');
}
function openHeaderSky() { advTab = 'sky'; openAdventure(); advSky = null; renderAdventure(); }
function setAdv(tab, sky = null) { advTab = tab; advSky = sky; playSfx('click'); renderAdventure(); }

function renderAdventure() {
  const m = document.getElementById('adventure-modal');
  if (!m) return;
  const x = extra(), f = ensureFarmState(), name = id => esc(ITEM_MASTER_MAP[id].name), icon = id => ITEM_MASTER_MAP[id].icon || '🍽️';
  const btn = (label, type, arg, off) => `<button type="button" class="adv-btn" ${off ? 'disabled' : ''} onclick="adventureAction('${type}',${arg})">${label}</button>`;
  let body = '';
  if (advTab === 'trip') {
    body = TRIPS.map((t, i) => {
      const here = x.trip && x.trip.tier === i, left = here ? x.trip.end - Date.now() : 0;
      const have = t.finds.filter(n => x.finds.includes(n)).length;
      return `<div>${i === 3 ? '<div class="adv-section">✦ 기타 지역 ✦</div>' : ''}<div class="adv-region"><div class="adv-scene">${tripScene(i)}<div class="adv-over"><b>${t.name}</b><small>⏳ ${t.hours}시간 · ⭐ ${t.cost.toLocaleString()} · 🍱 ${t.foods}개</small></div>${here ? '<span class="adv-pet">🐹🎒</span>' : ''}</div>
        <div class="adv-slots"><div class="adv-row"><div class="adv-finds"><em>기념품 ${have}/${t.finds.length}</em>${t.finds.map(n => `<span class="${x.finds.includes(n) ? '' : 'off'}">${x.finds.includes(n) ? n : '?'}</span>`).join('')}${have === t.finds.length ? `<em class="adv-done">🧭 ${REGION_TITLES[i]}</em>` : ''}</div>${
        here ? btn(left > 0 ? `${fmtDuration(left)} 남음` : '🎁 맞이하기', 'back', 0, left > 0) : btn('출발', 'go', i, !!x.trip)}</div></div></div></div>`;
    }).join('');
  } else if (advTab === 'sky') {
    body = `<div class="adv-grid">${CONSTELLATIONS.map(([n], i) => `<button type="button" class="adv-card adv-sky" onclick="setAdv('sky',${i})">${skySvg(i, x.sky[i])}<b>✦ ${n} ✦</b><small>${'★'.repeat(x.sky[i])}${'☆'.repeat(5 - x.sky[i])}${x.sky[i] >= 5 ? ' 완성' : ''}</small></button>`).join('')}</div>`;
  } else if (advTab === 'today') {
    body = `<div class="adv-card adv-center"><div class="adv-big">${icon(x.snack)}</div><b>오늘의 간식</b><div>${name(x.snack)}</div><small>${x.snackDone ? '✅ 맛있게 먹었어요' : '가방에서 먹이면 30분 동안 생산 2배'}</small></div>
      <div class="adv-card adv-center"><div class="adv-big">📜</div><b>납품 의뢰</b><div>${icon(x.order)} ${name(x.order)} × ${x.qty}</div><small>보유 ${state.inventory[x.order] || 0} · 보상 ⭐ ${((DELIVERY_STARS[ITEM_MASTER_MAP[x.order].rarity] || 1500) * x.qty).toLocaleString()}</small>${btn(x.orderDone ? '✅ 납품 완료' : '📦 납품하기', 'deliver', 0, x.orderDone)}</div>
      <div class="adv-card adv-center adv-wish"><div class="adv-big">🌠</div><b>오늘의 소원</b><div>${x.wishDay === x.day ? esc(x.fortune) : '별똥별에게 소원을 빌어 보세요'}</div>${btn(x.wishDay === x.day ? '내일 또 만나요' : `🕯️ 소원 빌기 ⭐ ${WISH_COST}`, 'wish', 0, x.wishDay === x.day)}</div>`;
  } else {
    const all = foodIds(), makers = {};
    all.forEach(id => (makers[ITEM_MASTER_MAP[id].maker] = makers[ITEM_MASTER_MAP[id].maker] || []).push(id));
    const got = all.filter(id => x.codex.includes(id)).length;
    const mail = x.letters || [];
    body = `<div class="adv-card"><b>💌 탐험 편지 ${mail.length} / ${TRIP_LETTERS.length * 2}</b>${mail.length ? TRIPS.map((t, i) => TRIP_LETTERS[i].map((text, k) => mail.includes(`${i}-${k}`) ? `<p class="adv-letter"><small>${t.name}에서</small>${text}</p>` : '').join('')).join('') : '<p class="adv-letter">탐험을 다녀오면 펫이 편지를 가져와요.</p>'}</div>` +
      `<div class="adv-card"><b>📖 ${got} / ${all.length}</b><div class="adv-bar"><i style="width:${all.length ? got / all.length * 100 : 0}%"></i></div></div>` +
      Object.entries(makers).map(([mk, ids]) => `<div class="adv-card"><b>👩‍🍳 ${esc(mk)}</b><div class="adv-slots">${ids.map(id => x.codex.includes(id) ? `<span>${icon(id)} ${name(id)}</span>` : '<span class="off">❔</span>').join('')}</div></div>`).join('');
  }
  let pop = '';
  if (advSky !== null) {
    const [n, cost] = CONSTELLATIONS[advSky], lit = x.sky[advSky];
    pop = `<div class="adv-pop" data-sky="${advSky}" onclick="if(event.target===this)setAdv('sky')"><div class="adv-card adv-center" role="dialog" aria-label="${n}"><b>✦ ${n} ✦</b><div class="adv-map">${skySvg(advSky, lit)}</div>
      <small>${lit >= 5 ? `✨ [${n}를 밝힌 자] 획득 완료` : `별 ${lit} / 5 · 다 밝히면 칭호를 드려요`}</small>${lit < 5 ? btn(`⭐ ${(cost / 5).toLocaleString()} 바치고 밝히기`, 'light', advSky) : ''}<button type="button" class="adv-btn ghost" onclick="setAdv('sky')">닫기</button></div></div>`;
  }
  const old = m.querySelector('.adv-body'), enter = !old || old.dataset.tab !== advTab, popped = m.querySelector('.adv-pop'), scroll = old && old.dataset.tab === advTab ? old.scrollTop : 0;
  m.innerHTML = `<div class="adv-window"><div class="adv-head"><b>🔭 별빛 모험</b><span>${f.starUntil > Date.now() ? `🔮 ${fmtDuration(f.starUntil - Date.now())} · ` : ''}⭐ ${Math.floor(f.stars).toLocaleString()}</span><button type="button" class="adv-btn ghost" aria-label="닫기" onclick="document.getElementById('adventure-modal').remove()">✕</button></div>
    <div class="adv-tabs">${[['trip','🎒 탐험'],['sky','🌌 별자리'],['today','🌠 오늘'],['codex','📖 도감']].map(([k, l]) => `<button type="button" class="${advTab === k ? 'on' : ''}" onclick="setAdv('${k}')">${l}</button>`).join('')}</div>
    <div class="adv-body${enter ? ' enter' : ''}" data-tab="${advTab}">${body}</div>${pop}</div>`;
  m.querySelector('.adv-body').scrollTop = scroll;
  const pe = m.querySelector('.adv-pop');
  if (pe && !popped) pe.classList.add('enter');
}
