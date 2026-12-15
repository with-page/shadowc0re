// 공통 상수 · 등급/카테고리 라벨  (app.js보다 먼저 로드)

// -----------------------------------------------------------
// 1. 상수 및 등급/판매가 정의
// -----------------------------------------------------------
const STORAGE_KEY = 'shasha_secret_shop_save_v1';
const MAX_GOLD_LIMIT = 10000000; // 누적 골드 목표(천만 골드 VVIP 칭호)
const CHARGE_LIMIT = 6000000;    // 충전으로 채울 수 있는 누적 한도(600만)
const PITY_LIMIT = 50; // 천장: 50회 연속 SSR이 없으면 다음 뽑기는 SSR 확정
const VVIP_TITLE_ID = 'special_title_10m_vvip';
const REFUND_MILLION_TITLE_ID = 'special_title_refund_million';

const isSp = (r) => r === 'VVIP' || r === 'STAR' || r === 'FARM' || r === 'HIDE';
const RARITY_LABELS = {
  VVIP: {
    badge: 'bg-gradient-to-r from-[#bae6fd] via-[#c7d2fe] to-[#e9d5ff] text-[#3730a3] border border-[#a5b4fc]',
    sellPrice: 0,
    weight: 0
  },
  STAR: {
    badge: 'bg-gradient-to-r from-[#fbcfe8] via-[#ead7ff] to-[#cfd8ff] text-[#7e22ce] border border-[#d8b4fe]',
    sellPrice: 0,
    weight: 0
  },
  HIDE: {
    badge: 'badge-hide border',
    sellPrice: 0,
    weight: 0
  },
  FARM: {
    badge: 'bg-gradient-to-r from-[#d9f99d] via-[#bbf7d0] to-[#a7f3d0] text-[#166534] border border-[#86efac]',
    sellPrice: 0,
    weight: 0
  },
  SSR: {
    badge: 'bg-gradient-to-r from-[#ffcf70] to-[#ff9ec7] text-[#5e3808] border border-[#f5b95f]',
    sellPrice: 3000,
    weight: 5
  },
  SR: {
    badge: 'bg-[#f2d9ff] text-[#7a3ba3] border border-[#d6a3f5]',
    sellPrice: 1200,
    weight: 18
  },
  R: {
    badge: 'bg-[#d9edff] text-[#2e6da8] border border-[#9cc9f5]',
    sellPrice: 500,
    weight: 37
  },
  N: {
    badge: 'bg-[#eef0f8] text-[#5f6587] border border-[#cfd4e8]',
    sellPrice: 200,
    weight: 40
  }
};

const CATEGORY_LABELS = {
  outfit: '👗 의상',
  wingtail: '🦊 꼬리 · 날개',
  title: '🏷️ 칭호',
  consumable: '🧪 소모품'
};
