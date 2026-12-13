const MY_ID = 'gr_' + Math.random().toString(36).slice(2, 10);
const TOPIC_PREFIX = 'goalrush_molner11_v1/';

const TOURNAMENT_META = {
  wc:      { id: 'wc',      priority: 3, title: "Чемпионат Мира",   periodText: "Раз в 2 недели", sticker: "🌍", mmr: [500, 250, 120] },
  ucl:     { id: 'ucl',     priority: 2, title: "Лига Чемпионов",   periodText: "Раз в неделю",   sticker: "👑", mmr: [250, 120, 60] },
  daily25: { id: 'daily25', priority: 1, title: "Кубок по футболу", periodText: "Каждые 25ч",     sticker: "🏆", mmr: [120, 60, 30] }
};

const RANKS = [
  { name: "Бронза", min: 0 },
  { name: "Серебро", min: 1100 },
  { name: "Золото", min: 1300 },
  { name: "Платина", min: 1500 },
  { name: "Алмаз", min: 1800 },
  { name: "Легенда", min: 2200 }
];

let playerData = JSON.parse(localStorage.getItem('goalrush_profile_v1')) || null;

function savePlayer() {
  localStorage.setItem('goalrush_profile_v1', JSON.stringify(playerData));
  updateProfileUI();
  publishPresence();
}

function getRankTitle(mmr) {
  let current = RANKS[0].name;
  for (let r of RANKS) {
    if (mmr >= r.min) current = r.name;
  }
  return `${current} (${mmr})`;
}

function updateProfileUI() {
  if (!playerData) return;
  document.getElementById('ui-nick').textContent = playerData.nick;
  document.getElementById('ui-sticker').textContent = playerData.activeSticker || "";
  document.getElementById('ui-rank').textContent = getRankTitle(playerData.mmr);
}

function checkInitialNick() {
  if (!playerData) {
    showModal(`
      <h2 style="margin:0 0 6px;">⚽ Добро пожаловать в GoalRush!</h2>
      <p style="font-size:13px; color:#64748b; margin:0;">Придумай свой игровой никнейм, его увидят соперники на поле и в турнирах:</p>
      <input type="text" id="init-nick-input" class="nick-input" placeholder="Введи никнейм..." maxlength="14">
      <button class="btn btn-yellow" onclick="confirmInitialNick()">Начать игру</button>
    `);
  } else {
    updateProfileUI();
    checkUrlInvite();
  }
}

function confirmInitialNick() {
  const inp = document.getElementById('init-nick-input');
  const val = inp ? inp.value.trim() : "";
  if (!val) {
    alert("Пожалуйста, введи никнейм!");
    return;
  }
  playerData = {
    nick: val.slice(0, 14),
    mmr: 1000,
    activeSticker: "",
    registeredTournaments: {},
    trophies: {
      daily25: { first: 0, second: 0, third: 0 },
      ucl:     { first: 0, second: 0, third: 0 },
      wc:      { first: 0, second: 0, third: 0 }
    }
  };
  savePlayer();
  closeModal();
  updateTournamentsSchedule();
  checkUrlInvite();
}

/* ==========================================================================
   РЕАЛЬНЫЙ ОНЛАЙН И МУЛЬТИПЛЕЕР ЧЕРЕЗ MQTT
   ========================================================================== */
let onlineUsers = {};
let mqttClient = null;
let netRoomId = null;
let isRoomHost = true;
let remoteOpponent = null;

function initNetwork() {
  if (typeof mqtt === 'undefined') return;
  mqttClient = mqtt.connect('wss://broker.emqx.io:8084/mqtt', { clientId: MY_ID });

  mqttClient.on('connect', () => {
    document.getElementById('net-status-dot').classList.add('connected');
    mqttClient.subscribe(TOPIC_PREFIX + 'presence/#');
    mqttClient.subscribe(TOPIC_PREFIX + 'matchmaking/#');
    if (netRoomId) mqttClient.subscribe(TOPIC_PREFIX + 'room/' + netRoomId);
    publishPresence();
    setInterval(publishPresence, 4000);
  });

  mqttClient.on('message', (topic, payload) => {
    try {
      const data = JSON.parse(payload.toString());
      if (topic.startsWith(TOPIC_PREFIX + 'presence/')) {
        const uid = topic.split('/').pop();
        onlineUsers[uid] = { ...data, lastSeen: Date.now() };
        refreshOnlineCounters();
      } else if (topic.startsWith(TOPIC_PREFIX + 'matchmaking/')) {
        handleMatchmakingMsg(data);
      } else if (netRoomId && topic === TOPIC_PREFIX + 'room/' + netRoomId) {
        handleRoomSyncMsg(data);
      }
    } catch (e) {}
  });
}

function publishPresence() {
  if (!mqttClient || !mqttClient.connected || !playerData) return;
  const msg = {
    nick: playerData.nick,
    sticker: playerData.activeSticker || "",
    mmr: playerData.mmr || 1000,
    trophies: playerData.trophies,
    regs: playerData.registeredTournaments || {}
  };
  mqttClient.publish(TOPIC_PREFIX + 'presence/' + MY_ID, JSON.stringify(msg), { retain: false });
}

function refreshOnlineCounters() {
  const now = Date.now();
  let activeCount = 1;
  let regCounts = { wc: 0, ucl: 0, daily25: 0 };

  if (playerData && playerData.registeredTournaments) {
    if (playerData.registeredTournaments.wc) regCounts.wc++;
    if (playerData.registeredTournaments.ucl) regCounts.ucl++;
    if (playerData.registeredTournaments.daily25) regCounts.daily25++;
  }

  for (let uid in onlineUsers) {
    if (uid === MY_ID) continue;
    if (now - onlineUsers[uid].lastSeen < 12000) {
      activeCount++;
      const r = onlineUsers[uid].regs || {};
      if (r.wc) regCounts.wc++;
      if (r.ucl) regCounts.ucl++;
      if (r.daily25) regCounts.daily25++;
    } else {
      delete onlineUsers[uid];
    }
  }

  document.getElementById('ui-total-online').textContent = activeCount;
  window.realRegCounts = regCounts;
  updateTournamentsSchedule();
}
window.realRegCounts = { wc: 0, ucl: 0, daily25: 0 };

function openOnlineModal() {
  if (!playerData) return;
  const now = Date.now();
  let listHTML = `
    <div class="trophy-card" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="openProfileModal()">
      <span><b>👤 ${playerData.nick} ${playerData.activeSticker}</b> (Ты)</span>
      <span class="rank-badge">${getRankTitle(playerData.mmr)}</span>
    </div>`;

  for (let uid in onlineUsers) {
    if (uid === MY_ID) continue;
    const u = onlineUsers[uid];
    if (now - u.lastSeen < 12000) {
      listHTML += `
        <div class="trophy-card" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="openOtherPlayerProfile('${uid}')">
          <span><b>👤 ${u.nick} ${u.sticker || ''}</b></span>
          <span class="rank-badge">${getRankTitle(u.mmr || 1000)}</span>
        </div>`;
    }
  }

  showModal(`
    <h2 style="margin:0 0 6px;">🟢 Игроки онлайн</h2>
    <p style="font-size:12px; color:#64748b; margin:0 0 10px;">Нажми на игрока, чтобы посмотреть его профиль и трофеи</p>
    <div style="max-height:260px; overflow-y:auto;">${listHTML}</div>
    <button class="btn btn-yellow" style="margin-top:10px;" onclick="closeModal()">Закрыть</button>
  `);
}

function openOtherPlayerProfile(uid) {
  const u = onlineUsers[uid];
  if (!u) {
    alert("Игрок вышел из сети.");
    return;
  }
  const t = u.trophies || {
    daily25: { first: 0, second: 0, third: 0 },
    ucl:     { first: 0, second: 0, third: 0 },
    wc:      { first: 0, second: 0, third: 0 }
  };

  let cardsHTML = ['wc', 'ucl', 'daily25'].map(key => {
    const meta = TOURNAMENT_META[key];
    const stats = t[key] || { first: 0, second: 0, third: 0 };
    return `
      <div class="trophy-card">
        <div class="trophy-header"><span>${meta.sticker} ${meta.title}</span></div>
        <div class="medals-grid">
          <div class="medal-pill">🥇 1 место: <b>${stats.first}</b></div>
          <div class="medal-pill">🥈 2 место: <b>${stats.second}</b></div>
          <div class="medal-pill">🥉 3 место: <b>${stats.third}</b></div>
        </div>
      </div>`;
  }).join('');

  showModal(`
    <h2 style="margin:0 0 4px;">👤 ${u.nick} ${u.sticker || ''}</h2>
    <div style="font-size:13px; color:#64748b; margin-bottom:10px;">Ранг: <b>${getRankTitle(u.mmr || 1000)}</b></div>
    <div style="font-size:12px; font-weight:700; color:#334155; text-align:left; margin:8px 0 6px;">Трофеи игрока:</div>
    ${cardsHTML}
    <button class="btn btn-yellow" style="margin-top:8px;" onclick="openOnlineModal()">Назад к списку</button>
  `);
}
function toggleRegistration(tKey) {
  if (!playerData) return;
  if (!playerData.registeredTournaments) playerData.registeredTournaments = {};
  playerData.registeredTournaments[tKey] = !playerData.registeredTournaments[tKey];
  savePlayer();
  refreshOnlineCounters();
}

function updateTournamentsSchedule() {
  const now = new Date();
  const period2w = 14 * 24 * 3600 * 1000;
  const baseWC = new Date(2026, 0, 4, 20, 0, 0).getTime();
  const nextWC = baseWC + (Math.floor((now.getTime() - baseWC) / period2w) + 1) * period2w;

  const nextUCL = getNextWeekday(now, 6, 19, 0);

  const period25h = 25 * 3600 * 1000;
  const base25 = new Date(2026, 0, 1, 18, 0, 0).getTime();
  let next25 = base25 + (Math.floor((now.getTime() - base25) / period25h) + 1) * period25h;

  const CONFLICT_WINDOW = 2 * 3600 * 1000;
  let schedule = [
    { key: 'wc',      time: nextWC },
    { key: 'ucl',     time: nextUCL },
    { key: 'daily25', time: next25 }
  ];

  const resolved = [];
  for (let item of schedule) {
    const conflict = resolved.find(higher => Math.abs(higher.time - item.time) < CONFLICT_WINDOW);
    if (conflict) {
      if (item.key === 'daily25') item.time += period25h;
      if (item.key === 'ucl') item.time += 7 * 24 * 3600 * 1000;
      item.shiftedNote = `Сдвинут из-за: ${TOURNAMENT_META[conflict.key].title}`;
    }
    resolved.push(item);
  }

  resolved.sort((a, b) => a.time - b.time);

  const listEl = document.getElementById('tournaments-list');
  if (!listEl) return;

  listEl.innerHTML = resolved.map((item, idx) => {
    const meta = TOURNAMENT_META[item.key];
    const regCount = window.realRegCounts[item.key] || 0;
    const isReg = playerData && playerData.registeredTournaments && playerData.registeredTournaments[item.key];
    const d = new Date(item.time);
    const timeStr = formatExactDateTime(d, now);
    const msLeft = item.time - now.getTime();
    const diffStr = formatDiff(msLeft);
    const isTop = idx === 0 && meta.priority > 1;
    const nextPowerOf2 = Math.max(2, Math.pow(2, Math.ceil(Math.log2(Math.max(2, regCount)))));
    const isOpenNow = msLeft <= 0 && msLeft > -600000;

    return `
      <div class="t-item ${isTop ? 'priority-highlight' : ''}">
        <div class="t-top-row">
          <div>
            <div class="t-name">${meta.sticker} ${meta.title}</div>
            <div class="t-sub">${meta.periodText} • Приз 1 места: ${meta.sticker}</div>
            ${item.shiftedNote ? `<div style="font-size:10px; color:#d97706; font-weight:700;">⚡ ${item.shiftedNote}</div>` : ''}
          </div>
          <div class="t-time-block">
            <div class="t-exact-time">${timeStr}</div>
            <div class="t-countdown">${isOpenNow ? 'Идёт старт!' : 'через ' + diffStr}</div>
          </div>
        </div>
        <div class="t-bottom-row">
          <div class="reg-counter">
            <span>👥 Записались: <b>${regCount}</b> (сетка ${nextPowerOf2})</span>
          </div>
          <div class="reg-actions">
            <button class="btn-reg ${isReg ? 'registered' : ''}" onclick="toggleRegistration('${item.key}')">
              ${isReg ? '✓ Записан' : 'Записаться'}
            </button>
            ${isReg ? `<button class="btn-enter-t ${isOpenNow ? '' : 'locked'}" onclick="tryEnterTournament('${item.key}', ${isOpenNow})">${isOpenNow ? 'Войти ❯' : 'Ждём время'}</button>` : ''}
          </div>
        </div>
      </div>`;
  }).join('');
}

function tryEnterTournament(tType, isOpenNow) {
  if (!isOpenNow) {
    alert("Турнир ещё не начался! Вход откроется строго в указанное время.");
    return;
  }
  joinTournament(tType);
}

function getNextWeekday(now, targetDay, hour, minute) {
  const res = new Date(now);
  res.setHours(hour, minute, 0, 0);
  let diffDays = (targetDay - now.getDay() + 7) % 7;
  if (diffDays === 0 && res <= now) diffDays = 7;
  res.setDate(res.getDate() + diffDays);
  return res.getTime();
}

function formatExactDateTime(d, now) {
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const isToday = d.toDateString() === now.toDateString();
  const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  return isToday ? `${hh}:${mm}` : `${days[d.getDay()]}, ${hh}:${mm}`;
}

function formatDiff(ms) {
  const totalMin = Math.max(1, Math.floor(ms / 60000));
  const days = Math.floor(totalMin / (60 * 24));
  const hours = Math.floor((totalMin % (60 * 24)) / 60);
  const mins = totalMin % 60;
  if (days > 0) return `${days}д ${hours}ч`;
  return `${hours}ч ${mins}м`;
}

setInterval(updateTournamentsSchedule, 10000);

let tournamentState = {
  active: false,
  type: 'daily25',
  registeredPlayers: 2,
  bracketSize: 2,
  rounds: [],
  currentRoundIdx: 0,
  isThirdPlaceMatch: false
};

function buildUnlimitedBracket(registeredCount) {
  const count = Math.max(2, registeredCount);
  const power = Math.max(1, Math.ceil(Math.log2(count)));
  const bracketSize = Math.pow(2, power);
  const rounds = [];
  for (let p = power; p >= 1; p--) {
    const denom = Math.pow(2, p - 1);
    if (denom === 1) rounds.push('ФИНАЛ');
    else if (denom === 2) rounds.push('Полуфинал');
    else rounds.push(`1/${denom} финала`);
  }
  return { bracketSize, rounds };
}

function joinTournament(tType) {
  const regCount = Math.max(2, window.realRegCounts[tType] || 2);
  const bracket = buildUnlimitedBracket(regCount);

  tournamentState = {
    active: true,
    type: tType,
    registeredPlayers: regCount,
    bracketSize: bracket.bracketSize,
    rounds: bracket.rounds,
    currentRoundIdx: 0,
    isThirdPlaceMatch: false
  };

  if (tType === 'ucl') selectMode(2);
  else selectMode(1);
  startMatchmaking(tType);
}

function openBracketModal() {
  if (!tournamentState.active) return;
  const meta = TOURNAMENT_META[tournamentState.type];

  let roundsHTML = tournamentState.rounds.map((rName, idx) => {
    const teamsLeft = tournamentState.bracketSize / Math.pow(2, idx);
    let statusClass = '';
    let statusBadge = 'Ожидается';

    if (tournamentState.isThirdPlaceMatch && rName === 'ФИНАЛ') {
      rName = 'Матч за 3-е место 🥉';
      statusClass = 'current';
      statusBadge = 'Текущий матч';
    } else if (idx < tournamentState.currentRoundIdx) {
      statusClass = 'done';
      statusBadge = '✅ Пройдено';
    } else if (idx === tournamentState.currentRoundIdx && !tournamentState.isThirdPlaceMatch) {
      statusClass = 'current';
      statusBadge = '🔥 Твой матч';
    }

    return `
      <div class="round-card ${statusClass}">
        <div style="display:flex; justify-content:space-between; font-weight:800;">
          <span>${rName} (${teamsLeft} уч.)</span>
          <span>${statusBadge}</span>
        </div>
      </div>`;
  }).join('');

  showModal(`
    <h2 style="margin:0 0 6px;">${meta.sticker} ${meta.title}</h2>
    <p style="font-size:12px; color:#64748b; margin:0 0 8px;">
      Участников: <b>${tournamentState.registeredPlayers}</b> • Сетка на <b>${tournamentState.bracketSize}</b> мест
    </p>
    <div class="bracket-rounds">${roundsHTML}</div>
    <button class="btn btn-yellow" onclick="closeModal()">Понятно</button>
  `);
}

function openProfileModal() {
  if (!playerData) return;
  const t = playerData.trophies;
  const stickers = [
    { icon: 'Без стикера', unlocked: true, val: '' },
    { icon: '🏆 Кубок', unlocked: t.daily25.first > 0, val: '🏆' },
    { icon: '👑 Корона', unlocked: t.ucl.first > 0, val: '👑' },
    { icon: '🌍 Глобус', unlocked: t.wc.first > 0, val: '🌍' }
  ];

  let pickerHTML = stickers.map(s => {
    const isSel = playerData.activeSticker === s.val ? 'selected' : '';
    const isLock = !s.unlocked ? 'locked' : '';
    const clickAttr = s.unlocked ? `onclick="selectSticker('${s.val}')"` : '';
    return `<button class="sticker-opt ${isSel} ${isLock}" ${clickAttr}>${s.icon}${!s.unlocked ? ' 🔒' : ''}</button>`;
  }).join('');

  let cardsHTML = ['wc', 'ucl', 'daily25'].map(key => {
    const meta = TOURNAMENT_META[key];
    const stats = t[key];
    return `
      <div class="trophy-card">
        <div class="trophy-header"><span>${meta.sticker} ${meta.title} (${meta.periodText})</span></div>
        <div class="medals-grid">
          <div class="medal-pill">🥇 1 место: <b>${stats.first}</b></div>
          <div class="medal-pill">🥈 2 место: <b>${stats.second}</b></div>
          <div class="medal-pill">🥉 3 место: <b>${stats.third}</b></div>
        </div>
      </div>`;
  }).join('');

  showModal(`
    <h2 style="margin:0 0 4px;">👤 ${playerData.nick} ${playerData.activeSticker}</h2>
    <div style="font-size:13px; color:#64748b; margin-bottom:8px;">
      Ранг: <b>${getRankTitle(playerData.mmr)}</b> • <span style="color:#2563eb; cursor:pointer;" onclick="changeNick()">Сменить ник</span>
    </div>
    <div style="font-size:12px; font-weight:700; color:#334155;">Активный стикер возле ника:</div>
    <div class="sticker-picker">${pickerHTML}</div>
    <div style="font-size:12px; font-weight:700; color:#334155; text-align:left; margin:8px 0 6px;">Мои награды в турнирах:</div>
    ${cardsHTML}
    <button class="btn btn-yellow" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>
  `);
}

function selectSticker(val) { playerData.activeSticker = val; savePlayer(); openProfileModal(); }

function changeNick() {
  const newNick = prompt("Введи новый никнейм:", playerData.nick);
  if (newNick && newNick.trim()) {
    playerData.nick = newNick.trim().slice(0, 14);
    savePlayer();
    openProfileModal();
  }
}

let selectedMode = 1;
let currentMatchType = 'ranked';
let lobbyInterval = null;
let lobbySeconds = 6;
let searchingNet = false;

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goHome() {
  cancelMatchmaking();
  tournamentState.active = false;
showScreen('home-screen');
}
function selectMode(m) {
selectedMode = m;
document.getElementById('mode-1v1').classList.toggle('active', m === 1);
document.getElementById('mode-2v2').classList.toggle('active', m === 2);
}
function startMatchmaking(type) {
currentMatchType = type;
if (type === 'ranked') tournamentState.active = false;
remoteOpponent = null;
isRoomHost = true;
netRoomId = 'room_' + MY_ID;
searchingNet = true;
showScreen('lobby-screen');
document.getElementById('friends-actions').style.display = 'none';
document.getElementById('lobby-timer-text').style.display = 'block';
const bracketBar = document.getElementById('tournament-bracket-bar');
if (tournamentState.active) {
bracketBar.style.display = 'flex';
const currentStageName = tournamentState.isThirdPlaceMatch ? "Матч за 3-е место" : tournamentState.rounds[tournamentState.currentRoundIdx];
document.getElementById('bracket-players-info').textContent = Участников: ${tournamentState.registeredPlayers} • ${currentStageName};
document.getElementById('lobby-title').textContent = TOURNAMENT_META[type].title;
document.getElementById('lobby-subtitle').textContent = Сетка ${tournamentState.bracketSize} • ${currentStageName};
} else {
bracketBar.style.display = 'none';
document.getElementById('lobby-title').textContent = "GoalRush";
document.getElementById('lobby-subtitle').textContent = "Поиск реальных игроков...";
}
renderLobbySlots(false);
lobbySeconds = 6;
clearInterval(lobbyInterval);
lobbyInterval = setInterval(() => {
if (searchingNet && mqttClient && mqttClient.connected && !remoteOpponent) {
mqttClient.publish(TOPIC_PREFIX + 'matchmaking/seek', JSON.stringify({
sender: MY_ID,
nick: playerData.nick,
sticker: playerData.activeSticker || "",
mode: selectedMode,
type: type,
roomId: netRoomId
}));
}
lobbySeconds--;
if (lobbySeconds > 0) {
document.getElementById('lobby-timer-text').textContent = remoteOpponent
? Соперник ${remoteOpponent.nick} найден! Старт через ${lobbySeconds} с
: Старт через ${lobbySeconds} с • кого не найдём — сыграют боты;
} else {
clearInterval(lobbyInterval);
searchingNet = false;
launchGame();
}
}, 1000);
}
function handleMatchmakingMsg(data) {
if (!searchingNet || data.sender === MY_ID) return;
if (data.mode === selectedMode && data.type === currentMatchType && !remoteOpponent) {
if (MY_ID < data.sender) {
isRoomHost = true;
netRoomId = 'room_' + MY_ID + '' + data.sender;
} else {
isRoomHost = false;
netRoomId = 'room' + data.sender + '_' + MY_ID;
}
remoteOpponent = { id: data.sender, nick: data.nick, sticker: data.sticker };
mqttClient.subscribe(TOPIC_PREFIX + 'room/' + netRoomId);
renderLobbySlots(false);
}
}
function openFriendsRoom(customRoomCode) {
currentMatchType = 'friends';
tournamentState.active = false;
selectedMode = 2;
remoteOpponent = null;
isRoomHost = !customRoomCode;
netRoomId = customRoomCode || ('friend_' + Math.floor(1000 + Math.random() * 9000));
if (mqttClient && mqttClient.connected) {
mqttClient.subscribe(TOPIC_PREFIX + 'room/' + netRoomId);
mqttClient.publish(TOPIC_PREFIX + 'room/' + netRoomId, JSON.stringify({
sender: MY_ID,
joinFriend: { id: MY_ID, nick: playerData.nick, sticker: playerData.activeSticker || "" }
}));
}
showScreen('lobby-screen');
document.getElementById('tournament-bracket-bar').style.display = 'none';
document.getElementById('lobby-title').textContent = "GoalRush";
document.getElementById('lobby-subtitle').textContent = Комната друзей #${netRoomId.split('_')[1]};
document.getElementById('lobby-timer-text').textContent = isRoomHost
? "Отправь ссылку другу — свободные места займут боты."
: "Ожидаем, когда создатель комнаты нажмёт «Начать игру»...";
document.getElementById('friends-actions').style.display = isRoomHost ? 'block' : 'none';
renderLobbySlots(true);
}
function checkUrlInvite() {
const params = new URLSearchParams(window.location.search);
const roomParam = params.get('room');
if (roomParam && roomParam.startsWith('friend_')) {
window.history.replaceState({}, document.title, window.location.pathname);
openFriendsRoom(roomParam);
}
}
function renderLobbySlots(isFriends) {
const sticker = playerData && playerData.activeSticker ?  ${playerData.activeSticker} : "";
const myNick = playerData ? playerData.nick : "Ты";
const emptyText = isFriends ? "бот" : "ищем";
let blueSlots = <div class="player-slot" onclick="openProfileModal()"><div class="avatar-card filled">🏃</div><div class="slot-name">${myNick}${sticker}</div></div>;
let orangeSlots = remoteOpponent
? <div class="player-slot" onclick="openOtherPlayerProfile('${remoteOpponent.id}')"><div class="avatar-card filled-orange">🏃</div><div class="slot-name">${remoteOpponent.nick} ${remoteOpponent.sticker}</div></div>
: <div class="player-slot"><div class="avatar-card searching-orange"></div><div class="slot-name">${emptyText}</div></div>;
if (selectedMode === 2) {
blueSlots += <div class="player-slot"><div class="avatar-card searching-blue"></div><div class="slot-name">${emptyText}</div></div>;
orangeSlots += <div class="player-slot"><div class="avatar-card searching-orange"></div><div class="slot-name">${emptyText}</div></div>;
}
document.getElementById('lobby-teams').innerHTML =  <div class="team-box blue-team"><div class="team-title">ТВОЯ КОМАНДА</div>${blueSlots}</div> <div class="vs-badge">VS</div> <div class="team-box orange-team"><div class="team-title">СОПЕРНИКИ</div>${orangeSlots}</div>;
}
function copyInviteLink() {
const inviteUrl = ${window.location.origin}${window.location.pathname}?room=${netRoomId};
navigator.clipboard?.writeText(inviteUrl);
alert("Ссылка-приглашение в комнату скопирована! Отправь её другу.");
}
function cancelMatchmaking() { clearInterval(lobbyInterval); searchingNet = false; showScreen('home-screen'); }
function showModal(html) { document.getElementById('modal-content').innerHTML = html; document.getElementById('modal').classList.add('active'); }
function closeModal() { document.getElementById('modal').classList.remove('active'); }
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let gameActive = false;
let gamePaused = false;
let soundEnabled = true;
let scoreBlue = 0;
let scoreOrange = 0;
let matchSeconds = 180;
let timerInterval = null;
let animFrame = null;
let isOvertime = false;

let field = { w: 400, h: 750, goalW: 135 };
let ball = { x: 200, y: 375, vx: 0, vy: 0, r: 11, owner: null, pickupCd: 0 };
let players = [];
let goalkeepers = [];
let kickCharge = 0;
let isChargingKick = false;

let joy = { active: false, dx: 0, dy: 0 };
const joyZone = document.getElementById('joystick-zone');
const joyKnob = document.getElementById('joystick-knob');

function handleJoyMove(clientX, clientY) {
  const rect = joyZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let dx = clientX - cx;
  let dy = clientY - cy;
  const dist = Math.hypot(dx, dy);
  const maxDist = 42;
  if (dist > maxDist) { dx = (dx / dist) * maxDist; dy = (dy / dist) * maxDist; }
  joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joy.dx = dx / maxDist;
  joy.dy = dy / maxDist;
}

joyZone.addEventListener('pointerdown', e => { joy.active = true; joyZone.setPointerCapture(e.pointerId); handleJoyMove(e.clientX, e.clientY); });
joyZone.addEventListener('pointermove', e => { if (joy.active) handleJoyMove(e.clientX, e.clientY); });
joyZone.addEventListener('pointerup', () => { joy.active = false; joy.dx = 0; joy.dy = 0; joyKnob.style.transform = `translate(0px, 0px)`; });

const keys = {};
window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'Space' && !isChargingKick) { isChargingKick = true; kickCharge = 0; }
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') triggerDash();
});
window.addEventListener('keyup', e => {
  keys[e.code] = false;
  if (e.code === 'Space' && isChargingKick) { executeKick(); isChargingKick = false; kickCharge = 0; }
});

const btnKick = document.getElementById('btn-kick');
btnKick.addEventListener('pointerdown', e => { e.preventDefault(); isChargingKick = true; kickCharge = 0; });
btnKick.addEventListener('pointerup', e => { e.preventDefault(); if (isChargingKick) { executeKick(); isChargingKick = false; kickCharge = 0; } });

// Рывок: ускорение на 1.5 секунды (90 кадров) + перезарядка 1.5 секунды (90 кадров)
function triggerDash() {
  const me = players[0];
  if (!me || me.dashCd > 0 || me.dashTimer > 0) return;
  me.dashTimer = 90;
  me.dashCd = 90;
  playBeep(520, 0.06);
}

function getAimAngle(p) {
  if (Math.hypot(p.vx, p.vy) > 0.25) {
    return Math.atan2(p.vy, p.vx);
  }
  return p.team === 'blue' ? -Math.PI / 2 : Math.PI / 2;
}

function executeKick() {
  const me = players[0];
  if (!me) return;
  me.kickAnim = 12;
  const dist = Math.hypot(ball.x - me.x, ball.y - me.y);

  if (ball.owner === me || dist < me.r + ball.r + 24) {
    const angle = getAimAngle(me);
    const power = kickCharge > 10 ? 16.5 : 10.2;
    ball.owner = null;
    ball.pickupCd = 16;
    ball.x = me.x + Math.cos(angle) * (me.r + ball.r + 4);
    ball.y = me.y + Math.sin(angle) * (me.r + ball.r + 4);
    ball.vx = Math.cos(angle) * power;
    ball.vy = Math.sin(angle) * power;
    playBeep(kickCharge > 10 ? 220 : 440, 0.08);
  }
}

function launchGame() {
  if (currentMatchType === 'friends' && isRoomHost && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'room/' + netRoomId, JSON.stringify({ sender: MY_ID, startFriendGame: true }));
  }

  showScreen('game-screen');
  const rect = document.getElementById('game-screen').getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  field.w = canvas.width;
  field.h = canvas.height;

  const hudBracketBtn = document.getElementById('hud-bracket-btn');
  if (tournamentState.active) {
    hudBracketBtn.style.display = 'block';
    document.getElementById('hud-stage').textContent = tournamentState.isThirdPlaceMatch ? "За 3 место" : tournamentState.rounds[tournamentState.currentRoundIdx];
  } else {
    hudBracketBtn.style.display = 'none';
    document.getElementById('hud-stage').textContent = "до 3 голов";
  }

  scoreBlue = 0;
  scoreOrange = 0;
  matchSeconds = 180;
  isOvertime = false;
  updateScoreHUD();
  setupPositions();
  startCountdown();
}

function setupPositions() {
  ball.x = field.w / 2;
  ball.y = field.h / 2;
  ball.vx = 0;
  ball.vy = 0;
  ball.owner = null;
  ball.pickupCd = 0;

  const sticker = playerData && playerData.activeSticker ? ` ${playerData.activeSticker}` : "";
  const myName = `${playerData ? playerData.nick : 'Ты'}${sticker}`;
  const oppName = remoteOpponent ? `${remoteOpponent.nick} ${remoteOpponent.sticker}` : "Алекс (Бот)";

  players = [
    { x: field.w / 2, y: field.h * 0.65, vx: 0, vy: 0, r: 17, team: 'blue', isUser: true, isRemote: false, name: myName, dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 },
    { x: field.w / 2, y: field.h * 0.35, vx: 0, vy: 0, r: 17, team: 'orange', isUser: false, isRemote: !!remoteOpponent, name: oppName, dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 }
  ];

  goalkeepers = [
    { x: field.w / 2, y: field.h - 56, r: 16, team: 'blue', step: 0, diveX: 0, diveTimer: 0, saveIgnoreTimer: 0 },
    { x: field.w / 2, y: 56, r: 16, team: 'orange', step: 0, diveX: 0, diveTimer: 0, saveIgnoreTimer: 0 }
  ];

  if (selectedMode === 2) {
    players[0].x = field.w * 0.35;
    players.push({ x: field.w * 0.65, y: field.h * 0.68, vx: 0, vy: 0, r: 17, team: 'blue', isUser: false, isRemote: false, name: "Макс (Бот)", dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 });
    players[1].x = field.w * 0.35;
    players.push({ x: field.w * 0.65, y: field.h * 0.32, vx: 0, vy: 0, r: 17, team: 'orange', isUser: false, isRemote: false, name: "Ден (Бот)", dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 });
  }
}

function handleRoomSyncMsg(data) {
  if (data.sender === MY_ID) return;

  if (data.joinFriend && currentMatchType === 'friends' && !remoteOpponent) {
    remoteOpponent = data.joinFriend;
    renderLobbySlots(true);
    if (isRoomHost && mqttClient && mqttClient.connected) {
      mqttClient.publish(TOPIC_PREFIX + 'room/' + netRoomId, JSON.stringify({
        sender: MY_ID,
        joinFriend: { id: MY_ID, nick: playerData.nick, sticker: playerData.activeSticker || "" }
      }));
    }
    return;
  }

  if (data.startFriendGame && currentMatchType === 'friends' && !isRoomHost && !gameActive) {
    launchGame();
    return;
  }

  if (!gameActive) return;
  const opp = players[1];
  if (opp && data.me) {
    opp.x = (1 - data.me.nx) * field.w;
    opp.y = (1 - data.me.ny) * field.h;
    opp.step += 0.25;
  }
  if (!isRoomHost && data.ball) {
    ball.x = (1 - data.ball.nx) * field.w;
    ball.y = (1 - data.ball.ny) * field.h;
  }
}

function startCountdown() {
  gamePaused = true;
  gameActive = true;
  const ov = document.getElementById('countdown-overlay');
  ov.style.display = 'flex';
  let c = 3;
  ov.textContent = c;

  const cdInt = setInterval(() => {
    c--;
    if (c > 0) ov.textContent = c;
    else { clearInterval(cdInt); ov.style.display = 'none'; gamePaused = false; }
  }, 800);

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!gamePaused && gameActive && !isOvertime) {
      matchSeconds--;
      updateScoreHUD();
      if (matchSeconds <= 0) {
        if (scoreBlue === scoreOrange) {
          isOvertime = true;
          document.getElementById('hud-timer').textContent = "ЗОЛОТОЙ";
          document.getElementById('hud-stage').textContent = "До 1 гола!";
        } else {
          finishMatch();
        }
      }
    }
  }, 1000);

  cancelAnimationFrame(animFrame);
  gameLoop();
}

function updateScoreHUD() {
  document.getElementById('hud-score-blue').textContent = scoreBlue;
  document.getElementById('hud-score-orange').textContent = scoreOrange;
  if (!isOvertime) {
    const m = Math.floor(matchSeconds / 60);
    const s = String(matchSeconds % 60).padStart(2, '0');
    document.getElementById('hud-timer').textContent = `${m}:${s}`;
  }
}
let netSyncTick = 0;

function gameLoop() {
  if (!gameActive) return;
  if (!gamePaused) updatePhysics();
  drawField();
  animFrame = requestAnimationFrame(gameLoop);
}

function updateDashUI(me) {
  const dashBtn = document.getElementById('btn-dash');
  const dashFill = document.getElementById('dash-cd-fill');
  const dashLabel = document.getElementById('dash-label');
  if (!me || !dashBtn || !dashFill || !dashLabel) return;

  if (me.dashTimer > 0) {
    dashBtn.classList.add('active-dash');
    dashBtn.classList.remove('on-cooldown');
    const leftPct = Math.round((me.dashTimer / 90) * 100);
    dashFill.style.height = leftPct + '%';
    dashLabel.textContent = 'РЫВОК!';
  } else if (me.dashCd > 0) {
    dashBtn.classList.remove('active-dash');
    dashBtn.classList.add('on-cooldown');
    const readyPct = Math.round(((90 - me.dashCd) / 90) * 100);
    dashFill.style.height = readyPct + '%';
    dashLabel.textContent = (me.dashCd / 60).toFixed(1) + 'с';
  } else {
    dashBtn.classList.remove('active-dash');
    dashBtn.classList.remove('on-cooldown');
    dashFill.style.height = '100%';
    dashLabel.textContent = 'РЫВОК';
  }
}

function updatePhysics() {
  if (isChargingKick) kickCharge = Math.min(30, kickCharge + 1);
  if (ball.pickupCd > 0) ball.pickupCd--;

  const me = players[0];
  updateDashUI(me);

  let ix = joy.dx;
  let iy = joy.dy;
  if (keys['ArrowLeft'] || keys['KeyA']) ix = -1;
  if (keys['ArrowRight'] || keys['KeyD']) ix = 1;
if (keys['ArrowUp'] || keys['KeyW']) iy = -1;
if (keys['ArrowDown'] || keys['KeyS']) iy = 1;
const len = Math.hypot(ix, iy);
if (len > 1) { ix /= len; iy /= len; }
const speed = me.dashTimer > 0 ? 6.6 : 3.8;
me.vx = ix * speed;
me.vy = iy * speed;
// Умный ИИ ботов: ведение мяча, обводка игроков и вратарей с шансом 50/50
const stageBonus = tournamentState.active ? Math.min(0.8, tournamentState.currentRoundIdx * 0.1) : 0;
const botBaseSpeed = 3.1 + stageBonus;
for (let i = 1; i < players.length; i++) {
const bot = players[i];
if (bot.isRemote) continue;
if (bot.stunTimer > 0) {
bot.stunTimer--;
bot.vx = 0;
bot.vy = 0;
continue;
}
if (ball.owner === bot) {
// Бот ведёт мяч к воротам соперника
const enemyGoalY = bot.team === 'orange' ? field.h - 48 : 48;
const enemyGk = goalkeepers.find(g => g.team !== bot.team);
let targetX = field.w / 2;
let targetY = enemyGoalY;
// Если на пути защитник или вратарь — бот пытается сделать финт обводки в сторону (50/50)
const nearestDefender = players.find(p => p.team !== bot.team && Math.hypot(p.x - bot.x, p.y - bot.y) < 88);
const distToGk = enemyGk ? Math.hypot(enemyGk.x - bot.x, enemyGk.y - bot.y) : 999;
if (bot.feintTimer > 0) {
bot.feintTimer--;
targetX = Math.max(40, Math.min(field.w - 40, bot.x + bot.feintDir * 110));
targetY = bot.y + (bot.team === 'orange' ? 65 : -65);
} else if (nearestDefender || distToGk < 115) {
if (Math.random() < 0.5) {
// Удачный финт обводки в сторону
bot.feintDir = bot.x < field.w / 2 ? 1 : -1;
bot.feintTimer = 28;
} else {
// Неудачный финт — бот теряет контроль и отпускает мяч вперёд
ball.owner = null;
ball.pickupCd = 20;
ball.vx = (Math.random() - 0.5) * 4;
ball.vy = (bot.team === 'orange' ? 1 : -1) * 4.5;
bot.stunTimer = 18;
continue;
}
}
// Если бот обвёл защитников и вышел на ударную позицию у штрафной — бьёт в угол ворот мимо вратаря
const distToGoal = Math.abs(enemyGoalY - bot.y);
if (distToGoal < 145 && bot.feintTimer <= 0) {
bot.kickAnim = 12;
const cornerOffset = (enemyGk && enemyGk.x > field.w / 2) ? -field.goalW * 0.34 : field.goalW * 0.34;
const shotX = (field.w / 2) + cornerOffset;
const ang = Math.atan2(enemyGoalY - bot.y, shotX - bot.x);
ball.owner = null;
ball.pickupCd = 18;
ball.vx = Math.cos(ang) * 12.5;
ball.vy = Math.sin(ang) * 12.5;
playBeep(380, 0.07);
continue;
}
const dx = targetX - bot.x;
const dy = targetY - bot.y;
const d = Math.hypot(dx, dy) || 1;
bot.vx = (dx / d) * (botBaseSpeed * 0.95);
bot.vy = (dy / d) * (botBaseSpeed * 0.95);
} else {
// Мяч у соперника или свободен — бот бежит на перехват и включает рывок рядом с мячом
const dx = ball.x - bot.x;
const dy = ball.y - bot.y;
const d = Math.hypot(dx, dy) || 1;
if (d < 85 && bot.dashCd <= 0 && ball.owner && ball.owner.team !== bot.team) {
bot.dashTimer = 45;
bot.dashCd = 120;
}
const curSpd = bot.dashTimer > 0 ? botBaseSpeed * 1.45 : botBaseSpeed;
bot.vx = (dx / d) * curSpd;
bot.vy = (dy / d) * curSpd;
}
}
// Движение игроков, приклеивание мяча и отбор рывком / перехват
for (let p of players) {
if (p.dashTimer > 0) p.dashTimer--;
if (p.dashCd > 0) p.dashCd--;
if (p.kickAnim > 0) p.kickAnim--;
if (!p.isRemote) {
p.x = Math.max(24, Math.min(field.w - 24, p.x + p.vx));
p.y = Math.max(55, Math.min(field.h - 55, p.y + p.vy));
if (Math.hypot(p.vx, p.vy) > 0.2) p.step += 0.28;
}
const dist = Math.hypot(ball.x - p.x, ball.y - p.y);
// Если мяч никому не принадлежит — игрок подбирает (приклеивает) его при касании
if (!ball.owner && ball.pickupCd <= 0 && dist < p.r + ball.r + 3) {
ball.owner = p;
ball.vx = 0;
ball.vy = 0;
}
// Отбор мяча рывком: если игрок на рывке врезается во владельца мяча другой команды
if (ball.owner && ball.owner !== p && ball.owner.team !== p.team) {
const distToOwner = Math.hypot(ball.owner.x - p.x, ball.owner.y - p.y);
if (distToOwner < p.r + ball.owner.r + 6 && p.dashTimer > 0) {
ball.owner.stunTimer = 22;
ball.owner = p;
ball.pickupCd = 15;
playBeep(480, 0.08);
}
}
}
// Если мяч прикреплён к игроку — он катится прямо перед его ногами
if (ball.owner) {
const aim = getAimAngle(ball.owner);
ball.x = ball.owner.x + Math.cos(aim) * (ball.owner.r + ball.r - 2);
ball.y = ball.owner.y + Math.sin(aim) * (ball.owner.r + ball.r - 2);
ball.vx = ball.owner.vx;
ball.vy = ball.owner.vy;
} else {
ball.x += ball.vx;
ball.y += ball.vy;
ball.vx *= 0.975;
ball.vy *= 0.975;
}
// Вратари: реагируют на мяч, прыгают (анимация броска) с шансом 45% сейва / 55% пропустить
const minGkX = (field.w - field.goalW) / 2 + 16;
const maxGkX = (field.w + field.goalW) / 2 - 16;
for (let gk of goalkeepers) {
if (gk.saveIgnoreTimer > 0) gk.saveIgnoreTimer--;
if (gk.diveTimer > 0) {
gk.diveTimer--;
gk.x = Math.max(minGkX, Math.min(maxGkX, gk.x + gk.diveX));
} else {
const targetX = Math.max(minGkX, Math.min(maxGkX, ball.x));
const dx = targetX - gk.x;
if (Math.abs(dx) > 2) {
gk.x += Math.sign(dx) * 2.5;
gk.step += 0.22;
}
}
// Если мяч летит в створ ворот — вратарь совершает прыжок в сторону мяча
const ballApproaching = (gk.team === 'blue' && ball.vy > 3 && ball.y > field.h * 0.65) ||
(gk.team === 'orange' && ball.vy < -3 && ball.y < field.h * 0.35);
if (ballApproaching && gk.diveTimer <= 0 && gk.saveIgnoreTimer <= 0 && Math.abs(ball.x - gk.x) > 14) {
gk.diveTimer = 18;
gk.diveX = Math.sign(ball.x - gk.x) * 4.2;
}
const dist = Math.hypot(ball.x - gk.x, ball.y - gk.y);
if (dist < gk.r + ball.r + 3 && gk.saveIgnoreTimer <= 0) {
const isSave = Math.random() < 0.45; // 45% сейв, 55% гол
if (isSave) {
const outDir = gk.team === 'blue' ? -1 : 1;
const spread = (ball.x - gk.x) * 0.22;
ball.owner = null;
ball.pickupCd = 14;
ball.vx = spread;
ball.vy = outDir * 10.5;
playBeep(340, 0.08);
} else {
// Вратарь прыгнул, но не дотянулся — мяч проходит в ворота
gk.saveIgnoreTimer = 30;
ball.owner = null;
}
}
}
// Отскок мяча от боковых линий и голов в ворота
if (ball.x - ball.r < 16) { ball.x = 16 + ball.r; ball.vx *= -0.8; ball.owner = null; }
if (ball.x + ball.r > field.w - 16) { ball.x = field.w - 16 - ball.r; ball.vx *= -0.8; ball.owner = null; }
const inGoalX = ball.x > (field.w - field.goalW) / 2 && ball.x < (field.w + field.goalW) / 2;
if (ball.y - ball.r < 48) {
if (inGoalX) { scoreBlue++; onGoal(); return; }
else { ball.y = 48 + ball.r; ball.vy *= -0.8; ball.owner = null; }
}
if (ball.y + ball.r > field.h - 48) {
if (inGoalX) { scoreOrange++; onGoal(); return; }
else { ball.y = field.h - 48 - ball.r; ball.vy *= -0.8; ball.owner = null; }
}
netSyncTick++;
if (remoteOpponent && mqttClient && mqttClient.connected && netSyncTick % 3 === 0) {
const payload = {
sender: MY_ID,
me: { nx: me.x / field.w, ny: me.y / field.h }
};
if (isRoomHost) {
payload.ball = { nx: ball.x / field.w, ny: ball.y / field.h };
}
mqttClient.publish(TOPIC_PREFIX + 'room/' + netRoomId, JSON.stringify(payload));
}
}
function onGoal() {
updateScoreHUD();
playBeep(600, 0.25);
ball.owner = null;
const banner = document.getElementById('goal-banner');
if (banner) {
banner.style.display = 'flex';
gamePaused = true;
setTimeout(() => {
banner.style.display = 'none';
if (scoreBlue >= 3 || scoreOrange >= 3 || isOvertime) {
isOvertime = false;
finishMatch();
} else {
setupPositions();
startCountdown();
}
}, 1400);
} else {
if (scoreBlue >= 3 || scoreOrange >= 3 || isOvertime) {
isOvertime = false;
finishMatch();
} else {
setupPositions();
startCountdown();
}
}
}
function drawAimArrow(p) {
const angle = getAimAngle(p);
const chargeRatio = isChargingKick ? Math.min(1, kickCharge / 25) : 0.35;
const arrowLen = 36 + chargeRatio * 52;
const startX = p.x + Math.cos(angle) * (p.r + 6);
const startY = p.y + Math.sin(angle) * (p.r + 6);
const endX = p.x + Math.cos(angle) * (p.r + arrowLen);
const endY = p.y + Math.sin(angle) * (p.r + arrowLen);
ctx.save();
ctx.strokeStyle = isChargingKick && kickCharge > 10 ? '#facc15' : 'rgba(255, 255, 255, 0.88)';
ctx.fillStyle = ctx.strokeStyle;
ctx.lineWidth = isChargingKick ? 4.5 : 3;
ctx.setLineDash([6, 4]);
ctx.beginPath();
ctx.moveTo(startX, startY);
ctx.lineTo(endX, endY);
ctx.stroke();
ctx.setLineDash([]);
// Наконечник стрелки
const headLen = 11;
ctx.beginPath();
ctx.moveTo(endX, endY);
ctx.lineTo(endX - headLen * Math.cos(angle - Math.PI / 6), endY - headLen * Math.sin(angle - Math.PI / 6));
ctx.lineTo(endX - headLen * Math.cos(angle + Math.PI / 6), endY - headLen * Math.sin(angle + Math.PI / 6));
ctx.closePath();
ctx.fill();
ctx.restore();
}
function drawHumanPlayer(p, isGoalkeeper) {
ctx.save();
// Анимация прыжка вратаря в сторону
if (isGoalkeeper && p.diveTimer > 0) {
ctx.translate(p.x, p.y);
ctx.rotate(Math.sign(p.diveX) * 0.65);
ctx.translate(-p.x, -p.y);
}
const dirY = p.team === 'blue' ? -1 : 1;
const footOffset = Math.sin(p.step) * 5;
const kickShift = p.kickAnim > 0 ? dirY * 7 : 0;
// Подсветка под игроком (голубая при рывке)
ctx.beginPath();
ctx.arc(p.x, p.y + 6, p.r + (p.dashTimer > 0 ? 6 : 3), 0, Math.PI * 2);
ctx.fillStyle = p.dashTimer > 0
? 'rgba(56, 189, 248, 0.55)'
: (p.team === 'blue' ? 'rgba(37, 99, 235, 0.35)' : 'rgba(249, 115, 22, 0.35)');
ctx.fill();
// Круговая шкала зарядки удара
if (p.isUser && isChargingKick) {
ctx.beginPath();
ctx.arc(p.x, p.y + 6, p.r + 8, -Math.PI / 2, -Math.PI / 2 + (kickCharge / 30) * Math.PI * 2);
ctx.strokeStyle = '#facc15';
ctx.lineWidth = 4;
ctx.stroke();
}
// Стрелка направления полёта мяча (когда мяч у игрока или зажата кнопка удара)
if (p.isUser && (ball.owner === p || isChargingKick)) {
drawAimArrow(p);
}
ctx.fillStyle = '#111827';
ctx.beginPath();
ctx.arc(p.x - 6, p.y + 6 + footOffset, 4.5, 0, Math.PI * 2);
ctx.arc(p.x + 6, p.y + 6 - footOffset + kickShift, 4.5, 0, Math.PI * 2);
ctx.fill();
const shirtColor = isGoalkeeper
? (p.team === 'blue' ? '#06b6d4' : '#eab308')
: (p.team === 'blue' ? '#2563eb' : '#f97316');
ctx.fillStyle = shirtColor;
ctx.beginPath();
ctx.roundRect(p.x - 13, p.y - 7, 26, 15, 7);
ctx.fill();
ctx.lineWidth = 2;
ctx.strokeStyle = '#1e293b';
ctx.stroke();
// Вытянутые руки вратаря в прыжке
const handOffset = (isGoalkeeper && p.diveTimer > 0) ? 17 : 14;
ctx.fillStyle = isGoalkeeper ? '#fff' : '#fed7aa';
ctx.beginPath();
ctx.arc(p.x - handOffset, p.y - (isGoalkeeper && p.diveTimer > 0 ? 3 : 0), 4.5, 0, Math.PI * 2);
ctx.arc(p.x + handOffset, p.y - (isGoalkeeper && p.diveTimer > 0 ? 3 : 0), 4.5, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#fed7aa';
ctx.beginPath();
ctx.arc(p.x, p.y - 3, 9, 0, Math.PI * 2);
ctx.fill();
ctx.stroke();
ctx.fillStyle = p.team === 'blue' ? '#1e293b' : '#7c2d12';
ctx.beginPath();
ctx.arc(p.x, p.y - 5, 8.5, Math.PI, Math.PI * 2);
ctx.fill();
ctx.restore();
if (p.name) {
ctx.font = 'bold 11px sans-serif';
const textW = ctx.measureText(p.name).width + 12;
ctx.fillStyle = p.isUser ? '#fff' : 'rgba(0,0,0,0.68)';
ctx.beginPath();
ctx.roundRect(p.x - textW / 2, p.y - 34, textW, 17, 8);
ctx.fill();
ctx.fillStyle = p.isUser ? '#111' : '#fff';
ctx.textAlign = 'center';
ctx.fillText(p.name, p.x, p.y - 22);
}
}
function drawField() {
const stripes = 10;
const stripeH = field.h / stripes;
for (let i = 0; i < stripes; i++) {
ctx.fillStyle = i % 2 === 0 ? '#46b249' : '#3ea341';
ctx.fillRect(0, i * stripeH, field.w, stripeH);
}
ctx.strokeStyle = 'rgba(255,255,255,0.85)';
ctx.lineWidth = 3;
ctx.strokeRect(16, 48, field.w - 32, field.h - 96);
ctx.beginPath();
ctx.moveTo(16, field.h / 2);
ctx.lineTo(field.w - 16, field.h / 2);
ctx.stroke();
ctx.beginPath();
ctx.arc(field.w / 2, field.h / 2, 56, 0, Math.PI * 2);
ctx.stroke();
const gw = field.goalW;
ctx.strokeRect((field.w - gw * 1.6) / 2, 48, gw * 1.6, 65);
ctx.strokeRect((field.w - gw * 1.6) / 2, field.h - 48 - 65, gw * 1.6, 65);
ctx.fillStyle = 'rgba(255,255,255,0.35)';
ctx.fillRect((field.w - gw) / 2, 24, gw, 24);
ctx.fillRect((field.w - gw) / 2, field.h - 48, gw, 24);
for (let gk of goalkeepers) drawHumanPlayer(gk, true);
for (let p of players) drawHumanPlayer(p, false);
ctx.beginPath();
ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
ctx.fillStyle = '#fff';
ctx.fill();
ctx.lineWidth = 2.5;
ctx.strokeStyle = '#1e293b';
ctx.stroke();
}
function finishMatch() {
gameActive = false;
clearInterval(timerInterval);
const won = scoreBlue > scoreOrange;
if (!tournamentState.active) {
const diff = currentMatchType === 'friends' ? 0 : (won ? 25 : -15);
playerData.mmr = Math.max(0, playerData.mmr + diff);
savePlayer();
showModal(`
${won ? "🎉 ПОБЕДА!" : "😔 ПОРАЖЕНИЕ"}
${scoreBlue} : ${scoreOrange}
Рейтинг: ${diff >= 0 ? '+' + diff : diff} MMR
В меню
`);
return;
}
const meta = TOURNAMENT_META[tournamentState.type];
const totalRounds = tournamentState.rounds.length;
const isSemiFinal = tournamentState.currentRoundIdx === totalRounds - 2;
const isFinal = tournamentState.currentRoundIdx === totalRounds - 1;
if (!won && !isSemiFinal && !isFinal && !tournamentState.isThirdPlaceMatch) {
const stageName = tournamentState.rounds[tournamentState.currentRoundIdx];
showModal(`
Вылет на стадии ${stageName}
${scoreBlue} : ${scoreOrange}
Из ${tournamentState.registeredPlayers} участников до медалей доходят 4 лучших игрока.
В меню
`);
return;
}
if (won && !isSemiFinal && !isFinal && !tournamentState.isThirdPlaceMatch) {
tournamentState.currentRoundIdx++;
const nextStage = tournamentState.rounds[tournamentState.currentRoundIdx];
showModal(`
✅ ПРОХОД ДАЛЬШЕ!
${scoreBlue} : ${scoreOrange}
Ты прошёл в следующую стадию сетки: ${nextStage}!
Играть ${nextStage}
`);
return;
}
if (isSemiFinal && !tournamentState.isThirdPlaceMatch) {
if (won) {
tournamentState.currentRoundIdx++;
showModal(`
🔥 ВЫХОД В ФИНАЛ!
${scoreBlue} : ${scoreOrange}
Впереди финал за 1-е место и стикер ${meta.sticker}!
Играть Финал
); } else { tournamentState.isThirdPlaceMatch = true; showModal(
⚔️ МАТЧ ЗА 3-Е МЕСТО
${scoreBlue} : ${scoreOrange}
Поражение в полуфинале, но можно забрать бронзу 🥉!
Играть за 3-е место
`);
}
return;
}
if (isFinal && !tournamentState.isThirdPlaceMatch) {
if (won) {
playerData.trophies[tournamentState.type].first++;
playerData.activeSticker = meta.sticker;
playerData.mmr += meta.mmr[0];
savePlayer();
showModal(<h2 style="margin:0 0 6px;">🥇 1 МЕСТО В ТУРНИРЕ!</h2> <div style="font-size:28px; font-weight:900; margin:6px 0;">${scoreBlue} : ${scoreOrange}</div> <div style="background:#fef9c3; border:1px solid #fde047; padding:12px; border-radius:14px; margin:10px 0;"> Получен стикер <b>${meta.sticker}</b> • Всего побед: <b>${playerData.trophies[tournamentState.type].first}</b> • <b>+${meta.mmr[0]} MMR</b> </div> <button class="btn btn-yellow" onclick="closeModal(); goHome();">В меню</button>);
} else {
playerData.trophies[tournamentState.type].second++;
playerData.mmr += meta.mmr[1];
savePlayer();
showModal(`
🥈 2 МЕСТО В ТУРНИРЕ!
${scoreBlue} : ${scoreOrange}
Серебро в профиле (всего: \({playerData.trophies[tournamentState.type].second}</b>) • <b>+\){meta.mmr} MMR
В меню
`);
}
return;
}
if (tournamentState.isThirdPlaceMatch) {
if (won) {
playerData.trophies[tournamentState.type].third++;
playerData.mmr += meta.mmr[2];
savePlayer();
showModal(`
🥉 3 МЕСТО В ТУРНИРЕ!
${scoreBlue} : ${scoreOrange}
Бронза в профиле (всего: \({playerData.trophies[tournamentState.type].third}</b>) • <b>+\){meta.mmr} MMR
В меню
); } else { showModal(
4 МЕСТО В ТУРНИРЕ
${scoreBlue} : ${scoreOrange}
В этот раз без медали, попробуй снова!
В меню
`);
}
}
}
function quitMatch() {
gameActive = false;
clearInterval(timerInterval);
goHome();
}
function toggleSound() {
soundEnabled = !soundEnabled;
document.getElementById('btn-sound').textContent = soundEnabled ? "🔊" : "🔇";
}
function playBeep(freq, dur) {
if (!soundEnabled) return;
try {
const actx = new (window.AudioContext || window.webkitAudioContext)();
const osc = actx.createOscillator();
osc.frequency.value = freq;
osc.connect(actx.destination);
osc.start();
osc.stop(actx.currentTime + dur);
} catch (e) {}
}
// Запуск игры при открытии страницы
checkInitialNick();
updateTournamentsSchedule();
initNetwork();
