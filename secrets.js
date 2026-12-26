// 쿠폰/관리자 해시. 공개 저장소에 올리기 전 반드시 확인하세요.

// 일회용 비밀 쿠폰 코드 보상 테이블 (코드 16종)
// 형식: '코드의 SHA-256 해시': { gold: 보상 골드, label: '보상 이름' },
const SECRET_COUPONS = {
  '28bbc719e1d41a8833172842186b6fc514a9bf95c85fc78206ac38913626ffa9': { gold: 20000, label: '🪙 가벼운 지갑 응원 지원금' },
  'e4b0fe0883f901bcc2f2c85093557fc9bc294c9c9c28457735adea7472458171': { gold: 30000, label: '✦ 단골 용사님 특별 보너스' },
  '2b0ffa5ce7bda25e0d2fb6c8e3f7aedf5d5ab07a40f58a76aa73be2f7321fa5c': { gold: 30000, label: '🌙 달빛 아래 숨겨둔 선물' },
  'a66af0e2aacfb1852abc5d7e75ebf810f60c98bf8efbc7b69501ac087a9cbb65': { gold: 40000, label: '✨ 행운의 비밀 코드 선물' },
  'eebd885e89b8a528d9ee5b59df261089d04e9fb612e0bcfe1999d0180fed434d': { gold: 40000, label: '🎀 샤샤의 리본 보너스' },
  '5c8acf85dd7d0556777a743153635815bc3734199038f0650e3c94c0653ce4fa': { gold: 50000, label: '❄️ 샤샤가 몰래 건넨 보너스' },
  '0efbf4b210faa44e3c9ed44918df153f00e4f62226b44c49af6753fe0d53770f': { gold: 50000, label: '🌻 코코의 아껴둔 해바라기씨 선물' },
  '9f12e4eafbce20247bccd4477e94a78476ca71eab51ec01b98896e62b6ba4e49': { gold: 70000, label: '🔮 숨겨진 시크릿 코드 보상' },
  'aa5601d22c08a56c274a0e0e0eee49eebe541301cf5a222dcde27bff7341419a': { gold: 80000, label: '💎 반짝이는 별빛 보물' },
  '61995ab46dc6fca0fc1612eaae7cb13b51afc4ef6b7851b55c95bed8fa675fcd': { gold: 100000, label: '👑 오늘의 대부호 보너스' },
  '00b02d112e0278c41b60061add15b9ca8328bbcb18191b71e8324f84e0292d48': { gold: 200000, label: '🌟 별무리 농장의 큰 선물' },
  '5fce296b2934244725dbcea9683a5d358e3187c393775821264879f5c400fa0c': { gold: 300000, label: '🏆 전설의 농부 특별 보상' },
  '82cfc007e43faada57ff42e5b5744107ca7092130a48562f1d603ac52110dda6': { gold: 400000, label: '🌈 무지갯빛 황금 보물상자' },
  '99f44a36ba0f56a333c8ed5733119922435730c166a6bab4d78f172cff8ea4dc': { gold: 500000, label: '🐉 별무리 대부호의 비밀 유산' },
  '9ab07d68abe204a1066888368d9c304219296dcfbfc6db92e413f5b63e1c67dd': { gold: 600000, label: '🎉 업데이트 기념 60만 골드 선물' },
  '6a7a1df520dae652837962dfd3f65c871b0a0b0a55fc5d36961f6bf47932d7e1': { gold: 1126611, label: '샤샤의 사랑이 담긴 선물', title: 'gift_title_forever' },
};
const ADMIN_HASH = "75992a5ac67ff644d3063976c2effd10bdd93fcc109798e3d5c1acf2e530d01a";
