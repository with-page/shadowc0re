// 쿠폰/관리자 해시. 공개 저장소에 올리기 전 반드시 확인하세요.

// 일회용 비밀 쿠폰 코드 보상 테이블 (코드 10종)
// 형식: '코드의 SHA-256 해시': { gold: 보상 골드, label: '보상 이름' },
const SECRET_COUPONS = {
  '0ced58d0e461ab0760367cce1975a837f8b71eb5aaf0544928b25c29a314713b': { gold: 20000, label: '🪙 가벼운 지갑 응원 지원금' },
  'b454238e0ae282bbed1e41494000f1e2f4a3490c5b1ab6a3f7ea52db9c1ae95d': { gold: 30000, label: '✦ 단골 용사님 특별 보너스' },
  '45faebc1d7ac3dd1eceb22d6632b87cdbe6cd8a2461b3a2a1540bcd62d0fd78b': { gold: 30000, label: '🌙 달빛 아래 숨겨둔 선물' },
  'b7e07489fe9e5d38e989960b6db6c64ec294a3a35cecd6a7b6f98ae61356fec6': { gold: 40000, label: '✨ 행운의 비밀 코드 선물' },
  '7e0c55919c9e5d2177940fc3180d5f016590e7f783737a83f4d0ec44d5e02c43': { gold: 40000, label: '🎀 샤샤의 리본 보너스' },
  'b6e2fcf1378e3a62240d0ef8d33944aaca4e9c341997250c66bcafd267d183cf': { gold: 50000, label: '❄️ 샤샤가 몰래 건넨 보너스' },
  '717ddaa46fc19406c48c11d9e9c2e5fea9f57f9694d5afe2aec95bf018eab1e6': { gold: 50000, label: '🌻 코코의 아껴둔 해바라기씨 선물' },
  '040c1218494397182e3fbb07370821b9e4452910c6d3b620ce6f33c65fe9e896': { gold: 70000, label: '🔮 숨겨진 시크릿 코드 보상' },
  'f8bc701ddf09923aa7669a7f02566e75011e90b6a87d9b6570237f570425e2f6': { gold: 80000, label: '💎 반짝이는 별빛 보물' },
  'b484c53299dbcef46b1687dd49201509ff34faad97aa42afbaf417337fb90d16': { gold: 100000, label: '👑 오늘의 대부호 보너스' }
};
const ADMIN_HASH = "75992a5ac67ff644d3063976c2effd10bdd93fcc109798e3d5c1acf2e530d01a";
