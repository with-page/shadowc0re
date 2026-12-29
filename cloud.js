// 로그인 + 기기 간 자동 저장 (app.js 다음에 로드)
(() => {
  const META = 'shasha_cloud_meta';
  // 게임이 새로 저장하기 전에, 지난번에 남긴 저장 시각을 먼저 읽어 둬요.
  let bootAt = 0;
  let isNew = true;
  try { const s = JSON.parse(localStorage.getItem(STORAGE_KEY)); bootAt = s.savedAt || 0; isNew = !s.hasSetNickname; } catch (e) {}
  const db = (SUPABASE_URL && SUPABASE_KEY && window.supabase) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
  let user = null, ready = false, busy = false, unsynced = false;

  const meta = () => { try { return JSON.parse(localStorage.getItem(META)) || {}; } catch (e) { return {}; } };
  const mark = rev => { unsynced = false; try { localStorage.setItem(META, JSON.stringify({ uid: user.id, rev, savedAt: state.savedAt })); } catch (e) {} };
  const status = t => { const el = document.getElementById('cloud-status'); if (el) el.textContent = t; };

  // 평소에는 rev만 확인하고, 전체 데이터는 필요할 때만 받아요 (전송량 절약).
  async function fetchRow(cols) {
    const { data, error } = await db.from('saves').select(cols).eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    return data;
  }
  function useServer(row) {
    state = createDefaultState();
    applyParsedState(row.data);
    ensureFarmState();
    saveState(); renderAll();
    const w = document.getElementById('welcome-modal');
    if (w && state.hasSetNickname) { w.classList.add('hidden'); w.classList.remove('flex'); }
    mark(row.rev); ready = true;
    showToast('☁️ 서버에 저장된 데이터를 불러왔어요.');
  }
  // rev가 그대로일 때만 덮어써요. 다른 기기가 먼저 저장했으면 false.
  async function upload(rev) {
    saveState();
    const row = { user_id: user.id, data: state, rev: rev + 1, updated_at: new Date().toISOString() };
    const q = rev ? db.from('saves').update(row).eq('user_id', user.id).eq('rev', rev) : db.from('saves').insert(row);
    const { data, error } = await q.select('rev');
    if (error) throw error;
    if (!data.length) return false;
    mark(rev + 1); status('저장됨 ' + new Date().toLocaleTimeString('ko-KR'));
    return true;
  }
  async function choose(row) {
    if (confirm(`서버 데이터를 불러올까요?\n\n[서버]\n${saveSummary(row.data)}\n\n[이 기기]\n${saveSummary(state)}`)) return useServer(row);
    if (confirm('이 기기의 데이터로 서버를 덮어쓸까요?\n취소하면 로그아웃하고 아무것도 바꾸지 않아요.')) { ready = await upload(row.rev); return; }
    await db.auth.signOut();
  }
  async function sync() {
    if (!user || busy) return;
    busy = true;
    try {
      const row = await fetchRow('rev'), m = meta(), mine = m.uid === user.id;
      if (!row) {
        if (!m.uid || mine || isPristineState() || confirm('이 기기의 진행 데이터(다른 계정에서 사용)를 새 계정에 저장할까요?')) ready = await upload(0);
        else await db.auth.signOut();
      } else if (ready) {
        if (row.rev === m.rev) await upload(row.rev);
        else if (unsynced) await choose(await fetchRow('data,rev'));
        else useServer(await fetchRow('data,rev'));
      } else if (mine && row.rev === m.rev) {
        ready = await upload(row.rev);
      } else if (isPristineState() || (mine && bootAt <= m.savedAt + 5000)) {
        useServer(await fetchRow('data,rev'));
      } else await choose(await fetchRow('data,rev'));
    } catch (e) {
      console.error(e); unsynced = ready; status('서버 저장 실패 · 잠시 후 다시 시도해요');
    }
    busy = false;
  }

  function openPanel(title, closeText) {
    if (!db) return showToast('cloud-config.js에 Supabase 값을 먼저 넣어주세요.');
    const d = document.getElementById('cloud-dialog');
    d.querySelector('#cloud-out').hidden = !!user;
    d.querySelector('#cloud-in').hidden = !user;
    d.querySelector('#cloud-who').textContent = user ? user.email : '';
    d.querySelector('b').textContent = title || '☁️ 서버 저장';
    d.querySelector('[data-a="close"]').textContent = closeText || '닫기';
    if (!d.open) d.showModal();
  }
  async function auth(kind) {
    const email = document.getElementById('cloud-email').value.trim();
    const password = document.getElementById('cloud-pw').value;
    if (!email || password.length < 6) return status('이메일과 6자 이상 비밀번호를 입력해주세요.');
    status('확인 중…');
    const { data, error } = await db.auth[kind]({ email, password });
    if (error) return status('실패: ' + error.message);
    if (!data.session) return status('가입 확인 메일을 열어본 뒤 로그인해주세요.');
    status('저장 데이터를 확인하는 중…');
  }

  window.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', `
<style>
#cloud-dialog{margin:auto;width:min(320px,90vw);border:2px solid #d5deff;border-radius:20px;padding:20px;background:#fff;color:#44476a}
html.dark #cloud-dialog{background:#1d1e2b;color:#dcdff5;border-color:#3a3e5c}
#cloud-dialog input,#cloud-dialog button{width:100%;margin-top:8px;padding:10px;border-radius:12px;border:1px solid #c7d4ff;background:transparent;color:inherit}
#cloud-status{font-size:12px;margin-top:8px}
</style>
<dialog id="cloud-dialog"><b>☁️ 서버 저장</b>
<div id="cloud-out"><input id="cloud-email" type="email" placeholder="이메일" autocomplete="email"><input id="cloud-pw" type="password" placeholder="비밀번호 (6자 이상)" autocomplete="current-password">
<button type="button" data-a="signInWithPassword">로그인</button><button type="button" data-a="signUp">회원가입</button></div>
<div id="cloud-in"><p id="cloud-who"></p></div>
<p id="cloud-status"></p><button type="button" data-a="close">닫기</button></dialog>`);
    const d = document.getElementById('cloud-dialog');
    d.addEventListener('click', async e => {
      const a = e.target.dataset.a;
      if (a === 'close') d.close();
      else if (a) auth(a);
    });
    const headerBtn = document.getElementById('cloud-header-btn');
    headerBtn.addEventListener('click', () => openPanel());
    document.getElementById('settings-cloud-item').addEventListener('click', async () => {
      closeSettingsMenu();
      if (!user) return openPanel();
      if (!confirm('로그아웃할까요? 이 기기의 게임 데이터는 그대로 남아요.')) return;
      if (ready) await sync();
      await db.auth.signOut();
      showToast('로그아웃했어요.');
    });
    if (!db) return;
    // 처음 온 사람은 로그인 창을 먼저(닫으면 닉네임 창), 기존 이용자는 새 소식을 한 번만 보여줘요.
    db.auth.getSession().then(({ data }) => {
      if (data.session) return;
      if (isNew) return openPanel('☁️ 로그인하고 시작하기', '로그인 없이 시작하기');
      try {
        if (localStorage.getItem('shasha_cloud_news')) return;
        localStorage.setItem('shasha_cloud_news', '1');
      } catch (e) {}
      openPanel('📢 새 소식: 이제 로그인하면 다른 기기에서도 이어 할 수 있어요', '나중에 하기');
    });
    // 게임의 첫 불러오기가 끝난 뒤에 동기화해요.
    setTimeout(() => {
      db.auth.onAuthStateChange((_, session) => {
        const next = session ? session.user : null;
        const changed = (next && next.id) !== (user && user.id);
        user = next;
        headerBtn.hidden = !!user;
        document.getElementById('settings-cloud-item').textContent = user ? '☁️ 로그아웃' : '☁️ 로그인';
        // 동기화가 끝난 뒤에 창을 닫아야 기존 계정이 닉네임을 다시 정하지 않아요.
        if (changed) { ready = false; setTimeout(async () => { await sync(); if (user) document.getElementById('cloud-dialog').close(); }, 0); }
      });
    }, 1500);
    setInterval(() => { if (!document.hidden) sync(); }, 30000);
    document.addEventListener('visibilitychange', () => { if (ready) sync(); });
  });
})();
