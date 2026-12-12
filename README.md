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
