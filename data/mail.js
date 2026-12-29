// 📮 선물 편지함 ─ 새 선물을 보내려면 MAILS 맨 위에 하나를 추가하고 사이트를 다시 올리면 돼요.
// id    : 편지마다 다르게! (같은 id는 저장 데이터당 한 번만 받을 수 있어요)
// from  : (선택) 이 날짜부터 보임  'YYYY-MM-DD'
// until : (선택) 이 날짜까지 받을 수 있음
// stars : 별,  gold : 골드,  items : { 아이템id: 개수 }
//
// 예) { id: '2027-newyear', title: '새해 복 많이 받으세요', message: '올해도 함께해요!',
//      from: '2027-01-01', until: '2027-01-07', stars: 2027, gold: 10000, items: {} },
const MAILS = [
  { id: 'mailbox-open', title: '편지함이 열렸어요', message: '앞으로 작은 선물들을 여기로 보낼게요.',
    stars: 1000, items: { shop_star_potion: 1 } }
];
