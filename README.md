# ✦ 별무리 농장 ✦

단일 HTML 파일을 역할별로 분리한 구조입니다. 빌드 과정 없이 `index.html`을 열면 그대로 동작합니다.

```
index.html            화면 마크업 + 스크립트 로드 순서
style.css             스타일
app.js                게임 로직 (뽑기, 농장, 저장, BGM 등)
secrets.js            쿠폰 해시 / 관리자 해시
secrets.example.js    secrets.js의 빈 예시
data/
  constants.js        공통 상수, 등급·카테고리 라벨
  food.js             소모품 데이터 (FOOD_ITEMS)
  special-titles.js   업적/히든 칭호, ITEM_MASTER_MAP 생성
  boxes/
    base.js           GACHA_BOXES 컨테이너
    winter.js         겨울 상자 (id 0)
    titles.js         칭호 상자 (id 1)
    mystery.js        미스터리 상자 (id 2)
```

## 로드 순서 (index.html의 script 순서 = 의존 순서)
constants → food → boxes/base → boxes/* → special-titles → secrets → app
`boxes/mystery.js`는 `FOOD_ITEMS`를, `special-titles.js`는 `GACHA_BOXES`를 사용하므로 순서를 바꾸지 마세요.

## 새 상자 추가
`data/boxes/`에 `GACHA_BOXES.push({ id: 3, ... });` 파일을 만들고 `index.html`의 `mystery.js` 아래에 script 태그를 추가합니다.

## 세이브 코드 불러오기
`세이브 백업 · 복구` 창에서 **[코드로 불러오기]**를 누르면 복사해 둔 코드를 자동으로 찾아 복구해요.
1. 입력칸에 직접 붙여넣은 코드가 있으면 그걸 사용
2. 아니면 클립보드에서 자동으로 읽기 (브라우저가 허용을 물으면 '허용', https 또는 localhost에서만 동작)
3. 클립보드에 코드가 없으면 이 기기에서 마지막으로 복사/저장한 코드 사용 (데이터 초기화 후에도 남아 있어요)
4. 모두 안 되면 입력칸을 비우고 붙여넣도록 안내

진행 중인 데이터가 있으면 덮어쓰기 전에 확인창이 떠요. 새 기기(진행 데이터 없음)에서는 확인 없이 바로 복구돼요.

## 펫 포만감 · 물약 · 사용 금액 칭호
- **물약 6시간 한도:** 별빛 영양제·수확 요정의 비약은 1개당 1시간, 효과가 6시간을 넘기게 되면 마실 수 없고 알림이 떠요. (물약은 소모되지 않아요)
- **펫 포만감:** 이용자가 만든 음식(소모품 중 `maker`가 있는 것)을 사용하면 펫이 먹고 포만감이 +25 올라가요. 염색약·이용권·물약은 해당 없어요.
  포만감은 시간이 지나면 줄고(시간당 4), 25 미만이 되면 생산 속도가 점점 느려져 0에서는 50%가 돼요. 설정값은 `app.js`의 `PET_*` 상수에서 바꿀 수 있어요.
- **중복 일괄 판매:** 음식과 농장 물약은 제외돼요.
- **별빛 모험:** 요리 도감, 오늘의 간식, 납품 의뢰, 펫 탐험, 별자리, 소원. 설정값은 `data/extras.js` 위쪽에서 바꿔요.
- **아이템 잠금:** 가방의 ☆를 누르면 판매에서 제외돼요.
- **누적 별 칭호:** `data/special-titles.js`의 `STARSUM_TITLES`
- **음식 일괄 판매:** 가방에서 음식만 한 번에 팔 수 있어요. 종류별로 1개씩 남길지, 전부 팔지 고릅니다.
- **누적 사용 금액 칭호:** 300,000 / 1,000,000 / 3,000,000 / 5,000,000 / 10,000,000 G (`data/special-titles.js`의 `SPEND_TITLES`)
