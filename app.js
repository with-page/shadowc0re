


    // 농장 시설 최대 레벨
    const FARM_MAX_LEVELS = { field: 30, greenhouse: 20, storage: 10 };

    // 별무리 농장 전용 업적 칭호 (가챠 풀에는 포함되지 않음)
    const FARM_TITLE_IDS = {
      first: 'farm_title_first_harvest',
      collector: 'farm_title_seed_collector',
      owner: 'farm_title_snow_farm_owner',
      golden: 'farm_title_golden_harvester',
      coco: 'farm_title_coco_best_friend'
    };
    [
      [FARM_TITLE_IDS.first, '새싹 농부', '🌱', '별무리 농장에서 첫 수확을 마친 초보 농부에게 주어지는 칭호입니다.'],
      [FARM_TITLE_IDS.collector, '씨앗 수집가', '🌻', '누적 씨앗 10,000개를 수확한 부지런한 농부에게 주어지는 칭호입니다.'],
      [FARM_TITLE_IDS.owner, '별무리 농장주', '🌟', '농장 레벨 5를 달성해 별무리를 가꾼 주인에게 주어지는 칭호입니다.'],
      [FARM_TITLE_IDS.golden, '황금 수확자', '👑', '누적 씨앗 100,000개를 수확한 전설적인 농부에게 주어지는 칭호입니다.'],
      [FARM_TITLE_IDS.coco, '펫의 단짝', '🐹', '용사님의 펫과 친밀도를 최대로 쌓은 특별한 친구에게 주어지는 칭호입니다.']
    ].forEach(([id, name, icon, description]) => {
      ITEM_MASTER_MAP[id] = { id, name, category: 'title', rarity: 'FARM', icon, boxId: -7, boxName: '별무리 농장 업적', isMystery: false, description };
    });
    // 단짝 칭호는 펫 이름이 바뀌면 함께 바뀜: (펫이름)의 단짝
    function farmPetTitleName() {
      try { const p = state && state.farm && state.farm.petName; return `${p || '코코'}의 단짝`; }
      catch (e) { return '코코의 단짝'; }
    }
    Object.defineProperty(ITEM_MASTER_MAP[FARM_TITLE_IDS.coco], 'name', { get() { return farmPetTitleName(); }, enumerable: true, configurable: true });
    [
      ['ticket_appearance', '외형변경권', '🪞', '캐릭터 외형을 한 번 변경할 수 있는 이용권입니다. 운영진에게 이 화면을 보여주세요.'],
      ['ticket_gender', '성별변경권', '⚧️', '캐릭터 성별을 한 번 변경할 수 있는 이용권입니다. 운영진에게 이 화면을 보여주세요.'],
      ['ticket_nickname', '닉네임 변경권', '🏷️', '사용하면 상점 닉네임을 바로 변경할 수 있어요.'],
      ['ticket_shane_blessing', '셰인의 축복 (레벨업 +30)', '✨', '레벨이 30 오르는 셰인의 축복 이용권입니다. 운영진에게 이 화면을 보여주세요.'],
      ['ticket_kiss_closet', '키스의 의상실 이용권', '👗', '키스의 의상실을 이용할 수 있는 이용권입니다. 운영진에게 이 화면을 보여주세요.']
    ].forEach(([id, name, icon, description]) => {
      ITEM_MASTER_MAP[id] = { id, name, category: 'consumable', rarity: 'STAR', icon, boxId: -6, boxName: '히든 업적 보상', isMystery: false, description };
    });
    // ───────────────────────────────────────────────────────────
    // 1) 상자 수집률
    // ───────────────────────────────────────────────────────────
    function boxProgress(box) {
      const items = (box && box.items) || [];
      const ever = state.everObtained || {};
      const got = items.filter(it => (state.inventory[it.id] || 0) > 0 || ever[it.id]).length;
      return { got, total: items.length, pct: items.length ? Math.round(got / items.length * 100) : 0 };
    }
    function renderBoxProgress(box, idx) {
      const pr = boxProgress(box);
      const el = document.getElementById(`box-prog-${idx}`);
      if (el) el.innerHTML = `<div class="prog-track"><div class="prog-fill" style="width:${pr.pct}%"></div></div><div class="prog-text">${pr.got}/${pr.total}</div>`;
      return pr;
    }

    // ───────────────────────────────────────────────────────────
    // 2) 출석 체크: 하루 한 번, 7일 주기 (별 보상은 여기서 고쳐요)
    // ───────────────────────────────────────────────────────────
    const CHECKIN_REWARDS = [1000, 1500, 2000, 2500, 3000, 4000, 10000];   // 1일차 ~ 7일차 ⭐
    // 누적 출석일 칭호 (연속이 끊겨도 누적은 유지돼요)
    const CHECKIN_TITLES = [
      { id: 'checkin_title_7',   at: 7,   name: '매일 별을 마주하는 자', icon: '📅', description: '샤샤의 비밀상점에 누적 7일 출석한 부지런한 손님에게 주어지는 칭호입니다.' },
      { id: 'checkin_title_30',  at: 30,  name: '한 달의 별빛',          icon: '🌙', description: '샤샤의 비밀상점에 누적 30일 출석해, 한 달 치 별빛을 함께한 손님에게 주어지는 칭호입니다.' },
      { id: 'checkin_title_100', at: 100, name: '백 번째 아침의 별',     icon: '🌅', description: '샤샤의 비밀상점에 누적 100일 출석한 진정한 단골에게만 주어지는 칭호입니다.' }
    ];
    CHECKIN_TITLES.forEach(({ id, name, icon, description }) => {
      ITEM_MASTER_MAP[id] = { id, name, category: 'title', rarity: 'HIDE', icon, boxId: -10, boxName: '출석 업적', isMystery: false, description };
    });
    function localDateStr(d = new Date()) {
      const z = v => String(v).padStart(2, '0');
      return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
    }
    function checkinInfo() {
      const c = state.checkin || (state.checkin = { last: '', streak: 0, total: 0 });
      const today = localDateStr();
      const t = new Date(); const yest = localDateStr(new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1));
      const claimed = c.last === today;
      const continuing = claimed || c.last === yest;
      const streak = claimed ? c.streak : (continuing ? c.streak : 0);       // 오늘 받기 전까지 이어진 일수
      const dayIdx = claimed ? (c.streak - 1) % CHECKIN_REWARDS.length : streak % CHECKIN_REWARDS.length;   // 오늘 칸
      return { c, claimed, streak, dayIdx };
    }
    function maybeShowCheckin() {
      if (!state.hasSetNickname || !state.tutorialSeen) return;
      if (document.getElementById('update-notice-modal') || document.getElementById('checkin-modal')) return;
      if (checkinInfo().claimed) return;
      openCheckin();
    }
    function closeCheckin() { const m = document.getElementById('checkin-modal'); if (m) m.remove(); }
    function openCheckin() {
      closeCheckin();
      const { claimed, streak, dayIdx } = checkinInfo();
      const m = document.createElement('div');
      m.id = 'checkin-modal';
      m.className = 'fixed inset-0 z-[115] flex items-center justify-center bg-[#3f4675]/50 backdrop-blur-sm p-4';
      m.addEventListener('click', e => { if (e.target === m) closeCheckin(); });
      const cells = CHECKIN_REWARDS.map((r, i) => {
        const done = claimed ? i <= dayIdx : i < dayIdx;
        const today = i === dayIdx && !claimed;
        const last = i === CHECKIN_REWARDS.length - 1;
        return `<div class="checkin-cell ${done ? 'is-done' : ''} ${today ? 'is-today' : ''} ${last ? 'is-last' : ''}">
          <div class="text-[10px] font-bold opacity-80">${i + 1}일</div>
          <div class="text-lg leading-none my-0.5">${done ? '✅' : (last ? '🎁' : '⭐')}</div>
          <div class="text-[10px] font-bold">${r.toLocaleString('ko-KR')}</div>
        </div>`;
      }).join('');
      const shownStreak = claimed ? state.checkin.streak : streak;
      m.innerHTML = `<div class="pastel-card w-full max-w-sm p-6 text-center max-h-[88vh] overflow-y-auto" role="dialog" aria-modal="true">
        <div class="text-5xl mb-2">📅</div>
        <h3 class="text-base sm:text-lg font-bold text-[#44476a]">출석 체크</h3>
        <p class="text-[11px] text-[#7a7fa3] mt-1">${shownStreak > 0 ? `현재 ${shownStreak}일 연속 출석 중이에요!` : '오늘부터 출석을 시작해 보세요!'} 하루라도 건너뛰면 1일차부터 다시 시작해요.</p>
        <div class="checkin-grid mt-4">${cells}</div>
        <button type="button" id="checkin-btn" ${claimed ? 'disabled' : ''} onclick="claimCheckin()" class="mt-5 w-full py-2.5 rounded-full text-sm font-bold ${claimed ? 'bg-[#f2f4ff] text-[#8a90b5] cursor-default' : 'bg-gradient-to-r from-[#8cc8ff] via-[#b8b5ff] to-[#f4a7d6] text-white cursor-pointer'}">${claimed ? '오늘은 이미 출석했어요 ✓' : `출석하고 ⭐ ${CHECKIN_REWARDS[dayIdx].toLocaleString('ko-KR')} 받기`}</button>
        <button type="button" onclick="closeCheckin()" class="mt-2 w-full py-2 rounded-full bg-[#f2f4ff] text-[#646c9c] text-xs font-bold cursor-pointer">닫기</button>
      </div>`;
      document.body.appendChild(m);
    }
    function claimCheckin() {
      const info = checkinInfo();
      if (info.claimed) return;
      const reward = CHECKIN_REWARDS[info.dayIdx];
      const f = ensureFarmState();
      f.stars += reward;
      state.checkin = { last: localDateStr(), streak: info.streak + 1, total: (info.c.total || 0) + 1 };
      playSfx('coin');
      const newTitles = CHECKIN_TITLES.filter(t => state.checkin.total >= t.at && !state.inventory[t.id]);
      newTitles.forEach(t => { state.inventory[t.id] = 1; });
      saveState();
      renderAll();
      showToast(`📅 ${state.checkin.streak}일 연속 출석! ⭐ +${reward.toLocaleString('ko-KR')}`);
      if (newTitles.length) setTimeout(() => showToast(`🏅 [HIDE] ${newTitles.map(t => t.name).join(' · ')} 칭호를 획득했어요!`, 3200), 900);
      openCheckin();
    }

    // ───────────────────────────────────────────────────────────
    // 3) 업적(칭호) 도감: 모은 칭호는 보여주고, 못 모은 칭호는 힌트만 보여줘요
    // ───────────────────────────────────────────────────────────
    const ACHIEVEMENT_HINTS = [
      ['농장', FARM_TITLE_IDS.first, '농장에서 첫 수확을 해 보세요.'],
      ['농장', FARM_TITLE_IDS.collector, '별씨앗을 누적 10,000개 수확하세요.'],
      ['농장', FARM_TITLE_IDS.owner, '농장 레벨 5를 달성하세요.'],
      ['농장', FARM_TITLE_IDS.golden, '별씨앗을 누적 100,000개 수확하세요.'],
      ['농장', FARM_TITLE_IDS.coco, '펫과의 친밀도를 최대로 올려 보세요.'],
      ['수집', 'secret_title_all_collector', '상점의 모든 상자 아이템을 한 번씩 모아 보세요.'],
      ['수집', 'star_title_gourmet', '모든 소모품을 한 번씩 얻어 보세요.'],
      ['수집', 'star_title_rose_garden', '장미 정원 상자의 아이템을 모두 모아 보세요.'],
      ['출석', 'checkin_title_7', '누적 7일 출석하세요.'],
      ['출석', 'checkin_title_30', '누적 30일 출석하세요.'],
      ['출석', 'checkin_title_100', '누적 100일 출석하세요.'],
      ['사용 금액', 'spend_title_300k', '누적 300,000 G를 사용하세요.'],
      ['사용 금액', 'spend_title_1m', '누적 1,000,000 G를 사용하세요.'],
      ['사용 금액', 'spend_title_3m', '누적 3,000,000 G를 사용하세요.'],
      ['사용 금액', 'spend_title_5m', '누적 5,000,000 G를 사용하세요.'],
      ['사용 금액', 'spend_title_10m', '누적 10,000,000 G를 사용하세요.'],
      ...STARSUM_TITLES.map(t => ['누적 별', t.id, `별을 누적 ${t.at.toLocaleString()} ⭐ 모으세요.`]),
      ...EXTRA_HINTS,
      ['히든', 'star_title_hundred', '상자를 많이 열어 보세요. (총 100번)'],
      ['히든', 'star_title_night_owl', '모두가 잠든 깊은 밤에 찾아와 보세요.'],
      ['히든', 'star_title_gift', '샤샤가 건네는 작은 선물을 받아 보세요.'],
      ['히든', 'star_title_seed', '코코에게 특별한 간식을 나눠 주세요.'],
      ['히든', 'secret_title_star_keeper', '화면 구석을 잘 살펴보세요. 작은 별이 숨어 있어요.'],
      ['히든', 'special_title_refund_million', '아이템을 되팔아 환급금을 많이 모아 보세요.'],
      ['히든', 'special_title_10m_vvip', '아주 큰 손이 되어 보세요.'],
      ['히든', 'star_title_hidden_all', '별 칭호를 전부 모은 자에게 나타나요.']
    ];
    function closeAchievements() { const m = document.getElementById('achievements-modal'); if (m) m.remove(); }
    function openAchievements() {
      closeAchievements();
      const ever = state.everObtained || {};
      const have = id => (state.inventory[id] || 0) > 0 || !!ever[id];
      const list = ACHIEVEMENT_HINTS.filter(([, id]) => ITEM_MASTER_MAP[id]);
      const done = list.filter(([, id]) => have(id)).length;
      const groups = [...new Set(list.map(x => x[0]))];
      const body = groups.map(g => {
        const rows = list.filter(x => x[0] === g).map(([, id, hint]) => {
          const it = ITEM_MASTER_MAP[id]; const ok = have(id);
          return `<div class="ach-row ${ok ? 'is-done' : ''}">
            <div class="ach-icon">${ok ? (it.icon || '🏅') : '❔'}</div>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold ${ok ? 'text-[#44476a]' : 'text-[#8a90b5]'}">${ok ? it.name : '???'}</div>
              <div class="text-[11px] leading-relaxed break-keep mt-0.5 ${ok ? 'text-[#5a6399]' : 'text-[#9aa0c2]'}">${ok ? (it.description || '') : hint}</div>
            </div>
            ${ok ? '<div class="ach-badge">획득</div>' : ''}
          </div>`;
        }).join('');
        return `<div class="mt-4"><div class="text-[11px] font-bold text-[#7a7fa3] mb-1.5">${g}</div><div class="space-y-1.5">${rows}</div></div>`;
      }).join('');
      const m = document.createElement('div');
      m.id = 'achievements-modal';
      m.className = 'fixed inset-0 z-[96] flex items-center justify-center bg-[#3f4675]/50 backdrop-blur-sm p-3 sm:p-5';
      m.addEventListener('click', e => { if (e.target === m) closeAchievements(); });
      m.innerHTML = `<div class="pastel-card w-full max-w-lg p-5 sm:p-6 max-h-[90vh] flex flex-col" role="dialog" aria-modal="true">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-base sm:text-lg font-bold text-[#44476a]">🏅 업적 도감</h3>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 rounded-full bg-[#fff8e8] border border-[#f1dfb7] text-[11px] font-bold text-[#a58a55]">${done} / ${list.length}</span>
            <button type="button" onclick="closeAchievements()" class="text-xs px-3 py-1.5 rounded-full bg-[#f2f4ff] text-[#646c9c] font-bold cursor-pointer">닫기</button>
          </div>
        </div>
        <div class="prog-track mt-3"><div class="prog-fill" style="width:${list.length ? Math.round(done / list.length * 100) : 0}%"></div></div>
        <div class="overflow-y-auto flex-1 min-h-0 pr-1 pb-2">${body}</div>
      </div>`;
      document.body.appendChild(m);
    }

    // 업데이트 안내 팝업: 기존 유저가 접속하면 딱 한 번 보여줘요.
    // 새 소식을 알리고 싶을 때는 id를 새로 바꾸고(예: 'update-2026-12-20') 아래 내용을 고치세요.
    // id가 바뀌면 이미 본 유저에게도 다시 한 번 떠요. 처음 입장하는 신규 유저에게는 뜨지 않아요.
    const UPDATE_NOTICE = {
      id: 'update-2026-12-29',
      title: '새로운 소식이 도착했어요!',
      icon: '☁️',
      items: [
        ['☁️', '클라우드 저장이 생겼어요!', '닉네임 옆 로그인 버튼이나 ⚙️ 설정에서 로그인하면 다른 기기에서도 이어 할 수 있어요.'],
        ['🔭', '별빛 모험이 생겼어요', '펫을 탐험 보내 기념품을 모으고, 별자리와 오늘의 간식도 만나 보세요.'],
        ['🔮', '별 상점 신규 상품', '별무리 증폭 물약이 생겼어요. 1시간 동안 별 획득량이 1.2배가 돼요.'],
        ['🏅', '새로운 칭호가 늘었어요!', '새 칭호들이 기다리고 있어요. 업적 도감에서 힌트를 확인해 보세요.']
      ]
    };
    function closeUpdateNotice() {
      const m = document.getElementById('update-notice-modal');
      if (m) m.remove();
      if (state.seenNoticeId !== UPDATE_NOTICE.id) { state.seenNoticeId = UPDATE_NOTICE.id; saveState(); }
      setTimeout(maybeShowCheckin, 250);   // 안내를 닫은 뒤에 출석 체크가 이어서 떠요
    }
    function maybeShowUpdateNotice() {
      if (document.getElementById('update-notice-modal')) return true;
      if (state.seenNoticeId === UPDATE_NOTICE.id) return false;
      if (!state.hasSetNickname || !state.tutorialSeen) return false;   // 신규 유저는 제외
      const m = document.createElement('div');
      m.id = 'update-notice-modal';
      m.className = 'fixed inset-0 z-[120] flex items-center justify-center bg-[#3f4675]/50 backdrop-blur-sm p-4';
      m.addEventListener('click', e => { if (e.target === m) closeUpdateNotice(); });
      m.innerHTML = `<div class="pastel-card w-full max-w-sm p-6 text-center max-h-[88vh] overflow-y-auto" role="dialog" aria-modal="true">
        <div class="text-5xl mb-2">${UPDATE_NOTICE.icon}</div>
        <h3 class="text-base sm:text-lg font-bold text-[#44476a]">${UPDATE_NOTICE.title}</h3>
        <div class="mt-4 space-y-2 text-left">${UPDATE_NOTICE.items.map(([ic, t, d]) => `
          <div class="flex gap-3 rounded-2xl bg-[#f5f7ff] border border-[#dfe4ff] p-3">
            <div class="text-2xl leading-none">${ic}</div>
            <div class="min-w-0"><div class="text-xs font-bold text-[#44476a]">${t}</div><div class="text-[11px] text-[#5a6399] leading-relaxed break-keep mt-0.5">${d}</div></div>
          </div>`).join('')}</div>
        <button type="button" onclick="closeUpdateNotice()" class="mt-5 w-full py-2.5 rounded-full bg-gradient-to-r from-[#8cc8ff] via-[#b8b5ff] to-[#f4a7d6] text-white text-sm font-bold cursor-pointer">확인했어요!</button>
      </div>`;
      document.body.appendChild(m);
      return true;
    }

    // 별 상점: 농장에서 모은 ⭐로 사는 상품. 가격(price)과 구매 제한(limit)은 여기서만 고치면 돼요.
    // name/icon/description이 없는 항목(물약)은 이미 있는 아이템을 그대로 판매해요.
    const STAR_SHOP = [
      { id: 'mys_r_potion_mp', price: 300, qty: 10 },       // 수확 요정의 비약 (기존 아이템)
      { id: 'mys_r_potion_hp', price: 500, qty: 10 },       // 별빛 영양제 (기존 아이템)
      { id: 'ticket_coco_grace', name: '코코의 가호', icon: '🐹', price: 1004, limit: 1,
        description: '애정이 1000% 증가하는 코코의 가호입니다. 1회만 구매할 수 있어요.' },
      { id: 'ticket_shane_blessing_10', name: '셰인의 축복 (레벨업 +10)', icon: '✨', price: 50000, limit: 1,
        description: '레벨이 10 오르는 셰인의 축복 이용권입니다. 1회만 구매할 수 있어요. 운영진에게 이 화면을 보여주세요.' },
      { id: 'ticket_kiss_grace', name: '키스의 가호', icon: '🎯', price: 200000, limit: 1,
        description: '크리티컬이 5% 증가하는 키스의 가호입니다. 1회만 구매할 수 있어요. 운영진에게 이 화면을 보여주세요.' },
      { id: 'ticket_malang_grace', name: '말랑의 가호', icon: '🛡️', price: 200000, limit: 1,
        description: '영구적으로 방어력이 10% 증가하는 말랑의 가호입니다. 1회만 구매할 수 있어요. 운영진에게 이 화면을 보여주세요.' },
      { id: 'ticket_custom_weapon_skin', name: '커스텀 무기 제작권', icon: '🗡️', price: 300000,
        description: '원하는 콘셉트로 무기 스킨을 직접 주문 제작할 수 있는 이용권입니다. 사용시 이용권 이미지를 언급하고 무기를 바꿔주세요!' },
      { id: 'ticket_jump_100', name: '100레벨 점핑권', icon: '🚀', price: 500000, limit: 2,
        description: '캐릭터를 100레벨로 점핑시켜 주는 이용권입니다. 최대 2회까지만 구매할 수 있어요. 운영진에게 이 화면을 보여주세요.' },
      { id: 'ticket_sss_pet', name: 'SSS 펫 교환권', icon: '🐾', price: 800000,
        description: '가방에서 사용하면 펫의 종족과 외형 테마가 랜덤으로 정해져요. 결과는 이미지 생성용 프롬프트로 복사할 수도 있어요.' },
      { id: 'ticket_char_slot', name: '캐릭터 슬롯 확장권', icon: '🧑‍🤝‍🧑', price: 1000000,
        description: '캐릭터 슬롯을 하나 늘려 주는 이용권입니다. 운영진에게 이 화면을 보여주세요.' }
    ];
    STAR_SHOP.splice(2, 0, { id: 'shop_star_potion', name: '별무리 증폭 물약', icon: '🔮', price: 600, qty: 10,
      description: '1시간 동안 별 획득량이 1.2배가 돼요. 별빛 영양제와 함께 쓸 수 있어요.' });
    STAR_SHOP.forEach(s => {
      if (ITEM_MASTER_MAP[s.id] || !s.name) return;
      ITEM_MASTER_MAP[s.id] = { id: s.id, name: s.name, category: 'consumable', rarity: 'STAR', icon: s.icon, boxId: -8, boxName: '별 상점', isMystery: false, description: s.description };
    });
    ITEM_MASTER_MAP.shop_star_potion.farmBuff = 'star';
    const STAR_IDS = [COLLECTOR_TITLE_ID, STAR_SECRET_TITLE_ID, REFUND_MILLION_TITLE_ID, STAR_NIGHT_ID, STAR_HUNDRED_ID, STAR_GIFT_ID, STAR_SEED_ID];

    // -----------------------------------------------------------
    // 3. 플레이어 상태 & 모바일 다중 영구 저장
    // -----------------------------------------------------------
    // 기본 상태 (최초 선언과 데이터 초기화에서 함께 사용)
    function createDefaultState() {
      return {
        nickname: 'zl존 파워 전사',
        hasSetNickname: false,
        gold: 0,
        totalCharged: 0,
        totalSpent: 0,
        totalSold: 0,
        refundMillionTitleAwarded: false,
        totalPulls: 0,
        rarityCounts: { SSR: 0, SR: 0, R: 0, N: 0 },
        inventory: {},
        locked: [],
        extra: null,
        seenTitles: [],
        collectorTitleAwarded: false,
        secretStarClicks: 0,
        secretKeyFound: false,
        secretTitleAwarded: false,
        welcomeGiftClaimed: false,
        luck: 0,
        hiddenTitleAwarded: false,
        hiddenRewardChoice: '',
        tutorialSeen: false,
        seenNoticeId: '',
        checkin: { last: '', streak: 0, total: 0 },
        gourmetAwarded: false,
        roseAwarded: false,
        everObtained: {},
        starShop: {},
        sssPetLog: [],
        pity: { 0: 0, 1: 0, 2: 0, 3: 0 },
        equipped: { outfit: null, wingtail: null, title: null },
        history: [],
        usedCoupons: [],
        mailClaimed: [],
        luckyBag: { last: '', count: 0 },
        selectedBoxId: 0,
        farm: createDefaultFarmState(),
        bgmEnabled: false,
        bgmTrackIndex: 0,
        bgmVolume: 40
      };
    }

    let state = createDefaultState();

    let currentBagFilter = 'all';
    let bagSearchQuery = '';
    const bagRarityFilter = new Set();   // 비어 있으면 전체 등급
    let currentDetailItemId = null;
    let isAdminMode = false;
    let lastPullBoxId = 0;
    let lastPullCount = 1;

    // 모바일 다중 저장소 (localStorage + IndexedDB + window.name)
    const IDB_NAME = 'shasha_secret_shop_idb';
    const IDB_STORE = 'saves';

    let _idbP = null;
    function openSaveDB() { return _idbP || (_idbP = _openSaveDB()); }
    function _openSaveDB() {
      return new Promise((resolve) => {
        if (!window.indexedDB) {
          resolve(null);
          return;
        }
        try {
          const req = indexedDB.open(IDB_NAME, 1);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
              db.createObjectStore(IDB_STORE);
            }
          };
          req.onsuccess = (e) => resolve(e.target.result);
          req.onerror = () => resolve(null);
        } catch (err) {
          resolve(null);
        }
      });
    }

    async function writeToIndexedDB(jsonStr) {
      const db = await openSaveDB();
      if (!db) return;
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(jsonStr, STORAGE_KEY);
      } catch (e) {}
    }

    async function readFromIndexedDB() {
      const db = await openSaveDB();
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const req = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });
    }

    function createDefaultFarmState() {
      return {
        fieldLevel: 0, greenhouseLevel: 0, storageLevel: 0,
        storedSeeds: 0, totalHarvested: 0, totalGoldEarned: 0, goldSpent: 0, stars: 0, totalStars: 0, boostUntil: 0, autoUntil: 0, starUntil: 0, farmName: '별무리 농장',
        affection: 0, petName: '코코', treeImage: '', lastUpdated: Date.now(), lastOfflineSeeds: 0,
        satiety: 60, satietyAt: Date.now()
      };
    }

    function sanitizeFarmState(raw) {
      const f = raw && typeof raw === 'object' ? raw : {};
      const n = (v, max = 1e12) => Math.min(max, Math.max(0, Math.floor(Number(v)) || 0));
      const stamp = Number(f.lastUpdated);
      return {
        fieldLevel: n(f.fieldLevel, FARM_MAX_LEVELS.field),
        greenhouseLevel: n(f.greenhouseLevel, FARM_MAX_LEVELS.greenhouse),
        storageLevel: n(f.storageLevel, FARM_MAX_LEVELS.storage),
        storedSeeds: n(f.storedSeeds, 1e12),
        totalHarvested: n(f.totalHarvested, 1e12),
        totalGoldEarned: n(f.totalGoldEarned, 1e15),
        goldSpent: n(f.goldSpent, 1e15), // 업그레이드에 쓴 별
        stars: n(f.stars, 1e12),
        totalStars: n(f.totalStars, 1e15),
        boostUntil: n(f.boostUntil, 1e15),
        autoUntil: n(f.autoUntil, 1e15),
        starUntil: n(f.starUntil, 1e15),
        farmName: (() => { const t = String(f.farmName || '').trim().slice(0, 14); return t && t.includes('농장') ? t : (t ? (t.slice(0, 11).trim() + ' 농장') : '별무리 농장'); })(),
        affection: n(f.affection, 100),
        petName: String(f.petName || '').trim().slice(0, 12) || '코코',
        treeImage: (typeof f.treeImage === 'string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(f.treeImage) && f.treeImage.length < 1500000) ? f.treeImage : '',
        lastUpdated: Number.isFinite(stamp) && stamp > 0 ? Math.min(stamp, Date.now()) : Date.now(),
        lastOfflineSeeds: n(f.lastOfflineSeeds, 1e12),
        satiety: (f.satiety === undefined || f.satiety === null || !Number.isFinite(Number(f.satiety))) ? 60 : Math.round(Math.min(100, Math.max(0, Number(f.satiety))) * 100) / 100,
        satietyAt: (Number.isFinite(Number(f.satietyAt)) && Number(f.satietyAt) > 0) ? Math.min(Number(f.satietyAt), Date.now()) : Date.now()
      };
    }

    function sanitizeParsed(p) {
      const n = (v, max = 1e12) => Math.min(max, Math.max(0, Math.floor(Number(v)) || 0));
      const o = {};
      o.nickname = String(p.nickname || 'zl존 파워 전사').slice(0, 16);
      o.hasSetNickname = !!p.hasSetNickname;
      o.gold = n(p.gold);
      ['totalCharged', 'totalSpent', 'totalSold', 'totalPulls', 'savedAt'].forEach(k => o[k] = n(p[k]));
      o.rarityCounts = {};
      ['SSR', 'SR', 'R', 'N'].forEach(r => o.rarityCounts[r] = n(p.rarityCounts && p.rarityCounts[r]));
      o.inventory = {};
      Object.entries(p.inventory || {}).forEach(([id, q]) => { if (ITEM_MASTER_MAP[id] && n(q, 9999) > 0) o.inventory[id] = n(q, 9999); });
      o.equipped = { outfit: null, wingtail: null, title: null };
      Object.keys(o.equipped).forEach(c => {
        const id = p.equipped && p.equipped[c];
        if (id && o.inventory[id] && ITEM_MASTER_MAP[id].category === c) o.equipped[c] = id;
      });
      o.history = (Array.isArray(p.history) ? p.history : []).slice(0, 40).map(h => {
        const it = h && ITEM_MASTER_MAP[h.itemId];
        if (!it) return null;
        const up = String(h.name || '').startsWith('⚡[승격]') ? '⚡[승격] ' : '';
        return { itemId: it.id, name: up + it.name, rarity: RARITY_LABELS[h.rarity] ? h.rarity : it.rarity, icon: it.icon || '✦', boxName: String(h.boxName || '').slice(0, 40), time: String(h.time || '').slice(0, 10) };
      }).filter(Boolean);
      o.usedCoupons = (Array.isArray(p.usedCoupons) ? p.usedCoupons : []).slice(0, 200).map(s => String(s).slice(0, 80));
      o.mailClaimed = (Array.isArray(p.mailClaimed) ? p.mailClaimed : []).slice(-300).map(s => String(s).slice(0, 60));
      o.luckyBag = { last: String((p.luckyBag && p.luckyBag.last) || '').slice(0, 10), count: n(p.luckyBag && p.luckyBag.count, 7) };
      o.pity = {};
      [0, 1, 2, 3].forEach(i => o.pity[i] = n(p.pity && p.pity[i], PITY_LIMIT));
      ['refundMillionTitleAwarded','collectorTitleAwarded','secretKeyFound','secretTitleAwarded','welcomeGiftClaimed'].forEach(k => o[k] = !!p[k]);
      o.secretStarClicks = n(p.secretStarClicks, 100000);
      o.luck = Math.min(100, Math.max(0, Number((Number(p.luck) || 0).toFixed(2))));
      o.hiddenTitleAwarded = !!p.hiddenTitleAwarded;
      o.hiddenRewardChoice = ['shane', 'kiss'].includes(p.hiddenRewardChoice) ? p.hiddenRewardChoice : '';
      o.selectedBoxId = [0, 1, 2, 3].includes(p.selectedBoxId) ? p.selectedBoxId : 0;
      o.farm = sanitizeFarmState(p.farm);
      o.tutorialSeen = !!p.tutorialSeen;
      o.seenNoticeId = String(p.seenNoticeId || '').slice(0, 60);
      { const c = p.checkin || {}; o.checkin = { last: /^\d{4}-\d{2}-\d{2}$/.test(c.last) ? c.last : '', streak: n(c.streak, 100000), total: n(c.total, 100000) }; }
      o.locked = (Array.isArray(p.locked) ? p.locked : []).filter(id => ITEM_MASTER_MAP[id]);
      o.seenTitles = Array.isArray(p.seenTitles) ? p.seenTitles.filter(id => ITEM_MASTER_MAP[id]) : null; // null: 이전 버전 세이브
      o.extra = sanitizeExtra(p.extra);
      o.gourmetAwarded = !!p.gourmetAwarded;
      o.roseAwarded = !!p.roseAwarded;
      o.sssPetLog = (Array.isArray(p.sssPetLog) ? p.sssPetLog : []).slice(0, 10).map(x => {
        const t = (k, len = 120) => String((x && x[k]) || '').slice(0, len);
        return { icon: t('icon', 8), species: t('species'), color: t('color'), pattern: t('pattern'), eyes: t('eyes'), accessory: t('accessory'), mood: t('mood'), size: t('size'), prompt: t('prompt', 700), time: t('time', 10) };
      }).filter(x => x.species);
      o.starShop = {};
      STAR_SHOP.forEach(s => { const c = n(p.starShop && p.starShop[s.id], 1000); if (c > 0) o.starShop[s.id] = c; });
      o.everObtained = {};
      [p.everObtained, p.consumableSeen].forEach(src => Object.keys(src || {}).forEach(id => { if (ITEM_MASTER_MAP[id]) o.everObtained[id] = 1; }));
      o.bgmEnabled = !!p.bgmEnabled;
      o.bgmTrackIndex = Math.min(BGM_TRACKS.length - 1, n(p.bgmTrackIndex));
      o.bgmVolume = n(p.bgmVolume, 100);
      o.schemaVersion = 2;
      return o;
    }

    function applyParsedState(parsed) {
      if (!parsed || typeof parsed !== 'object') return;
      state = { ...state, ...sanitizeParsed(parsed) };
    }

    async function loadState() {
      const raws = [];
      try { raws.push(localStorage.getItem(STORAGE_KEY)); } catch (e) {}
      raws.push(await readFromIndexedDB());
      if (window.name && window.name.startsWith('SHASHA_SAVE:')) raws.push(window.name.slice('SHASHA_SAVE:'.length));
      let best = null;
      raws.filter(Boolean).forEach(r => {
        try { const p = JSON.parse(r); if (!best || (p.savedAt || 0) > (best.savedAt || 0)) best = p; } catch (e) {}
      });
      if (best) applyParsedState(best);
    }

    let _saveT = null;
    function saveStateSoon() { clearTimeout(_saveT); _saveT = setTimeout(saveState, 400); }

    function saveState() {
      try {
        state.savedAt = Date.now();
        state.schemaVersion = 2;
        const serialized = JSON.stringify(state);
        let lsOk = true;
        try { localStorage.setItem(STORAGE_KEY, serialized); } catch (e) { lsOk = false; }
        if (!lsOk) { try { window.name = 'SHASHA_SAVE:' + serialized; } catch (e) {} }
        writeToIndexedDB(serialized);
      } catch (e) {
        console.error('저장 데이터 기록 실패:', e);
      }
    }

    async function copyText(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
      } catch (e) {}
      const t = document.createElement('textarea');
      t.value = text; t.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(t); t.select(); t.setSelectionRange(0, 999999);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      t.remove();
      return ok;
    }
    function utf8ToB64(s) { let bin = ''; new TextEncoder().encode(s).forEach(c => bin += String.fromCharCode(c)); return btoa(bin); }
    function b64ToUtf8(b) { return new TextDecoder().decode(Uint8Array.from(atob(b), c => c.charCodeAt(0))); }
    async function sha256Hex(s) {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    }
    const normCode = s => String(s || '').normalize('NFC').replace(/\s+/g, '');

    function openSaveBackupModal() {
      playSfx('click');
      saveState();
      const textarea = document.getElementById('save-code-textarea');
      if (textarea) {
        try {
          const jsonStr = JSON.stringify(state);
          const encoded = utf8ToB64(jsonStr);
          textarea.value = `SHASHA1:${encoded}`;
        } catch (e) {
          textarea.value = JSON.stringify(state);
        }
        textarea.dataset.autofill = textarea.value;
      }
      const modal = document.getElementById('save-backup-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeSaveBackupModal() {
      const modal = document.getElementById('save-backup-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function buildSaveCode() {
      saveState();
      try { return `SHASHA1:${utf8ToB64(JSON.stringify(state))}`; }
      catch (e) { return JSON.stringify(state); }
    }

    function downloadSaveFile() {
      playSfx('click');
      const code = buildSaveCode();
      rememberCopiedCode(code);
      const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const safeNick = (state.nickname || '용사').replace(/[^a-zA-Z0-9가-힣_-]/g, '_');
      const d = new Date();
      const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
      const link = document.createElement('a');
      link.download = `별무리농장_세이브_${safeNick}_${stamp}.txt`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      showToast('📁 세이브 파일을 저장했어요! 잘 보관해 주세요.');
    }

    function importSaveFile(input) {
      const file = input.files && input.files[0];
      input.value = '';
      if (!file) return;
      if (file.size > 8 * 1024 * 1024) { showToast('파일이 너무 커요. 세이브 파일이 맞는지 확인해주세요.'); return; }
      const reader = new FileReader();
      reader.onerror = () => showToast('파일을 읽지 못했어요. 다시 시도해주세요.');
      reader.onload = () => {
        const ta = document.getElementById('save-code-textarea');
        if (ta) ta.value = String(reader.result || '').trim();
        importSaveCode();
      };
      reader.readAsText(file);
    }

    async function copySaveCode() {
      const ta = document.getElementById('save-code-textarea');
      if (!ta || !ta.value) return;
      const ok = await copyText(ta.value);
      if (ok) rememberCopiedCode(ta.value);
      if (ok) { playSfx('coin'); showToast('💾 세이브 코드가 복사되었습니다! 메모장이나 카톡 나에게 보내기에 보관하세요.'); }
      else { ta.select(); showToast('복사에 실패했어요. 선택된 텍스트를 길게 눌러 복사해주세요.'); }
    }

    // 마지막으로 복사/저장한 세이브 코드를 이 기기에 기억해요. (데이터 초기화를 해도 남아 있어요)
    const LAST_CODE_KEY = 'shasha_last_copied_code_v1';
    function rememberCopiedCode(code) {
      try {
        if (!code || code.length > 1500000) return; // 저장 공간 보호
        localStorage.setItem(LAST_CODE_KEY, JSON.stringify({ code, at: Date.now() }));
      } catch (e) {}
    }
    function loadLastCopiedCode() {
      try {
        const o = JSON.parse(localStorage.getItem(LAST_CODE_KEY) || 'null');
        return o && o.code ? o : null;
      } catch (e) { return null; }
    }

    // 세이브 코드 문자열 → 데이터 객체 (올바르지 않으면 null)
    function decodeSaveCode(raw) {
      try {
        raw = String(raw || '').trim();
        if (!raw) return null;
        let jsonStr = raw;
        if (raw.startsWith('SHASHA1:')) jsonStr = b64ToUtf8(raw.slice('SHASHA1:'.length).trim());
        const parsed = JSON.parse(jsonStr);
        if (!parsed || typeof parsed !== 'object' || typeof parsed.gold !== 'number') return null;
        return parsed;
      } catch (e) { return null; }
    }

    function isPristineState() {
      return !state.hasSetNickname && !Number(state.gold) && !Number(state.totalCharged)
        && !(state.history && state.history.length) && !Object.keys(state.inventory || {}).length;
    }

    function saveSummary(o) {
      const n = (o && o.nickname) || '-';
      const g = Number((o && o.gold) || 0).toLocaleString();
      const items = Object.keys((o && o.inventory) || {}).length;
      const t = o && o.savedAt ? new Date(o.savedAt).toLocaleString('ko-KR') : '알 수 없음';
      return `${n} · ${g} G · 아이템 ${items}종\n저장 시각: ${t}`;
    }

    // 실제 복구 처리. 진행 중인 데이터가 있으면 덮어쓰기 전에 한 번 확인해요.
    function restoreSaveData(parsed, label, alwaysConfirm) {
      if (alwaysConfirm || !isPristineState()) {
        const ok = confirm(
          `${label} 세이브 코드로 복구할까요?\n\n[불러올 데이터]\n${saveSummary(parsed)}\n\n[지금 이 기기]\n${saveSummary(state)}\n\n` +
          '확인을 누르면 이 기기의 데이터가 불러올 데이터로 바뀌어요.'
        );
        if (!ok) return false;
      }
      applyParsedState(parsed);
      saveState();
      renderAll();

      const welcomeModal = document.getElementById('welcome-modal');
      if (state.hasSetNickname && welcomeModal) {
        welcomeModal.classList.add('hidden');
        welcomeModal.classList.remove('flex');
      }
      closeSaveBackupModal();
      playSfx('ssr');
      showToast(`✨ [${state.nickname}] 용사님의 세이브 데이터를 복구했습니다!`);
      return true;
    }

    // 입력칸의 코드로 복구 (파일 불러오기에서도 사용)
    function importSaveCode() {
      const textarea = document.getElementById('save-code-textarea');
      const raw = textarea ? textarea.value.trim() : '';
      if (!raw) { showToast('불러올 세이브 코드를 입력해주세요.'); return false; }
      const parsed = decodeSaveCode(raw);
      if (!parsed) { showToast('유효하지 않은 세이브 코드입니다. 다시 확인해주세요.'); return false; }
      return restoreSaveData(parsed, '입력한');
    }

    // [코드로 불러오기] 버튼: 복사해 둔 코드를 자동으로 찾아서 복구해요.
    //  1) 입력칸에 직접 붙여넣은 코드가 있으면 그걸 사용
    //  2) 아니면 클립보드에서 자동으로 읽기
    //  3) 클립보드에 코드가 없으면 이 기기에서 마지막으로 복사한 코드 사용
    //  4) 모두 안 되면 입력칸을 비우고 붙여넣도록 안내
    async function smartImportSaveCode() {
      playSfx('click');
      const ta = document.getElementById('save-code-textarea');
      const typed = ta ? ta.value.trim() : '';
      if (typed && typed !== (ta.dataset.autofill || '')) { importSaveCode(); return; }

      let clipText = '', clipDenied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.readText) clipText = (await navigator.clipboard.readText() || '').trim();
        else clipDenied = true;
      } catch (e) { clipDenied = true; }

      const fromClip = decodeSaveCode(clipText);
      if (fromClip) { restoreSaveData(fromClip, '클립보드의'); return; }

      const last = loadLastCopiedCode();
      const fromLast = last && decodeSaveCode(last.code);
      if (fromLast) {
        const when = new Date(last.at).toLocaleString('ko-KR');
        showToast(clipDenied ? '클립보드를 읽을 수 없어 마지막으로 복사한 코드를 찾았어요.' : '클립보드에 세이브 코드가 없어 마지막으로 복사한 코드를 찾았어요.');
        restoreSaveData(fromLast, `마지막으로 복사한 (${when})`, true);
        return;
      }

      if (ta) { ta.value = ''; ta.focus(); }
      showToast(clipDenied
        ? '클립보드를 읽지 못했어요. 아래 칸에 코드를 붙여넣고 다시 눌러주세요.'
        : '클립보드에 세이브 코드가 없어요. 코드를 복사한 뒤 다시 눌러주세요.');
    }

    // -----------------------------------------------------------
    // 4. Web Audio API 오르골 & 하프 BGM + 효과음 시스템
    // -----------------------------------------------------------
    let audioCtx = null;
    let bgmTimer = null;
    let bgmStep = 0;

    const BGM_TRACKS = [
      {
        name: '🎼 은하수 오르골',
        tempoMs: 420,
        type: 'sine',
        notes: [
          523.25, 659.25, 783.99, 1046.50, 987.77, 783.99, 659.25, 587.33,
          698.46, 880.00, 1046.50, 1174.66, 1046.50, 880.00, 783.99, 659.25,
          523.25, 659.25, 783.99, 987.77, 880.00, 698.46, 659.25, 587.33,
          523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0
        ]
      },
      {
        name: '❄️ 눈꽃 하프 왈츠',
        tempoMs: 360,
        type: 'triangle',
        notes: [
          659.25, 783.99, 987.77, 1174.66, 987.77, 783.99,
          587.33, 739.99, 880.00, 1174.66, 880.00, 739.99,
          523.25, 659.25, 783.99, 1046.50, 783.99, 659.25,
          587.33, 698.46, 880.00, 987.77, 880.00, 698.46
        ]
      }
    ];

    function ensureAudioContext() {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
        }
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
    }

    function playNote(freq, durationSec, waveType = 'sine', volScale = 1, delaySec = 0) {
      if (!freq || freq <= 0) return;
      if (!(Number(state.bgmVolume) > 0)) return; // 음량 0% = 완전 무음
      ensureAudioContext();
      if (!audioCtx) return;

      const now = audioCtx.currentTime + Math.max(0, delaySec);
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = waveType;
      osc.frequency.setValueAtTime(freq, now);

      const baseVol = (state.bgmVolume / 100) * 0.14 * volScale;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, baseVol), now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + durationSec + 0.03);
    }

    // '쪽!' 뽀뽀 소리: 입술이 떨어지는 짧은 바람 소리 + 위로 튀는 음
    function playKiss() {
      ensureAudioContext();
      if (!audioCtx) return;
      const vol = (state.bgmVolume / 100) * 0.5;
      if (vol <= 0) return;
      const t = audioCtx.currentTime + 0.02;

      const noise = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.09), audioCtx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const src = audioCtx.createBufferSource(), band = audioCtx.createBiquadFilter(), g1 = audioCtx.createGain();
      src.buffer = noise;
      band.type = 'bandpass';
      band.Q.value = 6;
      band.frequency.setValueAtTime(900, t);
      band.frequency.exponentialRampToValueAtTime(3200, t + 0.08);
      g1.gain.setValueAtTime(0.0001, t);
      g1.gain.exponentialRampToValueAtTime(vol, t + 0.06);
      g1.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      src.connect(band).connect(g1).connect(audioCtx.destination);
      src.start(t);

      const osc = audioCtx.createOscillator(), g2 = audioCtx.createGain();
      osc.frequency.setValueAtTime(600, t + 0.075);
      osc.frequency.exponentialRampToValueAtTime(2000, t + 0.13);
      g2.gain.setValueAtTime(0.0001, t + 0.075);
      g2.gain.exponentialRampToValueAtTime(vol * 0.6, t + 0.085);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      osc.connect(g2).connect(audioCtx.destination);
      osc.start(t + 0.075);
      osc.stop(t + 0.17);
    }

    function playSfx(kind) {
      ensureAudioContext();
      if (!audioCtx) return;

      if (kind === 'click') {
        playNote(880, 0.09, 'sine', 0.8);
      } else if (kind === 'coin') {
        playNote(987.77, 0.1, 'triangle', 1.1);
        setTimeout(() => playNote(1318.51, 0.22, 'triangle', 1.1), 85);
      } else if (kind === 'pull') {
        [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
          setTimeout(() => playNote(f, 0.16, 'triangle', 1.0), idx * 65);
        });
      } else if (kind === 'ssr') {
        playNote(1046.50, 0.11, 'triangle', 1.35);
        setTimeout(() => {
          playNote(1567.98, 0.24, 'triangle', 1.45);
          playNote(2093.00, 0.28, 'sine', 1.15);
        }, 85);
      } else if (kind === 'flip') {
        playNote(740, 0.08, 'sine', 0.9);
        setTimeout(() => playNote(1108.73, 0.14, 'triangle', 1.0), 55);
      } else if (kind === 'tension') {
        [330, 392, 466.16, 554.37, 659.25].forEach((f, idx) => {
          setTimeout(() => playNote(f, 0.14, 'sine', 1.1), idx * 105);
        });
      } else if (kind === 'gift') {
        // 선물 칭호 전용: 반짝이며 올라가는 멜로디 + 마지막 화음
        [659.25, 783.99, 987.77, 1318.51, 1174.66, 1567.98].forEach((f, idx) => {
          setTimeout(() => playNote(f, 0.35, 'sine', 1.4), idx * 130);
        });
        setTimeout(() => [1046.50, 1318.51, 1567.98, 2093.00].forEach(f => playNote(f, 0.9, 'triangle', 0.9)), 850);
      } else if (kind === 'upgrade') {
        [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760, 2093].forEach((f, idx) => {
          setTimeout(() => playNote(f, 0.32, 'triangle', 1.35), idx * 65);
        });
      }
    }

    function startBgmLoop() {
      stopBgmLoop();
      stopFarmBgm();
      if (!state.bgmEnabled) return;
      if (isLoveMode()) { startLoveBgm(); updateBgmUI(); return; }
      const isFarmView = !document.getElementById('section-farm')?.classList.contains('hidden');
      if (isFarmView) {
        ensureAudioContext();
        farmBgmStep = 0;
        farmNextTime = audioCtx ? audioCtx.currentTime + 0.05 : 0;
        const farmSchedule = () => {
          if (!audioCtx) { ensureAudioContext(); farmNextTime = audioCtx ? audioCtx.currentTime + 0.05 : 0; return; }
          const now = audioCtx.currentTime;
          // 화면이 멈췄다 풀려서 박자가 밀렸다면, 지난 음표는 건너뛰고 지금부터 이어가기 (한꺼번에 터지지 않게)
          if (farmNextTime < now - 0.08) {
            const missed = Math.floor((now - farmNextTime) / 0.3);
            farmBgmStep += missed;
            farmNextTime = now + 0.05;
          }
          const visible = state.bgmEnabled && !document.getElementById('section-farm')?.classList.contains('hidden');
          while (farmNextTime < now + 0.35) {
            if (visible) playFarmBgmStep(farmBgmStep, farmNextTime - now);
            farmNextTime += farmBgmStep % 2 === 0 ? 0.37 : 0.23; // 스윙 리듬(긴-짧), 약 100BPM
            farmBgmStep++;
          }
        };
        farmSchedule();
        farmBgmTimer = setInterval(farmSchedule, 100);
        return;
      }
      const track = BGM_TRACKS[state.bgmTrackIndex] || BGM_TRACKS[0];
      bgmTimer = setInterval(() => {
        if (!state.bgmEnabled) return;
        const freq = track.notes[bgmStep % track.notes.length];
        playNote(freq, (track.tempoMs / 1000) * 1.35, track.type, 1.0);
        bgmStep++;
      }, track.tempoMs);
    }

    function stopBgmLoop() {
      if (bgmTimer) clearInterval(bgmTimer);
      bgmTimer = null;
      if (loveAudio) loveAudio.pause();
      stopFarmBgm();
    }

    let farmBgmTimer = null;
    let farmBgmStep = 0;
    let farmNextTime = 0;
    // 느긋하고 통통 튀는 농장 BGM (C - Am - F - G, 8분음표 32스텝 반복)
    const FARM_BGM_MELODY = [
      659.25, 0, 783.99, 659.25, 0, 587.33, 523.25, 0,
      587.33, 0, 659.25, 523.25, 0, 440.00, 523.25, 0,
      440.00, 0, 523.25, 440.00, 0, 392.00, 440.00, 0,
      587.33, 0, 783.99, 0, 659.25, 587.33, 523.25, 0
    ];
    const FARM_BGM_BASS = [130.81, 196.00, 110.00, 164.81, 87.31, 130.81, 98.00, 146.83];
    function playFarmBgmStep(step, delay = 0) {
      const i = step % FARM_BGM_MELODY.length;
      const note = FARM_BGM_MELODY[i];
      if (note) playNote(note, 0.2, 'triangle', 0.5, delay);            // 톡톡 튀는 짧은 멜로디
      if (i % 4 === 0) playNote(FARM_BGM_BASS[i / 4], 0.3, 'sine', 0.7, delay); // 포근한 베이스
      if (i % 8 === 6) playNote(1318.51, 0.12, 'sine', 0.16, delay);    // 작은 반짝 포인트
    }
    function stopFarmBgm() {
      if (farmBgmTimer) { clearTimeout(farmBgmTimer); clearInterval(farmBgmTimer); }
      farmBgmTimer = null;
    }

    function toggleBgm() {
      state.bgmEnabled = !state.bgmEnabled;
      if (state.bgmEnabled && state.bgmVolume <= 0) state.bgmVolume = 40;
      if (state.bgmEnabled) {
        ensureAudioContext();
        startBgmLoop();
        showToast('🎵 배경음악이 켜졌습니다!');
      } else {
        stopBgmLoop();
        showToast('🔇 배경음악이 꺼졌습니다.');
      }
      saveState();
      updateBgmUI();
    }

    // ── 선물 칭호 착용 중: 하트 테마 (전용 노래 + 하트 파티클) ──
    const isLoveMode = () => !!(state && state.equipped && state.equipped.title === GIFT_TITLE_ID);
    // 선물 칭호 전용 노래. 곡을 바꾸려면 audio 폴더의 파일을 교체하세요.
    let loveAudio = null;
    function startLoveBgm() {
      if (!loveAudio) {
        loveAudio = new Audio('audio/shining_stars.mp3');
        loveAudio.loop = true;
      }
      loveAudio.volume = Math.min(1, Math.max(0, state.bgmVolume / 100));
      loveAudio.play().catch(() => {});   // 자동 재생이 막히면 첫 터치 때 다시 시도돼요
    }
    // 다른 탭이나 앱으로 가면 잠시 멈추고, 돌아오면 이어서 재생
    document.addEventListener('visibilitychange', () => {
      if (!loveAudio || !isLoveMode() || !state.bgmEnabled) return;
      if (document.visibilityState === 'visible') loveAudio.play().catch(() => {});
      else loveAudio.pause();
    });

    let loveApplied = false;
    function syncLoveTheme() {
      const love = isLoveMode();
      if (love === loveApplied) return;
      loveApplied = love;
      paintParticles();
      if (state.bgmEnabled) startBgmLoop();
    }

    function paintParticles() {
      const love = isLoveMode();
      const symbols = ['❄️', '✦', '❅', '✧', '⋆'], colors = ['#9ab6f7', '#e6a6cf'];
      document.querySelectorAll('.bg-particle').forEach((el, i) => {
        el.className = love ? `bg-particle my-heart h${i % 3}` : 'bg-particle';
        el.textContent = love ? '' : symbols[i % symbols.length];
        el.style.color = colors[i % 2];
      });
    }

    function switchBgmTrack() {
      if (isLoveMode()) { showToast('선물 칭호를 착용하는 동안에는 전용 노래가 흘러요.'); return; }
      state.bgmTrackIndex = (state.bgmTrackIndex + 1) % BGM_TRACKS.length;
      bgmStep = 0;
      if (state.bgmEnabled) {
        startBgmLoop();
      }
      saveState();
      updateBgmUI();
      showToast(`${BGM_TRACKS[state.bgmTrackIndex].name} 곡으로 변경되었습니다!`);
    }

    function updateBgmVolume(val) {
      state.bgmVolume = Number(val);
      if (loveAudio) loveAudio.volume = Math.min(1, Math.max(0, state.bgmVolume / 100));
      // 음량 0% = 음악 꺼짐, 0% 초과 = 음악 켜짐
      if (state.bgmVolume <= 0) {
        if (state.bgmEnabled) { state.bgmEnabled = false; stopBgmLoop(); }
      } else if (!state.bgmEnabled) {
        state.bgmEnabled = true;
        ensureAudioContext();
        startBgmLoop();
      }
      saveStateSoon();
      updateBgmUI();
    }

    function updateBgmUI() {
      if (typeof updateTopNav === 'function') updateTopNav();
      const toggleBtn = document.getElementById('bgm-toggle-btn');
      const trackBtn = document.getElementById('bgm-track-btn');
      const volSlider = document.getElementById('bgm-volume');
      const volLabel = document.getElementById('bgm-volume-label');

      if (toggleBtn) {
        toggleBtn.textContent = state.bgmEnabled ? '🎵' : '🔇';
        toggleBtn.title = state.bgmEnabled ? '눌러서 BGM 끄기' : '눌러서 BGM 켜기';
      }
      if (trackBtn) {
        const inFarm = !document.getElementById('section-farm')?.classList.contains('hidden');
        trackBtn.style.display = inFarm || isLoveMode() ? 'none' : '';
        const track = BGM_TRACKS[state.bgmTrackIndex] || BGM_TRACKS[0];
        trackBtn.textContent = '🎼';
        trackBtn.title = `BGM 곡 바꾸기 · 현재: ${track.name}`;
      }
      if (volSlider) volSlider.value = state.bgmVolume;
      if (volLabel) volLabel.textContent = `${state.bgmVolume}%`;
    }

    // -----------------------------------------------------------
    // 5. 토스트 메시지 · 배경 파티클 · 커서 별가루 잔상
    // -----------------------------------------------------------
    function showToast(message, duration = 2400) {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const long = message.length > 30 || message.includes('\n');
      const el = document.createElement('div');
      el.className = (long ? 'px-4 py-3 rounded-2xl text-center whitespace-pre-line leading-relaxed max-w-[92vw]' : 'px-4 py-2.5 rounded-full') + ' bg-white/95 border-2 border-[#a9b8f5] shadow-lg text-xs sm:text-sm font-bold text-[#44476a] transition-all duration-300 transform translate-y-0 opacity-100';
      el.textContent = `✦ ${message}`;
      container.appendChild(el);
      const stay = long ? Math.max(duration, 3800) : duration;
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-8px)';
        setTimeout(() => el.remove(), 300);
      }, stay);
    }

    function initParticles() {
      const layer = document.getElementById('particle-layer');
      if (!layer) return;
      const symbols = ['❄️', '✦', '❅', '✧', '⋆'];
      for (let i = 0; i < 22; i++) {
        const span = document.createElement('span');
        span.className = 'bg-particle';
        span.textContent = symbols[i % symbols.length];
        span.style.left = `${Math.random() * 100}vw`;
        span.style.fontSize = `${12 + Math.random() * 12}px`;
        span.style.color = i % 2 === 0 ? '#9ab6f7' : '#e6a6cf';
        span.style.animationDuration = `${11 + Math.random() * 14}s`;
        span.style.animationDelay = `${-Math.random() * 15}s`;
        layer.appendChild(span);
      }

      // 마우스 커서 별가루 파티클 잔상
      let lastTrailTime = 0;
      const trailSymbols = ['✦', '✧', '⋆', '♡'];
      const trailColors = ['#8eb6fa', '#f4a7d6', '#b8b5ff', '#f5c96b'];
      window.addEventListener('pointermove', (e) => {
        const now = Date.now();
        if (now - lastTrailTime < 45) return;
        lastTrailTime = now;

        const sp = document.createElement('span');
        sp.className = 'cursor-sparkle';
        if (isLoveMode()) sp.classList.add('my-heart', `h${Math.floor(Math.random() * 3)}`);
        sp.textContent = isLoveMode() ? '' : trailSymbols[Math.floor(Math.random() * trailSymbols.length)];
        sp.style.left = `${e.clientX}px`;
        sp.style.top = `${e.clientY}px`;
        sp.style.fontSize = `${10 + Math.random() * 6}px`;
        sp.style.color = trailColors[Math.floor(Math.random() * trailColors.length)];
        sp.style.setProperty('--dx', `${(Math.random() - 0.5) * 26}px`);
        sp.style.setProperty('--dy', `${-10 - Math.random() * 18}px`);
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 730);
      });
    }

    // -----------------------------------------------------------
    // 6. 닉네임 입장 · 골드 충전소 · 골드 부족 모달 · 관리자 모드
    // -----------------------------------------------------------
    function showFarmView(shouldScroll = true) {
      stopBgmLoop();
      const farm = document.getElementById('section-farm');
      const shop = document.getElementById('shop-layout');
      if (shop) shop.classList.add('hidden');
      if (farm) farm.classList.remove('hidden');
      const switcher = document.getElementById('header-view-switch');
      applyFarmTitle();
      if (switcher) { switcher.innerHTML = '<span class="text-lg leading-none">🏪</span><span>비밀상점</span>'; switcher.onclick = () => showShopView(true); }
      if (state.bgmEnabled) startBgmLoop();
      updateBgmUI();
      if (shouldScroll && farm) farm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function showShopView(shouldScroll = true) {
      stopBgmLoop();
      const farm = document.getElementById('section-farm');
      const shop = document.getElementById('shop-layout');
      if (farm) farm.classList.add('hidden');
      if (shop) shop.classList.remove('hidden');
      if (state.bgmEnabled) startBgmLoop();
      updateBgmUI();
      const title = document.getElementById('site-header-title');
      const switcher = document.getElementById('header-view-switch');
      if (title) { title.textContent = '✦ 샤샤의 비밀상점 ✦'; fitSiteTitle(); }
      if (switcher) { switcher.innerHTML = '<span class="text-lg leading-none">🌱</span><span>농장</span>'; switcher.onclick = () => showFarmView(true); }
      if (shouldScroll && shop) shop.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function updateTopNav() {
      const btn = document.getElementById('nav-switch-btn');
      const farm = document.getElementById('section-farm');
      if (!btn || !farm) return;
      const inFarm = !farm.classList.contains('hidden');
      document.getElementById('nav-switch-icon').textContent = inFarm ? '🎁' : '🌱';
      document.getElementById('nav-switch-label').textContent = inFarm ? '비밀상점' : '농장';
      btn.onclick = inFarm ? () => { playSfx('click'); showShopView(true); } : () => { playSfx('click'); showFarmView(true); };
    }

    // -----------------------------------------------------------
    // 앱 스타일 입력 / 확인 대화상자 (window.prompt · confirm 대체)
    // -----------------------------------------------------------
    function openAppDialog({ icon = '✦', title = '', message = '', input = null, okText = '확인', cancelText = '취소', altText = '' }) {
      return new Promise(resolve => {
        const ov = document.createElement('div');
        ov.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-[#3f4675]/55 backdrop-blur-sm p-4';
        ov.setAttribute('role', 'dialog');
        ov.setAttribute('aria-modal', 'true');
        const card = document.createElement('div');
        card.className = 'pastel-card w-full max-w-sm p-6 text-center';
        const iconEl = document.createElement('div'); iconEl.className = 'text-4xl mb-2'; iconEl.textContent = icon;
        const titleEl = document.createElement('h3'); titleEl.className = 'text-base sm:text-lg font-bold text-[#44476a] mb-1'; titleEl.textContent = title;
        const msgEl = document.createElement('p'); msgEl.className = 'kr-wrap text-xs text-[#7a7fa3] mb-4 leading-relaxed whitespace-pre-line'; msgEl.textContent = message; msgEl.style.whiteSpace = 'pre-line';
        card.append(iconEl, titleEl, msgEl);
        let inputEl = null;
        if (input) {
          inputEl = document.createElement('input');
          inputEl.type = 'text';
          inputEl.maxLength = input.maxLength || 16;
          inputEl.value = input.value || '';
          inputEl.placeholder = input.placeholder || '';
          inputEl.className = 'w-full px-4 py-2.5 rounded-full bg-[#f8f9ff] border-2 border-[#c7d3ff] text-center text-base sm:text-sm font-bold text-[#44476a] focus:outline-none mb-4';
          card.appendChild(inputEl);
        }
        const row = document.createElement('div'); row.className = 'grid grid-cols-2 gap-2.5';
        const cancelBtn = document.createElement('button'); cancelBtn.type = 'button';
        cancelBtn.className = 'pill-btn py-2.5 px-4 bg-[#f2f4ff] text-[#646c9c] font-bold text-xs'; cancelBtn.textContent = cancelText;
        const okBtn = document.createElement('button'); okBtn.type = 'button';
        okBtn.className = 'pill-btn py-2.5 px-4 bg-gradient-to-r from-[#8cc8ff] to-[#b5b8ff] text-white font-bold text-xs'; okBtn.textContent = okText;
        row.append(cancelBtn, okBtn); card.appendChild(row);
        if (!cancelText) { cancelBtn.remove(); row.className = 'grid grid-cols-1'; }
        let altBtn = null; // 선택지가 하나 더 필요할 때 (누르면 'alt' 반환)
        if (altText) {
          altBtn = document.createElement('button'); altBtn.type = 'button';
          altBtn.className = 'pill-btn w-full mt-2.5 py-2.5 px-4 bg-[#fff3e6] border border-[#f5c796] text-[#bd6919] font-bold text-xs'; altBtn.textContent = altText;
          card.appendChild(altBtn);
        } ov.appendChild(card);
        let done = false;
        const finish = (value) => {
          if (done) return; done = true;
          document.removeEventListener('keydown', onKey, true);
          ov.remove();
          resolve(value);
        };
        const accept = () => finish(inputEl ? inputEl.value : true);
        const reject = () => finish(inputEl ? null : false);
        function onKey(e) {
          if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); reject(); }
          else if (e.key === 'Enter') { e.preventDefault(); accept(); }
        }
        okBtn.onclick = accept;
        cancelBtn.onclick = reject;
        if (altBtn) altBtn.onclick = () => finish('alt');
        ov.addEventListener('click', e => { if (e.target === ov) reject(); });
        document.addEventListener('keydown', onKey, true);
        document.body.appendChild(ov);
        (inputEl || okBtn).focus();
        if (inputEl) inputEl.select();
      });
    }

    async function editNickname() {
      const next = await openAppDialog({
        icon: '🏷️', title: '닉네임 변경', message: '변경할 닉네임을 입력해주세요. (최대 16자)',
        input: { value: state.nickname || '', maxLength: 16, placeholder: '새 닉네임' }, okText: '변경하기'
      });
      if (next === null) return false;
      const trimmed = next.trim().slice(0, 16);
      if (!trimmed) {
        showToast('닉네임은 한 글자 이상 입력해주세요.');
        return false;
      }
      state.nickname = trimmed;
      state.hasSetNickname = true;
      saveState();
      renderAll();
      showToast(`닉네임을 [${trimmed}](으)로 변경했어요!`);
      return true;
    }

    function confirmNickname() {
      const input = document.getElementById('nickname-input');
      const rawVal = input ? input.value.trim() : '';
      state.nickname = rawVal || 'zl존 파워 전사';
      state.hasSetNickname = true;
      const petInput = document.getElementById('farm-petname-input');
      ensureFarmState().petName = (petInput ? petInput.value.trim().slice(0, 12) : '') || '코코';

      // 입장 시 오르골 BGM 자동 재생
      state.bgmEnabled = true;
      ensureAudioContext();
      startBgmLoop();
      playSfx('coin');

      saveState();
      document.getElementById('welcome-modal').classList.add('hidden');
      document.getElementById('welcome-modal').classList.remove('flex');
      renderAll();
      showToast(`환영합니다, ${state.nickname} 용사님!`);
      if (!state.tutorialSeen) setTimeout(openTutorial, 600);
    }

    function openChargeModal() {
      playSfx('click');
      const goldSpan = document.getElementById('charge-modal-current-gold');
      if (goldSpan) {
        goldSpan.textContent = state.gold.toLocaleString();
      syncChargeStars();
      }
      const couponBox = document.getElementById('secret-coupon-box');
      const couponArrow = document.getElementById('secret-coupon-arrow');
      if (couponBox) couponBox.classList.add('hidden');
      if (couponArrow) couponArrow.textContent = '▾';

      const modal = document.getElementById('charge-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function toggleSecretCouponBox() {
      playSfx('click');
      const box = document.getElementById('secret-coupon-box');
      const arrow = document.getElementById('secret-coupon-arrow');
      if (!box) return;
      const isHidden = box.classList.contains('hidden');
      if (isHidden) {
        box.classList.remove('hidden');
        if (arrow) arrow.textContent = '▴';
        const input = document.getElementById('secret-coupon-input');
        if (input) input.focus();
      } else {
        box.classList.add('hidden');
        if (arrow) arrow.textContent = '▾';
      }
    }

    function showVvipTitleModal() {
      closeChargeModal();
      triggerScreenFlash('upgrade');
      playSfx('upgrade');
      const modal = document.getElementById('vvip-title-modal');
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    }

    function closeVvipTitleModal() {
      playSfx('click');
      const modal = document.getElementById('vvip-title-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
      showToast('👑 [샤샤의 특별손님] 칭호가 장착되었습니다!');
    }

    function closeChargeModal() {
      const modal = document.getElementById('charge-modal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function checkAndAwardTenMillionTitle() {
      // 누적 골드 = 충전 누적 + 농장 수확으로 번 골드
      const accumulated = state.totalCharged + ((state.farm && state.farm.totalGoldEarned) || 0);
      if (accumulated < MAX_GOLD_LIMIT) return false;
      if (!state.inventory[VVIP_TITLE_ID]) {
        state.inventory[VVIP_TITLE_ID] = 1;
        state.equipped.title = VVIP_TITLE_ID;
        saveState();
        renderAll();
        showVvipTitleModal();
        return true;
      }
      return false;
    }

    // -----------------------------------------------------------
    // 별무리 농장: 방치 생산 · 클릭 수확 · 골드 교환
    // -----------------------------------------------------------
    const FARM_SEEDS_PER_STAR = 2;   // 별씨앗 2개 = 별 1개
    const FARM_STAR_GOLD_RATE = 10;  // 별 1개 = 10 G
    const FARM_MAX_OFFLINE_MS = 8 * 60 * 60 * 1000;
    const FARM_BASE_CAPACITY = 50000;
    const FARM_STORAGE_CAPACITY_STEP = 25000;

    function ensureFarmState() {
      if (!state.farm || typeof state.farm !== 'object') {
        state.farm = createDefaultFarmState();
      } else {
        // 기존 참조를 유지해 생산 정산 전후에도 호출 측의 farm 객체가 유효하도록 함
        Object.assign(state.farm, sanitizeFarmState(state.farm));
      }
      return state.farm;
    }

    function getFarmLevel() {
      const f = ensureFarmState();
      return 1 + f.fieldLevel + f.greenhouseLevel + f.storageLevel;
    }

    function getFarmProductionRate() {
      const f = ensureFarmState();
      return (10 + f.fieldLevel * 2) * (1 + f.greenhouseLevel * 0.1);
    }

    function getFarmCapacity() {
      return FARM_BASE_CAPACITY + ensureFarmState().storageLevel * FARM_STORAGE_CAPACITY_STEP;
    }

    // ── 펫 포만감: 음식을 먹이면 오르고 시간이 지나면 줄어요. 배고플수록 생산 속도가 느려져요.
    const PET_SATIETY_MAX = 100;
    const PET_SATIETY_DECAY_PER_HOUR = 4;          // 가득 찬 상태에서 약 25시간 뒤 0
    const PET_FOOD_GAIN = 25;                      // 음식 1개당 오르는 포만감
    const PET_FULL_SPEED_AT = 25;                  // 포만감이 이 이상이면 정상 속도
    const PET_HUNGRY_MIN_MULT = 0.5;               // 포만감 0일 때의 생산 속도(50%)
    const PET_DECAY_PER_MS = PET_SATIETY_DECAY_PER_HOUR / 3600000;

    // 음식 소모품: 이용자가 만든 요리(maker가 있는 소모품). 염색약·이용권·물약은 해당 없음
    // 염색약: 중복 일괄 판매에서 제외
    function isDyeItem(item) { return !!(item && item.category === 'consumable' && (/_dye_/.test(item.id) || String(item.name || '').includes('염색약'))); }
    function isPetFood(item) { return !!(item && item.category === 'consumable' && item.maker && !item.farmBuff); }

    function petSatietyAt(t, f = ensureFarmState()) {
      const base = Number(f.satiety) || 0, at = Number(f.satietyAt) || t;
      return Math.max(0, Math.min(PET_SATIETY_MAX, base - Math.max(0, t - at) * PET_DECAY_PER_MS));
    }
    function petSpeedMult(sat) {
      return sat >= PET_FULL_SPEED_AT ? 1 : PET_HUNGRY_MIN_MULT + (1 - PET_HUNGRY_MIN_MULT) * (Math.max(0, sat) / PET_FULL_SPEED_AT);
    }
    // 구간 [a, b](ms) 동안의 "정상 속도로 환산한 시간(ms)" = 포만감에 따른 속도 배율의 적분
    function petSatietyWeightedMs(a, b, f = ensureFarmState()) {
      const len = b - a;
      if (!(len > 0)) return 0;
      const D = PET_DECAY_PER_MS, T = PET_FULL_SPEED_AT, MIN = PET_HUNGRY_MIN_MULT;
      const s0 = petSatietyAt(a, f);
      const tT = s0 > T ? (s0 - T) / D : 0;      // 정상 속도 구간이 끝나는 시점
      const t0 = s0 > 0 ? s0 / D : 0;            // 포만감이 0이 되는 시점
      let total = Math.min(len, tT);             // ① 든든한 구간: 배율 1
      const start2 = Math.min(len, tT), end2 = Math.min(len, t0);
      if (end2 > start2) {                       // ② 점점 배고파지는 구간: 배율이 선형으로 감소
        const sa = Math.min(s0, T), sb = Math.max(0, sa - (end2 - start2) * D);
        total += (end2 - start2) * (MIN + (1 - MIN) * ((sa + sb) / 2) / T);
      }
      if (len > t0) total += (len - t0) * MIN;   // ③ 완전히 배고픈 구간: 배율 최소
      return total;
    }
    function fmtDuration(ms) {
      const m = Math.max(1, Math.ceil(ms / 60000));
      const h = Math.floor(m / 60), r = m % 60;
      return h ? (r ? `${h}시간 ${r}분` : `${h}시간`) : `${r}분`;
    }
    // 포만감이 넘치지 않을 때만 먹일 수 있어요 (음식이 낭비되지 않게)
    function feedPetWithFood(item) {
      const f = ensureFarmState(), now = Date.now();
      commitFarmProduction(now);                 // 지금까지의 생산을 먼저 정산
      const cur = petSatietyAt(now, f), pet = f.petName || '코코';
      if (cur + PET_FOOD_GAIN > PET_SATIETY_MAX + 0.001) {
        const waitMs = (cur + PET_FOOD_GAIN - PET_SATIETY_MAX) / PET_DECAY_PER_MS;
        showToast(`🍖 ${pet}${koreanSubjectParticle(pet)} 아직 배가 불러요! (포만감 ${Math.round(cur)}%) 약 ${fmtDuration(waitMs)} 뒤에 먹일 수 있어요.`);
        return false;
      }
      state.inventory[item.id] -= 1;
      if (state.inventory[item.id] <= 0) delete state.inventory[item.id];
      f.satiety = Math.min(PET_SATIETY_MAX, Math.round((cur + PET_FOOD_GAIN) * 100) / 100);
      f.satietyAt = now; f.lastUpdated = now;
      onPetFed(item);
      playSfx('coin');
      showToast(`🍖 ${pet}에게 [${item.name}]을(를) 먹였어요! 포만감 ${Math.round(cur)}% → ${Math.round(f.satiety)}%`);
      return true;
    }

    function petFoodList() {
      return Object.keys(state.inventory)
        .filter(id => (state.inventory[id] || 0) > 0 && isPetFood(ITEM_MASTER_MAP[id]))
        .sort((a, b) => String(ITEM_MASTER_MAP[a].name).localeCompare(String(ITEM_MASTER_MAP[b].name), 'ko'));
    }
    function openPetFoodPicker() {
      playSfx('click');
      if (!petFoodList().length) { showToast('🍖 가방에 펫에게 먹일 음식이 없어요.'); return; }
      let ov = document.getElementById('pet-food-picker');
      if (!ov) {
        ov = document.createElement('div');
        ov.id = 'pet-food-picker';
        ov.className = 'fixed inset-0 z-[95] flex items-center justify-center bg-[#3f4675]/55 backdrop-blur-sm p-4';
        ov.addEventListener('click', e => { if (e.target === ov) closePetFoodPicker(); });
        document.body.appendChild(ov);
      }
      renderPetFoodPicker();
    }
    function closePetFoodPicker() { const ov = document.getElementById('pet-food-picker'); if (ov) ov.remove(); }
    function renderPetFoodPicker() {
      const ov = document.getElementById('pet-food-picker');
      if (!ov) return;
      const ids = petFoodList();
      if (!ids.length) { closePetFoodPicker(); return; }
      const f = ensureFarmState();
      const pet = f.petName || '코코';
      const sat = Math.round(petSatietyAt(Date.now(), f));
      const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const rows = ids.map(id => {
        const it = ITEM_MASTER_MAP[id];
        return `<div class="flex items-center gap-2 p-2 rounded-2xl bg-white border border-[#e4e8ff]">
          <span class="text-2xl">${esc(it.icon || '🍽️')}</span>
          <div class="flex-1 min-w-0"><div class="text-xs font-bold text-[#44476a] truncate">${esc(it.name)}</div><div class="text-[10px] text-[#8a90b5]">x${state.inventory[id]}</div></div>
          <button type="button" onclick="feedFromPicker('${esc(id)}')" class="pill-btn px-3 py-1.5 bg-gradient-to-r from-[#f4a7d6] to-[#ffc9a8] text-white font-bold text-xs shrink-0">먹이기</button>
        </div>`;
      }).join('');
      ov.innerHTML = `<div class="pastel-card w-full max-w-sm p-5 max-h-[80vh] flex flex-col">
        <div class="flex items-center justify-between mb-1">
          <h3 class="font-bold text-base text-[#44476a]">🍖 ${esc(pet)}에게 먹이기</h3>
          <button type="button" onclick="closePetFoodPicker()" class="text-xs px-2.5 py-1 rounded-full bg-[#f2f4ff] text-[#646c9c] font-bold cursor-pointer">닫기</button>
        </div>
        <p class="text-[11px] text-[#8a90b5] mb-3">포만감 ${sat}/${PET_SATIETY_MAX} · 음식 1개당 +${PET_FOOD_GAIN}</p>
        <div class="overflow-y-auto flex flex-col gap-2">${rows}</div>
      </div>`;
    }
    function feedFromPicker(id) {
      const item = ITEM_MASTER_MAP[id];
      if (!item || !isPetFood(item) || (state.inventory[id] || 0) <= 0) { renderPetFoodPicker(); return; }
      if (feedPetWithFood(item)) { saveState(); renderAll(); setTimeout(checkStarTitles, 0); }
      renderPetFoodPicker();
    }

    // 물약 효과(생산 2배 / 자동 수확) 지속 시간: 1시간, 최대 6시간까지 누적
    const FARM_BUFF_MS = 3600000, FARM_BUFF_MAX_MS = 6 * 3600000;
    // 효과 시간이 6시간(물약 6개)을 넘기게 되면 마실 수 없어요. 물약이 낭비되지 않게 막고 알려줘요.
    function canDrinkFarmPotion(type) {
      const f = ensureFarmState(), now = Date.now();
      const until = f[type + 'Until'] || 0;
      const remain = Math.max(0, until - now);
      if (remain + FARM_BUFF_MS <= FARM_BUFF_MAX_MS + 1000) return true;
      const name = { boost: '별빛 영양제', auto: '수확 요정의 비약', star: '별무리 증폭 물약' }[type];
      const waitMs = remain + FARM_BUFF_MS - FARM_BUFF_MAX_MS;
      const full = remain >= FARM_BUFF_MAX_MS - 60000;
      showToast(`⏰ [${name}] ${full ? '효과가 6시간까지 가득 찼어요! 더 마실 수 없어요.' : '지금 마시면 6시간을 넘어서 아까워요.'} (남은 시간 ${fmtDuration(remain)} · ${fmtDuration(waitMs)} 뒤에 마실 수 있어요)`);
      return false;
    }
    function activateFarmBuff(type) {
      const f = ensureFarmState();
      commitFarmProduction();
      const now = Date.now();
      const key = type + 'Until';
      f[key] = Math.min(now + FARM_BUFF_MAX_MS, Math.max(f[key] || 0, now) + FARM_BUFF_MS);
      f.lastUpdated = now;
      showToast({ boost: '🧪 1시간 동안 농장 생산 속도가 2배가 돼요!', auto: '🧪 1시간 동안 별씨앗이 자동으로 수확돼요!', star: '🔮 1시간 동안 별 획득량이 1.2배가 돼요!' }[type]);
    }
    function farmBuffOverlap(until, last, now) { return Math.max(0, Math.min(until, now) - last); }
    function autoHarvestSeeds(maxSeeds) {
      const f = ensureFarmState();
      const stars = Math.floor(Math.min(f.storedSeeds, maxSeeds) / FARM_SEEDS_PER_STAR);
      if (stars <= 0) return 0;
      f.storedSeeds -= stars * FARM_SEEDS_PER_STAR;
      f.totalHarvested += stars * FARM_SEEDS_PER_STAR;
      f.stars += stars;
      f.totalStars += stars;
      return stars;
    }
    function useFarmPotion(id) {
      const item = ITEM_MASTER_MAP[id];
      if (!item) return;
      if ((state.inventory[id] || 0) <= 0) { showToast(`가방에 ${item.name}이(가) 없어요. ${item.farmBuff === 'star' ? '별 상점에서 살 수 있어요!' : '미스터리 상자에서 얻을 수 있어요!'}`); return; }
      if (!canDrinkFarmPotion(item.farmBuff)) return;
      state.inventory[id] -= 1;
      if (state.inventory[id] <= 0) delete state.inventory[id];
      activateFarmBuff(item.farmBuff);
      saveState(); renderAll(); setTimeout(checkStarTitles, 0);
    }
    let _farmAutoTicks = 0;
    function farmAutoTick() {
      const f = ensureFarmState();
      const now = Date.now();
      if (!(f.autoUntil > now || (f.autoUntil > f.lastUpdated && f.autoUntil <= now))) return;
      commitFarmProduction(now);
      if (autoHarvestSeeds(f.storedSeeds) > 0) { checkFarmAchievements(); if (++_farmAutoTicks % 10 === 0) saveState(); }
    }

    function calculateFarmAccrual(now = Date.now()) {
      const f = ensureFarmState();
      const last = Math.min(Number(f.lastUpdated) || now, now);
      const elapsed = Math.max(0, Math.min(now - last, FARM_MAX_OFFLINE_MS));
      const baseRate = getFarmProductionRate();
      const rate = baseRate * (f.boostUntil > now ? 2 : 1) * petSpeedMult(petSatietyAt(now, f));
      const end = last + elapsed;
      const boostEnd = Math.min(end, f.boostUntil);
      const autoMs = Math.min(elapsed, farmBuffOverlap(f.autoUntil, last, now));
      const capacityLeft = Math.max(0, getFarmCapacity() - f.storedSeeds);
      // 포만감에 따라 느려진 시간 + 영양제가 켜져 있던 구간(2배)을 더해서 계산
      const exact = (petSatietyWeightedMs(last, end, f) + (boostEnd > last ? petSatietyWeightedMs(last, boostEnd, f) : 0)
        + 0.2 * petSatietyWeightedMs(last, Math.max(last, Math.min(end, f.starUntil || 0)), f)) / 60000 * baseRate;
      const add = Math.min(capacityLeft, Math.floor(exact));
      const effRate = elapsed > 0 ? exact / (elapsed / 60000) : rate;
      return { add, pending: f.storedSeeds + add, elapsed, exact, rate, effRate, autoMs, capacity: getFarmCapacity(), last, now };
    }

    function commitFarmProduction(now = Date.now()) {
      const f = ensureFarmState();
      const a = calculateFarmAccrual(now);
      f.storedSeeds += a.add;
      if (f.storedSeeds >= a.capacity || now - a.last >= FARM_MAX_OFFLINE_MS) {
        f.lastUpdated = now;
      } else {
        f.lastUpdated = a.last + (a.add / Math.max(1, a.effRate)) * 60000;
      }
      // 자동 수확 물약이 적용된 시간만큼 만들어진 씨앗은 바로 별로 바뀜
      if (a.autoMs > 0 && a.add > 0) autoHarvestSeeds(Math.ceil(a.add * (a.autoMs / Math.max(1, a.elapsed))));
      return a.add;
    }

    function farmUpgradeCost(type) {
      const f = ensureFarmState();
      if (type === 'field') return Math.floor(100 * Math.pow(1.27, f.fieldLevel));
      if (type === 'greenhouse') return Math.floor(400 * Math.pow(1.33, f.greenhouseLevel));
      if (type === 'storage') return Math.floor(300 * Math.pow(1.4, f.storageLevel));
      return 0;
    }

    // 헤더 제목: ✦ 농장이름 ✦ (한 줄 유지, 길면 글씨 크기 자동 축소)
    function fitSiteTitle() {
      const t = document.getElementById('site-header-title');
      if (!t) return;
      t.style.fontSize = '';
      let size = parseFloat(getComputedStyle(t).fontSize) || 18;
      while (t.scrollWidth > t.clientWidth + 1 && size > 11) { size -= 1; t.style.fontSize = size + 'px'; }
    }
    function applyFarmTitle() {
      const t = document.getElementById('site-header-title');
      const farm = document.getElementById('section-farm');
      if (!t || !farm || farm.classList.contains('hidden')) return;
      const text = `✦ ${ensureFarmState().farmName || '별무리 농장'} ✦`;
      if (t.textContent !== text) { t.textContent = text; fitSiteTitle(); }
    }
    window.addEventListener('resize', fitSiteTitle);

    function normalizeFarmName(v) {
      let t = String(v || '').trim();
      if (!t) return '';
      if (t.includes('농장')) return t.slice(0, 14);
      return (t.slice(0, 11).trim() + ' 농장').slice(0, 14);
    }
    function startFarmNameEdit() {
      const label = document.getElementById('farm-name-label');
      const input = document.getElementById('farm-name-edit');
      if (!label || !input) return;
      input.value = ensureFarmState().farmName || '';
      label.classList.add('hidden');
      input.classList.remove('hidden');
      input.focus();
      input.select();
    }
    function finishFarmNameEdit(save) {
      const label = document.getElementById('farm-name-label');
      const input = document.getElementById('farm-name-edit');
      if (!label || !input || input.classList.contains('hidden')) return;
      input.classList.add('hidden');
      label.classList.remove('hidden');
      if (!save) return;
      const f = ensureFarmState();
      const trimmed = normalizeFarmName(input.value);
      if (!trimmed || trimmed === f.farmName) return;
      f.farmName = trimmed;
      saveState();
      renderAll();
      showToast(`🌱 농장 이름을 [${trimmed}](으)로 지었어요!`);
    }

    function startFarmPetRename() {
      const label = document.getElementById('farm-pet-name-label');
      const input = document.getElementById('farm-pet-name-edit');
      if (!label || !input) return;
      input.value = ensureFarmState().petName || '';
      label.classList.add('hidden');
      input.classList.remove('hidden');
      input.focus();
      input.select();
    }

    function finishFarmPetRename(save) {
      const label = document.getElementById('farm-pet-name-label');
      const input = document.getElementById('farm-pet-name-edit');
      if (!label || !input || input.classList.contains('hidden')) return;
      input.classList.add('hidden');
      label.classList.remove('hidden');
      if (!save) return;
      const f = ensureFarmState();
      const trimmed = input.value.trim().slice(0, 12);
      if (!trimmed) { if (f.petName) showToast('펫 이름은 한 글자 이상 입력해주세요!'); return; }
      if (trimmed === f.petName) return;
      f.petName = trimmed;
      saveState();
      renderAll();
      showToast(`🐹 펫 이름을 [${trimmed}](으)로 정했어요!`);
    }

    // 펫 이미지: 사용자가 올린 이미지가 있으면 그 이미지, 없으면 🐹 햄스터
    function getFarmTreeSrc() { return ensureFarmState().treeImage || ''; }
    function setFarmTreeVisual(el) {
      if (!el) return;
      const src = getFarmTreeSrc();
      const key = src ? 'U' + src.length : 'ham';
      if (el.dataset.treeKey === key) return;
      el.dataset.treeKey = key;
      el.innerHTML = src
        ? `<img src="${src}" alt="펫" draggable="false" class="farm-tree-img">`
        : `<div class="farm-hamster">🐹</div>`;
    }

    function pickFarmTreeImage() { document.getElementById('farm-tree-file')?.click(); }
    function handleFarmTreeFile(input) {
      const file = input.files && input.files[0];
      const multi = input.files && input.files.length > 1;
      input.value = '';
      if (!file) return;
      if (multi) showToast('펫 이미지는 한 장만 쓸 수 있어요. 첫 번째 이미지를 사용할게요!');
      if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { showToast('PNG 같은 이미지 파일을 선택해주세요!'); return; }
      const reader = new FileReader();
      reader.onerror = () => showToast('이미지를 읽지 못했어요. 다른 파일로 시도해주세요.');
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => showToast('이미지를 불러오지 못했어요. 다른 파일로 시도해주세요.');
        img.onload = () => {
          // 저장 공간을 아끼기 위해 가로·세로 최대 512px로 줄여서 PNG(투명 유지)로 저장
          const s = Math.min(1, 512 / Math.max(img.naturalWidth, img.naturalHeight));
          const cv = document.createElement('canvas');
          cv.width = Math.max(1, Math.round(img.naturalWidth * s));
          cv.height = Math.max(1, Math.round(img.naturalHeight * s));
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          const url = cv.toDataURL('image/png');
          if (url.length >= 1500000) { showToast('이미지가 너무 커요. 더 작은 이미지로 시도해주세요.'); return; }
          ensureFarmState().treeImage = url;
          saveState();
          renderAll();
          showToast('🐹 펫 이미지를 바꿨어요!');
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    }
    function resetFarmTreeImage() {
      ensureFarmState().treeImage = '';
      saveState();
      renderAll();
      showToast('🐹 코코로 되돌렸어요.');
    }

    function farmPixelTreeSvg(tier = 0) {
      const palettes = [
        ['#79b98a','#a9ddb2','#f2d77e'],
        ['#5fae8a','#9bd8a9','#f3d77a'],
        ['#4d9c85','#83c9a0','#f4d36e'],
        ['#527cb7','#91b5e8','#f5d477'],
        ['#806ac2','#b8a4ef','#ffe18a']
      ];
      const [leaf, light, star] = palettes[Math.max(0,Math.min(4,tier))];
      const blocks = [
        [40,84,16,16,'#8b694e'],[56,84,16,16,'#8b694e'],
        [32,68,16,16,leaf],[48,68,16,16,light],[64,68,16,16,leaf],
        [24,52,16,16,leaf],[40,52,16,16,light],[56,52,16,16,light],[72,52,16,16,leaf],
        [32,36,16,16,leaf],[48,36,16,16,light],[64,36,16,16,leaf],
        [40,20,16,16,light],[56,20,16,16,leaf],[48,4,16,16,star]
      ];
      if (tier >= 2) blocks.push([8,36,8,8,star],[88,28,8,8,star],[16,76,8,8,light],[80,68,8,8,light]);
      if (tier >= 3) blocks.push([32,4,8,8,star],[72,4,8,8,star],[8,12,8,8,star],[88,84,8,8,star]);
      if (tier >= 4) blocks.push([16,20,8,8,star],[80,12,8,8,star],[8,60,8,8,star],[88,52,8,8,star]);
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 108" shape-rendering="crispEdges" width="100%" height="100%"><rect x="0" y="0" width="104" height="108" fill="none"/>${blocks.map(([x,y,w,h,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`).join('')}</svg>`;
    }

    async function downloadFarmImage() {
      const f = ensureFarmState();
      const level = getFarmLevel();
      const tier = Math.min(4, Math.floor(Math.max(0, level - 1) / 10));
      const stages = ['작은 별싹','반짝 새순','별나무','별빛 나무','빛나는 별나무'];
      const levelMessages = [
        '작은 시작도 언젠가 반짝이는 별이 됩니다.',
        '천천히 자라도 괜찮아요. 오늘도 잘하고 있어요.',
        '당신이 돌본 만큼, 별무리도 조금씩 자라고 있어요.',
        '잠시 쉬어가도 괜찮아요. 당신의 속도대로 빛나요.',
        '작은 노력들이 모여 오늘의 멋진 풍경을 만들었어요.',
        '지금까지 걸어온 길도 충분히 빛나고 있어요.',
        '당신의 하루에 포근한 행운이 머물기를!',
        '어제보다 조금 더 자란 오늘의 별무리를 축하해요.',
        '반짝임은 저마다의 속도로 찾아오는 법이에요.',
        '여기까지 키워낸 당신은 정말 멋진 농장주예요!'
      ];
      const levelMessage = levelMessages[Math.min(levelMessages.length - 1, Math.floor(Math.max(0, level - 1) / 6))];
      const treeSrc = getFarmTreeSrc();
      const wantImg = !!treeSrc;
      const nick = state.nickname || '이름 없는 용사';
      const pet = f.petName || '코코';
      const lastCode = pet.charCodeAt(pet.length - 1);
      const withWord = (lastCode >= 0xAC00 && lastCode <= 0xD7A3 && (lastCode - 0xAC00) % 28 !== 0) ? '과' : '와';
      const paintCard = async (useImg) => {
        const canvas = document.createElement('canvas');
        canvas.width = 1200; canvas.height = 800;
        const ctx = canvas.getContext('2d');
        if (document.fonts && document.fonts.ready) {
          try { await document.fonts.ready; await document.fonts.load('bold 42px Galmuri11'); } catch (e) {}
        }
        const font = '"Galmuri11", "Galmuri9", monospace';
        const fit = (text, size, maxW, weight = 'bold') => {
          let s = size;
          ctx.font = `${weight} ${s}px ${font}`;
          while (ctx.measureText(text).width > maxW && s > 18) { s -= 2; ctx.font = `${weight} ${s}px ${font}`; }
        };
        const bg = ctx.createLinearGradient(0, 0, 1200, 800);
        bg.addColorStop(0, '#e9f4ff'); bg.addColorStop(.55, '#f2edff'); bg.addColorStop(1, '#fff0f8');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, 1200, 800);
        ctx.fillStyle = 'rgba(255,255,255,.82)';
        ctx.beginPath(); ctx.roundRect(55, 55, 1090, 690, 42); ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#8a82b8'; ctx.font = `bold 26px ${font}`;
        ctx.fillText('[섀도우코어]', 600, 125);
        const farmTitle = `${nick}의 ${f.farmName || '별무리 농장'}`;
        ctx.fillStyle = '#454b78'; fit(farmTitle, 56, 940);
        ctx.fillText(farmTitle, 600, 200);
        ctx.fillStyle = '#8a91b2'; ctx.font = `22px ${font}`;
        ctx.fillText(`${stages[tier]} · Lv. ${level}`, 600, 245);
        // 이미지 영역 (가운데)
        const boxX = 600, boxTop = 262, boxW = 420, boxH = 240;
        if (useImg) {
          const img = new Image();
          await new Promise(resolve => { img.onload = resolve; img.onerror = resolve; img.src = treeSrc; });
          if (img.complete && img.naturalWidth) {
            const scale = Math.min(boxW / img.naturalWidth, boxH / img.naturalHeight);
            const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
            ctx.drawImage(img, boxX - w / 2, boxTop + (boxH - h) / 2, w, h);
          }
        } else {
          ctx.font = '170px sans-serif'; ctx.textBaseline = 'alphabetic';
          ctx.fillText('🐹', boxX, boxTop + 190);
        }
        ctx.fillStyle = '#5e6b98'; fit(`${pet}${withWord} 함께 성장중.`, 36, 940);
        ctx.fillText(`${pet}${withWord} 함께 성장중.`, 600, 575);
        const facility = `🌱 터전 Lv.${f.fieldLevel}/${FARM_MAX_LEVELS.field} · 🏡 온실 Lv.${f.greenhouseLevel}/${FARM_MAX_LEVELS.greenhouse} · 📦 창고 Lv.${f.storageLevel}/${FARM_MAX_LEVELS.storage}`;
        ctx.fillStyle = '#6f8fb8'; fit(facility, 26, 980);
        ctx.fillText(facility, 600, 625);
        const record = `총 수확 별씨앗 ${f.totalHarvested.toLocaleString()}개 · 모은 별 ${f.totalStars.toLocaleString()} ⭐`;
        ctx.fillStyle = '#b08a3c'; fit(record, 24, 980);
        ctx.fillText(record, 600, 672);
        ctx.fillStyle = '#8a91b2'; fit(levelMessage, 22, 940, 'normal');
        ctx.fillText(levelMessage, 600, 722);
        return canvas;
      };
      let canvas = await paintCard(wantImg);
      try { canvas.toDataURL('image/png'); }
      catch (e) { canvas = await paintCard(false); }
      const link = document.createElement('a');
      link.download = `별무리농장_${(state.nickname || '용사님').replace(/[^\w가-힣-]/g, '_')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('🖼️ 별무리 농장 이미지를 저장했어요!');
    }

    function koreanSubjectParticle(name) {
      const text = String(name || '').trim();
      if (!text) return '가';
      const last = text.charCodeAt(text.length - 1);
      if (last < 0xAC00 || last > 0xD7A3) return '가';
      return ((last - 0xAC00) % 28 === 0) ? '가' : '이';
    }

    function renderFarm() {
      const root = document.getElementById('section-farm');
      if (!root) return;
      const f = ensureFarmState();
      const a = calculateFarmAccrual();
      const fmt = n => Math.floor(n).toLocaleString('ko-KR');
      const put = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
      const farmLevel = getFarmLevel();
      put('farm-level-label', `Lv. ${farmLevel}`);
      put('farm-name-label', f.farmName || '별무리 농장');
      applyFarmTitle();
      [['boost', 'mys_r_potion_hp'], ['auto', 'mys_r_potion_mp'], ['star', 'shop_star_potion']].forEach(([k, id]) => {
        const q = state.inventory[id] || 0;
        put(`farm-potion-${k}-qty`, q);
        document.getElementById(`farm-potion-${k}`)?.classList.toggle('opacity-40', q === 0);
      });
      {
        const foodQty = petFoodList().reduce((s, id) => s + (state.inventory[id] || 0), 0);
        put('farm-pet-food-qty', foodQty);
        document.getElementById('farm-pet-food')?.classList.toggle('opacity-40', foodQty === 0);
      }
      renderStarShop();
      document.getElementById('farm-sss-pet-btn')?.classList.toggle('hidden', !(state.sssPetLog && state.sssPetLog.length));
      {
        const nowT = Date.now();
        const left = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60; return `${h ? h + ':' : ''}${String(m).padStart(h ? 2 : 1, '0')}:${String(sec).padStart(2, '0')}`; };
        const boostEl = document.getElementById('farm-boost-note');
        const autoEl = document.getElementById('farm-harvest-auto');
        const boostOn = f.boostUntil > nowT, autoOn = f.autoUntil > nowT;
        if (boostEl) { boostEl.classList.toggle('hidden', !boostOn); boostEl.textContent = boostOn ? `(x2 · ${left(f.boostUntil - nowT)})` : ''; }
        if (autoEl) { autoEl.classList.toggle('hidden', !autoOn); autoEl.textContent = autoOn ? `(자동 수확 · ${left(f.autoUntil - nowT)})` : ''; }
        document.getElementById('farm-collect-btn')?.classList.toggle('harvest-auto-on', autoOn);
      }
      put('farm-pet-name-label', f.petName || '코코');
      const growthStages = [
        { name: '작은 별싹', tier: 0 },
        { name: '반짝 새순', tier: 1 },
        { name: '별나무', tier: 2 },
        { name: '별빛 나무', tier: 3 },
        { name: '빛나는 별나무', tier: 4 }
      ];
      const growth = growthStages[Math.min(4, Math.floor(Math.max(0, farmLevel - 1) / 10))];
      const growthVisual = document.getElementById('farm-growth-visual');
      if (growthVisual) { setFarmTreeVisual(growthVisual); growthVisual.title = growth.name; }
      const fieldIcon = document.getElementById('farm-field-icon');
      document.getElementById('farm-tree-reset')?.classList.toggle('hidden', !f.treeImage);
      document.getElementById('farm-pet-bubble')?.classList.toggle('hidden', !!f.treeImage);
      put('farm-growth-stage', `${growth.name} · Lv. ${farmLevel}`);
      put('farm-stored-seeds', fmt(a.pending));
      put('farm-rate', `${fmt(a.rate)}개/분`);
      put('farm-capacity', `${fmt(a.capacity)}개`);
      put('farm-gold-preview', `${fmt(Math.floor(a.pending / FARM_SEEDS_PER_STAR))} ⭐`);
      [['field', 'fieldLevel'], ['greenhouse', 'greenhouseLevel'], ['storage', 'storageLevel']].forEach(([type, key]) => {
        const max = FARM_MAX_LEVELS[type];
        const lv = f[key];
        const maxed = lv >= max;
        put(`farm-${type}-level`, maxed ? `Lv. ${lv} MAX` : `Lv. ${lv}/${max}`);
        put(`farm-${type}-cost`, maxed ? 'MAX' : `${fmt(farmUpgradeCost(type))} ⭐`);
        const btn = document.getElementById(`farm-${type}-cost`)?.closest('button');
        if (btn) {
          btn.disabled = maxed;
          btn.classList.toggle('opacity-60', maxed);
          btn.classList.toggle('cursor-not-allowed', maxed);
        }
      });
      {
        const sat = petSatietyAt(Date.now(), f), pet = f.petName || '코코';
        put('farm-satiety', `${Math.round(sat)}/${PET_SATIETY_MAX}`);
        const sf = document.getElementById('farm-satiety-fill'); if (sf) sf.style.width = `${sat}%`;
        const mult = petSpeedMult(sat);
        put('farm-satiety-note', sat >= PET_FULL_SPEED_AT
          ? `${pet}${koreanSubjectParticle(pet)} 든든해서 정상 속도로 일하고 있어요. (약 ${fmtDuration((sat - PET_FULL_SPEED_AT) / PET_DECAY_PER_MS)} 뒤부터 배고파져요)`
          : `${pet}${koreanSubjectParticle(pet)} 배고파서 생산 속도가 ${Math.round((1 - mult) * 100)}% 느려졌어요. 가방의 음식을 먹여주세요!`);
      }
      put('farm-affection', `${f.affection}/100`);
      const affectionFill = document.getElementById('farm-affection-fill');
      if (affectionFill) affectionFill.style.width = `${f.affection}%`;
      put('farm-gold-total', `${fmt(f.stars)} ⭐`);
      put('farm-total-harvested', `${fmt(f.totalHarvested)}개`);
      put('farm-total-earned', `${fmt(f.totalStars)} ⭐`);
      {
        // 씨앗 성장 게이지: 씨앗이 천천히 나오면(2초 이상) "다음 씨앗까지 N초", 빠르게 나오면 "창고 채움"으로 보여줘요.
        const fill = document.getElementById('farm-progress-fill');
        const label = document.getElementById('farm-progress-label');
        const progressText = document.getElementById('farm-progress-text');
        const secPerSeed = 60 / Math.max(0.0001, a.rate);
        const storagePct = Math.min(100, a.pending / Math.max(1, a.capacity) * 100);
        let width, text, title = '✧ 다음 별씨앗 성장';
        if (a.pending >= a.capacity) { width = 100; text = '창고가 가득 찼어요!'; }
        else if (secPerSeed >= 2) {
          const frac = a.exact - Math.floor(a.exact);
          width = frac * 100; text = `다음 씨앗까지 ${Math.max(1, Math.ceil((1 - frac) * secPerSeed - 0.001))}초`;
        } else {
          width = storagePct; title = '✧ 별씨앗 생산 중';
          text = `초당 약 ${(a.rate / 60).toFixed(1)}개 · 창고 ${Math.floor(storagePct)}%`;
        }
        if (fill) fill.style.width = `${Math.max(0, Math.min(100, width))}%`;
        if (label) label.textContent = title;
        if (progressText) progressText.textContent = text;
      }
      const note = document.getElementById('farm-offline-note');
      if (note) { const pet = f.petName || '우리 펫'; const particle = koreanSubjectParticle(pet); note.textContent = f.lastOfflineSeeds > 0 ? `🌙 자리를 비운 동안 ${pet}${particle} 씨앗 ${fmt(f.lastOfflineSeeds)}개를 모았어요!` : `❄️ ${pet}${particle} 쉬지 않고 씨앗을 모으고 있어요.`; }
      const petTitle = f.petName || '코코';
      const titles = [
        [FARM_TITLE_IDS.first, '🌱 새싹 농부'],
        [FARM_TITLE_IDS.collector, '🌻 씨앗 수집가'],
        [FARM_TITLE_IDS.owner, '🌟 별무리 농장주'],
        [FARM_TITLE_IDS.golden, '👑 황금 수확자'],
        [FARM_TITLE_IDS.coco, `🐹 ${petTitle}의 단짝`]
      ];
      const ownedTitleCount = titles.filter(([id]) => (state.inventory[id] || 0) > 0).length;
      put('farm-titles-count', `${ownedTitleCount}/${titles.length}`);
      const titleGrid = document.getElementById('farm-titles-grid');
      if (titleGrid) titleGrid.innerHTML = titles.map(([id, name]) => {
        const unlocked = (state.inventory[id] || 0) > 0;
        return unlocked
          ? `<div class="rounded-xl border border-[#bfe3a8] bg-[#f4fcea] p-2 text-center"><div class="text-xs font-bold text-[#4b7f2f]">${name}</div><div class="text-[10px] mt-1 text-[#6fa04f]">획득 완료</div></div>`
          : `<div class="rounded-xl border border-[#dce5f7] bg-white/80 p-2 text-center"><div class="text-xs font-bold text-[#a3a9c2]">🔒 ???</div><div class="text-[10px] mt-1 text-[#b0b5ca]">미공개 칭호</div></div>`;
      }).join('');
    }

    function checkFarmAchievements() {
      const f = ensureFarmState();
      const level = getFarmLevel();
      const checks = [
        [FARM_TITLE_IDS.first, f.totalHarvested > 0],
        [FARM_TITLE_IDS.collector, f.totalHarvested >= 10000],
        [FARM_TITLE_IDS.owner, level >= 5],
        [FARM_TITLE_IDS.golden, f.totalHarvested >= 100000],
        [FARM_TITLE_IDS.coco, f.affection >= 100]
      ];
      const unlocked = [];
      checks.forEach(([id, condition]) => {
        if (condition && !state.inventory[id]) {
          state.inventory[id] = 1;
          unlocked.push(ITEM_MASTER_MAP[id].name);
        }
      });
      if (unlocked.length) {
        saveState();
        renderAll();
        showToast(`🏅 농장 업적 칭호 획득! ${unlocked.join(' · ')}`);
      }
    }

    function collectFarmSeeds() {
      const f = ensureFarmState();
      commitFarmProduction();
      const amount = Math.min(f.storedSeeds, getFarmCapacity());
      const stars = Math.floor(amount / FARM_SEEDS_PER_STAR);
      if (stars <= 0) { renderFarm(); showToast('별씨앗이 2개 이상 모여야 별로 바꿀 수 있어요. 펫이 조금만 더 모을게요!'); return; }
      const used = stars * FARM_SEEDS_PER_STAR;
      f.storedSeeds -= used;
      f.totalHarvested += used;
      f.stars += stars;
      f.totalStars += stars;
      f.affection = Math.min(100, f.affection + 1);
      f.lastOfflineSeeds = 0;
      f.lastUpdated = Date.now();
      playSfx('coin');
      checkFarmAchievements();
      saveState();
      renderAll();
      showToast(`🌻 별씨앗 ${used.toLocaleString()}개를 수확! ⭐ +${stars.toLocaleString()}`);
    }

    // 별 → 골드 교환 (골드 충전소 모달에서 사용). 교환 골드는 충전 한도에 포함되지 않아요.
    function exchangeStars(n) {
      const f = ensureFarmState();
      const stars = n === 'all' ? f.stars : n;
      if (stars <= 0 || f.stars < stars) { showToast('교환할 별이 부족해요! ⭐'); return; }
      const gold = stars * FARM_STAR_GOLD_RATE;
      f.stars -= stars;
      f.totalGoldEarned += gold;
      state.gold += gold;
      playSfx('coin');
      saveState();
      renderAll();
      checkAndAwardTenMillionTitle();
      showToast(`⭐ ${stars.toLocaleString()}개를 ${gold.toLocaleString()} G로 교환했어요!`);
    }
    function syncChargeStars() {
      const el = document.getElementById('charge-modal-current-stars');
      if (el) el.textContent = ensureFarmState().stars.toLocaleString();
    }

    function upgradeFarm(type) {
      const f = ensureFarmState();
      if (!['field', 'greenhouse', 'storage'].includes(type)) return;
      commitFarmProduction();
      const lvKey = type === 'field' ? 'fieldLevel' : type === 'greenhouse' ? 'greenhouseLevel' : 'storageLevel';
      if (f[lvKey] >= FARM_MAX_LEVELS[type]) {
        showToast('이미 최대 레벨이에요! 🌟');
        renderFarm();
        return;
      }
      const cost = farmUpgradeCost(type);
      if (f.stars < cost) {
        showToast(`별이 부족해요! 업그레이드에는 ⭐ ${cost.toLocaleString()}개가 필요해요.`);
        renderFarm();
        return;
      }
      f.stars -= cost;
      f.goldSpent += cost;
      f[type === 'field' ? 'fieldLevel' : type === 'greenhouse' ? 'greenhouseLevel' : 'storageLevel'] += 1;
      f.affection = Math.min(100, f.affection + 5);
      f.lastUpdated = Date.now();
      playSfx('upgrade');
      checkFarmAchievements();
      saveState();
      renderAll();
      showToast(`🌟 농장 업그레이드 완료! 농장 Lv. ${getFarmLevel()}`);
    }

    // 별 상점 팝업: 카드 크기는 모두 같고, 카드를 누르면 설명 모달이 떠요
    let _starShopSig = '';
    function openStarShop() {
      playSfx('click');
      let ov = document.getElementById('star-shop-modal');
      if (!ov) {
        ov = document.createElement('div');
        ov.id = 'star-shop-modal';
        ov.className = 'fixed inset-0 z-[95] flex items-center justify-center bg-[#3f4675]/50 backdrop-blur-sm p-3 sm:p-5';
        ov.addEventListener('click', e => { if (e.target === ov) closeStarShop(); });
        document.body.appendChild(ov);
      }
      _starShopSig = '';
      renderStarShop();
    }
    function closeStarShop() { closeStarShopDesc(); const ov = document.getElementById('star-shop-modal'); if (ov) ov.remove(); }
    function closeStarShopDesc() { const d = document.getElementById('star-shop-desc-modal'); if (d) d.remove(); }
    function openStarShopDesc(id) {
      const s = STAR_SHOP.find(x => x.id === id);
      const it = s && ITEM_MASTER_MAP[id];
      if (!s || !it) return;
      playSfx('click');
      closeStarShopDesc();
      const cnt = (state.starShop || {})[id] || 0;
      const sp = isSp(it.rarity);
      const limitTag = (!s.limit && s.qty > 1) ? `1회 구매 시 x${s.qty}` : s.limit ? `${s.limit}회 한정${cnt ? ` · ${cnt}/${s.limit}` : ''}` : '';
      const d = document.createElement('div');
      d.id = 'star-shop-desc-modal';
      d.className = 'fixed inset-0 z-[110] flex items-center justify-center bg-[#3f4675]/50 backdrop-blur-sm p-4';
      d.addEventListener('click', e => { if (e.target === d) closeStarShopDesc(); });
      d.innerHTML = `<div class="pastel-card w-full max-w-sm p-6 text-center max-h-[85vh] overflow-y-auto" role="dialog" aria-modal="true">
        <div class="text-5xl mb-2">${it.icon || '✦'}</div>
        <h3 class="text-base font-bold text-[#44476a] break-keep leading-snug"><span class="${sp ? 'vvip-fancy-text' : ''}">${it.name}</span></h3>
        ${limitTag ? `<div class="text-[11px] font-bold text-[#c75d99] mt-1">${limitTag}</div>` : ''}
        <div class="text-xs font-bold text-[#b37b2b] mt-2">${s.price.toLocaleString('ko-KR')} ⭐</div>
        <p class="mt-3 rounded-2xl bg-[#f5f7ff] border border-[#dfe4ff] p-3 text-left text-xs text-[#5a6399] leading-relaxed break-keep">${it.description || ''}</p>
        <button type="button" onclick="closeStarShopDesc()" class="mt-4 w-full py-2 rounded-full bg-[#f2f4ff] text-[#646c9c] text-xs font-bold cursor-pointer">닫기</button>
      </div>`;
      document.body.appendChild(d);
    }
    function renderStarShop() {
      const ov = document.getElementById('star-shop-modal');
      if (!ov) return;                                 // 팝업이 닫혀 있으면 할 일이 없어요
      const f = ensureFarmState();
      const bought = state.starShop || {};
      const sig = Math.floor(f.stars) + '#' + STAR_SHOP.map(s => `${s.id}:${bought[s.id] || 0}:${state.inventory[s.id] || 0}`).join('|');
      if (sig === _starShopSig) return;                // 변화가 없으면 다시 그리지 않아요
      _starShopSig = sig;
      const prevList = ov.querySelector('[data-shop-list]');
      const prevScroll = prevList ? prevList.scrollTop : 0;
      const cards = STAR_SHOP.map(s => {
        const it = ITEM_MASTER_MAP[s.id];
        if (!it) return '';
        const cnt = bought[s.id] || 0;
        const soldOut = !!s.limit && cnt >= s.limit;
        const can = f.stars >= s.price;
        const safeRarity = RARITY_LABELS[it.rarity] ? it.rarity : 'N';
        const rInfo = RARITY_LABELS[safeRarity];
        const sp = isSp(it.rarity);
        const limitTag = (!s.limit && s.qty > 1) ? `1회 구매 시 x${s.qty}` : s.limit ? `${s.limit}회 한정${cnt ? ` · ${cnt}/${s.limit}` : ''}` : '';
        const btnCls = soldOut
          ? 'bg-white/90 text-[#5a6399] border border-[#cfd8ff] opacity-60 cursor-default'
          : (can ? 'bg-[#fff3e3] text-[#b86414] border border-[#f5c793] cursor-pointer' : 'bg-white/90 text-[#5a6399] border border-[#cfd8ff] opacity-70 cursor-pointer');
        const btn = soldOut
          ? `<button type="button" disabled class="w-full min-h-[36px] py-2 px-2 rounded-full font-bold ${btnCls}">구매 완료</button>`
          : `<button type="button" onclick="buyStarShopItem('${s.id}')" class="w-full min-h-[36px] py-2 px-2 rounded-full font-bold ${btnCls}">구매 · ${s.price.toLocaleString('ko-KR')} ⭐</button>`;
        return `<div class="shop-card inv-card p-3 rounded-2xl flex flex-col justify-between gap-2 min-w-0 ${sp ? 'title-badge-' + it.rarity : `rarity-${safeRarity}`}" data-r="${safeRarity}">
          <div class="relative z-10 min-w-0">
            <div class="flex items-center justify-between gap-1 mb-1.5">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${rInfo.badge}">${safeRarity}</span>
              <span class="px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-[#5a6399] border border-[#dce2ff]">보유 x${state.inventory[s.id] || 0}</span>
            </div>
            <button type="button" onclick="openStarShopDesc('${s.id}')" aria-haspopup="dialog" class="w-full text-center py-1.5 cursor-pointer group">
              <div class="text-3xl mb-1 group-hover:scale-110 transition-transform">${it.icon || '✦'}</div>
              <div class="shop-name text-xs font-bold text-[#44476a] whitespace-normal break-keep leading-snug"><span class="${sp ? 'vvip-fancy-text' : ''}">${it.name}</span></div>
              <div class="shop-limit-slot text-[10px] font-bold text-[#c75d99] mt-0.5">${limitTag || '&nbsp;'}</div>
              <div class="text-[10px] text-[#7a7fa3] mt-1">ⓘ 설명 보기</div>
            </button>
          </div>
          <div class="relative z-10 flex flex-col gap-1.5 mt-2 pt-2 border-t border-black/5 text-xs">${btn}</div>
        </div>`;
      }).join('');
      ov.innerHTML = `<div class="pastel-card w-full max-w-4xl p-5 sm:p-7 max-h-[92vh] flex flex-col">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h3 class="text-base sm:text-xl font-bold text-[#44476a]">🛍️ 별 상점</h3>
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fff8e8] border border-[#f1dfb7] text-[11px] sm:text-xs font-bold text-[#a58a55]">보유 별 <span class="text-[#b37b2b]">${Math.floor(f.stars).toLocaleString('ko-KR')} ⭐</span></span>
            <button type="button" onclick="closeStarShop()" class="text-xs px-3 py-1.5 rounded-full bg-[#f2f4ff] text-[#646c9c] font-bold cursor-pointer">닫기</button>
          </div>
        </div>
        <p class="text-[10px] sm:text-xs text-[#8a90b5] mb-3">상품을 누르면 설명이 나와요. 구매한 상품은 가방에 들어오고, 물약과 SSS 펫 교환권은 직접 사용하고 나머지 이용권은 운영진에게 가방 화면을 보여주세요.</p>
        <div data-shop-list class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 overflow-y-auto p-2 pb-4 flex-1 min-h-0 auto-rows-max content-start items-stretch">${cards}</div>
      </div>`;
      const nl = ov.querySelector('[data-shop-list]');
      if (nl) nl.scrollTop = prevScroll;
    }

    async function buyStarShopItem(id) {
      const s = STAR_SHOP.find(x => x.id === id);
      const it = s && ITEM_MASTER_MAP[id];
      if (!s || !it) return;
      if (!state.starShop) state.starShop = {};
      const overLimit = () => !!s.limit && (state.starShop[id] || 0) >= s.limit;
      if (overLimit()) { showToast(`이미 ${s.limit}회 모두 구매한 한정 상품이에요!`); return; }
      commitFarmProduction();
      if (ensureFarmState().stars < s.price) {
        showToast(`별이 부족해요! [${it.name}]은(는) ⭐ ${s.price.toLocaleString('ko-KR')}개가 필요해요.`);
        renderFarm();
        return;
      }
      if (s.price >= 100000 || s.limit) {   // 비싼 상품과 한정 상품은 한 번 더 확인해요
        const cnt = state.starShop[id] || 0;
        const ok = await openAppDialog({
          icon: it.icon || '🛍️', title: '별 상점에서 구매할까요?',
          message: `상품: ${it.name}\n가격: ${s.price.toLocaleString('ko-KR')} ⭐${s.limit ? `\n(${s.limit}회 한정 · 현재 ${cnt}/${s.limit} 구매)` : ''}`,
          okText: '구매하기'
        });
        if (!ok) return;
        commitFarmProduction();
      }
      const f = ensureFarmState();
      if (overLimit() || f.stars < s.price) { showToast('구매할 수 없는 상태예요. 별과 구매 제한을 확인해 주세요.'); renderFarm(); return; }
      f.stars -= s.price;
      f.lastUpdated = Date.now();
      state.starShop[id] = (state.starShop[id] || 0) + 1;
      state.inventory[id] = (state.inventory[id] || 0) + (s.qty || 1);
      if (!state.everObtained) state.everObtained = {};
      state.everObtained[id] = 1;
      playSfx('upgrade');
      saveState();
      renderAll();
      const hint = it.farmBuff ? '농장 아이템 버튼이나 가방에서 사용해요.' : (id === 'ticket_sss_pet' ? '가방에서 사용해 보세요!' : '가방에서 확인하고 운영진에게 보여주세요.');
      showToast(`🛍️ [${it.name}]${s.qty > 1 ? ' x' + s.qty : ''} 구매 완료! ${hint}`);
    }

    // SSS 펫 교환권: 펫 테마(종족·외형)를 랜덤으로 정해줘요. [한글 이름, 이미지 프롬프트용 영어]
    const SSS_PET_SPECIES = [
      ['🦊', '별빛 여우', 'fox'], ['🐰', '구름 토끼', 'rabbit'], ['🐱', '달빛 고양이', 'cat'], ['🦉', '숲속 올빼미', 'owl'],
      ['🐲', '미니 드래곤', 'baby dragon'], ['🦄', '유니콘', 'unicorn'], ['🐹', '은하 햄스터', 'hamster'], ['🐺', '새벽 늑대', 'wolf'],
      ['🐳', '아기 고래', 'baby whale'], ['🐧', '얼음 펭귄', 'penguin'], ['🐼', '대나무 판다', 'panda'], ['🦌', '숲의 사슴', 'deer'],
      ['🦦', '물가의 수달', 'otter'], ['🐢', '이끼 거북이', 'turtle'], ['🦋', '빛나는 나비', 'butterfly'], ['💧', '말랑 슬라임', 'jelly slime']
    ];
    const SSS_PET_COLORS = [['새하얀 눈빛', 'snow-white'], ['별빛 은색', 'starlight silver'], ['진주빛 분홍', 'pearl pink'], ['밤하늘 남색', 'midnight navy'], ['오로라 민트', 'aurora mint'], ['황금빛 노을색', 'sunset gold'], ['라벤더 보라', 'lavender purple'], ['검은 벨벳', 'black velvet'], ['무지갯빛 홀로그램', 'holographic rainbow'], ['코랄 오렌지', 'coral orange']];
    const SSS_PET_PATTERNS = [['별 모양 반점', 'tiny star-shaped spots'], ['초승달 무늬', 'crescent moon markings'], ['구름 얼룩', 'soft cloud-like patches'], ['번개 줄무늬', 'lightning-bolt stripes'], ['꽃잎 무늬', 'flower petal patterns'], ['은하수 그라데이션', 'galaxy nebula gradient'], ['하트 점박이', 'heart-shaped spots'], ['물결 줄무늬', 'wavy stripes'], ['눈 결정 무늬', 'snowflake patterns'], ['무늬 없는 매끈한 털결', 'plain smooth coat with a faint shimmer']];
    const SSS_PET_EYES = [['루비빛', 'ruby red'], ['에메랄드빛', 'emerald green'], ['사파이어빛', 'sapphire blue'], ['호박빛', 'amber'], ['별이 담긴 반짝이는', 'sparkling star-filled'], ['양쪽 색이 다른 오드아이', 'heterochromia two-colored'], ['보름달처럼 노란', 'full-moon yellow']];
    const SSS_PET_ACCS = [['작은 왕관', 'a tiny golden crown'], ['별 모양 목걸이', 'a star-shaped necklace'], ['방울 달린 리본', 'a ribbon with a little bell'], ['반짝이는 작은 날개', 'small sparkling wings'], ['구름 같은 풍성한 꼬리', 'a fluffy cloud-like tail'], ['이마의 별빛 보석', 'a glowing star gem on the forehead'], ['꽃으로 엮은 화관', 'a flower wreath'], ['작은 망토', 'a tiny cape'], ['은하수 스카프', 'a galaxy-print scarf'], ['빛나는 꼬리 끝', 'a softly glowing tail tip'], ['동그란 안경', 'tiny round glasses']];
    const SSS_PET_MOODS = [['장난꾸러기', 'mischievous'], ['느긋한 낮잠꾼', 'sleepy and relaxed'], ['호기심 대장', 'curious'], ['의젓한 수호자', 'dignified and protective'], ['겁 많지만 다정한', 'shy but gentle'], ['먹보', 'greedy for snacks'], ['도도하고 새침한', 'aloof and proud'], ['에너지 폭발', 'hyperactive']];
    const SSS_PET_SIZES = [['주머니에 쏙 들어가는 초소형', 'pocket-sized'], ['품에 안기는 소형', 'small hug-sized'], ['어깨에 올라앉는 중형', 'shoulder-sitting sized']];

    function rollSssPet() {
      const pick = a => a[Math.floor(Math.random() * a.length)];
      const sp = pick(SSS_PET_SPECIES), co = pick(SSS_PET_COLORS), pa = pick(SSS_PET_PATTERNS), ey = pick(SSS_PET_EYES);
      const ac = pick(SSS_PET_ACCS), mo = pick(SSS_PET_MOODS), sz = pick(SSS_PET_SIZES);
      return {
        icon: sp[0], species: sp[1], color: co[0], pattern: pa[0], eyes: ey[0], accessory: ac[0], mood: mo[0], size: sz[0],
        prompt: `an adorable ${sz[1]} ${sp[2]} pet, ${co[1]} fur, ${pa[1]}, ${ey[1]} eyes, ${ac[1]}, ${mo[1]} personality, cute fantasy mascot character, soft pastel colors, glowing starry background, high quality illustration`,
        time: new Date().toISOString().slice(0, 10)
      };
    }
    function closeSssPetResult() { const ov = document.getElementById('sss-pet-modal'); if (ov) ov.remove(); }
    async function copySssPetPrompt(i) {
      const pet = (state.sssPetLog || [])[i];
      if (!pet || !pet.prompt) return;
      const ok = await copyText(pet.prompt);
      showToast(ok ? '🐾 펫 프롬프트를 복사했어요!' : '복사에 실패했어요.');
    }
    function showSssPetResult(pet) {
      closeSssPetResult();
      const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const log = state.sssPetLog || [];
      const idx = Math.max(0, log.findIndex(x => x === pet || (x.prompt === pet.prompt && x.time === pet.time)));
      const older = log.map((x, i) => ({ x, i })).filter(o => o.i !== idx).slice(0, 9);
      const ov = document.createElement('div');
      ov.id = 'sss-pet-modal';
      ov.className = 'fixed inset-0 z-[96] flex items-center justify-center bg-[#3f4675]/55 backdrop-blur-sm p-4';
      ov.addEventListener('click', e => { if (e.target === ov) closeSssPetResult(); });
      ov.innerHTML = `<div class="pastel-card w-full max-w-sm p-6 text-center max-h-[88vh] overflow-y-auto">
        <div class="text-5xl mb-1">${esc(pet.icon)}</div>
        <div class="text-[11px] font-bold text-[#c75d99]">✦ SSS 펫 테마 결정! ✦</div>
        <h3 class="font-bold text-lg text-[#44476a] mt-1">${esc(pet.species)}</h3>
        <div class="text-xs text-[#8a90b5]">${esc(pet.size)} · ${esc(pet.mood)}</div>
        <div class="mt-3 text-left rounded-2xl bg-white border border-[#e4e8ff] p-3 text-xs text-[#5a6399] leading-relaxed">
          <div>🎨 털색 · ${esc(pet.color)}</div>
          <div>✦ 무늬 · ${esc(pet.pattern)}</div>
          <div>👁️ 눈 · ${esc(pet.eyes)} 눈</div>
          <div>🎀 포인트 · ${esc(pet.accessory)}</div>
        </div>
        <div class="flex gap-2 mt-4">
          <button type="button" onclick="copySssPetPrompt(${idx})" class="pill-btn flex-1 py-2.5 bg-gradient-to-r from-[#8cc8ff] to-[#f4a7d6] text-white font-bold text-xs">📋 프롬프트 복사</button>
          <button type="button" onclick="closeSssPetResult()" class="pill-btn px-4 py-2.5 bg-[#f2f4ff] text-[#646c9c] font-bold text-xs">닫기</button>
        </div>
        ${older.length ? `<div class="mt-4 pt-3 border-t border-[#eef0ff] text-left"><div class="text-[11px] font-bold text-[#8a90b5] mb-1">지난 결과</div>${older.map(o => `<div class="flex items-center gap-2 py-1 text-[11px] text-[#5a6399]"><span class="flex-1 min-w-0 truncate">${esc(o.x.icon)} ${esc(o.x.species)} · ${esc(o.x.color)} · ${esc(o.x.accessory)}</span><button type="button" onclick="copySssPetPrompt(${o.i})" class="shrink-0 px-2 py-0.5 rounded-full bg-[#f2f4ff] text-[#646c9c] font-bold cursor-pointer">복사</button></div>`).join('')}</div>` : ''}
      </div>`;
      document.body.appendChild(ov);
    }
    function openLatestSssPet() {
      playSfx('click');
      const log = state.sssPetLog || [];
      if (log.length) showSssPetResult(log[0]);
    }

    // bonus=true: 일회용 코드·이스터에그 보상 (누적 충전 한도에 포함되지 않고 보유 골드 한도도 없음)
    function chargeGold(amount, packName, bonus = false) {
      const val = Math.floor(Number(amount));
      if (!val || val <= 0) return;
      let actualAdd = val;
      if (!bonus) {
        if (state.totalCharged >= CHARGE_LIMIT) {
          playSfx('click');
          showToast('누적 한도에 도달하여 더 이상 충전할 수 없습니다.');
          return;
        }
        actualAdd = Math.min(val, CHARGE_LIMIT - state.totalCharged);
        state.totalCharged += actualAdd;
      }
      state.gold += actualAdd;
      playSfx('coin');
      saveState();
      renderAll();
      const unlockedVvip = checkAndAwardTenMillionTitle();
      if (!unlockedVvip) {
        showToast(`${packName} (+${actualAdd.toLocaleString()} G) 완료! (보유: ${state.gold.toLocaleString()} G)`);
      }
    }

    function chargeCustomGold() {
      const input = document.getElementById('custom-gold-input');
      const val = Math.floor(Number(input.value));
      if (!val || val < 100) {
        showToast('100 G 이상의 금액을 입력해주세요.');
        return;
      }
      input.value = '';
      chargeGold(val, '맞춤 골드 충전');
    }


    // 화면 가운데에서 하트가 팡 터지는 효과 (클릭은 통과)
    function burstHearts() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      for (let i = 0; i < 36; i++) {
        const el = document.createElement('span');
        el.className = `gift-heart my-heart h${i % 3}`;
        el.style.cssText = `position:fixed;left:50%;top:45%;z-index:101;pointer-events:none;font-size:${16 + Math.random() * 22}px`;
        document.body.appendChild(el);
        const angle = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 220;
        const x = Math.cos(angle) * dist, y = Math.sin(angle) * dist;
        el.animate([
          { transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 },
          { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1.2)`, opacity: 1, offset: 0.6 },
          { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y + 90}px)) scale(.9)`, opacity: 0 }
        ], { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'forwards' }).onfinish = () => el.remove();
      }
    }

    // ── 📮 선물 편지함 (보낼 편지는 data/mail.js) ──
    function waitingMails() {
      const today = localDateStr(), got = state.mailClaimed || [];
      return MAILS.filter(m => !got.includes(m.id) && (!m.from || today >= m.from) && (!m.until || today <= m.until));
    }
    function renderMailCount() {
      const el = document.getElementById('mail-count');
      if (!el) return;
      const n = waitingMails().length;
      el.textContent = n;
      el.classList.toggle('hidden', !n);
    }
    const mailRewardText = m => [
      m.stars ? `⭐ ${m.stars.toLocaleString()}` : '',
      m.gold ? `${m.gold.toLocaleString()} G` : '',
      ...Object.entries(m.items || {}).filter(([id]) => ITEM_MASTER_MAP[id]).map(([id, q]) => `${ITEM_MASTER_MAP[id].icon || '🎁'} ${ITEM_MASTER_MAP[id].name} × ${q}`)
    ].filter(Boolean).join(' · ');
    function claimMail(id) {
      const m = waitingMails().find(x => x.id === id);
      if (!m) return;
      (state.mailClaimed = state.mailClaimed || []).push(m.id);
      if (m.stars) { const f = ensureFarmState(); f.stars += m.stars; }
      Object.entries(m.items || {}).forEach(([itemId, q]) => {
        if (!ITEM_MASTER_MAP[itemId]) return;
        state.inventory[itemId] = Math.min(9999, (state.inventory[itemId] || 0) + q);
        (state.everObtained = state.everObtained || {})[itemId] = 1;
      });
      if (m.gold) chargeGold(m.gold, m.title, true);
      playSfx('coin');
      showToast(`🎁 선물을 받았어요! ${mailRewardText(m)}`);
      saveState();
      renderAll();
      openMailbox();
    }
    function openMailbox() {
      document.getElementById('mailbox-modal')?.remove();
      const el = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls; if (text) n.textContent = text; return n; };
      const ov = el('div', 'fixed inset-0 z-[90] flex items-center justify-center bg-[#3f4675]/55 backdrop-blur-sm p-4');
      ov.id = 'mailbox-modal';
      ov.setAttribute('role', 'dialog');
      ov.onclick = e => { if (e.target === ov) ov.remove(); };
      const card = el('div', 'pastel-card w-full max-w-sm p-5 max-h-[80vh] overflow-y-auto');
      card.append(el('h3', 'text-base font-bold text-center text-[#44476a] mb-3', '📮 선물 편지함'));
      const mails = waitingMails();
      if (!mails.length) card.append(el('p', 'text-xs text-center text-[#7a7fa3] py-6', '지금은 도착한 편지가 없어요.'));
      mails.forEach(m => {
        const box = el('div', 'pastel-subcard p-3 mb-2.5');
        box.append(el('div', 'text-sm font-bold text-[#52658d]', `💌 ${m.title}`), el('p', 'kr-wrap text-xs text-[#7a7fa3] mt-1', m.message),
          el('p', 'text-xs font-bold text-[#a9792a] mt-2', mailRewardText(m)));
        if (m.until) box.append(el('p', 'text-[10px] text-[#8c98b4] mt-1', `${m.until}까지`));
        const b = el('button', 'pill-btn w-full mt-2 py-2 bg-gradient-to-r from-[#8cc8ff] to-[#b5b8ff] text-white text-xs font-bold', '받기');
        b.type = 'button';
        b.onclick = () => claimMail(m.id);
        box.append(b);
        card.append(box);
      });
      const close = el('button', 'pill-btn w-full mt-1 py-2 bg-[#f2f4ff] text-[#646c9c] text-xs font-bold', '닫기');
      close.type = 'button';
      close.onclick = () => ov.remove();
      card.append(close);
      ov.append(card);
      document.body.appendChild(ov);
    }

    // ── 🧧 2027 새해 복주머니 (1/1 ~ 1/7, 하루 한 번) ──
    const LUCKY_FROM = '2027-01-01', LUCKY_UNTIL = '2027-01-07';
    const LUCKY_TITLE_RATE = 0.1, LUCKY_TITLE_PITY = 5; // 칭호 확률 10%, 5번째에는 반드시
    // [확률(합 100), 보상]
    const LUCKY_REWARDS = [
      [20, { stars: 1000 }], [15, { stars: 2027 }], [5, { stars: 20270 }], [15, { gold: 20270 }],
      [10, { item: 'mys_r_potion_hp' }], [10, { item: 'mys_r_potion_mp' }], [10, { item: 'shop_star_potion' }], [15, { food: true }]
    ];
    const isLuckyPeriod = () => { const d = localDateStr(); return d >= LUCKY_FROM && d <= LUCKY_UNTIL; };
    function renderLuckyBag() {
      const el = document.getElementById('lucky-bag');
      if (!el) return;
      el.classList.toggle('hidden', !isLuckyPeriod());
      const done = state.luckyBag && state.luckyBag.last === localDateStr();
      el.textContent = done ? '🧧 오늘의 복을 받았어요 · 내일 또 만나요' : '🧧 2027 새해 복주머니 열기 (1월 7일까지)';
      el.classList.toggle('opacity-60', !!done);
    }
    function openLuckyBag() {
      const today = localDateStr(), bag = state.luckyBag || { last: '', count: 0 };
      if (!isLuckyPeriod()) { renderLuckyBag(); return; }
      // 날짜를 뒤로 돌려 다시 여는 것도 막아요
      if (bag.last >= today) { showToast('오늘의 복주머니는 이미 열었어요. 내일 또 만나요!'); return; }
      state.luckyBag = { last: today, count: bag.count + 1 };

      let roll = Math.random() * 100;
      const reward = (LUCKY_REWARDS.find(([w]) => (roll -= w) < 0) || LUCKY_REWARDS[0])[1];
      const give = id => {
        state.inventory[id] = Math.min(9999, (state.inventory[id] || 0) + 1);
        (state.everObtained = state.everObtained || {})[id] = 1;
        return `${ITEM_MASTER_MAP[id].icon || '🍽️'} ${ITEM_MASTER_MAP[id].name}`;
      };
      let text;
      if (reward.stars) { ensureFarmState().stars += reward.stars; text = `⭐ 별 ${reward.stars.toLocaleString()}`; }
      else if (reward.item) text = give(reward.item);
      else if (reward.food) text = give(pickOne(foodIds()));
      else text = `💰 ${reward.gold.toLocaleString()} G`;

      const newTitle = !state.inventory[NEWYEAR_TITLE_ID] && (state.luckyBag.count >= LUCKY_TITLE_PITY || Math.random() < LUCKY_TITLE_RATE);
      if (newTitle) {
        state.inventory[NEWYEAR_TITLE_ID] = 1;
        if (state.seenTitles) state.seenTitles.push(NEWYEAR_TITLE_ID);
        text += `\n\n🐑 한정 칭호 [${ITEM_MASTER_MAP[NEWYEAR_TITLE_ID].name}]도 나왔어요!`;
      }
      if (reward.gold) chargeGold(reward.gold, '새해 복주머니', true);
      playSfx(newTitle ? 'gift' : 'coin');
      saveState();
      renderAll();
      openAppDialog({ icon: '🧧', title: '새해 복 많이 받으세요!', message: text });
    }
    setInterval(renderLuckyBag, 60000); // 자정을 넘기면 버튼이 새로 바뀌어요

    // 🏠 미니룸: 준비 중 안내 (완성되면 이 함수를 바꾸면 돼요)
    function openMiniroom() {
      playSfx('click');
      openAppDialog({ icon: '🚧', title: '공사중입니다', message: '미니룸을 꾸미고 있어요. 조금만 기다려 주세요!', cancelText: '' });
    }

    async function redeemSecretCoupon() {
      const input = document.getElementById('secret-coupon-input');
      const raw = normCode(input ? input.value : '');
      if (!raw) { showToast('비밀 코드를 입력해주세요!'); return; }
      if (!window.crypto || !crypto.subtle) { showToast('이 환경에서는 코드 입력을 쓸 수 없어요 (https 필요).'); return; }
      const hash = await sha256Hex(raw);
      if (!Array.isArray(state.usedCoupons)) state.usedCoupons = [];
      if (state.usedCoupons.includes(hash) || state.usedCoupons.includes(raw)) { playSfx('click'); showToast('이미 사용한 일회용 비밀 코드입니다!'); return; }
      const coupon = SECRET_COUPONS[hash];
      if (!coupon) { playSfx('click'); showToast('유효하지 않은 비밀 코드입니다. 철자를 다시 확인해주세요!'); return; }
      state.usedCoupons.push(hash);
      input.value = '';
      const gift = coupon.title ? ITEM_MASTER_MAP[coupon.title] : null;
      if (gift) {
        state.inventory[gift.id] = 1;
        // 아래 전용 선물 창을 띄우므로 일반 칭호 획득 창은 건너뜀
        if (state.seenTitles && !state.seenTitles.includes(gift.id)) state.seenTitles.push(gift.id);
      }
      chargeGold(coupon.gold, coupon.label, true);
      if (gift) {
        playSfx('gift');
        burstHearts();
        setTimeout(burstHearts, 850);
        openAppDialog({
          icon: gift.icon, title: `[${gift.name}] 칭호를 받았어요!`,
          message: gift.description, okText: '바로 장착', cancelText: '닫기'
        }).then(ok => {
          if (ok) { state.equipped.title = gift.id; saveState(); renderAll(); }
        });
      }
    }

    function openInsufficientModal(requiredCost) {
      playSfx('click');
      const msgEl = document.getElementById('insufficient-msg');
      if (msgEl) {
        msgEl.innerHTML = `필요 골드: <strong class="text-[#d95b96]">${requiredCost.toLocaleString()} G</strong> / 보유 골드: <strong class="text-[#d98a2b]">${state.gold.toLocaleString()} G</strong><br>골드 충전소에서 골드를 충전할까요?`;
      }
      const modal = document.getElementById('insufficient-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeInsufficientModal() {
      const modal = document.getElementById('insufficient-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function goChargeFromInsufficient() {
      closeInsufficientModal();
      openChargeModal();
    }

    // 히든 관리자 모드
    function openAdminModal() {
      playSfx('click');
      const titleEl = document.getElementById('admin-modal-title');
      const descEl = document.getElementById('admin-modal-desc');
      const loginBox = document.getElementById('admin-login-box');
      const logoutBox = document.getElementById('admin-logout-box');
      const pwInput = document.getElementById('admin-password-input');

      if (isAdminMode) {
        titleEl.textContent = '💖 관리자 모드 활성화됨';
        loginBox.classList.add('hidden');
        logoutBox.classList.remove('hidden');
      } else {
        titleEl.textContent = '비밀 관리자 모드';
        loginBox.classList.remove('hidden');
        logoutBox.classList.add('hidden');
        if (pwInput) pwInput.value = '';
      }

      const modal = document.getElementById('admin-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeAdminModal() {
      const modal = document.getElementById('admin-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    async function submitAdminPassword() {
      const pw = (document.getElementById('admin-password-input') || {}).value || '';
      const ok = window.crypto && crypto.subtle && (await sha256Hex(pw.trim())) === ADMIN_HASH;
      if (ok) {
        isAdminMode = true; playSfx('ssr'); closeAdminModal(); renderAll();
        showToast('💖 관리자 모드가 활성화되었습니다! 모든 프롬프트를 열람할 수 있습니다.');
      } else { playSfx('click'); showToast('비밀번호가 일치하지 않습니다.'); }
    }

    function disableAdminMode() {
      isAdminMode = false;
      playSfx('click');
      closeAdminModal();
      renderAll();
      showToast('관리자 모드가 해제되었습니다.');
    }

    // -----------------------------------------------------------
    // 7. 상자 선택 & 가챠 뽑기 로직
    // -----------------------------------------------------------
    function claimWelcomeGift() {
      playSfx('click');
      if (state.welcomeGiftClaimed) { showToast('샤샤의 선물은 이미 받았어요! 💗'); return; }
      state.welcomeGiftClaimed = true;
      state.gold += 30000;
      saveState(); renderAll(); setTimeout(checkStarTitles, 0);
      showToast('🎁 샤샤가 선물을 보냈어요! 미스터리 상자 10회분 30,000G를 받았어요!');
    }

    function selectBox(boxId) {
      playSfx('click');
      state.selectedBoxId = boxId;
      saveState();
      renderBoxSection();
    }

    function rollSingleItem(box, guaranteeRPlus = false, forceSSR = false) {
      const weights = {
        SSR: RARITY_LABELS.SSR.weight,
        SR: RARITY_LABELS.SR.weight,
        R: RARITY_LABELS.R.weight,
        N: guaranteeRPlus ? 0 : RARITY_LABELS.N.weight
      };

      if (forceSSR) { weights.SSR = 1; weights.SR = 0; weights.R = 0; weights.N = 0; }
      const totalWeight = weights.SSR + weights.SR + weights.R + weights.N;
      let rand = Math.random() * totalWeight;
      let chosenRarity = 'N';

      for (const r of ['SSR', 'SR', 'R', 'N']) {
        if (rand < weights[r]) {
          chosenRarity = r;
          break;
        }
        rand -= weights[r];
      }

      let candidates = box.items.filter(it => it.rarity === chosenRarity && !(it.uniqueOnce && (state.inventory[it.id] || 0) > 0));
      if (candidates.length === 0) {
        candidates = box.items.filter(it => !(it.uniqueOnce && (state.inventory[it.id] || 0) > 0));
      }
      if (!candidates || candidates.length === 0) {
        const fallbackKeys = Object.keys(ITEM_MASTER_MAP);
        return ITEM_MASTER_MAP[fallbackKeys[0]];
      }

      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      return ITEM_MASTER_MAP[picked.id] || picked;
    }

    function pullGacha(count, overrideBoxId = null) {
      const boxId = overrideBoxId !== null ? overrideBoxId : state.selectedBoxId;
      const box = GACHA_BOXES[boxId] || GACHA_BOXES[0];
      const totalCost = box.cost * count;

      if (state.gold < totalCost) {
        openInsufficientModal(totalCost);
        return;
      }

      lastPullBoxId = box.id;
      lastPullCount = count;

      state.gold -= totalCost;
      state.totalSpent += totalCost;
      state.totalPulls += count;

      const iconEl = document.getElementById('active-box-icon');
      if (iconEl) {
        iconEl.classList.remove('box-shake');
        void iconEl.offsetWidth;
        iconEl.classList.add('box-shake');
      }

      const results = [];

      for (let i = 0; i < count; i++) {
        const guaranteeRPlus = (count === 10 && i === 9);
        state.pity = state.pity || {};
        const pityNow = (state.pity[box.id] || 0) + 1;
        const item = rollSingleItem(box, guaranteeRPlus, pityNow >= PITY_LIMIT);
        state.pity[box.id] = item.rarity === 'SSR' ? 0 : pityNow;
        const safeRarity = RARITY_LABELS[item.rarity] ? item.rarity : 'N';
        const prevCount = state.inventory[item.id] || 0;

        state.rarityCounts[safeRarity] = (state.rarityCounts[safeRarity] || 0) + 1;
        state.inventory[item.id] = prevCount + 1;
        if (!state.everObtained) state.everObtained = {};
        state.everObtained[item.id] = 1;

        results.push({
          ...item,
          isNew: prevCount === 0
        });

        state.history.unshift({
          itemId: item.id,
          name: item.name || '신비한 성물',
          rarity: safeRarity,
          icon: item.icon || '✦',
          boxName: box.name,
          time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
        });
      }

      if (state.history.length > 40) {
        state.history = state.history.slice(0, 40);
      }

      playSfx('pull');
      saveState();
      renderAll();
      showRevealModal(box, results);
      setTimeout(checkStarTitles, 700);
    }

    function pullAgainFromReveal() {
      if (flippingFlags.some(Boolean)) {
        showToast('카드 연출이 진행 중입니다! 잠시만 기다려주세요 ✦');
        return;
      }
      pullGacha(lastPullCount, lastPullBoxId);
    }

    function handleFlipOrAgain() {
      const total = currentRevealResults.length;
      const flippedCount = revealedFlags.filter(Boolean).length;
      if (flippedCount >= total) {
        pullAgainFromReveal();
      } else {
        flipAllRevealCards();
      }
    }

    let currentRevealResults = [];
    let revealedFlags = [];
    let flippingFlags = [];
    let flipAllTimerIds = [];

    function triggerScreenFlash(type = 'ssr') {
      const flash = document.createElement('div');
      flash.className = 'screen-flash-overlay';
      if (type === 'upgrade') {
        flash.style.background = 'radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(255,215,110,0.85) 45%, rgba(244,167,214,0.65) 100%)';
      } else {
        flash.style.background = 'radial-gradient(circle, rgba(255,250,220,0.9) 0%, rgba(255,210,120,0.55) 55%, transparent 100%)';
      }
      document.body.appendChild(flash);
      setTimeout(() => flash.remove(), 680);
    }

    function applyMiracleUpgrade(index) {
      const oldItem = currentRevealResults[index];
      const box = GACHA_BOXES[oldItem.boxId] || GACHA_BOXES[state.selectedBoxId] || GACHA_BOXES[0];
      const ssrPool = box.items.filter(it => it.rarity === 'SSR');
      if (ssrPool.length === 0) return null;

      const picked = ssrPool[Math.floor(Math.random() * ssrPool.length)];
      const upgradedMaster = ITEM_MASTER_MAP[picked.id] || picked;

      if ((state.inventory[oldItem.id] || 0) > 0) {
        state.inventory[oldItem.id] -= 1;
        if (state.inventory[oldItem.id] <= 0) {
          delete state.inventory[oldItem.id];
          if (state.equipped[oldItem.category] === oldItem.id) state.equipped[oldItem.category] = null;
        }
      }
      if ((state.rarityCounts.N || 0) > 0) {
        state.rarityCounts.N -= 1;
      }

      const prevSsrQty = state.inventory[upgradedMaster.id] || 0;
      state.inventory[upgradedMaster.id] = prevSsrQty + 1;
      state.rarityCounts.SSR = (state.rarityCounts.SSR || 0) + 1;

      const histIdx = state.history.findIndex(h => h.itemId === oldItem.id);
      if (histIdx !== -1) {
        state.history[histIdx] = {
          itemId: upgradedMaster.id,
          name: `⚡[승격] ${upgradedMaster.name}`,
          rarity: 'SSR',
          icon: upgradedMaster.icon || '🌟',
          boxName: box.name,
          time: state.history[histIdx].time
        };
      }

      const upgradedEntry = {
        ...upgradedMaster,
        isNew: prevSsrQty === 0,
        isUpgraded: true
      };
      currentRevealResults[index] = upgradedEntry;

      saveState();
      renderAll();
      return upgradedEntry;
    }

    function renderCardFrontContent(sceneEl, item, isSingle) {
      const frontEl = sceneEl.querySelector('.flip-card-front');
      if (!frontEl) return;

      const safeRarity = RARITY_LABELS[item.rarity] ? item.rarity : 'N';
      const rInfo = RARITY_LABELS[safeRarity];
      const catLabel = CATEGORY_LABELS[item.category] || '✦ 아이템';

      frontEl.className = `flip-card-face flip-card-front text-center rarity-${safeRarity}`;
      frontEl.innerHTML = `
        <div class="w-full flex items-center justify-between gap-1">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${rInfo.badge}">${safeRarity}</span>
          ${item.isUpgraded
            ? '<span class="px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#ffcf56] to-[#ff6eb4] text-white text-[9px] font-bold shadow-sm animate-bounce">⚡승격!</span>'
            : item.isNew
              ? '<span class="px-1.5 py-0.5 rounded-full bg-[#ff7eb6] text-white text-[9px] font-bold shadow-sm">NEW!</span>'
              : '<span class="text-[10px] text-[#8a90b5]">보유+1</span>'}
        </div>

        <div class="${isSingle ? 'text-5xl my-3' : 'text-3xl my-1.5'}">${item.icon || '✦'}</div>

        <div class="w-full">
          <div class="text-xs font-bold text-[#44476a] line-clamp-2 leading-snug">${item.name || '신비한 아이템'}</div>
          <div class="text-[10px] text-[#7a7fa3] mt-1">${catLabel}</div>
        </div>
      `;
    }

    function clearFlipAllTimers() {
      flipAllTimerIds.forEach(id => clearTimeout(id));
      flipAllTimerIds = [];
    }

    function updateRevealProgressUI() {
      const total = currentRevealResults.length;
      const flippedCount = revealedFlags.filter(Boolean).length;
      const progressBadge = document.getElementById('reveal-progress-badge');
      const flipAllBtn = document.getElementById('flip-all-btn');
      const guideText = document.getElementById('reveal-guide-text');
      const box = GACHA_BOXES[lastPullBoxId] || GACHA_BOXES[0];
      const repeatCost = box.cost * lastPullCount;

      if (progressBadge) {
        progressBadge.textContent = `${flippedCount} / ${total} 공개됨`;
      }
      if (flipAllBtn) {
        flipAllBtn.disabled = false;
        if (flippedCount >= total) {
          flipAllBtn.textContent = `🔄 한 번 더! (${lastPullCount}회 · ${repeatCost.toLocaleString()} G)`;
          flipAllBtn.className = 'pill-btn px-5 py-2.5 bg-gradient-to-r from-[#9fd3ff] to-[#b5b8ff] text-white font-bold text-xs sm:text-sm shadow-[0_4px_0_#8896db]';
        } else {
          flipAllBtn.textContent = '✨ 한 번에 모두 뒤집기';
          flipAllBtn.className = 'pill-btn px-5 py-2.5 bg-gradient-to-r from-[#ffe299] to-[#ffc278] text-[#69410e] font-bold text-xs sm:text-sm shadow-[0_4px_0_#dba558]';
        }
      }
      if (guideText) {
        guideText.textContent = flippedCount >= total
          ? '모든 카드가 공개되었습니다! 카드를 누르면 상세 정보와 프롬프트를 복사할 수 있습니다.'
          : '뒷면 카드를 클릭해 뒤집어보세요! 등급에 따라 특별한 테두리 빛무리가 감돕니다.';
      }
    }

    function spawnCardBurstParticles(sceneEl, rarity) {
      const symbols = rarity === 'SSR'
        ? ['✦', '🌟', '❄️', '✨', '💫', '✦']
        : ['✦', '❄️', '✨', '✧'];
      const colors = rarity === 'SSR'
        ? ['#f5b841', '#f48fb1', '#7cc4fa', '#b39ddb']
        : ['#c48be8', '#7cc4fa', '#f4a7d6'];

      symbols.forEach((sym, i) => {
        const span = document.createElement('span');
        span.className = 'burst-sparkle';
        span.textContent = sym;
        span.style.left = '50%';
        span.style.top = '50%';
        span.style.fontSize = rarity === 'SSR' ? '18px' : '15px';
        span.style.color = colors[i % colors.length];

        const angle = (Math.PI * 2 * i) / symbols.length + (Math.random() * 0.4 - 0.2);
        const dist = (rarity === 'SSR' ? 68 : 50) + Math.random() * 24;
        span.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
        span.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);

        sceneEl.appendChild(span);
        setTimeout(() => span.remove(), 800);
      });
    }

    function flipRevealCard(index) {
      if (index < 0 || index >= currentRevealResults.length) return;
      const item = currentRevealResults[index];
      const sceneEl = document.getElementById(`flip-scene-${index}`);
      if (!sceneEl) return;

      if (revealedFlags[index]) {
        openItemDetailModal(item.id, false);
        return;
      }

      if (flippingFlags[index]) return;
      flippingFlags[index] = true;

      const safeRarity = RARITY_LABELS[item.rarity] ? item.rarity : 'N';
      const isSingle = currentRevealResults.length === 1;

      if (safeRarity === 'SSR') {
        playSfx('tension');
        sceneEl.classList.add('card-tension-SSR');
        setTimeout(() => {
          sceneEl.classList.remove('card-tension-SSR');
          revealedFlags[index] = true;
          flippingFlags[index] = false;
          sceneEl.classList.add('is-flipped');
          triggerScreenFlash('ssr');
          playSfx('ssr');
          spawnCardBurstParticles(sceneEl, 'SSR');
          updateRevealProgressUI();
        }, 650);
        return;
      }

      // 극한의 확률(0.3%)로 N 등급이 SSR로 역전 승격
      const isMiracleUpgrade = (safeRarity === 'N' && Math.random() < 0.003);
      if (isMiracleUpgrade) {
        sceneEl.classList.add('is-flipped');
        playSfx('flip');

        setTimeout(() => {
          sceneEl.classList.add('card-upgrade-shake');
          playSfx('tension');
        }, 320);

        setTimeout(() => {
          const upgraded = applyMiracleUpgrade(index);
          sceneEl.classList.remove('card-upgrade-shake');
          if (upgraded) {
            renderCardFrontContent(sceneEl, upgraded, isSingle);
          }
          revealedFlags[index] = true;
          flippingFlags[index] = false;
          triggerScreenFlash('upgrade');
          playSfx('upgrade');
          spawnCardBurstParticles(sceneEl, 'SSR');
          showToast('⚡ 극한의 확률 돌파! N 카드가 SSR로 역전 승격했습니다!! ⚡');
          updateRevealProgressUI();
        }, 1050);
        return;
      }

      revealedFlags[index] = true;
      flippingFlags[index] = false;
      sceneEl.classList.add('is-flipped');
      playSfx('flip');
      updateRevealProgressUI();
    }

    function flipAllRevealCards() {
      clearFlipAllTimers();
      let delay = 0;
      currentRevealResults.forEach((_, idx) => {
        if (!revealedFlags[idx] && !flippingFlags[idx]) {
          const tid = setTimeout(() => {
            flipRevealCard(idx);
          }, delay);
          flipAllTimerIds.push(tid);
          delay += 120;
        }
      });
    }

    function handleRevealConfirm() {
      const hasUnflipped = revealedFlags.some((flag, idx) => !flag && !flippingFlags[idx]);
      if (hasUnflipped) {
        flipAllRevealCards();
        showToast('남은 카드를 모두 공개합니다!');
        return;
      }
      if (flippingFlags.some(Boolean)) {
        showToast('카드 연출이 진행 중입니다! 잠시만 기다려주세요 ✦');
        return;
      }
      closeRevealModal();
    }

    function showRevealModal(box, results) {
      clearFlipAllTimers();
      currentRevealResults = results;
      revealedFlags = new Array(results.length).fill(false);
      flippingFlags = new Array(results.length).fill(false);

      const modal = document.getElementById('reveal-modal');
      const titleEl = document.getElementById('reveal-title');
      const gridEl = document.getElementById('reveal-cards-grid');

      titleEl.textContent = `✦ ${box.name} ${results.length}회 개봉 결과 ✦`;
      gridEl.innerHTML = '';

      if (results.length === 1) {
        gridEl.className = 'flex items-center justify-center overflow-y-auto p-3 flex-1';
      } else {
        gridEl.className = 'grid grid-cols-2 sm:grid-cols-5 gap-3 overflow-y-auto p-2 flex-1';
      }

      results.forEach((item, idx) => {
        const safeRarity = RARITY_LABELS[item.rarity] ? item.rarity : 'N';
        const rInfo = RARITY_LABELS[safeRarity];
        const catLabel = CATEGORY_LABELS[item.category] || '✦ 아이템';

        const scene = document.createElement('div');
        scene.id = `flip-scene-${idx}`;
        scene.className = results.length === 1
          ? 'flip-card-scene is-single w-52 sm:w-60 relative'
          : 'flip-card-scene w-full relative';
        scene.style.animationDelay = `${idx * 55}ms`;
        scene.onclick = () => flipRevealCard(idx);
        scene.setAttribute('role', 'button'); scene.tabIndex = 0;
        scene.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipRevealCard(idx); } };

        scene.innerHTML = `
          <div class="flip-card-inner">
            <div class="flip-card-face flip-card-back back-aura-${safeRarity}">
              <div class="w-full flex items-center justify-between text-[10px] font-bold text-[#8a94c9] px-1">
                <span>✦</span>
                <span>SHASHA</span>
                <span>✦</span>
              </div>

              <div class="flex flex-col items-center justify-center my-auto">
                <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/85 border-2 border-[#c7d3ff] shadow-inner flex items-center justify-center text-2xl sm:text-3xl font-bold text-[#7583cf]">
                  ?
                </div>
                <div class="text-[11px] text-[#9b8bc7] mt-1.5 tracking-widest">❄️ ✦ ❄️</div>
              </div>

              <div class="px-2.5 py-0.5 rounded-full bg-white/85 border border-[#d6dfff] text-[10px] font-bold text-[#6673ba]">
                CLICK TO FLIP
              </div>
            </div>

            <div class="flip-card-face flip-card-front text-center rarity-${safeRarity}">
              <div class="w-full flex items-center justify-between gap-1">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${rInfo.badge}">${safeRarity}</span>
                ${item.isNew
                  ? '<span class="px-1.5 py-0.5 rounded-full bg-[#ff7eb6] text-white text-[9px] font-bold shadow-sm">NEW!</span>'
                  : '<span class="text-[10px] text-[#8a90b5]">보유+1</span>'}
              </div>

              <div class="${results.length === 1 ? 'text-5xl my-3' : 'text-3xl my-1.5'}">${item.icon || '✦'}</div>

              <div class="w-full">
                <div class="text-xs font-bold text-[#44476a] line-clamp-2 leading-snug">${item.name || '신비한 아이템'}</div>
                <div class="text-[10px] text-[#7a7fa3] mt-1">${catLabel}</div>
              </div>
            </div>
          </div>
        `;
        gridEl.appendChild(scene);
      });

      updateRevealProgressUI();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeRevealModal() {
      clearFlipAllTimers();
      const modal = document.getElementById('reveal-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // -----------------------------------------------------------
    // 8. 아이템 상세 모달 (미리보기 비공개 vs 획득/관리자 프롬프트 복사)
    // -----------------------------------------------------------
    function openItemDetailModal(itemId, isPreviewMode = false) {
      const item = ITEM_MASTER_MAP[itemId];
      if (!item) return;

      currentDetailItemId = itemId;
      if (itemId === GIFT_TITLE_ID && (state.inventory[itemId] || 0) > 0) { playKiss(); burstHearts(); }
      else playSfx('click');

      const ownedQty = state.inventory[itemId] || 0;
      const everGot = !!(state.everObtained && state.everObtained[itemId]);
      const isMysteryLocked = !isAdminMode && item.isMystery && ownedQty === 0 && !everGot;

      const safeRarity = RARITY_LABELS[item.rarity] ? item.rarity : 'N';
      const rInfo = RARITY_LABELS[safeRarity];

      const badgeEl = document.getElementById('detail-rarity-badge');
      badgeEl.textContent = safeRarity;
      badgeEl.className = `px-3 py-0.5 rounded-full text-xs font-bold ${rInfo.badge}`;

      document.getElementById('detail-category-badge').textContent = CATEGORY_LABELS[item.category] || '✦ 아이템';
      document.getElementById('detail-icon').textContent = isMysteryLocked ? '❓' : (item.icon || '✦');
      document.getElementById('detail-name').textContent = isMysteryLocked ? '??? (봉인된 미스터리 품목)' : (item.name || '신비한 성물');
      document.getElementById('detail-box-source').textContent = `출처: ${item.boxName || '샤샤의 비밀상점'}`;
      document.getElementById('detail-desc').textContent = isMysteryLocked
        ? '아직 획득하지 않은 미스터리 상자의 시크릿 아이템입니다. 상자에서 뽑으면 정체가 공개됩니다!'
        : (item.description || '은하수와 눈꽃의 기운이 깃든 특별한 아이템입니다.');

      const makerEl = document.getElementById('detail-maker');
      const effWrap = document.getElementById('detail-effect-wrap');
      const showFx = !isMysteryLocked;
      if (makerEl) { makerEl.textContent = showFx && item.maker ? `제작자: ${item.maker}` : ''; makerEl.classList.toggle('hidden', !(showFx && item.maker)); }
      if (effWrap) { document.getElementById('detail-effect').textContent = showFx && item.effect ? item.effect : ''; effWrap.classList.toggle('hidden', !(showFx && item.effect)); }

      document.getElementById('detail-desc-wrap')?.classList.toggle('fx-small', item.category === 'consumable');
      const promptSec = document.getElementById('detail-prompt-section');
      const lockedNotice = document.getElementById('detail-locked-prompt-notice');
      const copyBadge = document.getElementById('copy-status-badge');
      copyBadge.classList.add('hidden');

      if (item.category === 'title' || item.category === 'consumable') {
        promptSec.classList.add('hidden');
        lockedNotice.classList.add('hidden');
      } else if (!isAdminMode && ownedQty === 0 && !everGot) {
        promptSec.classList.add('hidden');
        lockedNotice.classList.remove('hidden');
      } else {
        lockedNotice.classList.add('hidden');
        promptSec.classList.remove('hidden');
        document.getElementById('detail-prompt-label').textContent =
          item.category === 'outfit' ? '👗 의상 전용 프롬프트' : '🦊 꼬리 · 날개 전용 프롬프트';
        document.getElementById('detail-prompt-text').value = item.prompt || '';
      }

      const ownedActions = document.getElementById('detail-owned-actions');
      if (ownedQty > 0) {
        ownedActions.classList.remove('hidden');
        document.getElementById('detail-owned-qty').textContent = ownedQty;

        const isConsumable = item.category === 'consumable';
        const isEquipped = state.equipped[item.category] === itemId;
        const equipBtn = document.getElementById('detail-equip-btn');
        equipBtn.textContent = isConsumable ? '✨ 사용하기' : (isEquipped ? '✔ 장착 해제하기' : '✨ 장착하기');
        equipBtn.onclick = isConsumable ? useConsumableFromDetail : toggleEquipFromDetail;

        const sellBtn = document.getElementById('detail-sell-btn');
        if (isSp(item.rarity) || item.uniqueOnce || rInfo.sellPrice <= 0) {
          sellBtn.textContent = '🔒 판매 불가 (한정판)';
          sellBtn.disabled = true;
          sellBtn.className = 'pill-btn py-2.5 px-3 bg-[#f3f4fa] border border-[#d6daed] text-[#8a90b5] font-bold text-xs opacity-75 cursor-not-allowed';
        } else {
          sellBtn.disabled = false;
          sellBtn.textContent = `💰 1개 판매 (+${rInfo.sellPrice.toLocaleString()} G)`;
          sellBtn.className = 'pill-btn min-w-0 w-full whitespace-normal break-keep text-center leading-snug py-2.5 px-1.5 sm:px-3 bg-[#fff3e6] border border-[#f5c796] text-[#bd6919] font-bold text-[10px] sm:text-xs';
        }
      } else {
        ownedActions.classList.add('hidden');
      }

      const modal = document.getElementById('detail-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeDetailModal() {
      const modal = document.getElementById('detail-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      currentDetailItemId = null;
    }

    async function copyItemPrompt() {
      const ta = document.getElementById('detail-prompt-text');
      if (!ta || !ta.value) return;
      const ok = await copyText(ta.value);
      if (ok) {
        document.getElementById('copy-status-badge').classList.remove('hidden');
        playSfx('click');
        showToast('전용 프롬프트가 클립보드에 복사되었습니다!');
      } else { ta.select(); showToast('복사에 실패했어요. 선택된 텍스트를 직접 복사해주세요.'); }
    }

    function useConsumableFromDetail() {
      if (!currentDetailItemId) return;
      const item = ITEM_MASTER_MAP[currentDetailItemId];
      if (!item || item.category !== 'consumable' || (state.inventory[currentDetailItemId] || 0) <= 0) return;
      const consume = () => {
        state.inventory[item.id] -= 1;
        if (state.inventory[item.id] <= 0) delete state.inventory[item.id];
      };
      if (item.farmBuff) {
        if (!canDrinkFarmPotion(item.farmBuff)) return;
        consume();
        activateFarmBuff(item.farmBuff);
        saveState(); renderAll(); setTimeout(checkStarTitles, 0);
        closeDetailModal();
      } else if (item.id === 'mys_ssr_coco_seed') {
        consume();
        state.luck = Number((Number(state.luck || 0) + 0.05).toFixed(2));
        saveState(); renderAll(); setTimeout(checkStarTitles, 0);
        showToast(`🌻 코코의 축복! 행운이 +0.05 상승했어요. (현재 +${state.luck.toFixed(2)})`);
        closeDetailModal();
      } else if (item.id === 'ticket_sss_pet') {
        consume();
        const pet = rollSssPet();
        if (!Array.isArray(state.sssPetLog)) state.sssPetLog = [];
        state.sssPetLog.unshift(pet);
        state.sssPetLog = state.sssPetLog.slice(0, 10);
        playSfx('upgrade');
        saveState(); renderAll();
        closeDetailModal();
        showSssPetResult(state.sssPetLog[0]);
      } else if (item.id === 'ticket_nickname') {
        closeDetailModal();
        editNickname().then(changed => {
          if (!changed || (state.inventory[item.id] || 0) <= 0) return;
          consume(); saveState(); renderAll();
        });
      } else if (isPetFood(item)) {
        if (feedPetWithFood(item)) {
          saveState(); renderAll(); setTimeout(checkStarTitles, 0);
          closeDetailModal();
        }
      } else if (item.maker || item.effect) {
        showToast('🍽️ 운영진에게 이 가방 화면을 보여주면 사용할 수 있어요! (자동 소모되지 않아요)');
      } else if (item.id.startsWith('ticket_')) {
        showToast('🎫 이용권은 자동 소모되지 않아요. 운영진에게 이 가방 화면을 보여주세요!');
      } else {
        showToast('염색약을 염색 보관함에 보관했어요. 실제 색상 적용 기능은 준비 중입니다.');
      }
    }

    function toggleEquipFromDetail() {
      if (!currentDetailItemId) return;
      toggleEquipItem(currentDetailItemId);
      openItemDetailModal(currentDetailItemId, false);
    }

    async function sellFromDetail() {
      if (!currentDetailItemId) return;
      const itemId = currentDetailItemId;
      await sellSingleItem(itemId);
      if ((state.inventory[itemId] || 0) > 0) {
        openItemDetailModal(itemId, false);
      } else {
        closeDetailModal();
      }
    }

    // -----------------------------------------------------------
    // 9. 장착 / 해제 & 개별 판매 / 중복 일괄 판매
    // -----------------------------------------------------------
    function toggleEquipItem(itemId) {
      const item = ITEM_MASTER_MAP[itemId];
      if (!item || (state.inventory[itemId] || 0) <= 0) return;

      playSfx('click');
      if (state.equipped[item.category] === itemId) {
        state.equipped[item.category] = null;
        showToast(`[${item.name}] 착용을 해제했습니다.`);
      } else {
        state.equipped[item.category] = itemId;
        showToast(`[${item.name}] 착용 완료!`);
      }
      saveState();
      renderAll();
    }

    function unequipCategory(category) {
      if (!state.equipped[category]) return;
      playSfx('click');
      state.equipped[category] = null;
      saveState();
      renderAll();
      showToast('착용을 해제했습니다.');
    }

    function checkAndAwardMillionRefundTitle() {
      if (state.totalSold < 1000000 || state.refundMillionTitleAwarded) return false;
      state.refundMillionTitleAwarded = true;
      state.inventory[REFUND_MILLION_TITLE_ID] = 1;
      state.equipped.title = REFUND_MILLION_TITLE_ID;
      return true;
    }

    // ── 아이템 잠금: 잠근 아이템은 개별·일괄 판매에서 빠져요
    function isLocked(id) { return (state.locked || []).includes(id); }
    function toggleLock(id) {
      playSfx('click');
      state.locked = isLocked(id) ? state.locked.filter(x => x !== id) : [...(state.locked || []), id];
      saveState();
      renderAll();
      showToast(isLocked(id) ? '⭐ 잠금 완료! 판매되지 않아요.' : '잠금을 해제했어요.');
    }

    // ── 업적 칭호 획득 팝업 (상자에서 뽑은 칭호는 개봉 화면에 이미 나와요)
    let _titlePopupOpen = false;
    function checkNewTitles() {
      const ownedTitles = () => Object.keys(state.inventory).filter(id => {
        const it = ITEM_MASTER_MAP[id];
        return it && it.category === 'title' && isSp(it.rarity) && id !== VVIP_TITLE_ID; // VVIP는 전용 팝업
      });
      if (!state.seenTitles) state.seenTitles = ownedTitles(); // 업데이트 전에 받은 칭호는 건너뜀

      const total = (state.farm && state.farm.totalStars) || 0;
      const earned = STARSUM_TITLES.filter(t => total >= t.at && !state.inventory[t.id]);
      earned.forEach(t => { state.inventory[t.id] = 1; });
      if (earned.length) { saveState(); renderAll(); }

      if (_titlePopupOpen) return;
      const fresh = ownedTitles().filter(id => !state.seenTitles.includes(id));
      if (!fresh.length) return;
      state.seenTitles.push(...fresh);
      saveState();
      _titlePopupOpen = true;
      const pick = fresh[fresh.length - 1];
      const names = fresh.map(id => `${ITEM_MASTER_MAP[id].icon || '🏅'} ${ITEM_MASTER_MAP[id].name}`).join('\n');
      playSfx('upgrade');
      openAppDialog({
        icon: '🏆', title: '새 칭호를 획득했어요!',
        message: fresh.length > 1 ? `${names}\n\n'바로 장착'을 누르면 [${ITEM_MASTER_MAP[pick].name}]을(를) 장착해요.` : names,
        okText: '바로 장착', cancelText: '닫기'
      }).then(ok => {
        _titlePopupOpen = false;
        if (ok) { state.equipped.title = pick; saveState(); }
        renderAll(); // 팝업이 떠 있는 동안 받은 칭호가 있으면 이어서 표시
      });
    }

    async function sellSingleItem(itemId) {
      if (isLocked(itemId)) { showToast('⭐ 잠긴 아이템이에요. 잠금을 풀면 팔 수 있어요.'); return; }
      if (ITEM_MASTER_MAP[itemId]?.uniqueOnce) { showToast('한정 아이템은 판매할 수 없어요!'); return; }
      if (isSp(ITEM_MASTER_MAP[itemId]?.rarity)) {
        showToast('업적 및 비밀 발견 한정 칭호는 판매할 수 없습니다!');
        return;
      }
      const item = ITEM_MASTER_MAP[itemId];
      const qty = state.inventory[itemId] || 0;
      if (!item || qty <= 0) return;

      const safeRarity = RARITY_LABELS[item.rarity] ? item.rarity : 'N';
      const refund = RARITY_LABELS[safeRarity].sellPrice;
      const ok = await openAppDialog({ icon: '💰', title: '아이템을 판매할까요?', message: `아이템: ${item.name}\n판매 금액: ${refund.toLocaleString()} G`, okText: '판매하기' });
      if (!ok || (state.inventory[itemId] || 0) <= 0) return;

      state.inventory[itemId] = (state.inventory[itemId] || 0) - 1;
      if (state.inventory[itemId] <= 0) {
        delete state.inventory[itemId];
        if (state.equipped[item.category] === itemId) {
          state.equipped[item.category] = null;
        }
      }

      const actualRefund = refund;
      state.gold += actualRefund;
      state.totalSold += actualRefund;
      const earnedRefundTitle = checkAndAwardMillionRefundTitle();

      playSfx('coin');
      saveState();
      renderAll();
      if (earnedRefundTitle) showToast('🏆 누적 환급금 1,000,000 G 달성! [백만 별빛의 귀환] 비밀 칭호를 획득했어요!');
      else showToast(`[${item.name}] 판매 완료 (+${actualRefund.toLocaleString()} G)`);
    }

    function sellAllDuplicates() {

      let soldCount = 0;
      let totalRefund = 0;

      Object.keys(state.inventory).forEach(itemId => {
        if (isSp(ITEM_MASTER_MAP[itemId]?.rarity) || isLocked(itemId)) return;
        if (ITEM_MASTER_MAP[itemId]?.farmBuff) return; // 별빛 영양제·수확 요정의 비약은 제외
        if (isPetFood(ITEM_MASTER_MAP[itemId])) return;  // 펫에게 먹일 음식도 제외
        if (isDyeItem(ITEM_MASTER_MAP[itemId])) return;  // 염색약도 제외
        const qty = state.inventory[itemId] || 0;
        const item = ITEM_MASTER_MAP[itemId];
        if (item && qty > 1) {
          const dupCount = qty - 1;
          const safeRarity = RARITY_LABELS[item.rarity] ? item.rarity : 'N';
          const price = RARITY_LABELS[safeRarity].sellPrice;

          state.inventory[itemId] = 1;
          soldCount += dupCount;
          totalRefund += dupCount * price;
        }
      });

      if (soldCount === 0) {
        showToast('판매할 중복 아이템이 없습니다.');
        return;
      }

      const actualRefund = totalRefund;
      state.gold += actualRefund;
      state.totalSold += actualRefund;
      const earnedRefundTitle = checkAndAwardMillionRefundTitle();

      playSfx('coin');
      saveState();
      renderAll();
      if (earnedRefundTitle) showToast('🏆 누적 환급금 1,000,000 G 달성! [백만 별빛의 귀환] 비밀 칭호를 획득했어요!');
      else showToast(`중복 아이템 ${soldCount}개 일괄 판매 완료! (+${actualRefund.toLocaleString()} G)`);
    }

    // 음식 일괄 판매: keep = 종류별로 남길 개수 (1 또는 0)
    function getFoodSale(keep) {
      const list = [];
      let count = 0, total = 0;
      Object.entries(state.inventory).forEach(([id, qty]) => {
        const item = ITEM_MASTER_MAP[id];
        if (!isPetFood(item) || isDyeItem(item) || isSp(item.rarity) || item.uniqueOnce || isLocked(id) || qty <= keep) return;
        const price = RARITY_LABELS[RARITY_LABELS[item.rarity] ? item.rarity : 'N'].sellPrice;
        list.push(id);
        count += qty - keep;
        total += (qty - keep) * price;
      });
      return { list, count, total };
    }

    async function sellAllFood() {
      const all = getFoodSale(0), dup = getFoodSale(1);
      if (!all.count) { showToast('판매할 음식이 없습니다.'); return; }

      const line = (label, s) => `${label}: ${s.count}개 → ${s.total.toLocaleString()} G`;
      const choice = await openAppDialog({
        icon: '🍱', title: '음식을 일괄 판매할까요?',
        message: [dup.count ? line('1개씩 남기고 판매', dup) : '', line('전부 판매', all), '판매한 음식은 되돌릴 수 없어요.'].filter(Boolean).join('\n'),
        okText: dup.count ? '1개씩 남기기' : '전부 판매',
        altText: dup.count ? '남김없이 전부 판매' : ''
      });
      if (!choice) return;

      const keep = (choice === 'alt' || !dup.count) ? 0 : 1;
      const sale = getFoodSale(keep);
      if (!sale.count) return;
      sale.list.forEach(id => {
        if (keep) state.inventory[id] = keep;
        else delete state.inventory[id];
      });
      state.gold += sale.total;
      state.totalSold += sale.total;
      const earnedRefundTitle = checkAndAwardMillionRefundTitle();

      playSfx('coin');
      saveState();
      renderAll();
      if (earnedRefundTitle) showToast('🏆 누적 환급금 1,000,000 G 달성! [백만 별빛의 귀환] 비밀 칭호를 획득했어요!');
      else showToast(`음식 ${sale.count}개 일괄 판매 완료! (+${sale.total.toLocaleString()} G)`);
    }

    // -----------------------------------------------------------
    // 10. 내 가방 (인벤토리) 팝업 모달
    // -----------------------------------------------------------
    function toggleBagPanel(forceCollapse) {
      const p = document.getElementById('bag-top-panel'), a = document.getElementById('bag-panel-arrow');
      if (!p) return;
      const collapse = typeof forceCollapse === 'boolean' ? forceCollapse : !p.classList.contains('hidden');
      p.classList.toggle('hidden', collapse);
      if (a) a.textContent = collapse ? '▾ 펼치기' : '▴ 접기';
    }

    function openBagModal() {
      toggleBagPanel(true);
      playSfx('click');
      renderBagModal();
      const modal = document.getElementById('bag-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeBagModal() {
      const modal = document.getElementById('bag-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function setBagFilter(filter) {
      playSfx('click');
      currentBagFilter = filter;
      renderBagModal();
    }

    function setBagSearch(v) { bagSearchQuery = String(v || ''); renderBagModal(); }
    function toggleBagRarity(r) {
      playSfx('click');
      if (r === 'all') bagRarityFilter.clear();
      else if (bagRarityFilter.has(r)) bagRarityFilter.delete(r);
      else bagRarityFilter.add(r);
      renderBagModal();
    }
    // 가방 등급 필터 키: N / R / SR / SSR / SP(특수: VVIP·STAR·FARM)
    function bagRarityKey(item) { return isSp(item.rarity) ? 'SP' : (RARITY_LABELS[item.rarity] ? item.rarity : 'N'); }
    const bagNorm = s => String(s || '').normalize('NFC').toLowerCase().replace(/\s+/g, '');

    function renderBagModal() {
      const outfitItem = state.equipped.outfit ? ITEM_MASTER_MAP[state.equipped.outfit] : null;
      const wingtailItem = state.equipped.wingtail ? ITEM_MASTER_MAP[state.equipped.wingtail] : null;
      const titleItem = state.equipped.title ? ITEM_MASTER_MAP[state.equipped.title] : null;

      document.getElementById('slot-outfit-name').textContent = outfitItem ? `${outfitItem.icon} ${outfitItem.name}` : '미착용';
      document.getElementById('slot-wingtail-name').textContent = wingtailItem ? `${wingtailItem.icon} ${wingtailItem.name}` : '미착용';

      const slotTitleCard = document.getElementById('slot-title-card');
      const slotTitleName = document.getElementById('slot-title-name');
      if (titleItem) {
        const tRarity = RARITY_LABELS[titleItem.rarity] ? titleItem.rarity : 'N';
        slotTitleName.textContent = `${titleItem.icon || '🏷️'} [${titleItem.name}]`;
        slotTitleName.classList.toggle('vvip-fancy-text', isSp(titleItem.rarity));
        if (slotTitleCard) {
          slotTitleCard.className = `rounded-2xl p-3 flex items-center justify-between gap-2 transition-all title-badge-${tRarity}`;
        }
      } else {
        slotTitleName.textContent = '미착용';
        slotTitleName.classList.remove('vvip-fancy-text');
        if (slotTitleCard) {
          slotTitleCard.className = 'bg-white/90 rounded-2xl p-3 border border-[#dbe3ff] flex items-center justify-between gap-2 transition-all';
        }
      }

      ['all', 'outfit', 'wingtail', 'title', 'consumable'].forEach(f => {
        const btn = document.getElementById(`bag-filter-${f}`);
        if (!btn) return;
        btn.className = f === currentBagFilter
          ? 'pill-btn px-3.5 py-2 sm:py-1.5 bg-gradient-to-r from-[#8cc8ff] to-[#b5b8ff] text-white font-bold'
          : 'pill-btn px-3.5 py-2 sm:py-1.5 bg-[#f2f4ff] text-[#5e679c] font-bold';
      });

      ['all', 'N', 'R', 'SR', 'SSR', 'SP'].forEach(r => {
        const btn = document.getElementById(`bag-rarity-${r}`);
        if (!btn) return;
        const on = r === 'all' ? bagRarityFilter.size === 0 : bagRarityFilter.has(r);
        btn.className = on
          ? 'pill-btn px-3 py-1.5 bg-gradient-to-r from-[#f4a7d6] to-[#b5b8ff] text-white font-bold shrink-0'
          : 'pill-btn px-3 py-1.5 bg-[#f2f4ff] text-[#5e679c] font-bold shrink-0';
      });

      const grid = document.getElementById('bag-items-grid');
      grid.innerHTML = '';

      const ownedIds = Object.keys(state.inventory).filter(id => (state.inventory[id] || 0) > 0 && ITEM_MASTER_MAP[id]);
      const searchQ = bagNorm(bagSearchQuery);
      const hasFilter = !!searchQ || bagRarityFilter.size > 0 || currentBagFilter !== 'all';
      const filtered = ownedIds.filter(id => {
        const it = ITEM_MASTER_MAP[id];
        if (currentBagFilter !== 'all' && it.category !== currentBagFilter) return false;
        if (bagRarityFilter.size > 0 && !bagRarityFilter.has(bagRarityKey(it))) return false;
        if (searchQ && !bagNorm(it.name).includes(searchQ)) return false;
        return true;
      });

      const rarityOrder = { VVIP: -1, STAR: -1, HIDE: -1, FARM: -1, SSR: 0, SR: 1, R: 2, N: 3 };
      filtered.sort((a, b) => {
        const ra = rarityOrder[ITEM_MASTER_MAP[a].rarity] ?? 9;
        const rb = rarityOrder[ITEM_MASTER_MAP[b].rarity] ?? 9;
        return ra - rb;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full py-12 text-center text-xs sm:text-sm text-[#8a90b5]">
            ${hasFilter ? '조건에 맞는 아이템이 없어요. 검색어나 필터를 바꿔 보세요 🔍' : '보유 중인 아이템이 없습니다. 상자에서 새로운 아이템을 개봉해보세요! ✦'}
          </div>
        `;
        return;
      }

      filtered.forEach(id => {
        const item = ITEM_MASTER_MAP[id];
        const qty = state.inventory[id];
        const safeRarity = RARITY_LABELS[item.rarity] ? item.rarity : 'N';
        const rInfo = RARITY_LABELS[safeRarity];
        const isEquipped = state.equipped[item.category] === id;
        const isVvip = isSp(item.rarity);
        const isConsumableItem = item.category === 'consumable';

        const card = document.createElement('div');
        card.className = `inv-card p-3 rounded-2xl flex flex-col justify-between gap-2 min-w-0 h-full ${isVvip ? 'title-badge-' + item.rarity : `rarity-${safeRarity}`} ${isEquipped ? 'inv-equipped' : ''}`;
        card.dataset.r = safeRarity;

        card.innerHTML = `
          <div class="relative z-10 flex-1 min-w-0">
            <div class="flex items-center justify-between gap-1 mb-1.5">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${rInfo.badge}">${safeRarity}</span>
              <span class="px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-[#5a6399] border border-[#dce2ff]">x${qty}</span>
              ${isVvip ? '' : `<button type="button" onclick="toggleLock('${id}')" aria-label="잠금" aria-pressed="${isLocked(id)}" class="w-7 h-7 shrink-0 rounded-full bg-white/90 border border-[#dce2ff] text-[#d9982b] cursor-pointer">${isLocked(id) ? '★' : '☆'}</button>`}
            </div>

            <button type="button" onclick="openItemDetailModal('${id}', false)" class="w-full text-center py-1.5 cursor-pointer group">
              <div class="text-3xl mb-1 group-hover:scale-110 transition-transform">${item.icon || '✦'}</div>
              <div class="text-xs font-bold text-[#44476a] ${isVvip ? 'whitespace-normal break-keep leading-snug min-h-[40px]' : 'line-clamp-2 leading-snug min-h-[32px]'} flex items-center justify-center"><span class="${isVvip ? 'vvip-fancy-text' : ''}">${item.name}</span></div>
              <div class="text-[10px] text-[#7a7fa3] mt-0.5">${CATEGORY_LABELS[item.category] || ''}</div>
            </button>
          </div>

          <div class="relative z-10 flex flex-col gap-1.5 mt-2 pt-2 border-t border-black/5 text-xs">
            <button
              type="button"
              onclick="${isConsumableItem ? `openItemDetailModal('${id}', false)` : `toggleEquipItem('${id}')`}"
              class="w-full min-h-[36px] py-2 px-2 rounded-full font-bold cursor-pointer ${isEquipped ? 'eq-btn-on text-white' : 'bg-white/90 text-[#5a6399] border border-[#cfd8ff]'}"
            >
              ${isConsumableItem ? '사용하기' : (isEquipped ? '착용중' : '착용하기')}
            </button>
            ${isVvip || item.uniqueOnce || isLocked(id) ? '' : `
            <button
              type="button"
              onclick="sellSingleItem('${id}')"
              class="w-full min-h-[36px] py-2 px-2 rounded-full bg-[#fff3e3] text-[#b86414] border border-[#f5c793] font-bold cursor-pointer"
            >
              +${rInfo.sellPrice.toLocaleString()}G
            </button>`}
          </div>
        `;
        grid.appendChild(card);
      });
    }

    // -----------------------------------------------------------
    // 11. 결과지 텍스트 복사 & 고해상도 PNG 영수증 이미지 저장
    // -----------------------------------------------------------
    function isWingItem(item) {
      if (!item) return false;
      return item.name.includes('날개') || item.id.includes('wing') || item.id.includes('prism') || item.id.includes('crescent');
    }

    function getCategoryCollectionStats() {
      const stats = {
        outfit: { owned: 0, total: 0 },
        wing: { owned: 0, total: 0 },
        tail: { owned: 0, total: 0 },
        title: { owned: 0, total: 0 }
      };

      Object.values(ITEM_MASTER_MAP).forEach(item => {
        if (isSp(item.rarity)) return; // 한정 업적 칭호는 기본 도감 모수에서 제외
        const isOwned = (state.inventory[item.id] || 0) > 0;
        if (item.category === 'outfit') {
          stats.outfit.total++;
          if (isOwned) stats.outfit.owned++;
        } else if (item.category === 'title') {
          stats.title.total++;
          if (isOwned) stats.title.owned++;
        } else if (item.category === 'wingtail') {
          if (isWingItem(item)) {
            stats.wing.total++;
            if (isOwned) stats.wing.owned++;
          } else {
            stats.tail.total++;
            if (isOwned) stats.tail.owned++;
          }
        }
      });

      return stats;
    }

    function copyResultSummary() {
      const titleItem = state.equipped.title ? ITEM_MASTER_MAP[state.equipped.title] : null;
      const titleLine = titleItem ? `${titleItem.icon || '🏷️'} [${titleItem.name}]` : '[칭호 미장착]';
      const catStats = getCategoryCollectionStats();

      const text = [
        `[섀도우코어]`,
        `✦샤샤의 비밀상점✦`,
        `이용 내역 결과지`,
        `${titleLine}`,
        `${state.nickname}`,
        `총 충전 금액: ${state.totalCharged.toLocaleString()} G`,
        `총 사용한 금액: ${state.totalSpent.toLocaleString()} G`,
        `아이템 판매 환급: +${state.totalSold.toLocaleString()} G`,
        `현재 잔여 골드: ${state.gold.toLocaleString()} G`,
        `총 개봉 횟수: ${state.totalPulls}회 (SSR:${state.rarityCounts.SSR} / SR:${state.rarityCounts.SR} / R:${state.rarityCounts.R} / N:${state.rarityCounts.N})`,
        `도감 수집: 의상 ${catStats.outfit.owned}/${catStats.outfit.total} · 날개 ${catStats.wing.owned}/${catStats.wing.total} · 꼬리 ${catStats.tail.owned}/${catStats.tail.total} · 칭호 ${catStats.title.owned}/${catStats.title.total}`
      ].join('\n');

      copyText(text).then(ok => {
        playSfx('click');
        showToast(ok ? '결과지 요약 텍스트가 복사되었습니다!' : '복사에 실패했습니다.');
      });
    }

    function drawRoundedRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function downloadReceiptImage() {
      playSfx('click');

      const canvas = document.createElement('canvas');
      const width = 760;
      const height = 1090;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');

      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#eaf4ff');
      bgGrad.addColorStop(0.5, '#f5eeff');
      bgGrad.addColorStop(1, '#fff6fb');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(155, 176, 245, 0.35)';
      ctx.font = '24px "Galmuri11", sans-serif';
      ['✦', '❄️', '✧', '✦', '❄️'].forEach((sym, i) => {
        ctx.fillText(sym, 45 + i * 165, 42);
        ctx.fillText(sym, 65 + i * 160, height - 24);
      });

      const cardX = 48;
      const cardY = 64;
      const cardW = width - 96;
      const cardH = height - 128;

      ctx.fillStyle = '#ffffff';
      drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
      ctx.fill();

      ctx.lineWidth = 5;
      ctx.strokeStyle = '#eab4d8';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#b5769d';
      ctx.font = 'bold 17px "Galmuri11", sans-serif';
      ctx.fillText('[섀도우코어]', width / 2, cardY + 46);
      ctx.fillStyle = '#c75d99';
      ctx.font = 'bold 19px "Galmuri11", sans-serif';
      ctx.fillText('✦샤샤의 비밀상점✦', width / 2, cardY + 70);

      ctx.fillStyle = '#44476a';
      ctx.font = 'bold 28px "Galmuri11", sans-serif';
      ctx.fillText('이용 내역 결과지', width / 2, cardY + 110);

      const titleItem = state.equipped.title ? ITEM_MASTER_MAP[state.equipped.title] : null;
      const titleLine = titleItem ? `${titleItem.icon || '🏷️'} [${titleItem.name}]` : '[칭호 미장착]';

      drawRoundedRect(ctx, cardX + 76, cardY + 126, cardW - 152, 66, 22);
      if (titleItem) {
        const badgeGrad = ctx.createLinearGradient(cardX + 76, 0, cardX + cardW - 76, 0);
        if (titleItem.rarity === 'FARM') {
          badgeGrad.addColorStop(0, '#f0fdd4');
          badgeGrad.addColorStop(0.5, '#d9f99d');
          badgeGrad.addColorStop(1, '#bbf7d0');
          ctx.strokeStyle = '#6fcf8a';
        } else if (titleItem.rarity === 'HIDE') {
          badgeGrad.addColorStop(0, '#d9f7f1');
          badgeGrad.addColorStop(0.5, '#9fecdd');
          badgeGrad.addColorStop(1, '#6fdccf');
          ctx.strokeStyle = '#2dd4bf';
        } else if (isSp(titleItem.rarity)) {
          badgeGrad.addColorStop(0, '#fff29c');
          badgeGrad.addColorStop(0.35, '#ffcae8');
          badgeGrad.addColorStop(0.7, '#c7eeff');
          badgeGrad.addColorStop(1, '#ffe58f');
          ctx.strokeStyle = '#f5a623';
        } else if (titleItem.rarity === 'SSR') {
          badgeGrad.addColorStop(0, '#fff0b8');
          badgeGrad.addColorStop(0.5, '#ffd4ec');
          badgeGrad.addColorStop(1, '#d6eeff');
          ctx.strokeStyle = '#f2b450';
        } else if (titleItem.rarity === 'SR') {
          badgeGrad.addColorStop(0, '#f3dbff');
          badgeGrad.addColorStop(1, '#ffd9f0');
          ctx.strokeStyle = '#cc8ee6';
        } else if (titleItem.rarity === 'R') {
          badgeGrad.addColorStop(0, '#dcf0ff');
          badgeGrad.addColorStop(1, '#e6e9ff');
          ctx.strokeStyle = '#84befa';
        } else {
          badgeGrad.addColorStop(0, '#fff0f8');
          badgeGrad.addColorStop(1, '#f5f2ff');
          ctx.strokeStyle = '#f0b8dc';
        }
        ctx.fillStyle = badgeGrad;
      } else {
        ctx.fillStyle = '#f6f2ff';
        ctx.strokeStyle = '#d8c8f7';
      }
      ctx.fill();
      ctx.lineWidth = titleItem && isSp(titleItem.rarity) ? 3.5 : 2.5;
      ctx.stroke();

      ctx.fillStyle = titleItem
        ? (titleItem.rarity === 'FARM' ? '#1f5a2b' : titleItem.rarity === 'HIDE' ? '#0f5f59' : isSp(titleItem.rarity) ? '#4a2300' : titleItem.rarity === 'SSR' ? '#7a4408' : titleItem.rarity === 'SR' ? '#6b2b94' : titleItem.rarity === 'R' ? '#255d99' : '#b84f8b')
        : '#b5769d';
      ctx.font = titleItem && isSp(titleItem.rarity) ? 'bold 14px "Galmuri11", sans-serif' : 'bold 16px "Galmuri11", sans-serif';
      ctx.fillText(titleLine, width / 2, cardY + 153);

      ctx.fillStyle = '#44476a';
      ctx.font = 'bold 20px "Galmuri11", sans-serif';
      ctx.fillText(`${state.nickname}`, width / 2, cardY + 180);

      ctx.setLineDash([8, 8]);
      ctx.strokeStyle = '#e5cfe0';
      ctx.beginPath();
      ctx.moveTo(cardX + 36, cardY + 208);
      ctx.lineTo(cardX + cardW - 36, cardY + 208);
      ctx.stroke();
      ctx.setLineDash([]);

      const rows = [
        { label: '✦ 총 충전 금액', value: `${state.totalCharged.toLocaleString()} G`, color: '#5a69b5' },
        { label: '✦ 총 사용한 금액', value: `${state.totalSpent.toLocaleString()} G`, color: '#d95b96' },
        { label: '✦ 아이템 판매 환급', value: `+${state.totalSold.toLocaleString()} G`, color: '#3c9c78' },
        { label: '🪙 현재 잔여 골드', value: `${state.gold.toLocaleString()} G`, color: '#d98a2b' },
        { label: '✦ 총 개봉 횟수', value: `${state.totalPulls.toLocaleString()} 회`, color: '#44476a' }
      ];

      let curY = cardY + 246;
      rows.forEach(r => {
        ctx.textAlign = 'left';
        ctx.fillStyle = '#6f759c';
        ctx.font = '20px "Galmuri11", sans-serif';
        ctx.fillText(r.label, cardX + 46, curY);

        ctx.textAlign = 'right';
        ctx.fillStyle = r.color;
        ctx.font = 'bold 22px "Galmuri11", sans-serif';
        ctx.fillText(r.value, cardX + cardW - 46, curY);
        curY += 42;
      });

      ctx.setLineDash([8, 8]);
      ctx.strokeStyle = '#e5cfe0';
      ctx.beginPath();
      ctx.moveTo(cardX + 36, curY - 10);
      ctx.lineTo(cardX + cardW - 36, curY - 10);
      ctx.stroke();
      ctx.setLineDash([]);

      // 카테고리별 도감 수집 현황 4칸
      curY += 16;
      const catStats = getCategoryCollectionStats();
      const catBoxes = [
        { label: '의상', val: `${catStats.outfit.owned}/${catStats.outfit.total}`, bg: '#f7f8ff', border: '#dce2ff', text: '#5a69b5' },
        { label: '날개', val: `${catStats.wing.owned}/${catStats.wing.total}`, bg: '#f7f8ff', border: '#dce2ff', text: '#5a69b5' },
        { label: '꼬리', val: `${catStats.tail.owned}/${catStats.tail.total}`, bg: '#f7f8ff', border: '#dce2ff', text: '#5a69b5' },
        { label: '칭호', val: `${catStats.title.owned}/${catStats.title.total}`, bg: '#fff5fa', border: '#f5d0e6', text: '#c75d99' }
      ];
      const boxGap = 14;
      const boxW = (cardW - 92 - boxGap * 3) / 4;

      catBoxes.forEach((cb, idx) => {
        const bx = cardX + 46 + idx * (boxW + boxGap);
        drawRoundedRect(ctx, bx, curY, boxW, 68, 18);
        ctx.fillStyle = cb.bg;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = cb.border;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = cb.text;
        ctx.font = 'bold 16px "Galmuri11", sans-serif';
        ctx.fillText(cb.label, bx + boxW / 2, curY + 26);

        ctx.fillStyle = '#44476a';
        ctx.font = 'bold 20px "Galmuri11", sans-serif';
        ctx.fillText(cb.val, bx + boxW / 2, curY + 53);
      });

      // 등급별 획득 박스 4칸
      curY += 84;
      const rBoxes = [
        { label: 'SSR', val: state.rarityCounts.SSR, bg: '#fff7de', border: '#f2cf7e', text: '#b87a14' },
        { label: 'SR', val: state.rarityCounts.SR, bg: '#f6ebff', border: '#dcb5f5', text: '#8d4cb8' },
        { label: 'R', val: state.rarityCounts.R, bg: '#e8f3ff', border: '#a8d2fa', text: '#3c7ec2' },
        { label: 'N', val: state.rarityCounts.N, bg: '#f3f4fa', border: '#d5d9eb', text: '#6d7294' }
      ];

      rBoxes.forEach((rb, idx) => {
        const bx = cardX + 46 + idx * (boxW + boxGap);
        drawRoundedRect(ctx, bx, curY, boxW, 72, 18);
        ctx.fillStyle = rb.bg;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = rb.border;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = rb.text;
        ctx.font = 'bold 17px "Galmuri11", sans-serif';
        ctx.fillText(rb.label, bx + boxW / 2, curY + 27);

        ctx.fillStyle = '#44476a';
        ctx.font = 'bold 22px "Galmuri11", sans-serif';
        ctx.fillText(`${rb.val}`, bx + boxW / 2, curY + 56);
      });

      // 대표 보유 아이템 미리보기 (최고 등급 SSR > SR > R > N 순으로 정렬)
      curY += 104;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#6f759c';
      ctx.font = 'bold 18px "Galmuri11", sans-serif';
      const rarityOrder = { VVIP: -1, STAR: -1, HIDE: -1, FARM: -1, SSR: 0, SR: 1, R: 2, N: 3 };
      const ownedItems = Object.keys(state.inventory)
        .filter(id => (state.inventory[id] || 0) > 0 && ITEM_MASTER_MAP[id])
        .map(id => ITEM_MASTER_MAP[id])
        .sort((a, b) => (rarityOrder[a.rarity] ?? 9) - (rarityOrder[b.rarity] ?? 9));

      ctx.fillText(`✦ 주요 수집 아이템 (총 ${ownedItems.length}종 보유)`, cardX + 46, curY);
      curY += 18;

      const topItems = ownedItems.slice(0, 6);
      if (topItems.length === 0) {
        ctx.fillStyle = '#9aa0c2';
        ctx.font = '16px "Galmuri11", sans-serif';
        ctx.fillText('아직 획득한 아이템이 없습니다.', cardX + 46, curY + 34);
      } else {
        topItems.forEach((it, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const ix = cardX + 46 + col * ((cardW - 104) / 2 + 12);
          const iy = curY + row * 48;
          const iw = (cardW - 104) / 2;

          drawRoundedRect(ctx, ix, iy, iw, 40, 14);
          ctx.fillStyle = '#f8f9ff';
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#dce3ff';
          ctx.stroke();

          ctx.fillStyle = '#44476a';
          ctx.font = '15px "Galmuri11", sans-serif';
          const shortName = it.name.length > 13 ? it.name.slice(0, 13) + '…' : it.name;
          ctx.fillText(`${it.icon} [${it.rarity}] ${shortName}`, ix + 12, iy + 25);
        });
      }

      // 하단 2줄 줄바꿈 발급 정보
      ctx.textAlign = 'center';
      ctx.fillStyle = '#b5769d';
      ctx.font = 'bold 15px "Galmuri11", sans-serif';
      ctx.fillText('✦ 샤샤의 비밀상점 ✦', width / 2, cardY + cardH - 44);

      ctx.fillStyle = '#9aa0c2';
      ctx.font = '14px "Galmuri11", sans-serif';
      const nowStr = new Date().toLocaleString('ko-KR');
      ctx.fillText(`발급 일시: ${nowStr}`, width / 2, cardY + cardH - 22);

      const safeNick = (state.nickname || '용사').replace(/[^a-zA-Z0-9가-힣_-]/g, '_');
      const fname = `샤샤의비밀상점_영수증_${safeNick}.png`;
      canvas.toBlob(async blob => {
        if (!blob) { showToast('이미지 생성에 실패했어요.'); return; }
        const url = URL.createObjectURL(blob);
        if (matchMedia('(pointer:coarse)').matches) {
          try {
            const file = new File([blob], fname, { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
              await navigator.share({ files: [file], title: '샤샤의 비밀상점 영수증' });
              return;
            }
          } catch (e) { if (e && e.name === 'AbortError') return; }
          const ov = document.createElement('div');
          ov.className = 'fixed inset-0 z-[95] bg-[#3f4675]/70 flex flex-col items-center justify-center gap-3 p-4';
          ov.innerHTML = `<p class="text-white text-sm font-bold">이미지를 길게 눌러 저장하세요 ✦</p><img src="${url}" alt="영수증" class="max-h-[75vh] max-w-full rounded-2xl bg-white"><button type="button" class="pill-btn px-6 py-2.5 bg-white text-[#5a69b8] font-bold text-sm">닫기</button>`;
          ov.querySelector('button').onclick = () => { ov.remove(); URL.revokeObjectURL(url); };
          document.body.appendChild(ov);
          return;
        }
        const link = document.createElement('a');
        link.download = fname; link.href = url; link.click();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        showToast('영수증 이미지가 저장되었습니다!');
      });
    }

    function openResetModal() {
      playSfx('click');
      const modal = document.getElementById('reset-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeResetModal() {
      const modal = document.getElementById('reset-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function confirmResetData() {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      try { window.name = ''; } catch (e) {}
      openSaveDB().then(db => {
        if (!db) return;
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).delete(STORAGE_KEY);
        } catch (e) {}
      });
      const keep = { bgmEnabled: state.bgmEnabled, bgmTrackIndex: state.bgmTrackIndex, bgmVolume: state.bgmVolume };
      state = { ...createDefaultState(), ...keep };
      closeResetModal();
      renderAll();
      const welcomeModal = document.getElementById('welcome-modal');
      welcomeModal.classList.remove('hidden');
      welcomeModal.classList.add('flex');
      showToast('모든 데이터가 초기화되었습니다.');
    }

    // -----------------------------------------------------------
    // 13. 전체 UI 렌더링 함수
    // -----------------------------------------------------------
    function renderHeaderAndReceipt() {
      const titleItem = state.equipped.title ? ITEM_MASTER_MAP[state.equipped.title] : null;

      document.getElementById('display-nickname').textContent = state.nickname;
      document.getElementById('display-gold').textContent = state.gold.toLocaleString();

      const chargeModalGold = document.getElementById('charge-modal-current-gold');
      if (chargeModalGold) {
        chargeModalGold.textContent = state.gold.toLocaleString();
      }

      const adminHeart = document.getElementById('settings-admin-item');
      const adminBadge = document.getElementById('admin-active-badge');
      if (adminHeart) {
        adminHeart.textContent = isAdminMode ? '💖 관리자 모드 (활성)' : '♡ 관리자 모드';
      }
      if (adminBadge) {
        if (isAdminMode) adminBadge.classList.remove('hidden');
        else adminBadge.classList.add('hidden');
      }

      const headerBadge = document.getElementById('header-title-badge');
      headerBadge.classList.remove('hidden');
      if (titleItem) {
        const tRarity = RARITY_LABELS[titleItem.rarity] ? titleItem.rarity : 'N';
        headerBadge.innerHTML = `<span class="${isSp(titleItem.rarity) ? 'vvip-fancy-text' : ''}">${titleItem.icon || '🏷️'} [${titleItem.name}]</span>`;
        headerBadge.className = `text-[11px] px-3 py-0.5 rounded-full font-bold transition-all title-badge-${tRarity}`;
        headerBadge.classList.remove('hidden');
      } else {
        headerBadge.textContent = '🏷️ 칭호 없음';
        headerBadge.className = 'text-[11px] px-3 py-0.5 rounded-full font-bold bg-[#f1f3fb] text-[#9aa0c4] border border-[#e0e4f5]';
      }

      const uniqueCount = Object.keys(state.inventory).filter(k => (state.inventory[k] || 0) > 0 && ITEM_MASTER_MAP[k]).length;
      document.getElementById('bag-count-badge').textContent = uniqueCount;
      const mobileBagBadge = document.getElementById('mobile-nav-bag-count');
      if (mobileBagBadge) mobileBagBadge.textContent = uniqueCount;

      // 영수증 통계
      document.getElementById('receipt-nickname').textContent = state.nickname;
      const receiptTitleEl = document.getElementById('receipt-equipped-title');
      if (titleItem) {
        const tRarity = RARITY_LABELS[titleItem.rarity] ? titleItem.rarity : 'N';
        receiptTitleEl.innerHTML = `<span class="${isSp(titleItem.rarity) ? 'vvip-fancy-text' : ''}">${titleItem.icon || '🏷️'} [${titleItem.name}]</span>`;
        receiptTitleEl.className = `px-2.5 py-0.5 rounded-full font-bold transition-all title-badge-${tRarity}`;
      } else {
        receiptTitleEl.textContent = '[칭호 미장착]';
        receiptTitleEl.className = 'px-2.5 py-0.5 rounded-full text-[#c75d99] font-bold transition-all';
      }
      document.getElementById('stat-total-charged').textContent = state.totalCharged.toLocaleString();
      document.getElementById('stat-total-spent').textContent = state.totalSpent.toLocaleString();
      { const nx = SPEND_TITLES.find(t => (state.totalSpent || 0) < t.at); const el = document.getElementById('stat-spend-next'); if (el) el.textContent = nx ? `다음 칭호 [${nx.name}]까지 ${(nx.at - state.totalSpent).toLocaleString()} G` : '누적 사용 금액 칭호를 모두 모았어요!'; }
      document.getElementById('stat-total-sold').textContent = state.totalSold.toLocaleString();
      document.getElementById('stat-current-gold').textContent = state.gold.toLocaleString();
      document.getElementById('stat-total-pulls').textContent = state.totalPulls.toLocaleString();

      // 카테고리별 도감 수집 현황 갱신
      if (document.getElementById('stat-cat-outfit')) {
        const catStats = getCategoryCollectionStats();
        document.getElementById('stat-cat-outfit').textContent = `${catStats.outfit.owned}/${catStats.outfit.total}`;
        document.getElementById('stat-cat-wing').textContent = `${catStats.wing.owned}/${catStats.wing.total}`;
        document.getElementById('stat-cat-tail').textContent = `${catStats.tail.owned}/${catStats.tail.total}`;
        document.getElementById('stat-cat-title').textContent = `${catStats.title.owned}/${catStats.title.total}`;
      }

      document.getElementById('stat-ssr').textContent = state.rarityCounts.SSR || 0;
      document.getElementById('stat-sr').textContent = state.rarityCounts.SR || 0;
      document.getElementById('stat-r').textContent = state.rarityCounts.R || 0;
      document.getElementById('stat-n').textContent = state.rarityCounts.N || 0;
    }

    // 상자 안의 모든 아이템을 (보유 중이거나 한 번이라도) 얻었는지
    function isBoxCleared(box) {
      return !!box && Array.isArray(box.items) && box.items.length > 0 && box.items.every(it =>
        (state.inventory[it.id] || 0) > 0 || !!(state.everObtained && state.everObtained[it.id]));
    }

    function renderBoxSection() {
      const box = GACHA_BOXES[state.selectedBoxId] || GACHA_BOXES[0];

      [0, 1, 2, 3].forEach(idx => {
        const tab = document.getElementById(`box-tab-${idx}`);
        if (!tab) return;
        const tabTheme = {
          1: { on: 'bg-gradient-to-b from-[#fff5fb] to-[#ffe8f4] border-[#f08cc3] shadow-[0_5px_0_#f5c0de]', hover: 'hover:border-[#f4a7d6]' },
          0: { on: 'bg-gradient-to-b from-[#eef8ff] to-[#dff0ff] border-[#6bb6f5] shadow-[0_5px_0_#b7dffb]', hover: 'hover:border-[#7cc4fa]' },
          2: { on: 'bg-gradient-to-b from-[#f0fbf7] to-[#dff7ec] border-[#6fcfa8] shadow-[0_5px_0_#b5ebd6]', hover: 'hover:border-[#9ee0c5]' },
          3: { on: 'bg-gradient-to-b from-[#fff3f6] to-[#ffe0e8] border-[#f27a98] shadow-[0_5px_0_#f8b8c8]', hover: 'hover:border-[#f4a3b5]' }
        }[idx];
        if (idx === box.id) {
          tab.className = `relative p-2.5 sm:p-3.5 rounded-2xl sm:rounded-3xl border-[2.5px] text-center transition-all cursor-pointer ${tabTheme.on} scale-[1.02] flex flex-col items-center justify-between`;
        } else {
          tab.className = `relative p-2.5 sm:p-3.5 rounded-2xl sm:rounded-3xl border-2 text-center transition-all cursor-pointer bg-white border-[#e2e6fa] ${tabTheme.hover} flex flex-col items-center justify-between`;
        }
        renderBoxProgress(GACHA_BOXES[idx], idx);
        const clearBadge = document.getElementById(`box-clear-${idx}`);
        if (clearBadge) clearBadge.classList.toggle('invisible', !isBoxCleared(GACHA_BOXES[idx]));
      });

      const pullableCount = Math.floor(state.gold / box.cost);
      const boxGoldEl = document.getElementById('box-current-gold');
      const pullStatusEl = document.getElementById('box-pullable-status');
      if (boxGoldEl) boxGoldEl.textContent = state.gold.toLocaleString();
      if (pullStatusEl) {
        if (pullableCount > 0) {
          pullStatusEl.textContent = `최대 ${pullableCount}회 개봉 가능`;
          pullStatusEl.className = 'font-bold text-[#3f9174]';
        } else {
          pullStatusEl.textContent = '⚠️ 골드 부족 (충전 필요)';
          pullStatusEl.className = 'font-bold text-[#d95b96]';
        }
      }

      const pityEl = document.getElementById('pity-info');
      if (pityEl) pityEl.textContent = `✦ 천장까지 ${PITY_LIMIT - ((state.pity || {})[box.id] || 0)}회 남음 (SSR 확정)`;
      document.getElementById('active-box-icon').textContent = box.icon;
      document.getElementById('active-box-title').textContent = `✦ ${box.name} ✦`;
      document.getElementById('active-box-desc').textContent = box.description;
      { const pr = boxProgress(box), pel = document.getElementById('active-box-progress');
        if (pel) pel.innerHTML = `<div class="prog-text-lg">수집률 ${pr.got} / ${pr.total} (${pr.pct}%)</div><div class="prog-track prog-track-lg"><div class="prog-fill" style="width:${pr.pct}%"></div></div>`; }
      const clearPanel = document.getElementById('active-box-clear');
      if (clearPanel) clearPanel.classList.toggle('hidden', !isBoxCleared(box));

      document.getElementById('cost-1-label').textContent = `${box.cost.toLocaleString()} G`;
      document.getElementById('cost-5-label').textContent = `${(box.cost * 5).toLocaleString()} G`;
      document.getElementById('cost-10-label').textContent = `${(box.cost * 10).toLocaleString()} G`;

      const privacyBadge = document.getElementById('pool-privacy-badge');
      if (privacyBadge) {
        privacyBadge.textContent = isAdminMode ? '💖 관리자 열람 허용됨' : '획득 전까지는 프롬프트가 비공개 되어있어요';
      }

      const poolGrid = document.getElementById('box-pool-grid');
      document.getElementById('pool-count').textContent = box.items.length;
      poolGrid.innerHTML = '';

      const rarityOrderForPool = { VVIP: -1, STAR: -1, HIDE: -1, FARM: -1, SSR: 0, SR: 1, R: 2, N: 3 };
      [...box.items].sort((a, b) => (rarityOrderForPool[a.rarity] ?? 9) - (rarityOrderForPool[b.rarity] ?? 9)).forEach(item => {
        const ownedQty = state.inventory[item.id] || 0;
        const everGot = !!(state.everObtained && state.everObtained[item.id]);
        const isMysteryLocked = !isAdminMode && box.isMystery && ownedQty === 0 && !everGot;
        const safeRarity = RARITY_LABELS[item.rarity] ? item.rarity : 'N';
        const rInfo = RARITY_LABELS[safeRarity];

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.onclick = () => openItemDetailModal(item.id, true);
        btn.className = `inv-card p-2.5 rounded-2xl text-left flex items-center gap-2.5 cursor-pointer transition-transform hover:-translate-y-0.5 rarity-${safeRarity}`;

        btn.innerHTML = `
          <div class="text-2xl shrink-0">${isMysteryLocked ? '❓' : (item.icon || '✦')}</div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1">
              <span class="px-1.5 py-[1px] rounded-full text-[9px] font-bold ${rInfo.badge}">${safeRarity}</span>
              ${ownedQty > 0 ? `<span class="text-[9px] font-bold text-[#3f9174]">보유중</span>` : (everGot ? `<span class="text-[9px] font-bold text-[#8a7fc0]">획득함</span>` : '')}
            </div>
            <div class="text-xs font-bold text-[#44476a] line-clamp-2 break-keep leading-snug mt-0.5">
              ${isMysteryLocked ? '??? (시크릿)' : item.name}
            </div>
            <div class="text-[10px] text-[#7a7fa3]">${CATEGORY_LABELS[item.category] || ''}</div>
          </div>
        `;
        poolGrid.appendChild(btn);
      });
    }

    // ---- 설정 메뉴 ----
    function toggleSettingsMenu(e) {
      if (e) e.stopPropagation();
      const m = document.getElementById('settings-menu');
      if (m) m.classList.toggle('hidden');
    }
    function closeSettingsMenu() {
      const m = document.getElementById('settings-menu');
      if (m) m.classList.add('hidden');
    }
    function settingsAction(fn) { closeSettingsMenu(); if (typeof fn === 'function') fn(); }
    document.addEventListener('click', e => {
      if (!e.target.closest('#settings-menu') && !e.target.closest('#settings-btn')) closeSettingsMenu();
    });

    // ---- 다크모드 (야간 19시~06시 진입 시 자동 전환) ----
    function currentThemePeriod() { const h = new Date().getHours(); return (h >= 19 || h < 6) ? 'night' : 'day'; }
    function applyTheme(dark) {
      document.documentElement.classList.toggle('dark', !!dark);
      syncThemeBtn();
    }
    function toggleTheme() {
      const on = !document.documentElement.classList.contains('dark');
      applyTheme(on);
      try { localStorage.setItem('shasha_theme_v2', JSON.stringify({ mode: on ? 'dark' : 'light', period: currentThemePeriod() })); } catch (_) {}
    }
    function syncThemeBtn() {
      const b = document.getElementById('settings-theme-item');
      if (b) b.textContent = document.documentElement.classList.contains('dark') ? '☀️ 라이트모드' : '🌙 다크모드';
    }
    let lastThemePeriod = currentThemePeriod();
    setInterval(() => {
      const p = currentThemePeriod();
      if (p !== lastThemePeriod) { lastThemePeriod = p; applyTheme(p === 'night'); }
    }, 60000);
    window.addEventListener('DOMContentLoaded', syncThemeBtn);

    function toggleHistoryList() {
      const list = document.getElementById('history-list');
      const btn = document.getElementById('history-toggle-btn');
      if (!list) return;
      const fold = list.style.display !== 'none';
      list.style.display = fold ? 'none' : '';
      if (btn) btn.textContent = fold ? '▾ 펼치기' : '▴ 접기';
    }

    function toggleBoxPool() {
      const grid = document.getElementById('box-pool-grid');
      const btn = document.getElementById('pool-toggle-btn');
      if (!grid) return;
      const folded = grid.style.display !== 'none';
      grid.style.display = folded ? 'none' : '';
      if (btn) btn.textContent = folded ? '▾ 펼치기' : '▴ 접기';
    }

    function renderHistory() {
      const list = document.getElementById('history-list');
      list.innerHTML = '';

      if (!state.history || state.history.length === 0) {
        list.innerHTML = `<div class="text-center py-4 text-[11px] text-[#9a8ba3]">개봉 기록이 없습니다.</div>`;
        return;
      }

      state.history.slice(0, 15).forEach(entry => {
        const safeRarity = RARITY_LABELS[entry.rarity] ? entry.rarity : 'N';
        const rInfo = RARITY_LABELS[safeRarity];

        const row = document.createElement('div');
        row.className = 'px-3 py-1.5 rounded-xl bg-white/90 border border-[#ead9e6] flex items-center justify-between gap-2';
        row.innerHTML = `
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="px-1.5 py-[1px] rounded-full text-[9px] font-bold shrink-0 ${rInfo.badge}">${safeRarity}</span>
            <span class="truncate font-bold text-[#44476a]">${entry.icon || '✦'} ${entry.name || '신비한 성물'}</span>
          </div>
          <span class="text-[10px] text-[#9b8ba3] shrink-0">${entry.time || ''}</span>
        `;
        list.appendChild(row);
      });
    }

    function checkCollectionAchievements() {
      const collectibleIds = GACHA_BOXES.flatMap(box => box.items.map(item => item.id));
      const complete = collectibleIds.every(id => (state.inventory[id] || 0) > 0 || (state.everObtained && state.everObtained[id]));
      if (complete && !state.collectorTitleAwarded) {
        state.collectorTitleAwarded = true;
        state.inventory[COLLECTOR_TITLE_ID] = 1;
        showToast('📚 축하합니다! 모든 아이템을 수집해 컬렉터 전용 칭호를 획득했습니다!');
        saveState();
      }
    }

    function moveSecretStar() {
      paintSecretStar();
      const star = document.getElementById('hidden-corner-star');
      const header = star?.closest('header');
      if (!star || !header || state.secretTitleAwarded || (state.secretKeyFound && !state.secretTitleAwarded)) return;
      const maxX = Math.max(12, header.clientWidth - star.offsetWidth - 12);
      const maxY = Math.max(12, header.clientHeight - star.offsetHeight - 12);
      const x = 12 + Math.random() * Math.max(1, maxX - 12);
      const y = 12 + Math.random() * Math.max(1, maxY - 12);
      star.style.left = `${x}px`;
      star.style.top = `${y}px`;
      star.style.right = 'auto';
      star.style.bottom = 'auto';
    }

    const STAR_LINES = ['작은 별이 희미하게 깜빡였어요… ✦', '별빛이 조금 따뜻해졌어요.', '누군가 지켜보는 것 같아요… 별이 속삭입니다.', '별이 한 뼘 더 밝아졌어요. 반짝!', '이제 눈이 부실 만큼 빛나요 ✧', '별이 간지러운 듯 몸을 떨어요…', '무언가 철컥, 하고 열리는 소리가 들려요!'];
    const STAR_HINTS = [
      '일곱 개의 별빛을 모두 모으면, 숨어 있던 별들의 주인이 모습을 드러낸대요.',
      '상점에 진열된 물건을 하나도 빠짐없이 모아보면 별 하나가 켜져요.',
      '아이템을 팔아 번 골드가 백만에 닿으면 별빛이 되돌아와요.',
      '새벽별은 모두가 잠든 시간에만 문을 열어줘요.',
      '상자를 백 번 열어보면 별 하나가 따라 열려요.',
      '샤샤가 가장 먼저 건네는 선물을 놓치지 마세요.',
      '우리 펫에게 황금 해바라기씨를 먹이면 해바라기별이 피어나요.'
    ];
    function paintSecretStar() {
      const star = document.getElementById('hidden-corner-star');
      if (!star || state.secretTitleAwarded || (state.secretKeyFound && !state.secretTitleAwarded)) return;
      const n = Math.min(7, state.secretStarClicks || 0), t = n / 7;
      if (!n) { star.style.opacity = ''; star.style.color = ''; star.style.textShadow = ''; return; }
      star.style.opacity = String(0.7 + 0.3 * t);
      star.style.color = `rgb(${Math.round(201 + 39 * t)}, ${Math.round(201 + 4 * t)}, ${Math.round(232 - 123 * t)})`;
      star.style.textShadow = `0 0 ${3 + 9 * t}px rgba(255, 214, 102, ${0.35 + 0.6 * t})`;
    }
    function tapSecretStar() {
      if (state.secretTitleAwarded) return;
      if (state.secretKeyFound) {
        if (!state.secretTitleAwarded) claimSecretKey();
        else {
          window.__starHintI = ((window.__starHintI || 0) + 1) % STAR_HINTS.length;
          playSfx('click');
          showToast(`작은 별이 반짝! 이제는 힌트를 속삭여 줘요 ✦\n💡 ${STAR_HINTS[window.__starHintI]}`, 6500);
          moveSecretStar();
        }
        return;
      }
      state.secretStarClicks = Math.min(7, (state.secretStarClicks || 0) + 1);
      const n = state.secretStarClicks;
      const star = document.getElementById('hidden-corner-star');
      playSfx('click');
      if (star) {
        star.style.transform = 'scale(1.55) rotate(25deg)';
        setTimeout(() => { star.style.transform = ''; }, 220);
      }
      paintSecretStar();
      if (n < 7) {
        moveSecretStar();
        showToast(`${STAR_LINES[n - 1]} (${n}/7)\n💡 ${STAR_HINTS[n - 1]}`, 6500);
      } else {
        state.secretKeyFound = true;
        playSfx('ssr');
        showToast('🗝️ ' + STAR_LINES[6] + ' 열쇠가 나타났어요. 눌러서 가져가세요!\n💡 ' + STAR_HINTS[6], 7000);
        if (star) {
          star.textContent = '🗝️'; star.title = '나타난 열쇠'; star.setAttribute('data-key', '1');
          star.style.opacity = '1'; star.style.color = ''; star.style.textShadow = '0 0 12px rgba(255, 214, 102, .95)';
        }
      }
      saveState();
    }

    function claimSecretKey() {
      if (!state.secretKeyFound || state.secretTitleAwarded) return;
      state.secretTitleAwarded = true;
      state.inventory[STAR_SECRET_TITLE_ID] = 1;
      playSfx('upgrade');
      const star = document.getElementById('hidden-corner-star');
      if (star) {
        star.style.pointerEvents = 'none';
        star.style.transform = 'scale(1.9) translateY(-8px)';
        star.style.opacity = '0';
        window.__starClaiming = true;
        setTimeout(() => {
          star.style.display = 'none';
          star.style.pointerEvents = '';
          window.__starClaiming = false;
        }, 800);
      }
      saveState();
      showToast('🌙 비밀 메시지: “가장 작은 별도 누군가에게는 길이 되어.” [STAR] 별의 뒷면을 아는 자 칭호를 발견했습니다!');
      renderAll();
    }

    let _starBusy = false;
    function grantStarTitle(id, msg) {
      if (state.inventory[id]) return false;
      state.inventory[id] = 1; playSfx('ssr'); showToast(msg); return true;
    }
    function checkStarTitles() {
      if (_starBusy || !state.hasSetNickname) return;
      _starBusy = true;
      let ch = false;
      if (new Date().getHours() < 5) ch = grantStarTitle(STAR_NIGHT_ID, '🌌 [STAR] 새벽별을 마주한 자 칭호를 획득했어요!') || ch;
      if (state.totalPulls >= 100) ch = grantStarTitle(STAR_HUNDRED_ID, '💫 [STAR] 백 개의 별을 연 자 칭호를 획득했어요!') || ch;
      SPEND_TITLES.forEach(t => {
        if ((state.totalSpent || 0) >= t.at) ch = grantStarTitle(t.id, `💸 [HIDE] ${t.name} 칭호를 획득했어요! (누적 사용 ${t.at.toLocaleString()} G)`) || ch;
      });
      if (state.welcomeGiftClaimed) ch = grantStarTitle(STAR_GIFT_ID, '🎁 [STAR] 샤샤가 건넨 첫 번째 별 칭호를 획득했어요!') || ch;
      if ((state.luck || 0) > 0) ch = grantStarTitle(STAR_SEED_ID, '🌻 [STAR] 코코의 해바라기별 칭호를 획득했어요!') || ch;
      if (!state.hiddenTitleAwarded && STAR_IDS.every(id => state.inventory[id])) {
        state.hiddenTitleAwarded = true; state.inventory[STAR_HIDDEN_ID] = 1;
        ['ticket_appearance', 'ticket_gender', 'ticket_nickname'].forEach(id => state.inventory[id] = (state.inventory[id] || 0) + 1);
        ch = true;
      }
      if (!state.everObtained) state.everObtained = {};
      Object.keys(state.inventory).forEach(id => { if ((state.inventory[id] || 0) > 0 && !state.everObtained[id]) { state.everObtained[id] = 1; ch = true; } });
      if (!state.gourmetAwarded && GOURMET_TARGETS.every(id => state.everObtained[id])) {
        state.gourmetAwarded = true; state.inventory[GOURMET_ID] = 1; ch = true;
        showToast('🍽️ 히든 칭호 [미식가] 획득! 모든 소모품을 맛봤어요!');
      }
      if (!state.roseAwarded && ROSE_TARGETS.length && ROSE_TARGETS.every(id => state.everObtained[id])) {
        state.roseAwarded = true; state.inventory[ROSE_TITLE_ID] = 1; ch = true;
        showToast('🌹 히든 칭호 [사계절을 수놓은 꽃의 수집가] 획득! 장미 상자의 모든 아이템을 모았어요!');
      }
      if (ch) { saveState(); renderAll(); }
      _starBusy = false;
      if (state.hiddenTitleAwarded && !state.hiddenRewardChoice) showHiddenRewardChoice();
    }
    // -----------------------------------------------------------
    // 튜토리얼 (처음 입장 시 1회 + 📖 가이드 버튼)
    // -----------------------------------------------------------
    const tutorialStepsData = (pet, ga, reul) => [
      ['🌌', '섀도우코어에 어서 오세요!', '샤샤의 비밀상점과 별무리 농장, 두 공간을 오가며 즐기는 작은 세계예요. 위쪽 버튼으로 상점과 농장을 전환할 수 있어요.'],
      ['🐹', '농장에서 별 모으기', `${pet}${ga} 쉬지 않고 별씨앗을 모아요. 수확하기를 누르면 별씨앗 2개가 별(⭐) 1개로 바뀌어요. 자리를 비워도 최대 8시간까지 쌓여요.`],
      ['🌱', '시설 키우기', `모은 별로 터전·온실·창고를 업그레이드하면 더 빨리, 더 많이 모을 수 있어요. ${pet}${reul} 눌러 원하는 펫 이미지로 바꿀 수 있어요!`],
      ['🪙', '별을 골드로 교환', '상점의 골드 충전소에서 별 1개를 10 G로 바꿀 수 있어요. 충전에는 누적 한도가 있으니 농장도 꼭 들러 주세요.'],
      ['🎁', '상자 열고 꾸미기', '골드로 칭호·겨울·미스터리·장미 상자를 열어 보세요. 얻은 아이템은 가방에서 장착할 수 있어요. 음식은 펫에게 먹이면 포만감이 오르고, 이용권은 운영진에게 보여주면 사용할 수 있어요.'],
      ['👼', '가이드 다시 보기', '헤더의 천사를 탭하면 이 가이드를 언제든 다시 볼 수 있어요.<br>궁금한 점은 샤샤에게 문의하세용!']
    ];
    function getTutorialSteps() {
      const pet = (state.farm && state.farm.petName) || '코코';
      const code = pet.charCodeAt(pet.length - 1);
      const ga = (code >= 0xAC00 && code <= 0xD7A3 && (code - 0xAC00) % 28 !== 0) ? '이' : '가';
      const reul = (code >= 0xAC00 && code <= 0xD7A3 && (code - 0xAC00) % 28 !== 0) ? '을' : '를';
      return tutorialStepsData(pet, ga, reul);
    }
    let tutorialIdx = 0;
    function renderTutorial() {
      const ov = document.getElementById('tutorial-overlay');
      if (!ov) return;
      const [icon, title, body] = getTutorialSteps()[tutorialIdx];
      const last = tutorialIdx === getTutorialSteps().length - 1;
      ov.innerHTML = `<div class="pastel-card w-full max-w-sm p-6 text-center">
        <div class="text-4xl mb-2">${icon}</div>
        <h3 class="font-bold text-base text-[#44476a] mb-2 text-center">${title}</h3>
        <p class="text-xs text-[#6b7196] leading-relaxed min-h-[80px] flex items-center justify-center text-center">${body}</p>
        <div class="flex justify-center gap-1.5 my-3">${getTutorialSteps().map((_, i) => `<span class="w-2 h-2 rounded-full ${i === tutorialIdx ? 'bg-[#8aa8f8]' : 'bg-[#dfe5fa]'}"></span>`).join('')}</div>
        <div class="flex items-center gap-2">
          <button type="button" onclick="tutorialStep(-1)" ${tutorialIdx === 0 ? 'disabled' : ''} class="pill-btn flex-1 py-2.5 bg-[#eef4ff] border border-[#b9c9ff] text-[#5663a8] text-xs font-bold ${tutorialIdx === 0 ? 'opacity-40 cursor-not-allowed' : ''}">이전</button>
          <button type="button" onclick="closeTutorial()" class="pill-btn flex-1 py-2.5 bg-white border border-[#d6deff] text-[#7a7fa3] text-xs font-bold">${last ? '닫기' : '건너뛰기'}</button>
          <button type="button" onclick="${last ? 'closeTutorial()' : 'tutorialStep(1)'}" class="pill-btn flex-1 py-2.5 bg-gradient-to-r from-[#8cc8ff] to-[#b5b8ff] text-white text-xs font-bold">${last ? '시작하기!' : '다음'}</button>
        </div></div>`;
    }
    function openTutorial() {
      let ov = document.getElementById('tutorial-overlay');
      if (!ov) {
        ov = document.createElement('div');
        ov.id = 'tutorial-overlay';
        ov.className = 'fixed inset-0 z-[95] bg-[#2e3359]/70 backdrop-blur-sm flex items-center justify-center p-4';
        document.body.appendChild(ov);
      }
      tutorialIdx = 0;
      renderTutorial();
    }
    function tutorialStep(d) { tutorialIdx = Math.max(0, Math.min(getTutorialSteps().length - 1, tutorialIdx + d)); renderTutorial(); }
    function closeTutorial() {
      document.getElementById('tutorial-overlay')?.remove();
      if (!state.tutorialSeen) { state.tutorialSeen = true; saveState(); }
    }

    function showHiddenRewardChoice() {
      if (document.getElementById('hidden-reward-overlay')) return;
      const ov = document.createElement('div');
      ov.id = 'hidden-reward-overlay';
      ov.className = 'fixed inset-0 z-[90] bg-[#2e3359]/70 backdrop-blur-sm flex items-center justify-center p-4';
      ov.innerHTML = `<div class="pastel-card w-full max-w-sm p-6 text-center"><div class="text-4xl mb-2">🌠</div><h3 class="font-bold text-lg text-[#5a4aa8] mb-1">히든 칭호 [별들의 주인] 획득!</h3><p class="text-xs text-[#7a7fa3] mb-4 leading-relaxed">외형변경권 · 성별변경권 · 닉네임 변경권이 가방에 들어왔어요.<br>아래 보상 중 <b>하나</b>를 골라주세요.</p><div class="grid gap-2"><button type="button" class="pill-btn py-3 bg-gradient-to-r from-[#8cc8ff] to-[#b5a8ff] text-white font-bold text-sm" onclick="pickHiddenReward('shane')">✨ 셰인의 축복 (레벨업 +30)</button><button type="button" class="pill-btn py-3 bg-gradient-to-r from-[#f4a7d6] to-[#ffc9a8] text-white font-bold text-sm" onclick="pickHiddenReward('kiss')">👗 키스의 의상실 이용권</button></div></div>`;
      document.body.appendChild(ov); playSfx('upgrade');
    }
    function pickHiddenReward(k) {
      if (state.hiddenRewardChoice) return;
      state.hiddenRewardChoice = k;
      state.inventory[k === 'shane' ? 'ticket_shane_blessing' : 'ticket_kiss_closet'] = 1;
      const ov = document.getElementById('hidden-reward-overlay'); if (ov) ov.remove();
      playSfx('ssr'); saveState(); renderAll();
      showToast('🌠 보상이 소모품 가방에 들어왔어요!');
    }

    function renderAll() {
      setTimeout(() => { try { checkStarTitles(); checkNewTitles(); } catch (e) { console.error(e); } }, 0);
      checkCollectionAchievements();
      syncLoveTheme();
      renderHeaderSky();
      renderMailCount();
      renderLuckyBag();
      const secretStar = document.getElementById('hidden-corner-star');
      if (secretStar && state.secretTitleAwarded) { secretStar.style.display = 'none'; } else if (secretStar && state.secretKeyFound) { secretStar.style.display = ''; secretStar.setAttribute('data-key', '1'); secretStar.textContent = '🗝️'; secretStar.title = '나타난 열쇠'; secretStar.style.opacity = '1'; } else if (secretStar) { secretStar.style.display = ''; }
      renderHeaderAndReceipt();
      renderBoxSection();
      renderHistory();
      renderFarm();
      syncChargeStars();
      updateBgmUI();

      const bagModal = document.getElementById('bag-modal');
      if (bagModal && !bagModal.classList.contains('hidden')) {
        renderBagModal();
      }
    }

    // -----------------------------------------------------------
    // 14. 초기 실행
    // -----------------------------------------------------------
    async function copyEquippedPrompt() {
      const parts = ['outfit', 'wingtail'].map(c => state.equipped[c] && ITEM_MASTER_MAP[state.equipped[c]]).filter(Boolean).map(i => i.prompt).filter(Boolean);
      if (!parts.length) { showToast('착용 중인 의상이나 꼬리·날개가 없어요.'); return; }
      const ok = await copyText(parts.join(', '));
      showToast(ok ? `착용 프롬프트 ${parts.length}개를 합쳐서 복사했어요!` : '복사에 실패했습니다.');
    }

    const MODAL_CLOSERS = { 'reveal-modal': 'closeRevealModal', 'charge-modal': 'closeChargeModal', 'detail-modal': 'closeDetailModal', 'bag-modal': 'closeBagModal', 'reset-modal': 'closeResetModal', 'insufficient-modal': 'closeInsufficientModal', 'admin-modal': 'closeAdminModal', 'save-backup-modal': 'closeSaveBackupModal' };
    function initModalUX() {
      const all = [...Object.keys(MODAL_CLOSERS), 'welcome-modal', 'vvip-title-modal'].map(id => document.getElementById(id)).filter(Boolean);
      const sync = () => { document.body.style.overflow = all.some(m => !m.classList.contains('hidden')) ? 'hidden' : ''; };
      all.forEach(m => {
        m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
        new MutationObserver(sync).observe(m, { attributes: true, attributeFilter: ['class'] });
        const fn = MODAL_CLOSERS[m.id];
        if (fn) m.addEventListener('click', e => { if (e.target === m) window[fn](); });
      });
      document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        const open = all.filter(m => MODAL_CLOSERS[m.id] && !m.classList.contains('hidden'))
          .sort((a, b) => (+getComputedStyle(b).zIndex || 0) - (+getComputedStyle(a).zIndex || 0));
        if (open[0]) window[MODAL_CLOSERS[open[0].id]]();
      });
      document.querySelectorAll('button').forEach(b => { if (b.textContent.trim() === '✕') b.setAttribute('aria-label', '닫기'); });
      sync();
    }
    function initExtras() {
      initModalUX();
      if (state.bgmVolume <= 0) state.bgmEnabled = false;

      window.addEventListener('pointerdown', () => {
        if (state.bgmEnabled && !bgmTimer && !farmBgmTimer) { ensureAudioContext(); startBgmLoop(); }
      }, { once: true });
      window.addEventListener('storage', e => {
        if (e.key === STORAGE_KEY && e.newValue) { try { applyParsedState(JSON.parse(e.newValue)); renderAll(); } catch (_) {} }
      });
    }

    window.addEventListener('DOMContentLoaded', async () => {
      initParticles();
      await loadState();
      ensureFarmState();
      // 첫 방문(저장 데이터 없음): 별도 키에 기록한 최초 입장 시각부터 농장 시간을 계산 (시작하기 버튼과 무관)
      try {
        const FARM_CLOCK_KEY = 'shasha_farm_clock_v1';
        if (!state.savedAt) {
          const t = Number(localStorage.getItem(FARM_CLOCK_KEY)) || 0;
          if (t > 0 && t < Date.now()) state.farm.lastUpdated = t;
          else localStorage.setItem(FARM_CLOCK_KEY, String(Date.now()));
        }
      } catch (_) {}
      const offlineFarmSeeds = commitFarmProduction(Date.now());
      state.farm.lastOfflineSeeds = offlineFarmSeeds;
      if (offlineFarmSeeds > 0) saveState();
      if (checkAndAwardMillionRefundTitle()) saveState();

      // 최초 방문자에게 닉네임 입력(입장) 창 표시
      const welcomeModal = document.getElementById('welcome-modal');
      const nicknameInput = document.getElementById('nickname-input');
      if (!state.hasSetNickname && welcomeModal) {
        saveState(); // 시작하기 전에도 농장 시간이 저장돼 별씨앗이 쌓여요
        setInterval(saveState, 15000); // 시작하기 전에도 주기적으로 저장
        if (nicknameInput) nicknameInput.value = state.nickname || '';
        const petInput = document.getElementById('farm-petname-input');
        if (petInput) petInput.value = ensureFarmState().petName || '';
        welcomeModal.classList.remove('hidden');
        welcomeModal.classList.add('flex');
      } else if (welcomeModal) {
        welcomeModal.classList.add('hidden');
        welcomeModal.classList.remove('flex');
      }

      renderAll();
      showFarmView(false);
      moveSecretStar();
      setInterval(() => moveSecretStar(), 3200);
      setInterval(() => { farmAutoTick(); renderFarm(); }, 1000);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') renderFarm(); });
      checkAndAwardTenMillionTitle();
      initExtras();
      if (state.hasSetNickname && !state.tutorialSeen) setTimeout(openTutorial, 700);
      // 신규 유저(아직 입장 전)는 이번 안내를 본 것으로 처리, 기존 유저에게는 안내 팝업 표시
      if (!state.hasSetNickname && state.seenNoticeId !== UPDATE_NOTICE.id) { state.seenNoticeId = UPDATE_NOTICE.id; saveState(); }
      else setTimeout(() => { if (!maybeShowUpdateNotice()) maybeShowCheckin(); }, 1000);
      // 헤더가 화면에 보이는 동안에는 상단 빠른 이동 바를 숨김
      (() => {
        const nav = document.querySelector('.mobile-top-nav'), hd = document.querySelector('header');
        if (!nav || !hd || !('IntersectionObserver' in window)) return;
        new IntersectionObserver(([e]) => nav.classList.toggle('nav-away', e.isIntersecting), { threshold: 0 }).observe(hd);
      })();
      // 모바일 브라우저 백그라운드 전환 / 탭 닫기 시 즉시 강제 저장
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
          saveState();
        }
      });
      window.addEventListener('pagehide', () => {
        saveState();
      });

      const nickInput = document.getElementById('nickname-input');
      if (nickInput) {
        nickInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') confirmNickname();
        });
      }

      const adminInput = document.getElementById('admin-password-input');
      if (adminInput) {
        adminInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') submitAdminPassword();
        });
      }

      const couponInput = document.getElementById('secret-coupon-input');
      if (couponInput) {
        couponInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') redeemSecretCoupon();
        });
      }
    });
