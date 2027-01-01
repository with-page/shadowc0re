// 로그인 + 기기 간 자동 저장 (app.js 다음에 로드)
(() => {
  const META = 'shasha_cloud_meta';
  // 게임이 새로 저장하기 전에, 지난번에 남긴 저장 시각을 먼저 읽어 둬요.
  let bootAt = 0;
  let isNew = true;
  try { const s = JSON.parse(localStorage.getItem(STORAGE_KEY)); bootAt = s.savedAt || 0; isNew = !s.hasSetNickname; } catch (e) {}
  // '로그인 정보 기억하기'를 끄면 창을 닫을 때 로그인도 끝나요.
  function keep() {
    return {
      getItem: k => sessionStorage.getItem(k) || localStorage.getItem(k),
      setItem: (k, v) => { const off = localStorage.getItem('shasha_remember') === '0'; (off ? sessionStorage : localStorage).setItem(k, v); (off ? localStorage : sessionStorage).removeItem(k); },
      removeItem: k => { localStorage.removeItem(k); sessionStorage.removeItem(k); }
    };
  }
  const db = (SUPABASE_URL && SUPABASE_KEY && window.supabase) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { storage: keep() } }) : null;
  let user = null, ready = false, busy = false, unsynced = false, tabRev = 0; // tabRev: 이 탭이 마지막으로 맞춘 버전

  const meta = () => { try { return JSON.parse(localStorage.getItem(META)) || {}; } catch (e) { return {}; } };
  const mark = rev => { unsynced = false; tabRev = rev; try { localStorage.setItem(META, JSON.stringify({ uid: user.id, rev, savedAt: state.savedAt })); } catch (e) {} publish().then(undefined, console.error); };
  const status = t => { const el = document.getElementById('cloud-status'); if (el) el.textContent = t; };

  // 평소에는 rev만 확인하고, 전체 데이터는 필요할 때만 받아요 (전송량 절약).
  async function fetchRow(cols) {
    const { data, error } = await db.from('saves').select(cols).eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    return data;
  }
  // 누적 기록은 줄어들 수 없어요. 서버보다 적으면 초기화됐거나 잃어버린 데이터예요.
  const behind = d => [x => x.farm && x.farm.totalStars, x => x.totalPulls, x => x.totalSpent]
    .some(f => (Number(f(state)) || 0) < (Number(f(d)) || 0));
  // 서버 쪽 누적 기록이 더 적으면, 묻지 않고 덮어쓰지 않아요.
  const ahead = d => [x => x.farm && x.farm.totalStars, x => x.totalPulls, x => x.totalSpent]
    .some(f => (Number(f(state)) || 0) > (Number(f(d)) || 0));
  const take = async full => ahead(full.data) ? choose(full) : useServer(full);
  function useServer(row) {
    try { localStorage.setItem('shasha_before_sync', JSON.stringify(state)); } catch (e) {} // 덮기 전 비상 백업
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
        if (row.rev === tabRev) await upload(row.rev);
        else if (unsynced) await choose(await fetchRow('data,rev'));
        else await take(await fetchRow('data,rev'));
      } else {
        const full = await fetchRow('data,rev');
        if (isPristineState()) useServer(full);
        else if (mine && full.rev === m.rev && !behind(full.data)) ready = await upload(full.rev);
        else if (mine && full.rev !== m.rev && bootAt <= m.savedAt + 5000) await take(full);
        else await choose(full);
      }
    } catch (e) {
      console.error(e); unsynced = ready; status('서버 저장 실패 · 잠시 후 다시 시도해요');
    }
    busy = false;
  }

  function view(name) {
    document.getElementById('cloud-login').hidden = name !== 'login';
    document.getElementById('cloud-signup').hidden = name !== 'signup';
    document.getElementById('cloud-to-signup').hidden = !!user || name !== 'login';
    document.getElementById('cloud-to-login').hidden = !!user || name !== 'signup';
    status('');
  }
  function openPanel(title, closeText) {
    if (!db) return showToast('cloud-config.js에 Supabase 값을 먼저 넣어주세요.');
    const d = document.getElementById('cloud-dialog');
    d.querySelector('#cloud-out').hidden = !!user;
    d.querySelector('#cloud-in').hidden = !user;
    d.querySelector('#cloud-who').textContent = user ? user.email : '';
    d.querySelector('#cloud-title').textContent = title || '로그인하고 모험을 이어가 보자.';
    d.querySelector('#cloud-hello').textContent = isNew ? '어서와요 용사님!' : '어서와 용사님! 나 보러온구야ㅡ?';
    view('login');
    d.querySelector('[data-a="close"]').textContent = closeText || '닫기';
    if (!d.open) d.showModal();
  }
  const val = id => document.getElementById(id).value;
  async function login() {
    const email = val('cloud-email').trim(), password = val('cloud-pw');
    if (!email || !password) return status('이메일과 비밀번호를 입력해주세요.');
    status('확인 중…');
    localStorage.setItem('shasha_remember', document.getElementById('cloud-remember').checked ? '1' : '0');
    const { error } = await db.auth.signInWithPassword({ email, password });
    status(error ? '로그인 실패: 이메일과 비밀번호를 확인해주세요.' : '저장 데이터를 확인하는 중…');
  }
  async function signup() {
    const email = val('cloud-new-email').trim(), password = val('cloud-new-pw');
    if (!email || password.length < 6) return status('이메일과 6자 이상 비밀번호를 입력해주세요.');
    if (password !== val('cloud-new-pw2')) return status('비밀번호가 서로 달라요.');
    status('가입 중…');
    // 가입만 하고 로그인은 유지하지 않는 별도 연결을 써요.
    const temp = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, storageKey: 'shasha_signup' } });
    const { data, error } = await temp.auth.signUp({ email, password });
    if (error) return status('가입 실패: ' + error.message);
    view('login');
    document.getElementById('cloud-email').value = email;
    status(data.session ? '가입 완료! 이제 로그인해주세요.' : '확인 메일의 링크를 누른 뒤 로그인해주세요.');
  }

  // ---- 순위 ----
  const TABS = [['stars_earned', '모은 별', '⭐'], ['stars_spent', '사용한 별', '⭐'], ['gold', '보유 골드', 'G'], ['gold_spent', '사용 골드', 'G']];
  function publish() {
    if (!user || !state.hasSetNickname || (typeof isAdminMode !== 'undefined' && isAdminMode)) return Promise.resolve();
    const f = state.farm || {}, n = v => Math.max(0, Math.floor(Number(v) || 0));
    return db.from('ranks').upsert({ user_id: user.id, nickname: String(state.nickname).slice(0, 30), stars_earned: n(f.totalStars),
      stars_spent: n(f.totalStars - f.stars), gold: n(state.gold), gold_spent: n(state.totalSpent) });
  }
  async function showRank(i) {
    const [col, , unit] = TABS[i], list = document.getElementById('rank-list');
    const say = t => { list.textContent = t; };
    document.querySelectorAll('#rank-dialog [data-tab]').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    say('불러오는 중…');
    await publish();
    const { data, error } = await db.from('ranks').select('user_id,nickname,' + col).order(col, { ascending: false }).limit(20);
    if (error) return say('순위를 불러오지 못했어요. 잠시 후 다시 열어주세요.');
    if (!data.length) return say('아직 순위가 없어요.');
    list.textContent = '';
    const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text !== undefined) e.textContent = text; return e; };
    const podium = el('div', 'podium'), rest = el('div', 'rest');
    data.forEach((row, k) => {
      const item = el('div', (k < 3 ? 'top p' + (k + 1) : 'line') + (row.user_id === user.id ? ' me' : ''));
      // 닉네임은 textContent로만 넣어요.
      item.append(el('i', '', k < 3 ? ['👑', '🥈', '🥉'][k] : k + 1), el('span', 'name', row.nickname), el('em', '', Number(row[col]).toLocaleString() + ' ' + unit));
      if (k < 3) item.append(el('u', '', k + 1));
      (k < 3 ? podium : rest).append(item);
    });
    list.append(podium, rest);
  }
  function initRank() {
    const gold = document.getElementById('display-gold').parentElement, box = document.createElement('div');
    box.className = 'shrink-0 self-end flex flex-col items-center gap-1';
    gold.replaceWith(box);
    box.innerHTML = '<button type="button" id="rank-btn" title="순위 보기" aria-label="순위 보기" class="text-xl cursor-pointer active:scale-90">🏆</button>';
    box.appendChild(gold);
    document.body.insertAdjacentHTML('beforeend', `<style>
#rank-dialog{--card:#fff;--edge:#cfd8ff;--ink:#44476a;--mute:#7a7fa3;--soft:#f5f6ff;--me:#f3edff;--head:linear-gradient(160deg,#e2f2ff,#f0eaff 55%,#ffe9f5);margin:auto;width:min(380px,calc(100vw - 28px));max-height:calc(100% - 24px);padding:0;border:3px solid var(--edge);border-radius:30px;background:var(--card);color:var(--ink);text-align:center;box-shadow:0 8px 0 rgba(169,184,245,.35),0 24px 60px rgba(63,70,117,.35)}
html.dark #rank-dialog{--card:#161827;--edge:#343c6b;--ink:#dfe2f5;--mute:#a3a8cc;--soft:#1f2238;--me:#2d2a4d;--head:linear-gradient(160deg,#1d2942,#27233f 55%,#38243a)}
#rank-dialog::backdrop{background:rgba(40,44,80,.6);backdrop-filter:blur(5px)}
#rank-dialog header{position:relative;padding:22px 18px 16px;background:var(--head)}
#rank-dialog header b{display:block;font-size:20px}
#rank-dialog header small{display:block;margin-top:3px;font-size:11px;color:var(--mute)}
#rank-dialog header button{position:absolute;top:12px;right:12px;width:30px;height:30px;border:0;border-radius:50%;background:var(--card);color:var(--mute);cursor:pointer}
#rank-dialog nav{display:flex;margin:14px 14px 0;padding:4px;gap:2px;border-radius:999px;background:var(--soft)}
#rank-dialog nav button{flex:1;padding:8px 0;border:0;border-radius:999px;background:none;color:var(--mute);font-size:11px;font-weight:700;white-space:nowrap;cursor:pointer}
#rank-dialog nav [aria-pressed=true]{background:linear-gradient(90deg,#8cc8ff,#b8b5ff,#f4a7d6);color:#fff;box-shadow:0 3px 8px rgba(150,150,230,.45)}
#rank-list{min-height:220px;max-height:52vh;overflow-y:auto;padding:14px;font-size:13px;color:var(--mute)}
#rank-list i,#rank-list em,#rank-list u{font-style:normal;text-decoration:none}
#rank-list .name{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink);font-weight:700}
#rank-list .podium{display:flex;align-items:flex-end;justify-content:center;gap:8px;margin-bottom:12px}
#rank-list .top{display:flex;flex-direction:column;align-items:center;width:32%;min-width:0;gap:3px}
#rank-list .top i{font-size:26px}
#rank-list .top em{font-size:11px}
#rank-list .top u{display:grid;place-items:center;width:100%;margin-top:4px;border-radius:16px 16px 6px 6px;color:#fff;font-size:22px;font-weight:800}
#rank-list .p1{order:2}#rank-list .p2{order:1}#rank-list .p3{order:3}
#rank-list .p1 i{font-size:34px}
#rank-list .p1 u{height:74px;background:linear-gradient(#ffd978,#f2b84b)}
#rank-list .p2 u{height:54px;background:linear-gradient(#c5d3f5,#9fb0e0)}
#rank-list .p3 u{height:42px;background:linear-gradient(#f4c3a6,#dc9a78)}
#rank-list .top.me u{border-width:2px;box-shadow:0 0 12px rgba(196,181,253,.6)}
#rank-list .line{display:flex;align-items:center;gap:10px;margin-top:6px;padding:10px 14px;border-radius:16px;background:var(--soft);text-align:left}
#rank-list .line i{width:20px;text-align:center;font-weight:800}
#rank-list .line .name{flex:1}
#rank-list .line em{color:var(--ink)}
#rank-list .line.me{background:var(--me);box-shadow:inset 0 0 0 2px #b8b5ff}
#rank-dialog,html.dark #rank-dialog{--card:#0d0e1a;--edge:#2b2e4d;--ink:#eef0ff;--mute:#9a9ec4;--soft:rgba(255,255,255,.05);--me:rgba(184,181,255,.16);--head:transparent;background:#0d0e1a;box-shadow:0 24px 60px rgba(0,0,0,.6)}
#rank-dialog::backdrop{background:rgba(5,6,14,.78)}
#rank-list .top u{border:1px solid;box-shadow:none}
#rank-list .p1 u{background:rgba(255,217,120,.18);border-color:rgba(255,217,120,.55);color:#ffd978}
#rank-list .p2 u{background:rgba(159,190,255,.16);border-color:rgba(159,190,255,.5);color:#a9c4ff}
#rank-list .p3 u{background:rgba(244,167,214,.15);border-color:rgba(244,167,214,.48);color:#f4a7d6}
#rank-list .name{--g:#c4b5fd,#a5b4fc,#7dd3fc;background:linear-gradient(100deg,var(--g),#fff,var(--g));background-size:220% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:rank-shine 2.8s linear infinite}
#rank-list .p1 .name{--g:#ffd978,#ffb86b,#fff0b3}
#rank-list .p2 .name{--g:#7dd3fc,#a5b4fc,#c4b5fd}
#rank-list .p3 .name{--g:#f9a8d4,#d8b4fe,#a5b4fc}
#rank-list .line:nth-child(3n+2) .name{--g:#bef264,#86efac,#5eead4}
#rank-list .line:nth-child(3n) .name{--g:#99f6e4,#5eead4,#67e8f9}
#rank-list .top .name::after{content:" ✦";-webkit-text-fill-color:#fff;animation:rank-twinkle 1.4s ease-in-out infinite;display:inline}
@keyframes rank-shine{from{background-position:100% 0}to{background-position:-120% 0}}
@keyframes rank-twinkle{50%{-webkit-text-fill-color:transparent}}
@media (prefers-reduced-motion:reduce){#rank-list .name,#rank-list .name::after{animation:none!important}}
</style><dialog id="rank-dialog" aria-label="별무리 순위"><header><b>🌌 별무리 은하 순위</b><small>✦ 은하에서 가장 빛나는 용사님 20명 ✦</small><button type="button" data-close aria-label="닫기">✕</button></header>
<nav>${TABS.map((t, k) => `<button type="button" data-tab="${k}">${t[1]}</button>`).join('')}</nav><div id="rank-list"></div></dialog>`);
    const d = document.getElementById('rank-dialog');
    d.addEventListener('click', e => { if (e.target.dataset.tab) showRank(+e.target.dataset.tab); else if ('close' in e.target.dataset) d.close(); });
    document.getElementById('rank-btn').addEventListener('click', () => {
      if (!db) return showToast('서버 설정이 필요해요.');
      if (!user) return openPanel('순위는 로그인하면 볼 수 있어요.');
      d.showModal(); showRank(0);
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    initRank();
    document.body.insertAdjacentHTML('beforeend', `
<style>
#cloud-dialog{--page:linear-gradient(160deg,#eef5ff,#f7f0ff 55%,#fff0f8);--card:#fff;--edge:#cfd8ff;--line:#b8c8ff;--input:#fff;--ink:#44476a;--mute:#7a7fa3;--hint:#b2b8db;--pink:#c4558f;--note:#f3edff;--logo:linear-gradient(135deg,#e2f2ff,#f4eaff,#ffe6f5);--btn:linear-gradient(90deg,#8cc8ff,#b8b5ff,#f4a7d6);--drop:#9ba8e8;--shade:rgba(169,184,245,.35);width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:32px 16px;border:0;overflow-y:auto;color:var(--ink);background:var(--page);text-align:center}
#cloud-dialog [hidden]{display:none!important}
#cloud-dialog *{box-sizing:border-box;margin:0;padding:0}
#cloud-dialog .wrap{max-width:430px;margin:0 auto}
#cloud-dialog .logo{width:66px;height:66px;margin:0 auto 18px;display:grid;place-items:center;font-size:32px;border-radius:50%;background:var(--logo);border:3px solid var(--line);box-shadow:0 6px 18px var(--shade)}
#cloud-dialog h1{font-size:24px;font-weight:900;letter-spacing:.2em}
#cloud-dialog .tag{margin:6px 0 22px;font-size:10px;letter-spacing:.22em;color:var(--mute)}
#cloud-dialog .card{padding:30px;border-radius:24px;border:3px solid var(--edge);background:var(--card);text-align:left;box-shadow:0 8px 0 var(--shade),0 14px 28px var(--shade);position:relative}
#cloud-dialog .card::before,#cloud-dialog .card::after{content:"✦";position:absolute;top:12px;left:16px;color:#a9b8f5}
#cloud-dialog .card::after{left:auto;right:16px;color:#eab4d8}
#cloud-dialog h2{word-break:keep-all;font-size:21px;font-weight:800}
#cloud-title{margin:8px 0 22px!important;font-size:12px;color:var(--mute)}
#cloud-dialog label{display:block;margin-bottom:8px;font-size:11px;font-weight:700}
#cloud-dialog .field{position:relative;margin-bottom:16px}
#cloud-dialog .field input{width:100%;height:48px;padding:0 56px 0 14px;border-radius:999px;border:2px solid var(--line);background:var(--input);color:var(--ink);font-size:16px}
#cloud-dialog .field input::placeholder{color:var(--hint);font-size:13px}
#cloud-dialog button{font:inherit;cursor:pointer;background:none;border:0;color:inherit}
#cloud-dialog :focus-visible{outline:2px solid #a99be8;outline-offset:2px}
#cloud-dialog .eye{position:absolute;right:14px;bottom:15px;font-size:11px;color:var(--mute)}
#cloud-dialog .row{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;font-size:11px}
#cloud-dialog .row label{display:flex;align-items:center;gap:6px;margin:0;color:var(--mute)}
#cloud-dialog .pink{color:var(--pink);font-weight:700;font-size:11px}
#cloud-dialog .main{width:100%;height:50px;border-radius:999px;background:var(--btn);color:#fff;box-shadow:0 5px 0 var(--drop);font-weight:800;font-size:14px}
#cloud-status{margin-top:14px!important;padding:11px 13px!important;border-radius:10px;background:var(--note);font-size:11px}
#cloud-status:empty{display:none}
#cloud-dialog .foot{margin-top:22px;text-align:center;font-size:11px;color:var(--mute)}
#cloud-dialog .close{margin-top:18px;font-size:12px;text-decoration:underline;color:var(--mute)}
html.dark #cloud-dialog{--page:#111322;--card:#161827;--edge:#343c6b;--line:#343c6b;--input:#23274a;--ink:#dfe2f5;--mute:#a3a8cc;--hint:#777ea8;--pink:#eab4d8;--note:#221f2e;--logo:#221f2e;--btn:linear-gradient(90deg,#223344,#25213f,#3d2535);--drop:#343c6b;--shade:rgba(0,0,0,.35)}
</style>
<dialog id="cloud-dialog" aria-label="로그인"><div class="wrap">
<div class="logo" aria-hidden="true">🌙</div><h1>SHADOW CORE</h1><p class="tag">YOUR ADVENTURE BEGINS HERE</p>
<div class="card">
<div id="cloud-out">
<div id="cloud-login"><h2 id="cloud-hello">어서와 용사님! 나 보러온구야ㅡ?</h2><p id="cloud-title"></p>
<div class="field"><label for="cloud-email">이메일</label><input id="cloud-email" type="email" placeholder="가입한 이메일을 입력해 주세요" autocomplete="email"></div>
<div class="field"><label for="cloud-pw">비밀번호</label><input id="cloud-pw" type="password" placeholder="비밀번호를 입력해 주세요" autocomplete="current-password"><button type="button" class="eye" data-a="eye">보기</button></div>
<div class="row"><label><input id="cloud-remember" type="checkbox" checked>로그인 정보 기억하기</label><button type="button" class="pink" data-a="forgot">비밀번호 찾기</button></div>
<button type="button" class="main" data-a="login">로그인하기 ✦</button></div>
<div id="cloud-signup" hidden><h2>새 계정 만들기</h2><p style="margin:8px 0 22px;font-size:12px;color:#b4a9c6">계정을 만들고 어디서든 모험을 이어가자.</p>
<div class="field"><label for="cloud-new-email">이메일</label><input id="cloud-new-email" type="email" placeholder="사용할 이메일을 입력해 주세요" autocomplete="email"></div>
<div class="field"><label for="cloud-new-pw">비밀번호</label><input id="cloud-new-pw" type="password" placeholder="6자 이상 입력해 주세요" autocomplete="new-password"></div>
<div class="field"><label for="cloud-new-pw2">비밀번호 확인</label><input id="cloud-new-pw2" type="password" placeholder="한 번 더 입력해 주세요" autocomplete="new-password"></div>
<button type="button" class="main" data-a="signup">가입하기 ✦</button></div>
</div>
<div id="cloud-in"><p id="cloud-who"></p></div>
<p id="cloud-status" role="status"></p>
<p class="foot" id="cloud-to-signup">아직 계정이 없나요? <button type="button" class="pink" data-a="toSignup">새 계정 만들기</button></p>
<p class="foot" id="cloud-to-login" hidden>이미 계정이 있나요? <button type="button" class="pink" data-a="toLogin">로그인하기</button></p>
</div>
<button type="button" class="close" data-a="close">닫기</button>
</div></dialog>
`);
    const d = document.getElementById('cloud-dialog');
    d.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.target.tagName === 'INPUT') { e.preventDefault(); e.target.closest('#cloud-signup') ? signup() : login(); } });
    d.addEventListener('click', async e => {
      const a = e.target.dataset.a;
      if (a === 'close') d.close();
      else if (a === 'login') login();
      else if (a === 'forgot') status('비밀번호 찾기는 아직 준비 중이에요.');
      else if (a === 'eye') { const i = document.getElementById('cloud-pw'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; e.target.textContent = show ? '숨기기' : '보기'; }
      else if (a === 'signup') signup();
      else if (a === 'toSignup') view('signup');
      else if (a === 'toLogin') view('login');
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
    // 처음 온 사람은 로그인 창을 먼저(닫으면 닉네임 창), 기존 이용자 안내는 app.js의 UPDATE_NOTICE에 있어요.
    db.auth.getSession().then(({ data }) => {
      if (data.session) return;
      if (isNew) openPanel('로그인하고 모험을 시작해 보자.', '로그인 없이 시작하기');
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
