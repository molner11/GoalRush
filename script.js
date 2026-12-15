const SESSION_ID = 'gr_' + Math.random().toString(36).slice(2, 10);
const TOPIC_PREFIX = 'goalrush_molner11_v2/';

const TOURNAMENT_META = {
  wc: { id: 'wc', priority: 3, title: "Чемпионат Мира", periodText: "Раз в 2 недели", sticker: "🌍", mmr: new Array(500, 300, 150), coins: new Array(900, 600, 300) },
  ucl: { id: 'ucl', priority: 2, title: "Лига Чемпионов", periodText: "Раз в неделю", sticker: "👑", mmr: new Array(350, 200, 100), coins: new Array(800, 500, 200) },
  daily25: { id: 'daily25', priority: 1, title: "Кубок по футболу", periodText: "Каждые 25ч", sticker: "🏆", mmr: new Array(200, 100, 50), coins: new Array(700, 400, 100) }
};

const CELEBRATIONS_LIST = [
  { id: 'default', name: 'Классический крик', icon: '🙌', price: 0 },
  { id: 'flip', name: 'Сальто чемпиона', icon: '🤸', price: 300 },
  { id: 'knee', name: 'Подкат на коленях', icon: '⚡', price: 500 },
  { id: 'fire', name: 'Огненный взрыв', icon: '🔥', price: 800 },
  { id: 'crown', name: 'Королевский салют', icon: '🎆', price: 1200 },
  { id: 'alien', name: 'Танец пришельца', icon: '👽', price: 1800 }
];

const RANKS = [
  { name: "Бронза", min: 0 },
  { name: "Серебро", min: 1100 },
  { name: "Золото", min: 1300 },
  { name: "Платина", min: 1500 },
  { name: "Алмаз", min: 1800 },
  { name: "Легенда", min: 2200 }
];

let playerData = JSON.parse(localStorage.getItem('goalrush_profile_v2')) || null;
let globalRegistry = JSON.parse(localStorage.getItem('goalrush_local_registry_v2')) || {};
let globalUserCounter = parseInt(localStorage.getItem('goalrush_user_counter_v2') || '0', 10);

function formatSevenDigitId(num) {
  return String(Math.max(1, num)).padStart(7, '0');
}

function getUserStickersString(data) {
  if (!data || !data.trophies) return "";
  let res = "";
  if (data.trophies.wc && data.trophies.wc.first > 0) res += "🌍";
  if (data.trophies.ucl && data.trophies.ucl.first > 0) res += "👑";
  if (data.trophies.daily25 && data.trophies.daily25.first > 0) res += "🏆";
  return res;
}

function savePlayer() {
  if (!playerData) return;
  if (!playerData.friends) playerData.friends = [];
  localStorage.setItem('goalrush_profile_v2', JSON.stringify(playerData));
  syncAccountToCloud(playerData);
  updateProfileUI();
  renderFriendsStrip();
  publishPresence();
}

function syncAccountToCloud(acc) {
  if (!acc || !acc.id) return;
  globalRegistry[acc.id] = {
    id: acc.id,
    nick: acc.nick,
    password: acc.password,
    mmr: acc.mmr || 1000,
    coins: acc.coins || 0,
    isAdmin: !!acc.isAdmin,
    ownedCelebs: acc.ownedCelebs || ['default'],
    activeCeleb: acc.activeCeleb || 'default',
    trophies: acc.trophies || {
      daily25: { first: 0, second: 0, third: 0 },
      ucl: { first: 0, second: 0, third: 0 },
      wc: { first: 0, second: 0, third: 0 }
    },
    friends: acc.friends || []
  };
  localStorage.setItem('goalrush_local_registry_v2', JSON.stringify(globalRegistry));
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'registry/users/' + acc.id, JSON.stringify(globalRegistry[acc.id]), { retain: true });
  }
}

function getRankTitle(mmr) {
  let current = RANKS[0].name;
  for (let r of RANKS) {
    if (mmr >= r.min) current = r.name;
  }
  return current + " (" + mmr + ")";
}

function updateProfileUI() {
  if (!playerData) return;
  if (typeof playerData.coins !== 'number') playerData.coins = 0;
  if (!playerData.ownedCelebs) playerData.ownedCelebs = ['default'];
  if (!playerData.activeCeleb) playerData.activeCeleb = 'default';
  if (!playerData.id) {
    globalUserCounter++;
    playerData.id = formatSevenDigitId(globalUserCounter);
  }
  document.getElementById('ui-nick').textContent = playerData.nick;
  const idEl = document.getElementById('ui-player-id');
  if (idEl) idEl.textContent = 'ID: ' + playerData.id;
  document.getElementById('ui-stickers').textContent = getUserStickersString(playerData);
  document.getElementById('ui-rank').textContent = getRankTitle(playerData.mmr);
  document.getElementById('ui-coins').textContent = playerData.coins;
  const adminBadge = document.getElementById('ui-admin-badge');
  if (adminBadge) {
    adminBadge.style.display = playerData.isAdmin ? 'inline-block' : 'none';
  }
}

function runSplashLoader() {
  const splash = document.getElementById('splash-screen');
  const bar = document.getElementById('splash-bar');
  const status = document.getElementById('splash-status');
  if (!splash) {
    checkInitialAuth();
    return;
  }
  const randomSeconds = 4 + Math.random() * 2.5;
  const totalDurationMs = Math.round(randomSeconds * 1000);
  const startTime = Date.now();
  const steps = [
    "Подключение к стадиону...",
    "Загрузка базы игроков и ID...",
    "Подготовка газона и мяча...",
    "Выходим на поле!"
  ];
  const iv = setInterval(() => {
    const elapsed = Date.now() - startTime;
    const pct = Math.min(100, Math.round((elapsed / totalDurationMs) * 100));
    if (bar) bar.style.width = pct + '%';
    if (status) {
      const stepIdx = Math.min(3, Math.floor(pct / 26));
      status.textContent = steps[stepIdx] + " (" + pct + "%)";
    }
    if (pct >= 100) {
      clearInterval(iv);
      setTimeout(() => {
        splash.style.opacity = '0';
        setTimeout(() => {
          splash.style.display = 'none';
          checkInitialAuth();
        }, 300);
      }, 200);
    }
  }, 60);
}
function checkInitialAuth() {
  if (!playerData) {
    openAuthModal('register');
  } else {
    updateProfileUI();
    renderFriendsStrip();
    checkUrlInvite();
  }
}

function openAuthModal(tab) {
  const isReg = tab !== 'login';
  const nextNum = Math.max(globalUserCounter, Object.keys(globalRegistry).length) + 1;
  const previewId = formatSevenDigitId(nextNum);

  const tabsHTML =
    '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px;">' +
    '<button class="btn ' + (isReg ? 'btn-blue' : 'btn-white') + '" style="margin:0; padding:9px;" onclick="openAuthModal(\'register\')">📝 Регистрация</button>' +
    '<button class="btn ' + (!isReg ? 'btn-blue' : 'btn-white') + '" style="margin:0; padding:9px;" onclick="openAuthModal(\'login\')">🔑 Вход</button>' +
    '</div>';

  if (isReg) {
    showModal(
      '<h3>⚽ Аккаунт GoalRush</h3>' +
      tabsHTML +
      '<div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:12px; padding:8px; margin-bottom:10px; font-size:12.5px; color:#1e40af; font-weight:800;">' +
      'Твой будущий ID: <span style="font-size:15px;">' + previewId + '</span>' +
      '</div>' +
      '<input type="text" id="auth-nick-input" class="nick-input" style="margin:6px 0;" placeholder="Придумай имя (никнейм)" maxlength="14">' +
      '<input type="text" id="auth-pass-input" class="nick-input" style="margin:6px 0;" placeholder="Придумай пароль (код)" maxlength="24">' +
      '<div style="background:#fef2f2; border:1.5px solid #fca5a5; border-radius:12px; padding:9px; margin:8px 0 12px; font-size:12px; color:#b91c1c; font-weight:800; line-height:1.35;">' +
      '⚠️ Сделай надёжный код и держи! Без него не сможешь зайти в свой аккаунт, придется создать новый.' +
      '</div>' +
      '<button class="btn btn-yellow" onclick="submitRegister()">Создать аккаунт и играть</button>'
    );
  } else {
    showModal(
      '<h3>🔑 Вход в аккаунт</h3>' +
      tabsHTML +
      '<p style="font-size:12.5px; color:#475569; margin:0 0 8px;">Введи своё имя и секретный код (пароль) от аккаунта:</p>' +
      '<input type="text" id="auth-nick-input" class="nick-input" style="margin:6px 0;" placeholder="Твоё имя (никнейм)" maxlength="14">' +
      '<input type="password" id="auth-pass-input" class="nick-input" style="margin:6px 0;" placeholder="Твой пароль (код)" maxlength="24">' +
      '<button class="btn btn-yellow" onclick="submitLogin()">Войти в аккаунт</button>'
    );
  }
}

function submitRegister() {
  const nick = (document.getElementById('auth-nick-input')?.value || '').trim().slice(0, 14);
  const pass = (document.getElementById('auth-pass-input')?.value || '').trim();
  if (!nick) {
    alert("Введи имя!");
    return;
  }
  if (pass.length < 3) {
    alert("Придумай надёжный код (минимум 3 символа) и запомни его!");
    return;
  }

  const allAccounts = Object.values(globalRegistry);
  const nameTaken = allAccounts.find(u => u.nick && u.nick.toLowerCase() === nick.toLowerCase());
  if (nameTaken) {
    alert("Игрок с таким именем уже зарегистрирован (ID: " + nameTaken.id + "). Выбери другое имя или перейди во вкладку «Вход»!");
    return;
  }

  const maxExistingId = allAccounts.reduce((max, u) => Math.max(max, parseInt(u.id || '0', 10)), 0);
  globalUserCounter = Math.max(globalUserCounter, maxExistingId) + 1;
  localStorage.setItem('goalrush_user_counter_v2', String(globalUserCounter));
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'registry/counter', String(globalUserCounter), { retain: true });
  }

  const newId = formatSevenDigitId(globalUserCounter);
  playerData = {
    id: newId,
    nick: nick,
    password: pass,
    mmr: 1000,
    coins: 0,
    isAdmin: false,
    ownedCelebs: ['default'],
    activeCeleb: 'default',
    friends: [],
    registeredTournaments: {},
    trophies: {
      daily25: { first: 0, second: 0, third: 0 },
      ucl: { first: 0, second: 0, third: 0 },
      wc: { first: 0, second: 0, third: 0 }
    }
  };
  savePlayer();
  closeModal();
  updateTournamentsSchedule();
  checkUrlInvite();
  alert("Аккаунт создан! Твой личный ID: " + newId + ". Обязательно сохрани свой пароль!");
}

function submitLogin() {
  const nick = (document.getElementById('auth-nick-input')?.value || '').trim();
  const pass = (document.getElementById('auth-pass-input')?.value || '').trim();
  if (!nick || !pass) {
    alert("Введи имя и пароль!");
    return;
  }
  const allAccounts = Object.values(globalRegistry);
  const found = allAccounts.find(u => u.nick && u.nick.toLowerCase() === nick.toLowerCase());
  if (!found) {
    alert("Аккаунт с таким именем не найден! Проверь имя или зарегистрируй новый аккаунт.");
    return;
  }
  if (found.password !== pass) {
    alert("Неверный код (пароль)! Без правильного кода войти в этот аккаунт невозможно.");
    return;
  }
  playerData = {
    ...found,
    registeredTournaments: found.registeredTournaments || {},
    friends: found.friends || []
  };
  savePlayer();
  closeModal();
  updateTournamentsSchedule();
  checkUrlInvite();
}

function logoutAccount() {
  if (!confirm("Выйти из аккаунта? Убедись, что ты помнишь своё имя и код (пароль) для повторного входа!")) return;
  localStorage.removeItem('goalrush_profile_v2');
  playerData = null;
  closeModal();
  openAuthModal('login');
}
function renderFriendsStrip() {
  const listEl = document.getElementById('ofs-inline-list');
  const countEl = document.getElementById('ofs-count');
  if (!listEl || !playerData) return;
  const friendIds = playerData.friends || [];
  if (countEl) countEl.textContent = friendIds.length;

  if (friendIds.length === 0) {
    listEl.innerHTML = '<span class="ofs-empty">Нажми «Поиск по ID», чтобы найти друга и добавить</span>';
    return;
  }

  const now = Date.now();
  listEl.innerHTML = friendIds.map(fid => {
    const onlineObj = Object.values(onlineUsers).find(u => u.playerId === fid && (now - u.lastSeen < 12000));
    const regObj = globalRegistry[fid];
    const nick = onlineObj ? onlineObj.nick : (regObj ? regObj.nick : ('Игрок #' + fid));
    const stickers = onlineObj ? (onlineObj.stickers || '') : (regObj ? getUserStickersString(regObj) : '');
    const isOnline = !!onlineObj;

    return '<div class="friend-chip" onclick="openPlayerByIdModal(\'' + fid + '\')">' +
      '<span class="f-dot ' + (isOnline ? 'on' : '') + '"></span>' +
      '<span>' + nick + ' ' + stickers + '</span>' +
      '<span class="f-id">#' + fid + '</span>' +
      '</div>';
  }).join('');
}

function openFindFriendByIdModal() {
  showModal(
    '<h3>🔍 Поиск друга по ID</h3>' +
    '<p style="font-size:12.5px; color:#475569; margin:0 0 8px;">Введи 7-значный ID игрока (например: <b>0000001</b>):</p>' +
    '<input type="text" id="search-friend-id-input" class="nick-input" maxlength="7" placeholder="0000001">' +
    '<button class="btn btn-blue" onclick="executeSearchFriendById()">Найти игрока</button>' +
    '<div id="search-friend-result" style="margin-top:8px;"></div>' +
    '<button class="btn btn-white" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>'
  );
}

function executeSearchFriendById() {
  const raw = (document.getElementById('search-friend-id-input')?.value || '').trim().replace(/\D/g, '');
  const resBox = document.getElementById('search-friend-result');
  if (!raw) {
    alert("Введи цифры ID игрока!");
    return;
  }
  const targetId = formatSevenDigitId(parseInt(raw, 10));
  if (playerData && targetId === playerData.id) {
    resBox.innerHTML = '<div class="trophy-card" style="text-align:center;">Это твой собственный ID (<b>' + targetId + '</b>)!</div>';
    return;
  }

  const now = Date.now();
  const onlineMatch = Object.values(onlineUsers).find(u => u.playerId === targetId && (now - u.lastSeen < 12000));
  const cloudMatch = globalRegistry[targetId];

  if (!onlineMatch && !cloudMatch) {
    resBox.innerHTML = '<div class="trophy-card" style="text-align:center; color:#b91c1c;">Игрок с ID <b>' + targetId + '</b> не найден. Проверь цифры!</div>';
    return;
  }

  const nick = onlineMatch ? onlineMatch.nick : cloudMatch.nick;
  const stickers = onlineMatch ? (onlineMatch.stickers || '') : getUserStickersString(cloudMatch);
  const mmr = onlineMatch ? onlineMatch.mmr : (cloudMatch.mmr || 1000);
  const isFriend = (playerData.friends || []).includes(targetId);

  resBox.innerHTML =
    '<div class="trophy-card">' +
    '<div style="font-weight:900; font-size:15px;">👤 ' + nick + ' ' + stickers + ' <span class="id-chip">ID: ' + targetId + '</span></div>' +
    '<div style="font-size:12px; color:#475569; margin:4px 0 8px;">Ранг: <b>' + getRankTitle(mmr) + '</b> • ' + (onlineMatch ? '🟢 В сети' : '⚪ Не в сети') + '</div>' +
    '<div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">' +
    '<button class="btn btn-white" style="margin:0; padding:8px; font-size:12px;" onclick="openPlayerByIdModal(\'' + targetId + '\')">👤 Профиль</button>' +
    (isFriend
      ? '<button class="btn btn-white" style="margin:0; padding:8px; font-size:12px;" onclick="removeFriendById(\'' + targetId + '\')">✕ Удалить</button>'
      : '<button class="btn btn-yellow" style="margin:0; padding:8px; font-size:12px;" onclick="addFriendById(\'' + targetId + '\')">➕ В друзья</button>') +
    '</div>' +
    '</div>';
}

function addFriendById(targetId) {
  if (!playerData.friends) playerData.friends = [];
  if (!playerData.friends.includes(targetId)) {
    playerData.friends.push(targetId);
    savePlayer();
  }
  openPlayerByIdModal(targetId);
}

function removeFriendById(targetId) {
  playerData.friends = (playerData.friends || []).filter(id => id !== targetId);
  savePlayer();
  openFindFriendByIdModal();
}

function openPlayerByIdModal(targetId) {
  const now = Date.now();
  const onlineMatch = Object.values(onlineUsers).find(u => u.playerId === targetId && (now - u.lastSeen < 12000));
  const cloudMatch = globalRegistry[targetId];
  const u = onlineMatch || cloudMatch;
  if (!u) {
    alert("Данные игрока недоступны.");
    return;
  }
  const t = u.trophies || {
    daily25: { first: 0, second: 0, third: 0 },
    ucl: { first: 0, second: 0, third: 0 },
    wc: { first: 0, second: 0, third: 0 }
  };
  const uAdminTag = u.isAdmin ? ' <span class="admin-badge">ADMIN</span>' : '';
  const isFriend = (playerData.friends || []).includes(targetId);

  let cardsHTML = ['wc', 'ucl', 'daily25'].map(key => {
    const meta = TOURNAMENT_META[key];
    const stats = t[key] || { first: 0, second: 0, third: 0 };
    return '<div class="trophy-card">' +
      '<div class="trophy-header">' + meta.sticker + ' ' + meta.title + '</div>' +
      '<div class="medals-grid">' +
      '<div class="medal-pill">🥇 1 место: ' + stats.first + '</div>' +
      '<div class="medal-pill">🥈 2 место: ' + stats.second + '</div>' +
      '<div class="medal-pill">🥉 3 место: ' + stats.third + '</div>' +
      '</div></div>';
  }).join('');

  showModal(
    '<h3>👤 ' + u.nick + ' ' + (onlineMatch ? (onlineMatch.stickers || '') : getUserStickersString(u)) + uAdminTag + '</h3>' +
    '<div style="margin-bottom:6px;"><span class="id-chip">ID: ' + targetId + '</span> • ' + (onlineMatch ? '<b>🟢 В сети</b>' : '⚪ Не в сети') + '</div>' +
    '<p style="font-size:13px; font-weight:700; color:#2563eb; margin:0 0 10px;">Ранг: ' + getRankTitle(u.mmr || 1000) + '</p>' +
    '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">' +
    (isFriend
      ? '<button class="btn btn-white" style="margin:0; font-size:12px;" onclick="removeFriendById(\'' + targetId + '\')">✕ Удалить из друзей</button>'
      : '<button class="btn btn-yellow" style="margin:0; font-size:12px;" onclick="addFriendById(\'' + targetId + '\')">➕ Добавить в друзья</button>') +
    '<button class="btn btn-blue" style="margin:0; font-size:12px;" onclick="inviteFriendToRoom(\'' + targetId + '\')">🤝 Позвать играть</button>' +
    '</div>' +
    '<div style="font-weight:800; font-size:13px; text-align:left; margin:6px 0;">Трофеи игрока:</div>' +
    cardsHTML +
    '<button class="btn btn-white" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>'
  );
}

function inviteFriendToRoom(targetId) {
  closeModal();
  if (document.getElementById('lobby-screen').classList.contains('active') && currentMatchType === 'friends') {
    copyInviteLink();
    return;
  }
  openFriendsRoom();
  setTimeout(() => copyInviteLink(), 150);
}
function openShopModal() {
  if (!playerData) return;
  if (!playerData.ownedCelebs) playerData.ownedCelebs = ['default'];
  let itemsHTML = CELEBRATIONS_LIST.map(c => {
    const owned = playerData.ownedCelebs.includes(c.id);
    const active = playerData.activeCeleb === c.id;
    let btnHTML = '';
    if (active) {
      btnHTML = '<button class="btn-reg registered" disabled>✓ Выбрано</button>';
    } else if (owned) {
      btnHTML = '<button class="btn-reg" onclick="selectCelebration(\'' + c.id + '\')">Выбрать</button>';
    } else {
      btnHTML = '<button class="btn-enter-t" onclick="buyCelebration(\'' + c.id + '\')">Купить ' + c.price + ' 🪙</button>';
    }
    return '<div class="shop-item">' +
      '<div>' +
      '<div style="font-weight:800; font-size:14px;">' + c.icon + ' ' + c.name + '</div>' +
 '<div style="font-size:11px; color:#64748b;">' + (c.price === 0 ? 'Бесплатно' : 'Цена: ' + c.price + ' монет') + '</div>' +
      '</div>' +
      '<div>' + btnHTML + '</div>' +
      '</div>';
  }).join('');
  showModal(
    '<h3>🎉 Магазин празднований</h3>' +
    '<p style="font-size:12.5px; color:#475569; margin-bottom:10px;">' +
    'Твой баланс: <b>🪙 ' + (playerData.coins || 0) + '</b><br>' +
    'Монеты даются за победы над реальными игроками и призовые места в турнирах.' +
    '</p>' +
    '<div>' + itemsHTML + '</div>' +
    '<button class="btn btn-white" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>'
  );
}

function buyCelebration(id) {
  const item = CELEBRATIONS_LIST.find(c => c.id === id);
  if (!item) return;
  if ((playerData.coins || 0) < item.price) {
    alert("Недостаточно монет! Побеждай реальных соперников или занимай призовые места в турнирах.");
    return;
  }
  playerData.coins -= item.price;
  playerData.ownedCelebs.push(id);
  playerData.activeCeleb = id;
  savePlayer();
  openShopModal();
}

function selectCelebration(id) {
  playerData.activeCeleb = id;
  savePlayer();
  openShopModal();
}

let onlineUsers = {};
let mqttClient = null;
let netRoomId = null;
let isRoomHost = true;
let remoteOpponent = null;

function initNetwork() {
  if (typeof mqtt === 'undefined') return;
  mqttClient = mqtt.connect('wss://broker.emqx.io:8084/mqtt', { clientId: SESSION_ID });
  mqttClient.on('connect', () => {
    const dot = document.getElementById('net-status-dot');
    if (dot) dot.classList.add('connected');
    mqttClient.subscribe(TOPIC_PREFIX + 'presence/#');
    mqttClient.subscribe(TOPIC_PREFIX + 'matchmaking/#');
    mqttClient.subscribe(TOPIC_PREFIX + 'registry/counter');
    mqttClient.subscribe(TOPIC_PREFIX + 'registry/users/#');
    if (netRoomId) mqttClient.subscribe(TOPIC_PREFIX + 'room/' + netRoomId);
    if (playerData) syncAccountToCloud(playerData);
    publishPresence();
    setInterval(publishPresence, 4000);
  });
  mqttClient.on('message', (topic, payload) => {
    try {
      const rawStr = payload.toString();
      if (topic === TOPIC_PREFIX + 'registry/counter') {
        const netCounter = parseInt(rawStr, 10);
        if (!isNaN(netCounter) && netCounter > globalUserCounter) {
          globalUserCounter = netCounter;
          localStorage.setItem('goalrush_user_counter_v2', String(globalUserCounter));
        }
        return;
      }
      const data = JSON.parse(rawStr);
      if (topic.startsWith(TOPIC_PREFIX + 'registry/users/')) {
        if (data && data.id) {
          globalRegistry[data.id] = data;
          localStorage.setItem('goalrush_local_registry_v2', JSON.stringify(globalRegistry));
          const numId = parseInt(data.id, 10);
          if (!isNaN(numId) && numId > globalUserCounter) {
            globalUserCounter = numId;
            localStorage.setItem('goalrush_user_counter_v2', String(globalUserCounter));
          }
          renderFriendsStrip();
        }
      } else if (topic.startsWith(TOPIC_PREFIX + 'presence/')) {
        const uid = topic.split('/').pop();
        onlineUsers[uid] = { ...data, lastSeen: Date.now() };
        refreshOnlineCounters();
        renderFriendsStrip();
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
    playerId: playerData.id,
    nick: playerData.nick,
    stickers: getUserStickersString(playerData),
    isAdmin: !!playerData.isAdmin,
    mmr: playerData.mmr || 1000,
    trophies: playerData.trophies,
    regs: playerData.registeredTournaments || {}
  };
  mqttClient.publish(TOPIC_PREFIX + 'presence/' + SESSION_ID, JSON.stringify(msg), { retain: false });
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
    if (uid === SESSION_ID) continue;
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
  const totalEl = document.getElementById('ui-total-online');
  if (totalEl) totalEl.textContent = activeCount;
  window.realRegCounts = regCounts;
  updateTournamentsSchedule();
}

window.realRegCounts = { wc: 0, ucl: 0, daily25: 0 };

function openOnlineModal() {
  if (!playerData) return;
  const now = Date.now();
  const myStickers = getUserStickersString(playerData);
  const myAdminTag = playerData.isAdmin ? ' <span class="admin-badge">ADMIN</span>' : '';
  let listHTML = '<div class="shop-item" style="cursor:pointer;" onclick="openProfileModal()">' +
    '<div><b>👤 ' + playerData.nick + ' ' + myStickers + '</b>' + myAdminTag + ' <span class="id-chip">ID: ' + playerData.id + '</span> (Ты)</div>' +
    '<div class="rank-badge">' + getRankTitle(playerData.mmr) + '</div>' +
    '</div>';
  for (let uid in onlineUsers) {
    if (uid === SESSION_ID) continue;
    const u = onlineUsers[uid];
    if (now - u.lastSeen < 12000) {
      const uAdminTag = u.isAdmin ? ' <span class="admin-badge">ADMIN</span>' : '';
      const pid = u.playerId || '0000000';
      listHTML += '<div class="shop-item" style="cursor:pointer;" onclick="openPlayerByIdModal(\'' + pid + '\')">' +
        '<div><b>👤 ' + u.nick + ' ' + (u.stickers || '') + '</b>' + uAdminTag + ' <span class="id-chip">ID: ' + pid + '</span></div>' +
        '<div class="rank-badge">' + getRankTitle(u.mmr || 1000) + '</div>' +
        '</div>';
    }
  }
  showModal(
    '<h3>🟢 Игроки онлайн</h3>' +
    '<p style="font-size:12px; color:#64748b; margin-bottom:10px;">Нажми на игрока, чтобы посмотреть профиль, ID и добавить в друзья</p>' +
    '<div>' + listHTML + '</div>' +
    '<button class="btn btn-white" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>'
  );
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
  const nowMs = now.getTime();
  const period2w = 14 * 24 * 3600 * 1000;
  const baseWC = new Date(2026, 0, 4, 20, 0, 0).getTime();
  const curWC = baseWC + Math.floor((nowMs - baseWC) / period2w) * period2w;
  const nextWC = (nowMs - curWC < 600000) ? curWC : curWC + period2w;
  const nextUCL = getNextWeekdayOrActive(now, 6, 19, 0);
  const period25h = 25 * 3600 * 1000;
  const base25 = new Date(2026, 0, 1, 18, 0, 0).getTime();
  const cur25 = base25 + Math.floor((nowMs - base25) / period25h) * period25h;
  let next25 = (nowMs - cur25 < 600000) ? cur25 : cur25 + period25h;
  const CONFLICT_WINDOW = 2 * 3600 * 1000;
  let schedule = [
    { key: 'wc', time: nextWC },
    { key: 'ucl', time: nextUCL },
    { key: 'daily25', time: next25 }
  ];
  const resolved = [];
  for (let item of schedule) {
    const conflict = resolved.find(higher => Math.abs(higher.time - item.time) < CONFLICT_WINDOW);
    if (conflict) {
      if (item.key === 'daily25') item.time += period25h;
      if (item.key === 'ucl') item.time += 7 * 24 * 3600 * 1000;
      item.shiftedNote = 'Сдвинут из-за: ' + TOURNAMENT_META[conflict.key].title;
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
    const msLeft = item.time - nowMs;
    const elapsedSinceStart = nowMs - item.time;
    const diffStr = formatDiff(msLeft);
    const isTop = idx === 0 && meta.priority > 1;
    const nextPowerOf2 = Math.max(2, Math.pow(2, Math.ceil(Math.log2(Math.max(2, regCount)))));
    const isOpenNow = elapsedSinceStart >= 0 && elapsedSinceStart <= 90000;
    const isAutoEliminated = isReg && elapsedSinceStart > 90000 && elapsedSinceStart < 600000;
    let statusText = 'через ' + diffStr;
    if (isOpenNow) statusText = '🔥 Вход открыт (1.5 мин)!';
    else if (isAutoEliminated) statusText = '❌ Неявка (вылет)';
    let actionButtons = '<button class="btn-reg ' + (isReg ? 'registered' : '') + '" onclick="toggleRegistration(\'' + item.key + '\')">' +
      (isReg ? '✓ Записан' : 'Записаться') + '</button>';
    if (isAutoEliminated) {
      actionButtons += '<button class="btn-enter-t dq" onclick="viewSpectatorBracket(\'' + item.key + '\', ' + regCount + ')">Сетка 📊</button>';
    } else if (isReg) {
      actionButtons += '<button class="btn-enter-t ' + (isOpenNow ? '' : 'locked') + '" onclick="tryEnterTournament(\'' + item.key + '\', ' + isOpenNow + ', false)">' +
        (isOpenNow ? 'Войти ❯' : 'Ждём время') + '</button>';
    }
    const shiftHTML = item.shiftedNote ? '<div style="color:#d97706; font-size:10px; font-weight:700; margin-top:2px;">⚡ ' + item.shiftedNote + '</div>' : '';
    return '<div class="t-item ' + (isTop ? 'priority-highlight' : '') + '">' +
      '<div class="t-top-row">' +
      '<div>' +
      '<div class="t-name">' + meta.sticker + ' ' + meta.title + '</div>' +
      '<div class="t-sub">' + meta.periodText + ' • 1м: ' + meta.sticker + ' + ' + meta.coins[0] + ' 🪙</div>' +
      shiftHTML +
      '</div>' +
      '<div class="t-time-block">' +
      '<div class="t-exact-time">' + timeStr + '</div>' +
      '<div class="t-countdown">' + statusText + '</div>' +
      '</div>' +
      '</div>' +
      '<div class="t-bottom-row">' +
      '<div class="reg-counter">👥 Записались: <b>' + regCount + '</b> (сетка ' + nextPowerOf2 + ')</div>' +
      '<div class="reg-actions">' + actionButtons + '</div>' +
      '</div>' +
      '</div>';
  }).join('');
}

function tryEnterTournament(tType, isOpenNow, isLate) {
  if (isLate) {
    alert("Прошло больше 1.5 минут после начала турнира! Тебе засчитан автоматический вылет, но ты можешь смотреть сетку.");
    return;
  }
  if (!isOpenNow) {
    alert("Турнир ещё не начался! Вход откроется строго в указанное время на 1.5 минуты.");
    return;
  }
  joinTournament(tType);
}

function viewSpectatorBracket(tType, regCount) {
  const count = Math.max(2, regCount || 2);
  const bracket = buildUnlimitedBracket(count);
  const meta = TOURNAMENT_META[tType];
  let roundsHTML = bracket.rounds.map((rName, idx) => {
    const teamsLeft = bracket.bracketSize / Math.pow(2, idx);
    return '<div class="round-card" style="display:flex; justify-content:space-between;">' +
      '<b>' + rName + ' (' + teamsLeft + ' уч.)</b>' +
      '<span>Идёт турнир</span>' +
      '</div>';
  }).join('');
  showModal(
    '<h3>' + meta.sticker + ' ' + meta.title + ' (Наблюдение)</h3>' +
    '<p style="font-size:12px; color:#64748b;">Ты не пришёл в течение 1.5 минут и выбыл, но можешь следить за сеткой:</p>' +
    '<div class="bracket-rounds">' + roundsHTML + '</div>' +
    '<button class="btn btn-white" onclick="closeModal()">Закрыть</button>'
  );
}

function getNextWeekdayOrActive(now, targetDay, hour, minute) {
  const res = new Date(now);
  res.setHours(hour, minute, 0, 0);
  let diffDays = (targetDay - now.getDay() + 7) % 7;
  if (diffDays === 0) {
    const elapsed = now.getTime() - res.getTime();
    if (elapsed >= 0 && elapsed < 600000) return res.getTime();
    if (elapsed >= 600000) diffDays = 7;
  }
  res.setDate(res.getDate() + diffDays);
  return res.getTime();
}

function formatExactDateTime(d, now) {
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const isToday = d.toDateString() === now.toDateString();
  const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  return isToday ? hh + ':' + mm : days[d.getDay()] + ', ' + hh + ':' + mm;
}

function formatDiff(ms) {
  const totalMin = Math.max(1, Math.floor(ms / 60000));
  const days = Math.floor(totalMin / (60 * 24));
  const hours = Math.floor((totalMin % (60 * 24)) / 60);
  const mins = totalMin % 60;
  if (days > 0) return days + 'д ' + hours + 'ч';
  return hours + 'ч ' + mins + 'м';
}

setInterval(updateTournamentsSchedule, 5000);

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
    else rounds.push('1/' + denom + ' финала');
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
    return '<div class="round-card ' + statusClass + '" style="display:flex; justify-content:space-between;">' +
      '<b>' + rName + ' (' + teamsLeft + ' уч.)</b>' +
      '<span>' + statusBadge + '</span>' +
      '</div>';
  }).join('');
  showModal(
    '<h3>' + meta.sticker + ' ' + meta.title + '</h3>' +
    '<p style="font-size:12px; color:#64748b;">Участников: ' + tournamentState.registeredPlayers + ' • Сетка на ' + tournamentState.bracketSize + ' мест</p>' +
    '<div class="bracket-rounds">' + roundsHTML + '</div>' +
    '<button class="btn btn-blue" onclick="closeModal()">Понятно</button>'
  );
}

function copyMyPlayerId() {
  if (!playerData || !playerData.id) return;
  navigator.clipboard?.writeText(playerData.id);
  alert("Твой ID (" + playerData.id + ") скопирован! Отправь его другу для поиска.");
}

function openProfileModal() {
  if (!playerData) return;
  const t = playerData.trophies;
  const stickersStr = getUserStickersString(playerData);
  const adminBadge = playerData.isAdmin ? ' <span class="admin-badge">ADMIN</span>' : '';
  let cardsHTML = ['wc', 'ucl', 'daily25'].map(key => {
    const meta = TOURNAMENT_META[key];
    const stats = t[key];
    return '<div class="trophy-card">' +
      '<div class="trophy-header">' +
      '<span>' + meta.sticker + ' ' + meta.title + ' (' + meta.periodText + ')</span>' +
     '<span style="font-size:11px; color:' + (stats.first > 0 ? '#16a34a' : '#94a3b8') + ';">' + (stats.first > 0 ? 'Стикер открыт ✓' : 'Нет 1 места') + '</span>' +
      '</div>' +
      '<div class="medals-grid">' +
      '<div class="medal-pill">🥇 1 место: ' + stats.first + '</div>' +
      '<div class="medal-pill">🥈 2 место: ' + stats.second + '</div>' +
      '<div class="medal-pill">🥉 3 место: ' + stats.third + '</div>' +
      '</div></div>';
  }).join('');

  showModal(
    '<h3>👤 ' + playerData.nick + ' ' + stickersStr + adminBadge + '</h3>' +
    '<div style="display:flex; justify-content:center; align-items:center; gap:6px; margin-bottom:6px;">' +
    '<span class="id-chip">ID: ' + playerData.id + '</span>' +
    '<button class="btn-reg" style="padding:3px 8px; font-size:11px;" onclick="copyMyPlayerId()">📋 Копировать ID</button>' +
    '</div>' +
    '<p style="font-size:13px; font-weight:700; color:#2563eb; margin:0 0 10px;">Ранг: ' + getRankTitle(playerData.mmr) + ' • Монеты: 🪙 ' + (playerData.coins || 0) + '</p>' +
    '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">' +
    '<button class="btn btn-white" style="margin:0; font-size:12.5px;" onclick="changeNick()">✏️ Сменить ник</button>' +
    '<button class="btn btn-blue" style="margin:0; font-size:12.5px;" onclick="openAdminCodeModal()">🔐 Код доступа</button>' +
    '</div>' +
    '<div style="font-weight:800; font-size:13px; text-align:left; margin-bottom:6px;">Мои награды в турнирах:</div>' +
    cardsHTML +
    '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px;">' +
    '<button class="btn btn-white" style="margin:0; font-size:12.5px; color:#b91c1c; border-color:#fca5a5;" onclick="logoutAccount()">🚪 Выйти</button>' +
    '<button class="btn btn-white" style="margin:0; font-size:12.5px;" onclick="closeModal()">Закрыть</button>' +
    '</div>'
  );
}

function openAdminCodeModal() {
  showModal(
    '<h3>🔐 Секретный доступ</h3>' +
    '<p style="font-size:13px; color:#475569;">Введи секретный пароль, чтобы получить сине-чёрный значок ADMIN возле ника:</p>' +
    '<input type="password" id="admin-pass-input" class="nick-input" placeholder="Пароль">' +
    '<button class="btn btn-blue" onclick="verifyAdminCode()">Активировать</button>' +
    '<button class="btn btn-white" onclick="openProfileModal()">Назад</button>'
  );
}

function verifyAdminCode() {
  const inp = document.getElementById('admin-pass-input');
  const val = inp ? inp.value.trim() : '';
  if (val === 'Yar01') {
    playerData.isAdmin = true;
    savePlayer();
    alert("Код принят! Сине-чёрная надпись ADMIN активирована рядом с твоим ником.");
    openProfileModal();
  } else {
    alert("Неверный пароль!");
  }
}

function changeNick() {
  const newNick = prompt("Введи новый никнейм:", playerData.nick);
  if (newNick && newNick.trim()) {
    const trimmed = newNick.trim().slice(0, 14);
    const taken = Object.values(globalRegistry).find(u => u.id !== playerData.id && u.nick && u.nick.toLowerCase() === trimmed.toLowerCase());
    if (taken) {
      alert("Это имя уже занято другим игроком!");
      return;
    }
    playerData.nick = trimmed;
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
  selectedMode = m === 2 ? 2 : 1;
  const card1 = document.getElementById('mode-1v1');
  const card2 = document.getElementById('mode-2v2');
  if (card1) card1.classList.toggle('active', selectedMode === 1);
  if (card2) card2.classList.toggle('active', selectedMode === 2);
}

function startMatchmaking(type) {
  currentMatchType = type;
  if (type === 'ranked') tournamentState.active = false;
  remoteOpponent = null;
  isRoomHost = true;
  netRoomId = 'room_' + SESSION_ID;
  searchingNet = true;
  showScreen('lobby-screen');
  document.getElementById('friends-actions').style.display = 'none';
  document.getElementById('lobby-timer-text').style.display = 'block';
  const bracketBar = document.getElementById('tournament-bracket-bar');
  if (tournamentState.active) {
    bracketBar.style.display = 'flex';
    const currentStageName = tournamentState.isThirdPlaceMatch ? "Матч за 3-е место" : tournamentState.rounds[tournamentState.currentRoundIdx];
    document.getElementById('bracket-players-info').textContent = 'Участников: ' + tournamentState.registeredPlayers + ' • ' + currentStageName;
    document.getElementById('lobby-title').textContent = TOURNAMENT_META[type].title;
    document.getElementById('lobby-subtitle').textContent = 'Сетка ' + tournamentState.bracketSize + ' • ' + currentStageName;
  } else {
    bracketBar.style.display = 'none';
    document.getElementById('lobby-title').textContent = "GoalRush (" + (selectedMode === 1 ? "1 на 1" : "2 на 2") + ")";
    document.getElementById('lobby-subtitle').textContent = "Поиск реальных игроков...";
  }
  renderLobbySlots(false);
  lobbySeconds = 6;
  clearInterval(lobbyInterval);
  lobbyInterval = setInterval(() => {
    if (searchingNet && mqttClient && mqttClient.connected && !remoteOpponent) {
      mqttClient.publish(TOPIC_PREFIX + 'matchmaking/seek', JSON.stringify({
        sender: SESSION_ID,
        playerId: playerData.id,
        nick: playerData.nick,
        stickers: getUserStickersString(playerData),
        isAdmin: !!playerData.isAdmin,
        mode: selectedMode,
        type: type,
        roomId: netRoomId
      }));
    }
    lobbySeconds--;
    if (lobbySeconds > 0) {
      document.getElementById('lobby-timer-text').textContent = remoteOpponent
        ? 'Соперник ' + remoteOpponent.nick + ' найден! Старт через ' + lobbySeconds + ' с'
        : 'Старт через ' + lobbySeconds + ' с • кого не найдём — сыграют боты';
    } else {
      clearInterval(lobbyInterval);
      searchingNet = false;
      launchGame();
    }
  }, 1000);
}

function handleMatchmakingMsg(data) {
  if (!searchingNet || data.sender === SESSION_ID) return;
  if (data.mode === selectedMode && data.type === currentMatchType && !remoteOpponent) {
    if (SESSION_ID < data.sender) {
      isRoomHost = true;
      netRoomId = 'room_' + SESSION_ID + '_' + data.sender;
    } else {
      isRoomHost = false;
      netRoomId = 'room_' + data.sender + '_' + SESSION_ID;
    }
    remoteOpponent = {
      id: data.sender,
      playerId: data.playerId || '0000000',
      nick: data.nick,
      stickers: data.stickers || "",
      isAdmin: !!data.isAdmin
    };
    mqttClient.subscribe(TOPIC_PREFIX + 'room/' + netRoomId);
    renderLobbySlots(false);
  }
}

function openFriendsRoom(customRoomCode, forcedMode) {
  currentMatchType = 'friends';
  tournamentState.active = false;
  if (forcedMode === 1 || forcedMode === 2) {
    selectMode(forcedMode);
  }
  remoteOpponent = null;
  isRoomHost = !customRoomCode;
  netRoomId = customRoomCode || ('friend_' + Math.floor(1000 + Math.random() * 9000) + '_m' + selectedMode);

  if (customRoomCode && customRoomCode.endsWith('_m1')) selectMode(1);
  if (customRoomCode && customRoomCode.endsWith('_m2')) selectMode(2);

  if (mqttClient && mqttClient.connected) {
    mqttClient.subscribe(TOPIC_PREFIX + 'room/' + netRoomId);
    mqttClient.publish(TOPIC_PREFIX + 'room/' + netRoomId, JSON.stringify({
      sender: SESSION_ID,
      mode: selectedMode,
      joinFriend: {
        id: SESSION_ID,
        playerId: playerData.id,
        nick: playerData.nick,
        stickers: getUserStickersString(playerData),
        isAdmin: !!playerData.isAdmin
      }
    }));
  }
  showScreen('lobby-screen');
  document.getElementById('tournament-bracket-bar').style.display = 'none';
  document.getElementById('lobby-title').textContent = "Комната друзей (" + (selectedMode === 1 ? "1 на 1" : "2 на 2") + ")";
  document.getElementById('lobby-subtitle').textContent = 'Код комнаты #' + (netRoomId.split('_') || netRoomId);
  document.getElementById('lobby-timer-text').textContent = isRoomHost
    ? "Отправь ссылку другу или позови по ID — свободные места займут боты."
    : "Подключено! Ожидаем, когда создатель комнаты нажмёт «Начать игру»...";
  document.getElementById('friends-actions').style.display = isRoomHost ? 'block' : 'none';
  const copyBtn = document.getElementById('btn-copy-invite');
  if (copyBtn) copyBtn.textContent = "🔗 Скопировать ссылку-приглашение";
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
  const myStickers = getUserStickersString(playerData);
  const myNick = playerData ? (playerData.nick + ' ' + myStickers).trim() : "Ты";
  const emptyText = isFriends ? "бот" : "ищем";
  let blueSlots = '<div class="player-slot"><div class="avatar-card filled">🏃</div><div class="slot-name">' + myNick + '</div></div>';
  let orangeSlots = remoteOpponent
    ? '<div class="player-slot"><div class="avatar-card filled-orange">🏃</div><div class="slot-name">' + (remoteOpponent.nick + ' ' + remoteOpponent.stickers).trim() + '</div></div>'
    : '<div class="player-slot"><div class="avatar-card searching-orange">🤖</div><div class="slot-name">' + emptyText + '</div></div>';
  if (selectedMode === 2) {
    blueSlots += '<div class="player-slot"><div class="avatar-card searching-blue">🤖</div><div class="slot-name">' + emptyText + '</div></div>';
    orangeSlots += '<div class="player-slot"><div class="avatar-card searching-orange">🤖</div><div class="slot-name">' + emptyText + '</div></div>';
  }
  document.getElementById('lobby-teams').innerHTML =
    '<div class="team-box blue-team"><div class="team-title">ТВОЯ КОМАНДА</div>' + blueSlots + '</div>' +
    '<div class="vs-badge">VS</div>' +
    '<div class="team-box orange-team"><div class="team-title">СОПЕРНИКИ</div>' + orangeSlots + '</div>';
}

function copyInviteLink() {
  const inviteUrl = window.location.origin + window.location.pathname + '?room=' + netRoomId;
  navigator.clipboard?.writeText(inviteUrl);
  const copyBtn = document.getElementById('btn-copy-invite');
  if (copyBtn) {
    copyBtn.textContent = "✅ Ссылка скопирована! Отправь другу";
    setTimeout(() => {
      copyBtn.textContent = "🔗 Скопировать ссылку-приглашение";
    }, 2500);
  }
}

function cancelMatchmaking() {
  clearInterval(lobbyInterval);
  searchingNet = false;
  showScreen('home-screen');
}

function showModal(html) {
  document.getElementById('modal-content').innerHTML = html;
  document.getElementById('modal').classList.add('active');
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
}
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
let ball = { x: 200, y: 375, vx: 0, vy: 0, r: 11, owner: null, pickupCd: 0, lastTouch: null, dribblePhase: 0 };
let players = [];
let goalkeepers = [];
let kickCharge = 0;
let isChargingKick = false;
let replayBuffer = [];
let isReplaying = false;
let replayFrames = [];
let replayIdx = 0;
let replayAuthorIsUser = false;
let replayEndCallback = null;
let activeGoalCelebration = null;
let matchScorers = {};

canvas.addEventListener('pointerdown', () => {
  if (isReplaying && replayAuthorIsUser) {
    finishReplayNow();
  }
});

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
  joyKnob.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
  joy.dx = dx / maxDist;
  joy.dy = dy / maxDist;
}

joyZone.addEventListener('pointerdown', e => { joy.active = true; joyZone.setPointerCapture(e.pointerId); handleJoyMove(e.clientX, e.clientY); });
joyZone.addEventListener('pointermove', e => { if (joy.active) handleJoyMove(e.clientX, e.clientY); });
joyZone.addEventListener('pointerup', () => { joy.active = false; joy.dx = 0; joy.dy = 0; joyKnob.style.transform = 'translate(0px, 0px)'; });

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
    ball.lastTouch = me;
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
    mqttClient.publish(TOPIC_PREFIX + 'room/' + netRoomId, JSON.stringify({ sender: SESSION_ID, mode: selectedMode, startFriendGame: true }));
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
  matchScorers = {};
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
  ball.lastTouch = null;
  ball.dribblePhase = 0;
  replayBuffer = [];
  isReplaying = false;
  activeGoalCelebration = null;
  const myStickers = getUserStickersString(playerData);
  const myName = ((playerData ? playerData.nick : 'Ты') + ' ' + myStickers).trim();
  const oppName = remoteOpponent ? (remoteOpponent.nick + ' ' + remoteOpponent.stickers).trim() : "Алекс (Бот)";
  players = [
    { x: field.w / 2, y: field.h * 0.65, vx: 0, vy: 0, r: 17, team: 'blue', isUser: true, isRemote: false, isAdmin: !!(playerData && playerData.isAdmin), name: myName, dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 },
    { x: field.w / 2, y: field.h * 0.35, vx: 0, vy: 0, r: 17, team: 'orange', isUser: false, isRemote: !!remoteOpponent, isAdmin: !!(remoteOpponent && remoteOpponent.isAdmin), name: oppName, dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 }
  ];
  goalkeepers = [
    { x: field.w / 2, y: field.h - 56, r: 16, team: 'blue', step: 0, diveX: 0, diveTimer: 0, saveIgnoreTimer: 0 },
    { x: field.w / 2, y: 56, r: 16, team: 'orange', step: 0, diveX: 0, diveTimer: 0, saveIgnoreTimer: 0 }
  ];
  if (selectedMode === 2) {
    players[0].x = field.w * 0.35;
    players.push({ x: field.w * 0.65, y: field.h * 0.68, vx: 0, vy: 0, r: 17, team: 'blue', isUser: false, isRemote: false, isAdmin: false, name: "Макс (Бот)", dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 });
    players[1].x = field.w * 0.35;
    players.push({ x: field.w * 0.65, y: field.h * 0.32, vx: 0, vy: 0, r: 17, team: 'orange', isUser: false, isRemote: false, isAdmin: false, name: "Ден (Бот)", dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 });
  }
}
function handleRoomSyncMsg(data) {
  if (data.sender === SESSION_ID) return;
  if (data.joinFriend && currentMatchType === 'friends' && !remoteOpponent) {
    remoteOpponent = data.joinFriend;
    if (data.mode === 1 || data.mode === 2) selectMode(data.mode);
    renderLobbySlots(true);
    if (isRoomHost && mqttClient && mqttClient.connected) {
      mqttClient.publish(TOPIC_PREFIX + 'room/' + netRoomId, JSON.stringify({
        sender: SESSION_ID,
        mode: selectedMode,
        joinFriend: {
          id: SESSION_ID,
          playerId: playerData.id,
          nick: playerData.nick,
          stickers: getUserStickersString(playerData),
          isAdmin: !!playerData.isAdmin
        }
      }));
    }
    return;
  }
  if (data.startFriendGame && currentMatchType === 'friends' && !isRoomHost && !gameActive) {
    if (data.mode === 1 || data.mode === 2) selectMode(data.mode);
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
    if (!gamePaused && gameActive && !isOvertime && !isReplaying) {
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
    document.getElementById('hud-timer').textContent = m + ':' + s;
  }
}

let netSyncTick = 0;

function gameLoop() {
  if (!gameActive) return;
  if (isReplaying) {
    drawReplayFrame();
  } else {
    if (!gamePaused) {
      updatePhysics();
      recordReplayFrame();
    }
    drawField();
  }
  animFrame = requestAnimationFrame(gameLoop);
}

function recordReplayFrame() {
  const ownerIdx = players.indexOf(ball.owner);
  replayBuffer.push({
    ball: { x: ball.x, y: ball.y, ownerIdx: ownerIdx },
    players: players.map(p => ({
      x: p.x, y: p.y, r: p.r, team: p.team, isUser: p.isUser,
      isAdmin: p.isAdmin, name: p.name, step: p.step, kickAnim: p.kickAnim,
      dashTimer: p.dashTimer, feintTimer: p.feintTimer, hasBall: ball.owner === p
    })),
    goalkeepers: goalkeepers.map(g => ({
      x: g.x, y: g.y, r: g.r, team: g.team, step: g.step, diveX: g.diveX, diveTimer: g.diveTimer
    }))
  });
  if (replayBuffer.length > 135) replayBuffer.shift();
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

  const botBaseSpeed = 2.75;

  for (let i = 1; i < players.length; i++) {
    const bot = players[i];
    if (bot.isRemote) continue;
    bot.dashTimer = 0;
    bot.dashCd = 0;

    if (bot.stunTimer > 0) {
      bot.stunTimer--;
      bot.vx = 0;
      bot.vy = 0;
      continue;
    }

    if (ball.owner === bot) {
      const enemyGoalY = bot.team === 'orange' ? field.h - 48 : 48;
      const enemyGk = goalkeepers.find(g => g.team !== bot.team);
      let targetX = field.w / 2;
      let targetY = enemyGoalY;

      const threat = players.find(p => p.team !== bot.team && Math.hypot(p.x - bot.x, p.y - bot.y) < 125);
      const distToGk = enemyGk ? Math.hypot(enemyGk.x - bot.x, enemyGk.y - bot.y) : 999;

      if (bot.feintTimer > 0) {
        bot.feintTimer--;
        targetX = Math.max(36, Math.min(field.w - 36, bot.x + bot.feintDir * 135));
        targetY = bot.y + (bot.team === 'orange' ? 45 : -45);
      } else if (threat || distToGk < 120) {
        const blockerX = threat ? threat.x : enemyGk.x;
        if (blockerX > field.w * 0.6) bot.feintDir = -1;
        else if (blockerX < field.w * 0.4) bot.feintDir = 1;
        else bot.feintDir = bot.x >= blockerX ? 1 : -1;
        bot.feintTimer = 38;
        targetX = Math.max(36, Math.min(field.w - 36, bot.x + bot.feintDir * 135));
        targetY = bot.y + (bot.team === 'orange' ? 45 : -45);
      }

      const distToGoal = Math.abs(enemyGoalY - bot.y);
      if (distToGoal < 140 && bot.feintTimer <= 10) {
        bot.kickAnim = 12;
        const cornerOffset = (enemyGk && enemyGk.x > field.w / 2) ? -field.goalW * 0.35 : field.goalW * 0.35;
        const shotX = (field.w / 2) + cornerOffset;
        const ang = Math.atan2(enemyGoalY - bot.y, shotX - bot.x);
        ball.lastTouch = bot;
        ball.owner = null;
        ball.pickupCd = 18;
        ball.vx = Math.cos(ang) * 11.8;
        ball.vy = Math.sin(ang) * 11.8;
        playBeep(380, 0.07);
        continue;
      }

      const dx = targetX - bot.x;
      const dy = targetY - bot.y;
      const d = Math.hypot(dx, dy) || 1;
      const dodgeMult = bot.feintTimer > 0 ? 1.05 : 0.94;
      bot.vx = (dx / d) * (botBaseSpeed * dodgeMult);
      bot.vy = (dy / d) * (botBaseSpeed * dodgeMult);
    } else {
      bot.feintTimer = 0;
      const dx = ball.x - bot.x;
      const dy = ball.y - bot.y;
      const d = Math.hypot(dx, dy) || 1;
      bot.vx = (dx / d) * botBaseSpeed;
      bot.vy = (dy / d) * botBaseSpeed;
    }
  }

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
    if (!ball.owner && ball.pickupCd <= 0 && dist < p.r + ball.r + 6) {
      ball.owner = p;
      ball.lastTouch = p;
      ball.vx = 0;
      ball.vy = 0;
    }
    if (ball.owner && ball.owner !== p && ball.owner.team !== p.team && ball.pickupCd <= 0) {
      const owner = ball.owner;
      const distToOwner = Math.hypot(owner.x - p.x, owner.y - p.y);
      const distToBall = Math.hypot(ball.x - p.x, ball.y - p.y);
      if (p.dashTimer > 0 && distToOwner < p.r + owner.r + 6) {
        const knockAng = Math.atan2(owner.y - p.y, owner.x - p.x) + (Math.random() - 0.5) * 0.7;
        owner.stunTimer = 24;
        ball.owner = null;
        ball.pickupCd = 16;
        ball.vx = Math.cos(knockAng) * 7.5;
        ball.vy = Math.sin(knockAng) * 7.5;
        playBeep(480, 0.08);
      } else if (distToBall < p.r + ball.r + 2 && distToOwner < p.r + owner.r) {
        owner.stunTimer = 18;
        ball.owner = p;
        ball.lastTouch = p;
        ball.pickupCd = 18;
        playBeep(560, 0.07);
      }
    }
  }

  if (ball.owner) {
    const aim = getAimAngle(ball.owner);
    const spd = Math.hypot(ball.owner.vx, ball.owner.vy);
    if (spd > 0.25) ball.dribblePhase += 0.35;
    const sideWobble = Math.sin(ball.dribblePhase) * (spd > 0.25 ? 4.5 : 0);
    const perpX = -Math.sin(aim) * sideWobble;
    const perpY = Math.cos(aim) * sideWobble;
    const holdDist = ball.owner.r + ball.r - 1;
    const targetBallX = ball.owner.x + Math.cos(aim) * holdDist + perpX;
    const targetBallY = ball.owner.y + Math.sin(aim) * holdDist + perpY;
    ball.x += (targetBallX - ball.x) * 0.55;
    ball.y += (targetBallY - ball.y) * 0.55;
    ball.vx = ball.owner.vx;
    ball.vy = ball.owner.vy;
  } else {
    ball.x += ball.vx;
    ball.y += ball.vy;
    ball.vx *= 0.975;
    ball.vy *= 0.975;
  }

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
    const ballApproaching = (gk.team === 'blue' && ball.vy > 3 && ball.y > field.h * 0.65) ||
      (gk.team === 'orange' && ball.vy < -3 && ball.y < field.h * 0.35);
    if (ballApproaching && gk.diveTimer <= 0 && gk.saveIgnoreTimer <= 0 && Math.abs(ball.x - gk.x) > 14) {
      gk.diveTimer = 18;
      gk.diveX = Math.sign(ball.x - gk.x) * 4.2;
    }
    const dist = Math.hypot(ball.x - gk.x, ball.y - gk.y);
    if (dist < gk.r + ball.r + 3 && gk.saveIgnoreTimer <= 0) {
      const isSave = Math.random() < 0.45;
      if (isSave) {
        const outDir = gk.team === 'blue' ? -1 : 1;
        const spread = (ball.x - gk.x) * 0.22;
        ball.owner = null;
        ball.pickupCd = 14;
        ball.vx = spread;
        ball.vy = outDir * 10.5;
        playBeep(340, 0.08);
      } else {
        gk.saveIgnoreTimer = 30;
        ball.owner = null;
      }
    }
  }

  if (ball.x - ball.r < 16) { ball.x = 16 + ball.r; ball.vx *= -0.8; ball.owner = null; }
  if (ball.x + ball.r > field.w - 16) { ball.x = field.w - 16 - ball.r; ball.vx *= -0.8; ball.owner = null; }

  const inGoalX = ball.x > (field.w - field.goalW) / 2 && ball.x < (field.w + field.goalW) / 2;
  if (ball.y - ball.r < 48) {
    if (inGoalX) { scoreBlue++; onGoal('blue'); return; }
    else { ball.y = 48 + ball.r; ball.vy *= -0.8; ball.owner = null; }
  }
  if (ball.y + ball.r > field.h - 48) {
    if (inGoalX) { scoreOrange++; onGoal('orange'); return; }
    else { ball.y = field.h - 48 - ball.r; ball.vy *= -0.8; ball.owner = null; }
  }

  netSyncTick++;
  if (remoteOpponent && mqttClient && mqttClient.connected && netSyncTick % 3 === 0) {
    const payload = {
      sender: SESSION_ID,
      me: { nx: me.x / field.w, ny: me.y / field.h }
    };
    if (isRoomHost) {
      payload.ball = { nx: ball.x / field.w, ny: ball.y / field.h };
    }
    mqttClient.publish(TOPIC_PREFIX + 'room/' + netRoomId, JSON.stringify(payload));
  }
}

function onGoal(scoringTeam) {
  updateScoreHUD();
  playBeep(600, 0.25);
  const scorer = ball.lastTouch || players.find(p => p.team === scoringTeam) || players[0];

  // Записываем автора гола в статистику текущего матча
  const scorerName = scorer ? scorer.name : (scoringTeam === 'blue' ? 'Синие' : 'Оранжевые');
  const scorerKey = scorerName + '|' + scoringTeam;
  if (!matchScorers[scorerKey]) {
    matchScorers[scorerKey] = { name: scorerName, team: scoringTeam, goals: 0 };
  }
  matchScorers[scorerKey].goals++;

  ball.owner = null;
  replayAuthorIsUser = !!(scorer && scorer.isUser);
  const celebId = (scorer && scorer.isUser && playerData) ? playerData.activeCeleb : 'default';
  const celebObj = CELEBRATIONS_LIST.find(c => c.id === celebId) || CELEBRATIONS_LIST[0];
  activeGoalCelebration = {
    x: scorer ? scorer.x : field.w / 2,
    y: scorer ? scorer.y : field.h / 2,
    icon: celebObj.icon,
    name: celebObj.name,
    timer: 75
  };
  const banner = document.getElementById('goal-banner');
  const celebTextEl = document.getElementById('goal-celeb-text');
  const scorerEl = document.getElementById('goal-scorer');
  if (celebTextEl) celebTextEl.textContent = celebObj.icon + ' ' + celebObj.name;
  if (scorerEl) scorerEl.textContent = 'Забил: ' + scorerName;

  const afterGoalFlow = () => {
    activeGoalCelebration = null;
    if (scoreBlue >= 3 || scoreOrange >= 3 || isOvertime) {
      isOvertime = false;
      finishMatch();
    } else {
      setupPositions();
      startCountdown();
    }
  };

  if (banner) {
    banner.style.display = 'flex';
    gamePaused = true;
    setTimeout(() => {
      banner.style.display = 'none';
      startGoalReplay(afterGoalFlow);
    }, 1250);
  } else {
    startGoalReplay(afterGoalFlow);
  }
}

function startGoalReplay(onDone) {
  replayEndCallback = onDone;
  if (replayBuffer.length < 15) {
    if (onDone) onDone();
    return;
  }
  isReplaying = true;
  replayFrames = replayBuffer.slice(-110);
  replayIdx = 0;
  const badge = document.getElementById('replay-badge');
  const hint = document.getElementById('replay-skip-hint');
  const controls = document.getElementById('controls-layer');
  if (badge) badge.style.display = 'flex';
  if (hint) hint.style.display = replayAuthorIsUser ? 'block' : 'none';
  if (controls) controls.style.display = 'none';
}

function finishReplayNow() {
  if (!isReplaying) return;
  isReplaying = false;
  const badge = document.getElementById('replay-badge');
  const controls = document.getElementById('controls-layer');
  if (badge) badge.style.display = 'none';
  if (controls) controls.style.display = 'block';
  const cb = replayEndCallback;
  replayEndCallback = null;
  if (cb) cb();
}

function drawReplayFrame() {
  if (replayIdx >= replayFrames.length) {
    finishReplayNow();
    return;
  }
  const f = replayFrames[replayIdx];
  replayIdx++;
  drawPitchLines();
  for (let gk of f.goalkeepers) drawHumanPlayer(gk, true);
  for (let p of f.players) drawHumanPlayer(p, false);
  ctx.beginPath();
  ctx.arc(f.ball.x, f.ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#1e293b';
  ctx.stroke();

  ctx.strokeStyle = 'rgba(250, 204, 21, 0.65)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, field.w - 6, field.h - 6);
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
  const holdsBall = !isGoalkeeper && (ball.owner === p || p.hasBall);

  ctx.save();
  if (isGoalkeeper && p.diveTimer > 0) {
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.sign(p.diveX) * 0.65);
    ctx.translate(-p.x, -p.y);
  }
  const dirY = p.team === 'blue' ? -1 : 1;
  const footOffset = Math.sin(p.step) * 5;
  const kickShift = p.kickAnim > 0 ? dirY * 7 : 0;

  // Видимый индикатор уворота робота (зигзаг-финты)
  if (!isGoalkeeper && p.feintTimer > 0) {
    ctx.beginPath();
    ctx.arc(p.x, p.y + 4, p.r + 12, 0, Math.PI * 2);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Яркое кольцо удержания мяча вокруг владельца
  if (holdsBall) {
    ctx.beginPath();
    ctx.arc(p.x, p.y + 6, p.r + 9, 0, Math.PI * 2);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(p.x, p.y + 6, p.r + (p.dashTimer > 0 ? 6 : 3), 0, Math.PI * 2);
  ctx.fillStyle = p.dashTimer > 0
    ? 'rgba(56, 189, 248, 0.55)'
    : (p.team === 'blue' ? 'rgba(37, 99, 235, 0.35)' : 'rgba(249, 115, 22, 0.35)');
  ctx.fill();

  if (p.isUser && isChargingKick && !isReplaying) {
    ctx.beginPath();
    ctx.arc(p.x, p.y + 6, p.r + 11, -Math.PI / 2, -Math.PI / 2 + (kickCharge / 30) * Math.PI * 2);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  if (p.isUser && !isReplaying && (ball.owner === p || isChargingKick)) {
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
    const adminTag = p.isAdmin ? ' [ADMIN]' : '';
    const labelText = p.name + adminTag;
    const textW = ctx.measureText(labelText).width + 12;
    ctx.fillStyle = p.isAdmin ? '#0f172a' : (p.isUser ? '#fff' : 'rgba(0,0,0,0.68)');
    ctx.beginPath();
    ctx.roundRect(p.x - textW / 2, p.y - 34, textW, 17, 8);
    ctx.fill();
    if (p.isAdmin) {
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#60a5fa';
    } else {
      ctx.fillStyle = p.isUser ? '#111' : '#fff';
    }
    ctx.textAlign = 'center';
    ctx.fillText(labelText, p.x, p.y - 22);
  }
}

function drawPitchLines() {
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
}

function drawField() {
  drawPitchLines();
  for (let gk of goalkeepers) drawHumanPlayer(gk, true);
  for (let p of players) drawHumanPlayer(p, false);

  if (ball.owner) {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r + 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.45)';
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#1e293b';
  ctx.stroke();

  if (activeGoalCelebration && activeGoalCelebration.timer > 0) {
    activeGoalCelebration.timer--;
    ctx.font = '34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(activeGoalCelebration.icon, activeGoalCelebration.x, activeGoalCelebration.y - 42);
  }
}

function buildMatchSummaryCardHTML() {
  const list = Object.values(matchScorers).sort((a, b) => b.goals - a.goals);
  let rowsHTML = '';
  if (list.length === 0) {
    rowsHTML = '<div style="font-size:12px; color:#94a3b8; text-align:center;">Голов в этом матче не было</div>';
  } else {
    rowsHTML = list.map(item => {
      const badgeColor = item.team === 'blue' ? '#2563eb' : '#f97316';
      const ballsIcons = '⚽'.repeat(Math.min(5, item.goals));
      return '<div style="display:flex; justify-content:space-between; align-items:center; padding:5px 8px; background:rgba(255,255,255,0.08); border-radius:8px; margin-bottom:4px;">' +
        '<span style="font-weight:800; font-size:12.5px; color:#fff; display:flex; align-items:center; gap:6px;">' +
        '<span style="width:8px; height:8px; border-radius:50%; background:' + badgeColor + '; display:inline-block;"></span>' +
        item.name +
        '</span>' +
        '<span style="font-weight:900; font-size:13px; color:#facc15;">' + ballsIcons + ' ' + item.goals + '</span>' +
        '</div>';
    }).join('');
  }

  return '<div style="background:linear-gradient(135deg, #09090b 0%, #1e1b4b 55%, #1d4ed8 100%); border:1.5px solid #60a5fa; border-radius:16px; padding:12px; margin:8px 0 12px; color:#fff; text-align:left;">' +
    '<div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; font-weight:800; color:#93c5fd; margin-bottom:6px; letter-spacing:0.5px;">' +
    '<span>📋 ПРОТОКОЛ МАТЧА</span>' +
    '<span>GOALRUSH</span>' +
    '</div>' +
    '<div style="display:flex; justify-content:center; align-items:center; gap:14px; font-size:28px; font-weight:900; margin-bottom:8px;">' +
    '<span style="color:#60a5fa;">' + scoreBlue + '</span>' +
    '<span style="font-size:18px; color:#94a3b8;">:</span>' +
    '<span style="color:#fb923c;">' + scoreOrange + '</span>' +
    '</div>' +
    '<div style="font-size:11.5px; font-weight:800; color:#cbd5e1; margin-bottom:5px;">Авторы голов:</div>' +
    rowsHTML +
    '</div>';
}

function finishMatch() {
  gameActive = false;
  clearInterval(timerInterval);
  const won = scoreBlue > scoreOrange;
  const summaryCard = buildMatchSummaryCardHTML();

  if (!tournamentState.active) {
    const diff = currentMatchType === 'friends' ? 0 : (won ? 25 : -15);
    playerData.mmr = Math.max(0, playerData.mmr + diff);
    let earnedCoins = 0;
    if (won && currentMatchType === 'ranked' && remoteOpponent) {
      earnedCoins = 100;
      playerData.coins = (playerData.coins || 0) + earnedCoins;
    }
    savePlayer();
    let coinNote = '';
    if (earnedCoins > 0) {
      coinNote = '<div style="color:#d97706; font-weight:800; font-size:13px; margin-bottom:10px;">🪙 +' + earnedCoins + ' монет за победу над реальным игроком!</div>';
    } else if (won && currentMatchType === 'ranked' && !remoteOpponent) {
      coinNote = '<div style="color:#64748b; font-size:12px; margin-bottom:10px;">Монеты начисляются только за победы над реальными игроками.</div>';
    }
    showModal(
      '<h2 style="margin:0 0 4px;">' + (won ? "🎉 ПОБЕДА!" : "😔 ПОРАЖЕНИЕ") + '</h2>' +
      summaryCard +
      '<div style="font-size:14px; font-weight:700; color:#475569; margin-bottom:8px;">Рейтинг: ' + (diff >= 0 ? '+' + diff : diff) + ' MMR</div>' +
      coinNote +
      '<button class="btn btn-yellow" onclick="closeModal(); goHome();">В меню</button>'
    );
    return;
  }

  const meta = TOURNAMENT_META[tournamentState.type];
  const totalRounds = tournamentState.rounds.length;
  const isSemiFinal = tournamentState.currentRoundIdx === totalRounds - 2;
  const isFinal = tournamentState.currentRoundIdx === totalRounds - 1;

  if (!won && !isSemiFinal && !isFinal && !tournamentState.isThirdPlaceMatch) {
    const stageName = tournamentState.rounds[tournamentState.currentRoundIdx];
    showModal(
      '<h2 style="margin:0 0 4px;">Вылет на стадии ' + stageName + '</h2>' +
      summaryCard +
      '<p style="font-size:13px; color:#64748b; margin-bottom:12px;">Из ' + tournamentState.registeredPlayers + ' участников до медалей доходят 4 лучших игрока.</p>' +
      '<button class="btn btn-white" onclick="closeModal(); goHome();">В меню</button>'
    );
    return;
  }

  if (won && !isSemiFinal && !isFinal && !tournamentState.isThirdPlaceMatch) {
    tournamentState.currentRoundIdx++;
    const nextStage = tournamentState.rounds[tournamentState.currentRoundIdx];
    showModal(
      '<h2 style="margin:0 0 4px;">✅ ПРОХОД ДАЛЬШЕ!</h2>' +
      summaryCard +
      '<p style="font-size:13px; color:#475569; margin-bottom:12px;">Ты прошёл в следующую стадию сетки: <b>' + nextStage + '</b>!</p>' +
      '<button class="btn btn-yellow" onclick="closeModal(); startMatchmaking(tournamentState.type);">Играть ' + nextStage + '</button>'
    );
    return;
  }

  if (isSemiFinal && !tournamentState.isThirdPlaceMatch) {
    if (won) {
      tournamentState.currentRoundIdx++;
      showModal(
        '<h2 style="margin:0 0 4px;">🔥 ВЫХОД В ФИНАЛ!</h2>' +
        summaryCard +
        '<p style="font-size:13px; color:#475569; margin-bottom:12px;">Впереди финал за 1-е место, стикер ' + meta.sticker + ' и <b>' + meta.coins[0] + ' 🪙</b>!</p>' +
        '<button class="btn btn-yellow" onclick="closeModal(); startMatchmaking(tournamentState.type);">Играть Финал</button>'
      );
    } else {
      tournamentState.isThirdPlaceMatch = true;
      showModal(
        '<h2 style="margin:0 0 4px;">⚔️ МАТЧ ЗА 3-Е МЕСТО</h2>' +
        summaryCard +
        '<p style="font-size:13px; color:#475569; margin-bottom:12px;">Поражение в полуфинале, но можно забрать бронзу 🥉 и <b>' + meta.coins[2] + ' 🪙</b>!</p>' +
        '<button class="btn btn-blue" onclick="closeModal(); startMatchmaking(tournamentState.type);">Играть за 3-е место</button>'
      );
    }
    return;
  }

  if (isFinal && !tournamentState.isThirdPlaceMatch) {
    if (won) {
      playerData.trophies[tournamentState.type].first++;
      playerData.mmr += meta.mmr[0];
      playerData.coins = (playerData.coins || 0) + meta.coins[0];
      savePlayer();
      showModal(
        '<h2 style="margin:0 0 4px;">🥇 1 МЕСТО В ТУРНИРЕ!</h2>' +
        summaryCard +
        '<div style="background:#fef3c7; border:1px solid #f59e0b; border-radius:12px; padding:10px; margin-bottom:12px; font-weight:800; font-size:13px;">' +
        'Открыт стикер ' + meta.sticker + ' • +' + meta.coins[0] + ' 🪙 • +' + meta.mmr[0] + ' MMR' +
        '</div>' +
        '<button class="btn btn-yellow" onclick="closeModal(); goHome();">В меню</button>'
      );
    } else {
      playerData.trophies[tournamentState.type].second++;
      playerData.mmr += meta.mmr[1];
      playerData.coins = (playerData.coins || 0) + meta.coins[1];
      savePlayer();
      showModal(
        '<h2 style="margin:0 0 4px;">🥈 2 МЕСТО В ТУРНИРЕ!</h2>' +
        summaryCard +
        '<p style="font-size:13px; font-weight:700; color:#475569; margin-bottom:12px;">Серебро в профиле • +' + meta.coins[1] + ' 🪙 • +' + meta.mmr[1] + ' MMR</p>' +
        '<button class="btn btn-yellow" onclick="closeModal(); goHome();">В меню</button>'
      );
    }
    return;
  }

  if (tournamentState.isThirdPlaceMatch) {
    if (won) {
      playerData.trophies[tournamentState.type].third++;
      playerData.mmr += meta.mmr[2];
      playerData.coins = (playerData.coins || 0) + meta.coins[2];
      savePlayer();
      showModal(
        '<h2 style="margin:0 0 4px;">🥉 3 МЕСТО В ТУРНИРЕ!</h2>' +
        summaryCard +
        '<p style="font-size:13px; font-weight:700; color:#475569; margin-bottom:12px;">Бронза в профиле • +' + meta.coins[2] + ' 🪙 • +' + meta.mmr[2] + ' MMR</p>' +
        '<button class="btn btn-yellow" onclick="closeModal(); goHome();">В меню</button>'
      );
    } else {
      showModal(
        '<h2 style="margin:0 0 4px;">4 МЕСТО В ТУРНИРЕ</h2>' +
        summaryCard +
        '<p style="font-size:13px; color:#64748b; margin-bottom:12px;">В этот раз без медали, попробуй снова!</p>' +
        '<button class="btn btn-white" onclick="closeModal(); goHome();">В меню</button>'
      );
    }
  }
}

function quitMatch() {
  gameActive = false;
  isReplaying = false;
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

runSplashLoader();
updateTournamentsSchedule();
initNetwork();
