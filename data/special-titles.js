// 전체 아이템 조회 맵(ITEM_MASTER_MAP) + 업적/히든 칭호 등록

// 전체 아이템 빠른 조회용 맵
const ITEM_MASTER_MAP = {};
GACHA_BOXES.forEach(box => {
  box.items.forEach(item => {
    ITEM_MASTER_MAP[item.id] = {
      ...item,
      boxId: box.id,
      boxName: box.name,
      isMystery: box.isMystery
    };
  });
});

// 천만 골드 달성 특별 VVIP 칭호 등록 (가챠 풀에는 포함되지 않으며, 도감 및 장착 시스템에서 완벽 동작)
ITEM_MASTER_MAP[VVIP_TITLE_ID] = {
  id: VVIP_TITLE_ID,
  name: '샤샤의 특별손님',
  category: 'title',
  rarity: 'VVIP',
  icon: '👑',
  boxId: -1,
  boxName: '천만 골드 달성 특별 업적',
  isMystery: false,
  description: '샤샤의 비밀상점에서 천만 골드(10,000,000 G)를 달성한 전설적인 큰손 VVIP에게만 수여되는 눈부신 황금빛 한정 칭호입니다.'
};

const COLLECTOR_TITLE_ID = 'secret_title_all_collector';
const STAR_SECRET_TITLE_ID = 'secret_title_star_keeper';
ITEM_MASTER_MAP[COLLECTOR_TITLE_ID] = {
  id: COLLECTOR_TITLE_ID, name: '상점의 모든 별을 모은 자', category: 'title',
  rarity: 'STAR', icon: '📚', boxId: -2, boxName: '전체 아이템 수집 업적', isMystery: false,
  description: '샤샤의 비밀상점에 진열된 모든 아이템을 한 번씩 모은 진정한 컬렉터에게만 주어지는 전용 칭호입니다.'
};
ITEM_MASTER_MAP[STAR_SECRET_TITLE_ID] = {
  id: STAR_SECRET_TITLE_ID, name: '별의 뒷면을 아는 자', category: 'title',
  rarity: 'STAR', icon: '🗝️', boxId: -3, boxName: '상점의 숨겨진 비밀', isMystery: false,
  description: '구석에 숨겨진 작은 별을 일곱 번 두드리고, 나타난 열쇠로 상점의 비밀을 찾아낸 자에게 수여되는 한정 칭호입니다.'
};
ITEM_MASTER_MAP[REFUND_MILLION_TITLE_ID] = {
  id: REFUND_MILLION_TITLE_ID, name: '백만 별빛의 귀환', category: 'title',
  rarity: 'STAR', icon: '💰', boxId: -4, boxName: '누적 환급 업적', isMystery: false,
  description: '아이템 판매로 누적 환급금 1,000,000 G를 달성한 알뜰한 수집가에게 수여되는 비밀 칭호입니다.'
};

const STAR_NIGHT_ID = 'star_title_night_owl', STAR_HUNDRED_ID = 'star_title_hundred', STAR_GIFT_ID = 'star_title_gift', STAR_SEED_ID = 'star_title_seed', STAR_HIDDEN_ID = 'star_title_hidden_all';
const STAR_EXTRA = [
  [STAR_NIGHT_ID, '새벽별을 마주한 자', '🌌', '자정부터 새벽 5시 사이, 모두가 잠든 시간, 새벽별과 함께 비밀상점을 찾아온 사람에게 주어지는 칭호입니다.'],
  [STAR_HUNDRED_ID, '백 개의 별을 연 자', '💫', '상자를 총 100번 개봉해 백 개의 별빛을 연 끈기 있는 모험가에게 주어지는 칭호입니다.'],
  [STAR_GIFT_ID, '샤샤가 건넨 첫 번째 별', '🎁', '샤샤가 가장 먼저 건넨 작은 별 선물을 받아 든 이에게 주어지는 칭호입니다.'],
  [STAR_SEED_ID, '코코의 해바라기별', '🌻', '코코의 황금해바라기씨를 나눠 먹고 해바라기별을 피워낸 이에게 주어지는 칭호입니다.']
];
STAR_EXTRA.forEach(([id, name, icon, description]) => {
  ITEM_MASTER_MAP[id] = { id, name, category: 'title', rarity: 'STAR', icon, boxId: -5, boxName: '상점의 숨겨진 비밀', isMystery: false, description };
});
const GOURMET_ID = 'star_title_gourmet';
const GOURMET_TARGETS = GACHA_BOXES.flatMap(b => b.items).filter(it => it.category === 'consumable').map(it => it.id);
ITEM_MASTER_MAP[GOURMET_ID] = { id: GOURMET_ID, name: '미식가', category: 'title', rarity: 'HIDE', icon: '🍽️', boxId: -6, boxName: '히든 업적', isMystery: false, description: '아르케인의 모든 소모품을 한 번씩 맛본 자에게만 주어지는 히든 칭호입니다.' };
ITEM_MASTER_MAP[STAR_HIDDEN_ID] = { id: STAR_HIDDEN_ID, name: '별들의 주인', category: 'title', rarity: 'STAR', icon: '🌠', boxId: -6, boxName: '히든 업적', isMystery: false, description: '일곱 개의 별 칭호를 모두 모은 자에게만 나타나는 히든 칭호입니다.' };

// 장미 정원 상자(id 3)의 모든 아이템을 모으면 받는 히든 칭호
const ROSE_TITLE_ID = 'star_title_rose_garden';
const ROSE_TARGETS = (GACHA_BOXES.find(b => b.id === 3) || { items: [] }).items.map(it => it.id);
ITEM_MASTER_MAP[ROSE_TITLE_ID] = { id: ROSE_TITLE_ID, name: '사계절을 수놓은 꽃의 수집가', category: 'title', rarity: 'HIDE', icon: '🌹', boxId: -9, boxName: '히든 업적', isMystery: false, description: '샤샤의 장미 정원 상자에 담긴 꽃빛 의상을 모두 모아, 사계절의 꽃을 한 벌씩 수놓은 자에게만 주어지는 히든 칭호입니다.' };

// 누적 별 칭호 (state.farm.totalStars 기준)
const STARSUM_TITLES = [
  [100000,   'starsum_title_100k', '작은 별을 심은 사람', '🌱'],
  [1000000,  'starsum_title_1m',   '달빛 아래의 정원사', '🌙'],
  [5000000,  'starsum_title_5m',   '별무리의 안식처', '✨'],
  [10000000, 'starsum_title_10m',  '은하의 가장 깊은 곳', '🌌'],
  [50000000, 'starsum_title_50m',  '영원히 빛나는 별의 낙원', '🌠']
].map(([at, id, name, icon]) => ({ at, id, name, icon }));
STARSUM_TITLES.forEach(({ at, id, name, icon }) => {
  ITEM_MASTER_MAP[id] = { id, name, category: 'title', rarity: 'HIDE', icon, boxId: -11, boxName: '누적 별 업적', isMystery: false, description: `별을 누적 ${at.toLocaleString()} ⭐ 모은 손님에게 주어지는 칭호입니다.` };
});

// 누적 사용 금액 칭호 (state.totalSpent 기준 · 판매/가챠 풀에는 포함되지 않음)
const SPEND_TITLES = [
  { id: 'spend_title_300k', at: 300000,   name: '코코가 기억하는 손님',      icon: '👛', description: '샤샤의 비밀상점에서 누적 300,000 G를 사용해, 코코가 얼굴과 이름을 기억해 주는 단골손님에게 주어지는 칭호입니다.' },
  { id: 'spend_title_1m',   at: 1000000,  name: '키스가 인정한 소비왕',      icon: '💋', description: '샤샤의 비밀상점에서 누적 1,000,000 G를 사용해, 키스도 인정한 소비왕에게 주어지는 칭호입니다.' },
  { id: 'spend_title_3m',   at: 3000000,  name: '셰인의 관심을 끈',          icon: '💎', description: '샤샤의 비밀상점에서 누적 3,000,000 G를 사용해, 셰인의 눈길까지 사로잡은 큰손에게 주어지는 칭호입니다.' },
  { id: 'spend_title_5m',   at: 5000000,  name: '말랑의 든든한 후원자',      icon: '🧸', description: '샤샤의 비밀상점에서 누적 5,000,000 G를 사용해, 말랑이 가장 의지하는 든든한 후원자에게 주어지는 칭호입니다.' },
  { id: 'spend_title_10m',  at: 10000000, name: '별빛 상점의 살아있는 전설', icon: '🌌', description: '샤샤의 비밀상점에서 누적 10,000,000 G를 사용해, 상점의 살아있는 전설이 된 손님에게 주어지는 칭호입니다.' }
];
SPEND_TITLES.forEach(({ id, name, icon, description }) => {
  ITEM_MASTER_MAP[id] = { id, name, category: 'title', rarity: 'HIDE', icon, boxId: -8, boxName: '누적 사용 금액 업적', isMystery: false, description };
});

// 선물 쿠폰 전용 칭호 (업적 도감과 수집 현황에는 포함되지 않음)
const GIFT_TITLE_ID = 'gift_title_forever';
ITEM_MASTER_MAP[GIFT_TITLE_ID] = {
  id: GIFT_TITLE_ID, name: '영원히 기억될 인연', category: 'title',
  rarity: 'STAR', icon: '💝', boxId: -13, boxName: '샤샤의 선물', isMystery: false,
  description: [
    '소중한 기억을 함께한 사람들을 위한 칭호입니다.',
    '',
    '"말로 전하지 못한 마음도, 함께했던 시간도 오래도록 기억되기를."',
    '',
    '숫자 사이에 감춰진 작은 마음 하나.',
    '그 의미를 발견한 당신에게 전하는 특별한 선물입니다.',
    '함께한 시간이 오래도록 빛나기를.'
  ].join('\n')
};

// 2027 새해 복주머니 전용 칭호
const NEWYEAR_TITLE_ID = 'newyear_2027_sheep';
ITEM_MASTER_MAP[NEWYEAR_TITLE_ID] = {
  id: NEWYEAR_TITLE_ID, name: '붉은 양이 데려온 복', category: 'title',
  rarity: 'HIDE', icon: '🐑', boxId: -14, boxName: '2027 새해 복주머니', isMystery: false,
  description: '2027년 새해 복주머니에서만 만날 수 있었던 칭호입니다. 올 한 해 복이 가득하기를.'
};
