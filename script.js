const SESSION_ID = 'gr_' + Math.random().toString(36).slice(2, 10);
const TOPIC_PREFIX = 'goalrush_molner11_v5/';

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

const BOOTS_LIST = [
  { id: 'classic', name: 'Обычные бутсы', icon: '👟', color: null, price: 0 },
  { id: 'ice', name: 'Ледяной след', icon: '❄️', color: '#38bdf8', price: 350 },
  { id: 'flame', name: 'Огненный шлейф', icon: '🔥', color: '#f97316', price: 650 },
  { id: 'neon', name: 'Неон-импульс', icon: '💜', color: '#c084fc', price: 950 },
  { id: 'gold', name: 'Золото легенд', icon: '✨', color: '#facc15', price: 1500 }
];

const BALL_SKINS_LIST = [
  { id: 'classic', name: 'Классический белый', icon: '⚽', fill: '#ffffff', stroke: '#1e293b', price: 0 },
  { id: 'gold', name: 'Золотой мяч', icon: '🟡', fill: '#facc15', stroke: '#92400e', price: 400 },
  { id: 'fire', name: 'Огненный шар', icon: '🔴', fill: '#ef4444', stroke: '#fde047', price: 750 },
  { id: 'cyber', name: 'Кибер-неон', icon: '🔵', fill: '#0f172a', stroke: '#38bdf8', price: 1100 }
];

const KITS_LIST = [
  { id: 'blue', name: 'Синий стандарт', color: '#2563eb', price: 0 },
  { id: 'emerald', name: 'Изумрудный клуб', color: '#059669', price: 250 },
  { id: 'crimson', name: 'Рубиновый гранд', color: '#dc2626', price: 400 },
  { id: 'purple', name: 'Фиолетовый космос', color: '#7c3aed', price: 600 },
  { id: 'blackgold', name: 'Чёрное золото', color: '#111827', price: 1000 }
];

const QUESTS_CATALOG = [
  { id: 'streak_1', title: 'Первый выход на газон (1 день)', stat: 'loginStreak', target: 1, reward: 50 },
  { id: 'streak_3', title: 'Зайди в игру 3 дня подряд', stat: 'loginStreak', target: 3, reward: 150 },
  { id: 'streak_5', title: 'Зайди в игру 5 дней подряд', stat: 'loginStreak', target: 5, reward: 300 },
  { id: 'streak_7', title: 'Неделя футбола (7 дней подряд)', stat: 'loginStreak', target: 7, reward: 500 },
  { id: 'streak_14', title: 'Железная дисциплина (14 дней подряд)', stat: 'loginStreak', target: 14, reward: 1200 },
  { id: 'goals_1', title: 'Забей свой первый гол', stat: 'goals', target: 1, reward: 60 },
  { id: 'goals_5', title: 'Нападающий: забей 5 голов', stat: 'goals', target: 5, reward: 140 },
  { id: 'goals_15', title: 'Бомбардир: забей 15 голов', stat: 'goals', target: 15, reward: 320 },
  { id: 'goals_30', title: 'Снайпер: забей 30 голов', stat: 'goals', target: 30, reward: 600 },
  { id: 'goals_60', title: 'Машина голов: забей 60 голов', stat: 'goals', target: 60, reward: 1100 },
  { id: 'goals_100', title: 'Легенда атаки: забей 100 голов', stat: 'goals', target: 100, reward: 2000 },
  { id: 'wins_1', title: 'Первая победа в матче', stat: 'wins', target: 1, reward: 80 },
  { id: 'wins_5', title: 'Победи в 5 матчах', stat: 'wins', target: 5, reward: 220 },
  { id: 'wins_15', title: 'Победи в 15 матчах', stat: 'wins', target: 15, reward: 550 },
  { id: 'wins_35', title: 'Победи в 35 матчах', stat: 'wins', target: 35, reward: 1200 },
  { id: 'matches_3', title: 'Сыграй 3 полных матча', stat: 'matches', target: 3, reward: 90 },
  { id: 'matches_10', title: 'Сыграй 10 матчей', stat: 'matches', target: 10, reward: 250 },
  { id: 'matches_25', title: 'Ветеран арены: 25 матчей', stat: 'matches', target: 25, reward: 600 },
  { id: 'tackles_3', title: 'Сделай 3 отбора рывком', stat: 'tackles', target: 3, reward: 100 },
  { id: 'tackles_15', title: 'Железный защитник: 15 отборов', stat: 'tackles', target: 15, reward: 300 },
  { id: 'tackles_40', title: 'Стена обороны: 40 отборов', stat: 'tackles', target: 40, reward: 750 },
  { id: 'powershots_5', title: 'Нанеси 5 сильных ударов', stat: 'powerShots', target: 5, reward: 110 },
  { id: 'powershots_25', title: 'Пушечный выстрел: 25 сильных ударов', stat: 'powerShots', target: 25, reward: 350 },
  { id: 'friends_1', title: 'Добавь первого друга по ID', stat: 'friendsCount', target: 1, reward: 120 },
  { id: 'friends_3', title: 'Собери команду из 3 друзей', stat: 'friendsCount', target: 3, reward: 300 },
  { id: 'friend_match_1', title: 'Сыграй матч в комнате друзей', stat: 'friendMatches', target: 1, reward: 150 },
  { id: 'chat_1', title: 'Напиши сообщение в общий чат', stat: 'chatMsgs', target: 1, reward: 70 },
  { id: 'chat_10', title: 'Душа компании: 10 сообщений в чате', stat: 'chatMsgs', target: 10, reward: 220 },
  { id: 'shop_1', title: 'Купи любой предмет в магазине', stat: 'purchases', target: 1, reward: 150 },
  { id: 'tourney_1', title: 'Запишись и сыграй в турнире', stat: 'tourneyMatches', target: 1, reward: 250 }
];

const RANKS = [
  { name: "Бронза", min: 0 },
  { name: "Серебро", min: 1100 },
  { name: "Золото", min: 1300 },
  { name: "Платина", min: 1500 },
  { name: "Алмаз", min: 1800 },
  { name: "Легенда", min: 2200 }
];
let playerData = null;
let globalRegistry = {};
let globalUserCounter = 0;
let bannedRegistry = {};
let deviceCreatedCount = 0;
let adminSuperPowers = false;

try {
  playerData = JSON.parse(localStorage.getItem('goalrush_profile_v5')) || null;
  globalRegistry = JSON.parse(localStorage.getItem('goalrush_local_registry_v5')) || {};
  globalUserCounter = parseInt(localStorage.getItem('goalrush_user_counter_v5') || '0', 10);
  bannedRegistry = JSON.parse(localStorage.getItem('goalrush_banned_v5')) || {};
  deviceCreatedCount = parseInt(localStorage.getItem('goalrush_device_created_v5') || '0', 10);
} catch (e) {}

function getMaxKnownUserNumber() {
  let maxNum = globalUserCounter || 0;
  for (let key in globalRegistry) {
    const parsed = parseInt(key, 10);
    if (!isNaN(parsed) && parsed > maxNum) maxNum = parsed;
  }
  return maxNum;
}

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

function ensurePlayerDefaults(p) {
  if (!p) return p;
  if (typeof p.coins !== 'number') p.coins = 0;
  if (typeof p.mmr !== 'number') p.mmr = 1000;
  if (!p.ownedCelebs) p.ownedCelebs = ['default'];
  if (!p.activeCeleb) p.activeCeleb = 'default';
  if (!p.ownedBoots) p.ownedBoots = ['classic'];
  if (!p.activeBoot) p.activeBoot = 'classic';
  if (!p.ownedBalls) p.ownedBalls = ['classic'];
  if (!p.activeBall) p.activeBall = 'classic';
  if (!p.ownedKits) p.ownedKits = ['blue'];
  if (!p.activeKit) p.activeKit = 'blue';
  if (!p.shirtNumber) p.shirtNumber = '10';
  if (!p.friends) p.friends = [];
  if (!p.claimedQuests) p.claimedQuests = [];
  if (!p.stats) {
    p.stats = {
      loginStreak: 1,
      lastLoginDate: '',
      goals: 0,
      wins: 0,
      matches: 0,
      tackles: 0,
      powerShots: 0,
      friendsCount: 0,
      friendMatches: 0,
      chatMsgs: 0,
      purchases: 0,
      tourneyMatches: 0
    };
  }
  if (!p.trophies) {
    p.trophies = {
      daily25: { first: 0, second: 0, third: 0 },
      ucl: { first: 0, second: 0, third: 0 },
      wc: { first: 0, second: 0, third: 0 }
    };
  }
  return p;
}

function checkDailyLoginStreak() {
  if (!playerData) return;
  ensurePlayerDefaults(playerData);
  const today = new Date().toISOString().slice(0, 10);
  const last = playerData.stats.lastLoginDate;
  if (last !== today) {
    if (last) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (last === yesterday) {
        playerData.stats.loginStreak = (playerData.stats.loginStreak || 1) + 1;
      } else {
        playerData.stats.loginStreak = 1;
      }
    } else {
      playerData.stats.loginStreak = 1;
    }
    playerData.stats.lastLoginDate = today;
  }
  playerData.stats.friendsCount = (playerData.friends || []).length;
}

function savePlayer() {
  if (!playerData) return;
  ensurePlayerDefaults(playerData);
  playerData.stats.friendsCount = (playerData.friends || []).length;
  try {
    localStorage.setItem('goalrush_profile_v5', JSON.stringify(playerData));
  } catch (e) {}
  syncAccountToCloud(playerData);
  updateProfileUI();
  renderFriendsStrip();
  publishPresence();
}

function syncAccountToCloud(acc) {
  if (!acc || !acc.id) return;
  ensurePlayerDefaults(acc);
  globalRegistry[acc.id] = { ...acc };
  try {
    localStorage.setItem('goalrush_local_registry_v5', JSON.stringify(globalRegistry));
  } catch (e) {}
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'registry/users/' + acc.id, JSON.stringify(globalRegistry[acc.id]), { retain: true });
    const maxNum = getMaxKnownUserNumber();
    if (maxNum > 0) {
      mqttClient.publish(TOPIC_PREFIX + 'registry/counter', String(maxNum), { retain: true });
    }
  }
}
function getRankTitle(mmr) {
  let current = RANKS[0].name;
  for (let r of RANKS) {
    if (mmr >= r.min) current = r.name;
  }
  return current + " (" + mmr + ")";
}

function getSortedAllPlayers() {
  const map = { ...globalRegistry };
  if (playerData && playerData.id) {
    map[playerData.id] = { ...playerData };
  }
  return Object.values(map).sort((a, b) => (b.mmr || 1000) - (a.mmr || 1000));
}

function updateLeaderboardPlaceUI() {
  const placeEl = document.getElementById('ui-my-place');
  if (!placeEl || !playerData) return;
  const sorted = getSortedAllPlayers();
  const idx = sorted.findIndex(u => u.id === playerData.id);
  placeEl.textContent = '#' + (idx >= 0 ? idx + 1 : 1);
}

function updateQuestsIndicator() {
  const dot = document.getElementById('ui-quests-dot');
  if (!dot || !playerData) return;
  ensurePlayerDefaults(playerData);
  const hasUnclaimed = QUESTS_CATALOG.some(q => {
    const cur = playerData.stats[q.stat] || 0;
    return cur >= q.target && !playerData.claimedQuests.includes(q.id);
  });
  dot.style.display = hasUnclaimed ? 'inline-flex' : 'none';
}

function updateProfileUI() {
  if (!playerData) return;
  ensurePlayerDefaults(playerData);
  document.getElementById('ui-nick').textContent = playerData.nick;
  const idEl = document.getElementById('ui-player-id');
  if (idEl) idEl.textContent = 'ID: ' + playerData.id;
  document.getElementById('ui-stickers').textContent = getUserStickersString(playerData);
  document.getElementById('ui-rank').textContent = getRankTitle(playerData.mmr);
  document.getElementById('ui-coins').textContent = playerData.coins;
  const adminBadge = document.getElementById('ui-admin-badge');
  const adminBtn = document.getElementById('ui-admin-btn');
  if (adminBadge) adminBadge.style.display = playerData.isAdmin ? 'inline-block' : 'none';
  if (adminBtn) adminBtn.style.display = playerData.isAdmin ? 'inline-flex' : 'none';
  updateLeaderboardPlaceUI();
  updateQuestsIndicator();
}

function isAccountBanned(accId) {
  const banInfo = bannedRegistry[accId];
  if (!banInfo || !banInfo.until) return null;
  if (Date.now() < banInfo.until) return banInfo;
  delete bannedRegistry[accId];
  try {
    localStorage.setItem('goalrush_banned_v5', JSON.stringify(bannedRegistry));
  } catch (e) {}
  return null;
}

function formatBanRemaining(untilMs) {
  const diff = Math.max(0, untilMs - Date.now());
  const days = Math.floor(diff / (24 * 3600 * 1000));
  const hours = Math.floor((diff % (24 * 3600 * 1000)) / (3600 * 1000));
  const mins = Math.floor((diff % (3600 * 1000)) / 60000);
  return days + 'д ' + hours + 'ч ' + mins + 'м';
}

function runSplashLoader() {
  const splash = document.getElementById('splash-screen');
  const bar = document.getElementById('splash-bar');
  const status = document.getElementById('splash-status');
  if (!splash) {
    checkInitialAuth();
    return;
  }
  const totalDurationMs = 3000;
  const startTime = Date.now();
  const steps = [
    "Подключение к серверу...",
    "Синхронизация игроков и ID...",
    "Подготовка стадиона...",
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
        }, 250);
      }, 150);
    }
  }, 50);
}

function checkInitialAuth() {
  if (!playerData) {
    openAuthModal('register');
    return;
  }
  const activeBan = isAccountBanned(playerData.id);
  if (activeBan && !playerData.isAdmin) {
    showBannedScreen(playerData, activeBan);
    return;
  }
  checkDailyLoginStreak();
  savePlayer();
  updateProfileUI();
  renderFriendsStrip();
  checkUrlInvite();
}
function showBannedScreen(acc, banInfo) {
  const rem = formatBanRemaining(banInfo.until);
  const canCreateNew = deviceCreatedCount < 2;
  showModal(
    '<h3 style="color:#dc2626;">⛔ Аккаунт заблокирован</h3>' +
    '<div class="trophy-card" style="border-color:#fca5a5; background:#fef2f2;">' +
    '<div style="font-weight:900; font-size:14px; color:#991b1b;">👤 ' + acc.nick + ' (ID: ' + acc.id + ')</div>' +
    '<div style="font-size:12.5px; color:#b91c1c; margin-top:4px;">Причина: <b>' + (banInfo.reason || 'Нарушение правил') + '</b></div>' +
    '<div style="font-size:13px; font-weight:800; color:#7f1d1d; margin-top:6px;">⏳ Возврат в аккаунт через: ' + rem + '</div>' +
    '</div>' +
    '<p style="font-size:12px; color:#475569; margin:8px 0;">Во время недельного бана ты можешь создать только <b>1 новый аккаунт</b> на этом устройстве.</p>' +
    (canCreateNew
      ? '<button class="btn btn-yellow" onclick="switchFromBannedToNew()">📝 Создать новый аккаунт</button>'
      : '<div style="font-size:12px; font-weight:800; color:#b91c1c; margin-bottom:8px;">Лимит создания нового аккаунта (1 шт.) уже исчерпан.</div>') +
    '<button class="btn btn-white" onclick="openAuthModal(\'login\')">🔑 Войти в другой аккаунт</button>'
  );
}

function switchFromBannedToNew() {
  try {
    localStorage.removeItem('goalrush_profile_v5');
  } catch (e) {}
  playerData = null;
  openAuthModal('register');
}

function openAuthModal(tab) {
  const isReg = tab !== 'login';
  const nextNum = getMaxKnownUserNumber() + 1;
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
      'Твой личный ID: <span style="font-size:15px;">' + previewId + '</span>' +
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

  const hasBannedOnDevice = Object.keys(bannedRegistry).some(bid => isAccountBanned(bid));
  const isSecretAdminReg = pass === 'Yar01';
  if (hasBannedOnDevice && !isSecretAdminReg && deviceCreatedCount >= 2) {
    alert("На этом устройстве есть забаненный аккаунт! Во время бана разрешено создать только 1 новый аккаунт.");
    return;
  }

  const allAccounts = Object.values(globalRegistry);
  const nameTaken = allAccounts.find(u => u.nick && u.nick.toLowerCase() === nick.toLowerCase());
  if (nameTaken) {
    alert("Игрок с таким именем уже зарегистрирован (ID: " + nameTaken.id + "). Перейди во вкладку «Вход» или выбери другое имя!");
    return;
  }

  const nextNum = getMaxKnownUserNumber() + 1;
  globalUserCounter = nextNum;
  deviceCreatedCount++;
  try {
    localStorage.setItem('goalrush_user_counter_v5', String(globalUserCounter));
    localStorage.setItem('goalrush_device_created_v5', String(deviceCreatedCount));
  } catch (e) {}

  const newId = formatSevenDigitId(globalUserCounter);
  playerData = ensurePlayerDefaults({
    id: newId,
    nick: nick,
    password: pass,
    mmr: 1000,
    coins: 0,
    isAdmin: isSecretAdminReg,
    registeredTournaments: {}
  });
  checkDailyLoginStreak();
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
    alert("Аккаунт с таким именем не найден! Проверь имя или зарегистрируйся.");
    return;
  }
  if (found.password !== pass) {
    alert("Неверный код (пароль)! Без правильного кода войти в аккаунт невозможно.");
    return;
  }
  const activeBan = isAccountBanned(found.id);
  if (activeBan && !found.isAdmin) {
    showBannedScreen(found, activeBan);
    return;
  }
  playerData = ensurePlayerDefaults({
    ...found,
    registeredTournaments: found.registeredTournaments || {}
  });
  checkDailyLoginStreak();
  savePlayer();
  closeModal();
  updateTournamentsSchedule();
  checkUrlInvite();
}

function logoutAccount() {
  if (!confirm("Выйти из аккаунта? Чтобы зайти обратно в свой ID (" + (playerData?.id || '') + "), перейди во вкладку «Вход» и введи своё имя и пароль.")) return;
  try {
    localStorage.removeItem('goalrush_profile_v5');
  } catch (e) {}
  playerData = null;
  closeModal();
  openAuthModal('login');
}
function openLeaderboardModal() {
  if (!playerData) return;
  const sorted = getSortedAllPlayers();
  const myIdx = sorted.findIndex(u => u.id === playerData.id);
  const myPlace = myIdx >= 0 ? myIdx + 1 : 1;

  const rowsHTML = sorted.map((u, idx) => {
    const isMe = u.id === playerData.id;
    const stickers = getUserStickersString(u);
    const adminTag = u.isAdmin ? ' <span class="admin-badge">ADMIN</span>' : '';
    const medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : '#' + (idx + 1)));
    return '<div class="lb-row ' + (isMe ? 'lb-row-me' : 'lb-row-other') + '" onclick="' + (isMe ? 'openProfileModal()' : 'openPlayerByIdModal(\'' + u.id + '\')') + '">' +
      '<div style="display:flex; align-items:center; gap:8px;">' +
      '<span style="font-weight:900; min-width:28px;">' + medal + '</span>' +
      '<div>' +
      '<div style="font-weight:800; font-size:13px;">' + u.nick + ' ' + stickers + adminTag + (isMe ? ' (Ты)' : '') + '</div>' +
      '<div style="font-size:10.5px; opacity:0.8; font-family:monospace;">ID: ' + u.id + '</div>' +
      '</div>' +
      '</div>' +
      '<div style="font-weight:900; font-size:12.5px;">' + (u.mmr || 1000) + ' MMR</div>' +
      '</div>';
  }).join('');

  showModal(
    '<h3>🏅 Общий рейтинг игроков</h3>' +
    '<div style="background:#eff6ff; border:1.5px solid #3b82f6; border-radius:12px; padding:8px; margin-bottom:10px; font-size:13px; font-weight:800; color:#1d4ed8;">' +
    'Твоё место: #' + myPlace + ' из ' + sorted.length + ' • ' + getRankTitle(playerData.mmr) +
    '</div>' +
    '<div style="max-height:52vh; overflow-y:auto; padding-right:2px;">' + rowsHTML + '</div>' +
    '<button class="btn btn-white" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>'
  );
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
let activeShopTab = 'celebs';

function openShopModal(tab) {
  if (!playerData) return;
  ensurePlayerDefaults(playerData);
  if (tab) activeShopTab = tab;

  const tabsHTML =
    '<div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:4px; margin-bottom:10px;">' +
    '<button class="btn ' + (activeShopTab === 'celebs' ? 'btn-blue' : 'btn-white') + '" style="margin:0; padding:7px 2px; font-size:11px;" onclick="openShopModal(\'celebs\')">🎉 Голы</button>' +
    '<button class="btn ' + (activeShopTab === 'boots' ? 'btn-blue' : 'btn-white') + '" style="margin:0; padding:7px 2px; font-size:11px;" onclick="openShopModal(\'boots\')">👟 Бутсы</button>' +
    '<button class="btn ' + (activeShopTab === 'balls' ? 'btn-blue' : 'btn-white') + '" style="margin:0; padding:7px 2px; font-size:11px;" onclick="openShopModal(\'balls\')">⚽ Мячи</button>' +
    '<button class="btn ' + (activeShopTab === 'kits' ? 'btn-blue' : 'btn-white') + '" style="margin:0; padding:7px 2px; font-size:11px;" onclick="openShopModal(\'kits\')">👕 Форма</button>' +
    '</div>';

  let listHTML = '';

  if (activeShopTab === 'celebs') {
    listHTML = CELEBRATIONS_LIST.map(c => {
      const owned = playerData.ownedCelebs.includes(c.id);
      const active = playerData.activeCeleb === c.id;
      const btn = active
        ? '<button class="btn-reg registered" disabled>✓ Выбрано</button>'
        : (owned
          ? '<button class="btn-reg" onclick="equipShopItem(\'celeb\', \'' + c.id + '\')">Выбрать</button>'
          : '<button class="btn-enter-t" onclick="buyShopItem(\'celeb\', \'' + c.id + '\')">' + c.price + ' 🪙</button>');
      return '<div class="shop-item"><div><div style="font-weight:800; font-size:13.5px;">' + c.icon + ' ' + c.name + '</div><div style="font-size:11px; color:#64748b;">' + (c.price === 0 ? 'Базовое' : c.price + ' монет') + '</div></div><div>' + btn + '</div></div>';
    }).join('');
  } else if (activeShopTab === 'boots') {
    listHTML = BOOTS_LIST.map(b => {
      const owned = playerData.ownedBoots.includes(b.id);
      const active = playerData.activeBoot === b.id;
      const btn = active
        ? '<button class="btn-reg registered" disabled>✓ Надеты</button>'
        : (owned
          ? '<button class="btn-reg" onclick="equipShopItem(\'boot\', \'' + b.id + '\')">Надеть</button>'
          : '<button class="btn-enter-t" onclick="buyShopItem(\'boot\', \'' + b.id + '\')">' + b.price + ' 🪙</button>');
      return '<div class="shop-item"><div><div style="font-weight:800; font-size:13.5px;">' + b.icon + ' ' + b.name + '</div><div style="font-size:11px; color:#64748b;">' + (b.price === 0 ? 'Без шлейфа' : 'Цветной след при беге • ' + b.price + ' 🪙') + '</div></div><div>' + btn + '</div></div>';
    }).join('');
  } else if (activeShopTab === 'balls') {
    listHTML = BALL_SKINS_LIST.map(m => {
      const owned = playerData.ownedBalls.includes(m.id);
      const active = playerData.activeBall === m.id;
      const btn = active
        ? '<button class="btn-reg registered" disabled>✓ Выбран</button>'
        : (owned
          ? '<button class="btn-reg" onclick="equipShopItem(\'ball\', \'' + m.id + '\')">Выбрать</button>'
          : '<button class="btn-enter-t" onclick="buyShopItem(\'ball\', \'' + m.id + '\')">' + m.price + ' 🪙</button>');
      return '<div class="shop-item"><div><div style="font-weight:800; font-size:13.5px;">' + m.icon + ' ' + m.name + '</div><div style="font-size:11px; color:#64748b;">' + (m.price === 0 ? 'Стандартный мяч' : 'Скин мяча в игре • ' + m.price + ' 🪙') + '</div></div><div>' + btn + '</div></div>';
    }).join('');
  } else if (activeShopTab === 'kits') {
    const numBox =
      '<div class="trophy-card" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">' +
      '<div><b>🔢 Номер на спине (1–99)</b><div style="font-size:11px; color:#64748b;">Виден прямо на футболке в матче</div></div>' +
      '<div style="display:flex; gap:5px; align-items:center;">' +
      '<input type="number" id="kit-number-input" min="1" max="99" value="' + (playerData.shirtNumber || '10') + '" style="width:54px; padding:6px; border-radius:8px; border:1.5px solid #cbd5e1; font-weight:900; text-align:center;">' +
      '<button class="btn-reg" onclick="saveShirtNumber()">ОК</button>' +
      '</div></div>';

    listHTML = numBox + KITS_LIST.map(k => {
      const owned = playerData.ownedKits.includes(k.id);
      const active = playerData.activeKit === k.id;
      const btn = active
        ? '<button class="btn-reg registered" disabled>✓ Надета</button>'
        : (owned
          ? '<button class="btn-reg" onclick="equipShopItem(\'kit\', \'' + k.id + '\')">Надеть</button>'
          : '<button class="btn-enter-t" onclick="buyShopItem(\'kit\', \'' + k.id + '\')">' + k.price + ' 🪙</button>');
      return '<div class="shop-item"><div style="display:flex; align-items:center; gap:8px;">' +
        '<span style="width:20px; height:20px; border-radius:6px; background:' + k.color + '; border:1.5px solid #1e293b; display:inline-block;"></span>' +
        '<div><div style="font-weight:800; font-size:13.5px;">' + k.name + '</div><div style="font-size:11px; color:#64748b;">' + (k.price === 0 ? 'Базовая форма' : k.price + ' монет') + '</div></div>' +
        '</div><div>' + btn + '</div></div>';
    }).join('');
  }

  showModal(
    '<h3>🛍️ Магазин и форма</h3>' +
    '<p style="font-size:12.5px; color:#475569; margin:0 0 8px;">Баланс: <b>🪙 ' + playerData.coins + '</b></p>' +
    tabsHTML +
    '<div style="max-height:50vh; overflow-y:auto;">' + listHTML + '</div>' +
    '<button class="btn btn-white" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>'
  );
}

function saveShirtNumber() {
  const raw = parseInt(document.getElementById('kit-number-input')?.value || '10', 10);
  const clamped = Math.max(1, Math.min(99, isNaN(raw) ? 10 : raw));
  playerData.shirtNumber = String(clamped);
  savePlayer();
  openShopModal('kits');
}

function buyShopItem(category, id) {
  let item = null;
  if (category === 'celeb') item = CELEBRATIONS_LIST.find(x => x.id === id);
  if (category === 'boot') item = BOOTS_LIST.find(x => x.id === id);
  if (category === 'ball') item = BALL_SKINS_LIST.find(x => x.id === id);
  if (category === 'kit') item = KITS_LIST.find(x => x.id === id);
  if (!item) return;

  if (playerData.coins < item.price) {
    alert("Недостаточно монет! Выполняй задания и побеждай в матчах.");
    return;
  }
  playerData.coins -= item.price;
  playerData.stats.purchases = (playerData.stats.purchases || 0) + 1;

  if (category === 'celeb') { playerData.ownedCelebs.push(id); playerData.activeCeleb = id; }
  if (category === 'boot') { playerData.ownedBoots.push(id); playerData.activeBoot = id; }
  if (category === 'ball') { playerData.ownedBalls.push(id); playerData.activeBall = id; }
  if (category === 'kit') { playerData.ownedKits.push(id); playerData.activeKit = id; }

  savePlayer();
  openShopModal(activeShopTab);
}

function equipShopItem(category, id) {
  if (category === 'celeb') playerData.activeCeleb = id;
  if (category === 'boot') playerData.activeBoot = id;
  if (category === 'ball') playerData.activeBall = id;
  if (category === 'kit') playerData.activeKit = id;
  savePlayer();
  openShopModal(activeShopTab);
}

function openQuestsModal() {
  if (!playerData) return;
  ensurePlayerDefaults(playerData);
  playerData.stats.friendsCount = (playerData.friends || []).length;

  const listHTML = QUESTS_CATALOG.map(q => {
    const cur = Math.min(q.target, playerData.stats[q.stat] || 0);
    const done = cur >= q.target;
    const claimed = playerData.claimedQuests.includes(q.id);
    const pct = Math.round((cur / q.target) * 100);

    let actionHTML = '';
    if (claimed) {
      actionHTML = '<span style="font-size:11px; font-weight:800; color:#16a34a;">✅ Получено</span>';
    } else if (done) {
      actionHTML = '<button class="btn-enter-t" onclick="claimQuestReward(\'' + q.id + '\')">Забрать +' + q.reward + ' 🪙</button>';
    } else {
      actionHTML = '<span style="font-size:11px; font-weight:800; color:#64748b;">' + cur + ' / ' + q.target + '</span>';
    }

    return '<div class="trophy-card" style="padding:8px 10px; margin-bottom:6px; ' + (claimed ? 'opacity:0.65;' : '') + '">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">' +
      '<div style="font-weight:800; font-size:12.5px;">' + q.title + '</div>' +
      '<div>' + actionHTML + '</div>' +
      '</div>' +
      '<div style="height:6px; background:#e2e8f0; border-radius:6px; overflow:hidden; margin-top:6px;">' +
      '<div style="height:100%; width:' + pct + '%; background:' + (done ? '#22c55e' : '#3b82f6') + ';"></div>' +
      '</div>' +
      '</div>';
  }).join('');

  showModal(
    '<h3>📜 Задания (' + playerData.claimedQuests.length + '/' + QUESTS_CATALOG.length + ')</h3>' +
    '<p style="font-size:12px; color:#475569; margin:0 0 8px;">Серия входов подряд: <b>🔥 ' + (playerData.stats.loginStreak || 1) + ' дн.</b> • Баланс: <b>🪙 ' + playerData.coins + '</b></p>' +
    '<div style="max-height:54vh; overflow-y:auto; padding-right:2px;">' + listHTML + '</div>' +
    '<button class="btn btn-white" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>'
  );
}

function claimQuestReward(qId) {
  const q = QUESTS_CATALOG.find(x => x.id === qId);
  if (!q || playerData.claimedQuests.includes(qId)) return;
  const cur = playerData.stats[q.stat] || 0;
  if (cur < q.target) return;

  playerData.claimedQuests.push(qId);
  playerData.coins += q.reward;
  savePlayer();
  openQuestsModal();
}
let chatMessagesMap = {
  global_1: [],
  global_2: []
};
let customChatRooms = [];
try {
  chatMessagesMap = JSON.parse(localStorage.getItem('goalrush_chats_v5')) || { global_1: [], global_2: [] };
  customChatRooms = JSON.parse(localStorage.getItem('goalrush_custom_chats_v5')) || [];
} catch (e) {}

let activeChatRoomId = 'global_1';
let selectedChatMsgIds = [];
let forcedOpenTournaments = {};

function saveChatsStorage() {
  try {
    localStorage.setItem('goalrush_chats_v5', JSON.stringify(chatMessagesMap));
    localStorage.setItem('goalrush_custom_chats_v5', JSON.stringify(customChatRooms));
  } catch (e) {}
}

function openChatsModal(roomId) {
  if (!playerData) return;
  if (roomId) {
    activeChatRoomId = roomId;
    selectedChatMsgIds = [];
  }
  if (!chatMessagesMap[activeChatRoomId]) chatMessagesMap[activeChatRoomId] = [];

  const myChats = customChatRooms.filter(r => r.members && r.members.includes(playerData.id));
  const currentRoomObj =
    activeChatRoomId === 'global_1' ? { id: 'global_1', title: '🌍 Общий чат' } :
    activeChatRoomId === 'global_2' ? { id: 'global_2', title: '🤝 Поиск команды' } :
    myChats.find(r => r.id === activeChatRoomId) || { id: 'global_1', title: '🌍 Общий чат' };

  let roomSelectorHTML =
    '<div style="display:flex; gap:5px; overflow-x:auto; padding-bottom:6px; margin-bottom:8px;">' +
    '<button class="btn ' + (activeChatRoomId === 'global_1' ? 'btn-blue' : 'btn-white') + '" style="margin:0; padding:6px 10px; font-size:11.5px; white-space:nowrap; width:auto;" onclick="openChatsModal(\'global_1\')">🌍 Общий чат</button>' +
    '<button class="btn ' + (activeChatRoomId === 'global_2' ? 'btn-blue' : 'btn-white') + '" style="margin:0; padding:6px 10px; font-size:11.5px; white-space:nowrap; width:auto;" onclick="openChatsModal(\'global_2\')">🤝 Поиск команды</button>' +
    myChats.map(r =>
      '<button class="btn ' + (activeChatRoomId === r.id ? 'btn-blue' : 'btn-white') + '" style="margin:0; padding:6px 10px; font-size:11.5px; white-space:nowrap; width:auto;" onclick="openChatsModal(\'' + r.id + '\')">👥 ' + r.title + '</button>'
    ).join('') +
    '<button class="btn btn-yellow" style="margin:0; padding:6px 10px; font-size:11.5px; white-space:nowrap; width:auto;" onclick="openCreateGroupChatModal()">➕ Создать чат</button>' +
    '</div>';

  const msgs = chatMessagesMap[activeChatRoomId] || [];
  let msgsHTML = '';
  if (msgs.length === 0) {
    msgsHTML = '<div style="text-align:center; color:#94a3b8; font-size:12px; padding:24px 8px;">В чате «' + currentRoomObj.title + '» пока нет сообщений. Напиши первым!</div>';
  } else {
    msgsHTML = msgs.map(m => {
      const isMe = m.senderId === playerData.id;
      const isChecked = selectedChatMsgIds.includes(m.msgId);
      const adminTag = m.isAdmin ? ' <span class="admin-badge">ADMIN</span>' : '';
      const checkBoxHTML = playerData.isAdmin
        ? '<input type="checkbox" ' + (isChecked ? 'checked' : '') + ' onchange="toggleSelectChatMsg(\'' + m.msgId + '\')" style="margin-right:6px; transform:scale(1.15);">'
        : '';
      return '<div style="background:' + (isMe ? '#dbeafe' : '#f8fafc') + '; border:1px solid ' + (isChecked ? '#ef4444' : '#e2e8f0') + '; border-radius:11px; padding:7px 9px; margin-bottom:6px; text-align:left;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; margin-bottom:2px;">' +
        '<span style="font-weight:800; color:#1e293b; display:flex; align-items:center;">' + checkBoxHTML + m.nick + ' ' + (m.stickers || '') + adminTag + ' <span class="id-chip" style="margin-left:4px;">#' + m.senderId + '</span></span>' +
        '<span style="color:#94a3b8; font-size:10px;">' + (m.time || '') + '</span>' +
        '</div>' +
        '<div style="font-size:13px; color:#0f172a; word-break:break-word;">' + m.text + '</div>' +
        '</div>';
    }).join('');
  }

  let adminChatControls = '';
  if (playerData.isAdmin) {
    adminChatControls =
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:8px;">' +
      '<button class="btn btn-white" style="margin:0; padding:6px; font-size:11px; color:#b91c1c; border-color:#fca5a5;" onclick="adminDeleteSelectedChatMsgs()">🗑️ Удалить выбранные (' + selectedChatMsgIds.length + ')</button>' +
      '<button class="btn btn-white" style="margin:0; padding:6px; font-size:11px; color:#b91c1c; border-color:#fca5a5;" onclick="adminClearEntireChat()">🔥 Очистить весь чат</button>' +
      '</div>';
  }

  showModal(
    '<h3>💬 Чаты GoalRush</h3>' +
    roomSelectorHTML +
    adminChatControls +
    '<div id="chat-scroll-box" style="max-height:42vh; overflow-y:auto; padding:4px; background:#fff; border:1px solid #cbd5e1; border-radius:12px; margin-bottom:8px;">' +
    msgsHTML +
    '</div>' +
    '<div style="display:flex; gap:6px;">' +
    '<input type="text" id="chat-msg-input" class="nick-input" style="margin:0; text-align:left; font-size:13.5px; padding:9px 11px;" placeholder="Написать сообщение..." maxlength="140">' +
    '<button class="btn btn-blue" style="margin:0; width:auto; padding:0 14px;" onclick="sendChatMessage()">➤</button>' +
    '</div>' +
    '<button class="btn btn-white" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>'
  );
  const box = document.getElementById('chat-scroll-box');
  if (box) box.scrollTop = box.scrollHeight;
}

function toggleSelectChatMsg(msgId) {
  if (selectedChatMsgIds.includes(msgId)) {
    selectedChatMsgIds = selectedChatMsgIds.filter(x => x !== msgId);
  } else {
    selectedChatMsgIds.push(msgId);
  }
  openChatsModal();
}

function sendChatMessage() {
  const inp = document.getElementById('chat-msg-input');
  const text = (inp?.value || '').trim();
  if (!text || !playerData) return;

  const now = new Date();
  const timeStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const msgObj = {
    msgId: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    roomId: activeChatRoomId,
    senderId: playerData.id,
    nick: playerData.nick,
    stickers: getUserStickersString(playerData),
    isAdmin: !!playerData.isAdmin,
    text: text.replace(/</g, '&lt;').replace(/>/g, '&gt;'),
    time: timeStr
  };

  if (!chatMessagesMap[activeChatRoomId]) chatMessagesMap[activeChatRoomId] = [];
  chatMessagesMap[activeChatRoomId].push(msgObj);
  if (chatMessagesMap[activeChatRoomId].length > 80) chatMessagesMap[activeChatRoomId].shift();
  saveChatsStorage();

  if (activeChatRoomId.startsWith('global_')) {
    playerData.stats.chatMsgs = (playerData.stats.chatMsgs || 0) + 1;
    savePlayer();
  }

  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'chat/msg', JSON.stringify(msgObj));
  }
  openChatsModal();
}

function adminDeleteSelectedChatMsgs() {
  if (!playerData || !playerData.isAdmin) return;
  if (selectedChatMsgIds.length === 0) {
    alert("Отметь галочкой сообщения, которые нужно удалить!");
    return;
  }
  const idsToRemove = [...selectedChatMsgIds];
  chatMessagesMap[activeChatRoomId] = (chatMessagesMap[activeChatRoomId] || []).filter(m => !idsToRemove.includes(m.msgId));
  selectedChatMsgIds = [];
  saveChatsStorage();
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'chat/admin_delete', JSON.stringify({ roomId: activeChatRoomId, msgIds: idsToRemove }));
  }
  openChatsModal();
}

function adminClearEntireChat() {
  if (!playerData || !playerData.isAdmin) return;
  if (!confirm("Точно удалить ВСЕ сообщения в этом чате?")) return;
  chatMessagesMap[activeChatRoomId] = [];
  selectedChatMsgIds = [];
  saveChatsStorage();
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'chat/admin_clear', JSON.stringify({ roomId: activeChatRoomId }));
  }
  openChatsModal();
}

function openCreateGroupChatModal() {
  const friendIds = playerData.friends || [];
  let friendsCheckHTML = '';
  if (friendIds.length === 0) {
    friendsCheckHTML = '<div style="font-size:12px; color:#64748b; margin-bottom:8px;">У тебя пока нет добавленных друзей. Можно ввести ID вручную ниже:</div>';
  } else {
    friendsCheckHTML = friendIds.map(fid => {
      const u = globalRegistry[fid];
      const name = u ? u.nick : ('Игрок #' + fid);
      return '<label style="display:flex; align-items:center; gap:8px; background:#f8fafc; padding:6px 10px; border-radius:10px; border:1px solid #e2e8f0; margin-bottom:5px; font-size:13px; font-weight:700;">' +
        '<input type="checkbox" class="grp-friend-cb" value="' + fid + '"> 👤 ' + name + ' (#' + fid + ')' +
        '</label>';
    }).join('');
  }

  showModal(
    '<h3>👥 Новый чат с друзьями</h3>' +
    '<input type="text" id="new-chat-title" class="nick-input" style="margin:6px 0;" placeholder="Название чата (например: Наша команда)" maxlength="20">' +
    '<div style="text-align:left; font-size:12px; font-weight:800; margin:6px 0;">Выбери друзей для чата:</div>' +
    '<div style="max-height:150px; overflow-y:auto; margin-bottom:6px;">' + friendsCheckHTML + '</div>' +
    '<input type="text" id="extra-chat-ids" class="nick-input" style="margin:6px 0; font-size:13px;" placeholder="Доп. ID через запятую (0000002, 0000003)">' +
    '<button class="btn btn-yellow" onclick="createCustomChatRoom()">Создать чат</button>' +
    '<button class="btn btn-white" onclick="openChatsModal()">Назад</button>'
  );
}

function createCustomChatRoom() {
  const title = (document.getElementById('new-chat-title')?.value || '').trim() || 'Чат друзей';
  const members = [playerData.id];
  document.querySelectorAll('.grp-friend-cb:checked').forEach(cb => {
    if (!members.includes(cb.value)) members.push(cb.value);
  });
  function openAdminPanelModal() {
  if (!playerData || !playerData.isAdmin) return;
  showModal(
    '<h3>🛡️ Админ-панель GoalRush</h3>' +
    '<div class="trophy-card">' +
    '<div style="font-weight:800; font-size:12.5px; margin-bottom:5px;">🔨 Бан / Разбан игрока по ID (на 1 неделю)</div>' +
    '<input type="text" id="adm-ban-id" class="nick-input" style="margin:4px 0; padding:8px; font-size:13px;" maxlength="7" placeholder="ID игрока (0000002)">' +
    '<input type="text" id="adm-ban-reason" class="nick-input" style="margin:4px 0; padding:8px; font-size:13px;" placeholder="Причина бана">' +
    '<div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:4px;">' +
    '<button class="btn btn-white" style="margin:0; padding:7px; font-size:12px; color:#b91c1c; border-color:#fca5a5;" onclick="adminBanPlayer()">⛔ Бан на 7 дней</button>' +
    '<button class="btn btn-white" style="margin:0; padding:7px; font-size:12px; color:#15803d;" onclick="adminUnbanPlayer()">✅ Разбанить</button>' +
    '</div></div>' +

    '<div class="trophy-card">' +
    '<div style="font-weight:800; font-size:12.5px; margin-bottom:5px;">🪙 Начислить монеты / MMR по ID</div>' +
    '<input type="text" id="adm-gift-id" class="nick-input" style="margin:4px 0; padding:8px; font-size:13px;" maxlength="7" placeholder="ID игрока (0000001)">' +
    '<div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin:4px 0;">' +
    '<input type="number" id="adm-gift-coins" class="nick-input" style="margin:0; padding:8px; font-size:13px;" placeholder="+ Монеты (500)">' +
    '<input type="number" id="adm-gift-mmr" class="nick-input" style="margin:0; padding:8px; font-size:13px;" placeholder="+ MMR (100)">' +
    '</div>' +
    '<button class="btn btn-yellow" style="margin:4px 0 0; padding:8px; font-size:12.5px;" onclick="adminGiveResources()">Выдать награду</button>' +
    '</div>' +

    '<div class="trophy-card">' +
    '<div style="font-weight:800; font-size:12.5px; margin-bottom:5px;">🏆 Выдать кубок и стикер по ID</div>' +
    '<input type="text" id="adm-cup-id" class="nick-input" style="margin:4px 0; padding:8px; font-size:13px;" maxlength="7" placeholder="ID игрока">' +
    '<select id="adm-cup-type" class="nick-input" style="margin:4px 0; padding:8px; font-size:13px;">' +
    '<option value="wc">🌍 Чемпионат Мира</option>' +
    '<option value="ucl">👑 Лига Чемпионов</option>' +
    '<option value="daily25">🏆 Кубок футбола</option>' +
    '</select>' +
    '<button class="btn btn-blue" style="margin:4px 0 0; padding:8px; font-size:12.5px;" onclick="adminGiveTrophy()">Вручить 1-е место и стикер</button>' +
    '</div>' +

    '<div class="trophy-card">' +
    '<div style="font-weight:800; font-size:12.5px; margin-bottom:5px;">📢 Объявление всем и запуск турниров</div>' +
    '<div style="display:flex; gap:5px; margin-bottom:6px;">' +
    '<input type="text" id="adm-announce-text" class="nick-input" style="margin:0; padding:7px; font-size:12.5px;" placeholder="Текст объявления всем">' +
    '<button class="btn btn-blue" style="margin:0; width:auto; padding:0 10px; font-size:12px;" onclick="adminSendGlobalAnnounce()">Всем</button>' +
    '</div>' +
    '<div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:4px; margin-bottom:6px;">' +
    '<button class="btn-enter-t" onclick="adminForceStartTournament(\'wc\')">Старт 🌍</button>' +
    '<button class="btn-enter-t" onclick="adminForceStartTournament(\'ucl\')">Старт 👑</button>' +
    '<button class="btn-enter-t" onclick="adminForceStartTournament(\'daily25\')">Старт 🏆</button>' +
    '</div>' +
    '<label style="display:flex; align-items:center; gap:6px; font-size:12px; font-weight:700; cursor:pointer;">' +
    '<input type="checkbox" ' + (adminSuperPowers ? 'checked' : '') + ' onchange="adminSuperPowers = this.checked"> ⚡ Супер-рывок и мега-удар в дружеских матчах' +
    '</label>' +
    '</div>' +

    '<button class="btn btn-white" style="margin-top:6px;" onclick="closeModal()">Закрыть панель</button>'
  );
}

function adminBanPlayer() {
  const raw = (document.getElementById('adm-ban-id')?.value || '').trim().replace(/\D/g, '');
  if (!raw) return alert("Введи ID игрока!");
  const targetId = formatSevenDigitId(parseInt(raw, 10));
  if (targetId === playerData.id) return alert("Нельзя забанить самого себя!");
  const reason = (document.getElementById('adm-ban-reason')?.value || '').trim() || 'Нарушение правил игры';
  const until = Date.now() + 7 * 24 * 3600 * 1000;
  bannedRegistry[targetId] = { until, reason, by: playerData.nick };
  try { localStorage.setItem('goalrush_banned_v5', JSON.stringify(bannedRegistry)); } catch (e) {}
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'admin/ban', JSON.stringify({ id: targetId, until, reason }), { retain: true });
  }
  alert("Игрок ID " + targetId + " забанен на 7 дней!");
}

function adminUnbanPlayer() {
  const raw = (document.getElementById('adm-ban-id')?.value || '').trim().replace(/\D/g, '');
  if (!raw) return alert("Введи ID игрока!");
  const targetId = formatSevenDigitId(parseInt(raw, 10));
  delete bannedRegistry[targetId];
  try { localStorage.setItem('goalrush_banned_v5', JSON.stringify(bannedRegistry)); } catch (e) {}
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'admin/unban', JSON.stringify({ id: targetId }));
  }
  alert("Бан с игрока ID " + targetId + " снят!");
}

function adminGiveResources() {
  const raw = (document.getElementById('adm-gift-id')?.value || '').trim().replace(/\D/g, '');
  if (!raw) return alert("Введи ID игрока!");
  const targetId = formatSevenDigitId(parseInt(raw, 10));
  const coinsAdd = parseInt(document.getElementById('adm-gift-coins')?.value || '0', 10) || 0;
  const mmrAdd = parseInt(document.getElementById('adm-gift-mmr')?.value || '0', 10) || 0;

  if (targetId === playerData.id) {
    playerData.coins += coinsAdd;
    playerData.mmr = Math.max(0, playerData.mmr + mmrAdd);
    savePlayer();
  } else if (globalRegistry[targetId]) {
    globalRegistry[targetId].coins = (globalRegistry[targetId].coins || 0) + coinsAdd;
    globalRegistry[targetId].mmr = Math.max(0, (globalRegistry[targetId].mmr || 1000) + mmrAdd);
    syncAccountToCloud(globalRegistry[targetId]);
  }
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'admin/gift', JSON.stringify({ id: targetId, coins: coinsAdd, mmr: mmrAdd }));
  }
  alert("Начислено игроку ID " + targetId + ": " + coinsAdd + " монет, " + mmrAdd + " MMR!");
}

function adminGiveTrophy() {
  const raw = (document.getElementById('adm-cup-id')?.value || '').trim().replace(/\D/g, '');
  if (!raw) return alert("Введи ID игрока!");
  const targetId = formatSevenDigitId(parseInt(raw, 10));
  const tKey = document.getElementById('adm-cup-type')?.value || 'wc';

  if (targetId === playerData.id) {
    playerData.trophies[tKey].first++;
    savePlayer();
  } else if (globalRegistry[targetId]) {
    ensurePlayerDefaults(globalRegistry[targetId]);
    globalRegistry[targetId].trophies[tKey].first++;
    syncAccountToCloud(globalRegistry[targetId]);
  }
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'admin/trophy', JSON.stringify({ id: targetId, tKey }));
  }
  alert("Кубок " + TOURNAMENT_META[tKey].sticker + " выдан игроку ID " + targetId + "!");
}

function adminSendGlobalAnnounce() {
  const text = (document.getElementById('adm-announce-text')?.value || '').trim();
  if (!text) return;
  showGlobalAnnouncement(text);
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'admin/announce', JSON.stringify({ text }));
  }
}

function showGlobalAnnouncement(text) {
  const banner = document.getElementById('global-announce-banner');
  const txtEl = document.getElementById('global-announce-text');
  if (banner && txtEl) {
    txtEl.textContent = '📢 АДМИН: ' + text;
    banner.style.display = 'flex';
  }
}

function adminForceStartTournament(tKey) {
  forcedOpenTournaments[tKey] = Date.now() + 90000;
  updateTournamentsSchedule();
  if (typeof mqttClient !== 'undefined' && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'admin/force_tourney', JSON.stringify({ tKey, until: forcedOpenTournaments[tKey] }));
  }
  alert("Вход в «" + TOURNAMENT_META[tKey].title + "» открыт для всех игроков на 1.5 минуты!");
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
    mqttClient.subscribe(TOPIC_PREFIX + 'chat/#');
    mqttClient.subscribe(TOPIC_PREFIX + 'admin/#');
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
          try { localStorage.setItem('goalrush_user_counter_v5', String(globalUserCounter)); } catch (e) {}
        }
        return;
      }
      const data = JSON.parse(rawStr);

      if (topic.startsWith(TOPIC_PREFIX + 'registry/users/')) {
        if (data && data.id) {
          globalRegistry[data.id] = data;
          try { localStorage.setItem('goalrush_local_registry_v5', JSON.stringify(globalRegistry)); } catch (e) {}
          const numId = parseInt(data.id, 10);
          if (!isNaN(numId) && numId > globalUserCounter) {
            globalUserCounter = numId;
            try { localStorage.setItem('goalrush_user_counter_v5', String(globalUserCounter)); } catch (e) {}
          }
          renderFriendsStrip();
          updateLeaderboardPlaceUI();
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
      } else if (topic === TOPIC_PREFIX + 'chat/msg') {
        if (!chatMessagesMap[data.roomId]) chatMessagesMap[data.roomId] = new Array();
        if (!chatMessagesMap[data.roomId].some(m => m.msgId === data.msgId)) {
          chatMessagesMap[data.roomId].push(data);
          if (chatMessagesMap[data.roomId].length > 80) chatMessagesMap[data.roomId].shift();
          saveChatsStorage();
          if (document.getElementById('modal')?.classList.contains('active') && document.getElementById('chat-scroll-box') && activeChatRoomId === data.roomId) {
            openChatsModal(activeChatRoomId);
          }
        }
      } else if (topic === TOPIC_PREFIX + 'chat/room_sync') {
        if (data && data.id && !customChatRooms.some(r => r.id === data.id)) {
          customChatRooms.push(data);
          saveChatsStorage();
        }
      } else if (topic === TOPIC_PREFIX + 'chat/admin_delete') {
        if (data && data.roomId && chatMessagesMap[data.roomId]) {
          chatMessagesMap[data.roomId] = chatMessagesMap[data.roomId].filter(m => !data.msgIds.includes(m.msgId));
          saveChatsStorage();
        }
      } else if (topic === TOPIC_PREFIX + 'chat/admin_clear') {
        if (data && data.roomId) {
          chatMessagesMap[data.roomId] = new Array();
          saveChatsStorage();
        }
      } else if (topic === TOPIC_PREFIX + 'admin/ban') {
        if (data && data.id) {
          bannedRegistry[data.id] = { until: data.until, reason: data.reason };
          try { localStorage.setItem('goalrush_banned_v5', JSON.stringify(bannedRegistry)); } catch (e) {}
          if (playerData && playerData.id === data.id && !playerData.isAdmin) {
            showBannedScreen(playerData, bannedRegistry[data.id]);
          }
        }
      } else if (topic === TOPIC_PREFIX + 'admin/unban') {
        if (data && data.id) {
          delete bannedRegistry[data.id];
          try { localStorage.setItem('goalrush_banned_v5', JSON.stringify(bannedRegistry)); } catch (e) {}
        }
      } else if (topic === TOPIC_PREFIX + 'admin/gift') {
        if (playerData && data && data.id === playerData.id) {
          playerData.coins += (data.coins || 0);
          playerData.mmr = Math.max(0, playerData.mmr + (data.mmr || 0));
          savePlayer();
        }
      } else if (topic === TOPIC_PREFIX + 'admin/trophy') {
        if (playerData && data && data.id === playerData.id && playerData.trophies[data.tKey]) {
          playerData.trophies[data.tKey].first++;
          savePlayer();
        }
      } else if (topic === TOPIC_PREFIX + 'admin/announce') {
        if (data && data.text) showGlobalAnnouncement(data.text);
      } else if (topic === TOPIC_PREFIX + 'admin/force_tourney') {
        if (data && data.tKey) {
          forcedOpenTournaments[data.tKey] = data.until;
          updateTournamentsSchedule();
        }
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
    const adminForced = forcedOpenTournaments[item.key] && nowMs < forcedOpenTournaments[item.key];
    const isOpenNow = adminForced || (elapsedSinceStart >= 0 && elapsedSinceStart <= 90000);
    const isAutoEliminated = !adminForced && isReg && elapsedSinceStart > 90000 && elapsedSinceStart < 600000;
    let statusText = 'через ' + diffStr;
    if (isOpenNow) statusText = '🔥 Вход открыт (1.5 мин)!';
    else if (isAutoEliminated) statusText = '❌ Неявка (вылет)';
    let actionButtons = '<button class="btn-reg ' + (isReg ? 'registered' : '') + '" onclick="toggleRegistration(\'' + item.key + '\')">' +
      (isReg ? '✓ Записан' : 'Записаться') + '</button>';
    if (isAutoEliminated) {
      actionButtons += '<button class="btn-enter-t dq" onclick="viewSpectatorBracket(\'' + item.key + '\', ' + regCount + ')">Сетка 📊</button>';
    } else if (isReg || adminForced) {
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
  rounds: new Array(),
  currentRoundIdx: 0,
  isThirdPlaceMatch: false
};

function buildUnlimitedBracket(registeredCount) {
  const count = Math.max(2, registeredCount);
  const power = Math.max(1, Math.ceil(Math.log2(count)));
  const bracketSize = Math.pow(2, power);
  const rounds = new Array();
  for (let p = power; p >= 1; p--) {
    const denom = Math.pow(2, p - 1);
    if (denom === 1) rounds.push('ФИНАЛ');
    else if (denom === 2) rounds.push('Полуфинал');
    else rounds.push('1/' + denom + ' финала');
  }
  return { bracketSize, rounds };
}

function buildVisualBracketHTML(bracketSize, rounds, currentRoundIdx, isThirdPlace, isSpectator) {
  const preFinalRounds = rounds.slice(0, -1);
  let leftCols = '';
  let rightCols = '';

  preFinalRounds.forEach((rName, idx) => {
    const matchesPerSide = Math.max(1, (bracketSize / Math.pow(2, idx + 1)) / 2);
    const isDone = !isSpectator && idx < currentRoundIdx;
    const isCur = !isSpectator && !isThirdPlace && idx === currentRoundIdx;
    const stateLabel = isDone ? '✅' : (isCur ? '🔥 Твой' : '⏳');

    let leftBoxes = '';
    let rightBoxes = '';
    for (let m = 0; m < matchesPerSide; m++) {
      const highlight = (isCur && m === 0) ? 'border:2px solid #2563eb; background:#eff6ff;' : (isDone ? 'opacity:0.65;' : '');
      const playerLabel = (m === 0 && !isSpectator) ? (playerData ? playerData.nick : 'Ты') : 'Участник';
      leftBoxes += '<div class="brk-node" style="' + highlight + '"><div>' + playerLabel + '</div><div style="font-size:9px; color:#64748b;">' + stateLabel + '</div></div>';
      rightBoxes += '<div class="brk-node" style="' + highlight + '"><div>Соперник</div><div style="font-size:9px; color:#64748b;">⏳</div></div>';
    }

    leftCols += '<div class="brk-col"><div class="brk-col-title">' + rName + '</div>' + leftBoxes + '</div>';
    rightCols = '<div class="brk-col"><div class="brk-col-title">' + rName + '</div>' + rightBoxes + '</div>' + rightCols;
  });

  const finalIdx = rounds.length - 1;
  const isFinalCur = !isSpectator && !isThirdPlace && currentRoundIdx === finalIdx;
  const finalStyle = isFinalCur ? 'border:2px solid #f59e0b; background:#fef3c7;' : '';
  const thirdStyle = isThirdPlace ? 'border:2px solid #2563eb; background:#eff6ff;' : '';

  const centerCol =
    '<div class="brk-center-col">' +
    '<div class="brk-final-box" style="' + finalStyle + '">' +
    '<div style="font-weight:900; font-size:11px; color:#b45309;">🏆 ФИНАЛ</div>' +
    '<div style="font-size:10px; color:#475569; margin-top:2px;">' + (isFinalCur ? '🔥 Твой матч за золото' : '1 и 2 место') + '</div>' +
    '</div>' +
    '<div class="brk-connector"></div>' +
    '<div class="brk-third-match-box" style="' + thirdStyle + '">' +
    '<div style="font-weight:800; font-size:10.5px; color:#1e293b;">⚔️ Матч за 3-е место</div>' +
    '<div style="font-size:9.5px; color:#64748b;">' + (isThirdPlace ? '🔥 Твой текущий матч' : 'Полуфиналисты') + '</div>' +
    '</div>' +
    '<div class="brk-connector"></div>' +
    '<div class="brk-bronze-box">' +
    '<div style="font-weight:900; font-size:11px; color:#9a3412;">🥉 3-е место</div>' +
    '</div>' +
    '</div>';

  return '<div class="brk-wrapper">' + leftCols + centerCol + rightCols + '</div>';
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
  if (playerData && playerData.stats) {
    playerData.stats.tourneyMatches = (playerData.stats.tourneyMatches || 0) + 1;
    savePlayer();
  }
  if (tType === 'ucl') selectMode(2);
  else selectMode(1);
  startMatchmaking(tType);
}

function openBracketModal() {
  if (!tournamentState.active) return;
  const meta = TOURNAMENT_META[tournamentState.type];
  const treeHTML = buildVisualBracketHTML(
    tournamentState.bracketSize,
    tournamentState.rounds,
    tournamentState.currentRoundIdx,
    tournamentState.isThirdPlaceMatch,
    false
  );
  showModal(
    '<h3>' + meta.sticker + ' ' + meta.title + '</h3>' +
    '<p style="font-size:11.5px; color:#64748b; margin:0 0 8px;">Участников: ' + tournamentState.registeredPlayers + ' • Сетка на ' + tournamentState.bracketSize + ' мест</p>' +
    treeHTML +
    '<button class="btn btn-blue" style="margin-top:8px;" onclick="closeModal()">Понятно</button>'
  );
}

function viewSpectatorBracket(tType, regCount) {
  const count = Math.max(2, regCount || 2);
  const bracket = buildUnlimitedBracket(count);
  const meta = TOURNAMENT_META[tType];
  const treeHTML = buildVisualBracketHTML(bracket.bracketSize, bracket.rounds, 0, false, true);
  showModal(
    '<h3>' + meta.sticker + ' ' + meta.title + ' (Наблюдение)</h3>' +
    '<p style="font-size:11.5px; color:#64748b; margin:0 0 8px;">Ты не пришёл в течение 1.5 минут и выбыл, но можешь следить за сеткой:</p>' +
    treeHTML +
    '<button class="btn btn-white" style="margin-top:8px;" onclick="closeModal()">Закрыть</button>'
  );
}

function copyMyPlayerId() {
  if (!playerData || !playerData.id) return;
  navigator.clipboard?.writeText(playerData.id);
  alert("Твой ID (" + playerData.id + ") скопирован! Отправь его другу.");
}

function openProfileModal() {
  if (!playerData) return;
  ensurePlayerDefaults(playerData);
  const t = playerData.trophies;
  const stickersStr = getUserStickersString(playerData);
  const adminBadge = playerData.isAdmin ? ' <span class="admin-badge">ADMIN</span>' : '';
  let cardsHTML = ['wc', 'ucl', 'daily25'].map(key => {
    const meta = TOURNAMENT_META[key];
    const stats = t[key];
    return '<div class="trophy-card">' +
      '<div class="trophy-header">' +
      '<span>' + meta.sticker + ' ' + meta.title + '</span>' +
      '<span style="font-size:11px; color:' + (stats.first > 0 ? '#16a34a' : '#94a3b8') + ';">' + (stats.first > 0 ? 'Стикер ✓' : 'Нет 1м') + '</span>' +
      '</div>' +
      '<div class="medals-grid">' +
      '<div class="medal-pill">🥇 ' + stats.first + '</div>' +
      '<div class="medal-pill">🥈 ' + stats.second + '</div>' +
      '<div class="medal-pill">🥉 ' + stats.third + '</div>' +
      '</div></div>';
  }).join('');

  showModal(
    '<h3>👤 ' + playerData.nick + ' ' + stickersStr + adminBadge + '</h3>' +
    '<div style="display:flex; justify-content:center; align-items:center; gap:6px; margin-bottom:6px;">' +
    '<span class="id-chip">ID: ' + playerData.id + '</span>' +
    '<button class="btn-reg" style="padding:3px 8px; font-size:11px;" onclick="copyMyPlayerId()">📋 Копировать ID</button>' +
    '</div>' +
    '<p style="font-size:12.5px; font-weight:700; color:#2563eb; margin:0 0 8px;">Ранг: ' + getRankTitle(playerData.mmr) + ' • Монеты: 🪙 ' + playerData.coins + '</p>' +
    '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">' +
    '<button class="btn btn-white" style="margin:0; font-size:12px;" onclick="changeNick()">✏️ Сменить ник</button>' +
    '<button class="btn btn-blue" style="margin:0; font-size:12px;" onclick="openAdminCodeModal()">🔐 Код доступа</button>' +
    '</div>' +
    '<div style="font-weight:800; font-size:12.5px; text-align:left; margin-bottom:5px;">Мои награды в турнирах:</div>' +
    cardsHTML +
    '<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px;">' +
    '<button class="btn btn-white" style="margin:0; font-size:12px; color:#b91c1c; border-color:#fca5a5;" onclick="logoutAccount()">🚪 Выйти</button>' +
    '<button class="btn btn-white" style="margin:0; font-size:12px;" onclick="closeModal()">Закрыть</button>' +
    '</div>'
  );
}

function openAdminCodeModal() {
  showModal(
    '<h3>🔐 Секретный доступ</h3>' +
    '<p style="font-size:13px; color:#475569;">Введи секретный пароль, чтобы открыть Админ-панель и сине-чёрный значок ADMIN:</p>' +
    '<input type="password" id="admin-pass-input" class="nick-input" placeholder="Пароль">' +
    '<button class="btn btn-blue" onclick="verifyAdminCode()">Активировать</button>' +
    '<button class="btn btn-white" onclick="openProfileModal()">Назад</button>'
  );
}

function verifyAdminCode() {
  const val = (document.getElementById('admin-pass-input')?.value || '').trim();
  if (val === 'Yar01') {
    playerData.isAdmin = true;
    savePlayer();
    alert("Код принят! Админ-панель и значок ADMIN активированы.");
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
    if (taken) return alert("Это имя уже занято!");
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
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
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
        kitColor: getActiveKitColor(),
        shirtNumber: playerData.shirtNumber || '10',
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
      isAdmin: !!data.isAdmin,
      kitColor: data.kitColor || '#f97316',
      shirtNumber: data.shirtNumber || '9'
    };
    mqttClient.subscribe(TOPIC_PREFIX + 'room/' + netRoomId);
    renderLobbySlots(false);
  }
}

function openFriendsRoom(customRoomCode, forcedMode) {
  currentMatchType = 'friends';
  tournamentState.active = false;
  if (forcedMode === 1 || forcedMode === 2) selectMode(forcedMode);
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
        isAdmin: !!playerData.isAdmin,
        kitColor: getActiveKitColor(),
        shirtNumber: playerData.shirtNumber || '10'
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
    setTimeout(() => { copyBtn.textContent = "🔗 Скопировать ссылку-приглашение"; }, 2500);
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

function getActiveKitColor() {
  if (!playerData) return '#2563eb';
  const kit = KITS_LIST.find(k => k.id === playerData.activeKit) || KITS_LIST[0];
  return kit.color;
}

function getActiveBootColor() {
  if (!playerData) return null;
  const boot = BOOTS_LIST.find(b => b.id === playerData.activeBoot) || BOOTS_LIST[0];
  return boot.color;
}

function getActiveBallSkin() {
  if (!playerData) return BALL_SKINS_LIST[0];
  return BALL_SKINS_LIST.find(b => b.id === playerData.activeBall) || BALL_SKINS_LIST[0];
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
let loopToken = 0;
let isOvertime = false;
let isPenaltyShootout = false;
let penaltyState = { round: 0, maxRounds: 3, blueGoals: 0, orangeGoals: 0, turn: 'blue', shotTimer: 0 };
let kickoffTeam = null;
let kickoffTimer = 0;
let bootTrail = new Array();
let field = { w: 400, h: 750, goalW: 150, padX: 8, topY: 44, botPad: 44 };
let ball = { x: 200, y: 375, vx: 0, vy: 0, r: 11, owner: null, pickupCd: 0, lastTouch: null, dribblePhase: 0, lockedInGoal: false };
let players = new Array();
let goalkeepers = new Array();
let kickCharge = 0;
let isChargingKick = false;
let replayBuffer = new Array();
let isReplaying = false;
let replayFrames = new Array();
let replayIdx = 0;
let replayAuthorIsUser = false;
let replayEndCallback = null;
let activeGoalCelebration = null;
let matchScorers = {};
let calloutTimer = null;

function showEventCallout(text, bg) {
  const el = document.getElementById('event-callout');
  function showEventCallout(text, bg) {
  const el = document.getElementById('event-callout');
  if (!el) return;
  el.textContent = text;
  el.style.background = bg || 'rgba(15, 23, 42, 0.88)';
  el.style.display = 'block';
  clearTimeout(calloutTimer);
  calloutTimer = setTimeout(() => { el.style.display = 'none'; }, 1150);
}

canvas.addEventListener('pointerdown', () => {
  if (isReplaying && replayAuthorIsUser) finishReplayNow();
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
joyZone.addEventListener('pointercancel', () => { joy.active = false; joy.dx = 0; joy.dy = 0; joyKnob.style.transform = 'translate(0px, 0px)'; });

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
  const isSuper = adminSuperPowers && playerData && playerData.isAdmin && currentMatchType === 'friends';
  me.dashTimer = isSuper ? 160 : 90;
  me.dashCd = isSuper ? 25 : 90;
  playBeep(520, 0.06);
}

function getAimAngle(p) {
  if (Math.hypot(p.vx, p.vy) > 0.25) return Math.atan2(p.vy, p.vx);
  return p.team === 'blue' ? -Math.PI / 2 : Math.PI / 2;
}

function executeKick() {
  const me = players[0];
  if (!me) return;
  me.kickAnim = 12;
  const dist = Math.hypot(ball.x - me.x, ball.y - me.y);
  if (ball.owner === me || dist < me.r + ball.r + 24) {
    const angle = getAimAngle(me);
    const isStrong = kickCharge > 10;
    const isSuper = adminSuperPowers && playerData && playerData.isAdmin && currentMatchType === 'friends';
    const power = isSuper ? 22.0 : (isStrong ? 16.5 : 10.2);
    if (isStrong && playerData && playerData.stats) {
      playerData.stats.powerShots = (playerData.stats.powerShots || 0) + 1;
    }
    if (kickoffTeam === me.team) kickoffTimer = 0;
    ball.lastTouch = me;
    ball.owner = null;
    ball.pickupCd = 16;
    ball.x = me.x + Math.cos(angle) * (me.r + ball.r + 4);
    ball.y = me.y + Math.sin(angle) * (me.r + ball.r + 4);
    ball.vx = Math.cos(angle) * power;
    ball.vy = Math.sin(angle) * power;
    playBeep(isStrong ? 220 : 440, 0.08);
  }
}

function launchGame() {
  if (currentMatchType === 'friends' && isRoomHost && mqttClient && mqttClient.connected) {
    mqttClient.publish(TOPIC_PREFIX + 'room/' + netRoomId, JSON.stringify({ sender: SESSION_ID, mode: selectedMode, startFriendGame: true }));
  }
  showScreen('game-screen');

  const controls = document.getElementById('controls-layer');
  if (controls) controls.style.display = 'block';
  joy.active = false;
  joy.dx = 0;
  joy.dy = 0;
  if (joyKnob) joyKnob.style.transform = 'translate(0px, 0px)';

  if (playerData && playerData.stats) {
    playerData.stats.matches = (playerData.stats.matches || 0) + 1;
    if (currentMatchType === 'friends') {
      playerData.stats.friendMatches = (playerData.stats.friendMatches || 0) + 1;
    }
    savePlayer();
  }

  const rect = document.getElementById('game-screen').getBoundingClientRect();
  canvas.width = rect.width || window.innerWidth;
  canvas.height = rect.height || window.innerHeight;
  field.w = canvas.width;
  field.h = canvas.height;
  field.goalW = Math.round(field.w * 0.42);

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
  isPenaltyShootout = false;
  kickoffTeam = null;
  kickoffTimer = 0;
  matchScorers = {};
  updateScoreHUD();
  setupPositions(null);
  startCountdown();
}
  function setupPositions(concedingTeam) {
  ball.x = field.w / 2;
  ball.y = field.h / 2;
  ball.vx = 0;
  ball.vy = 0;
  ball.owner = null;
  ball.pickupCd = 0;
  ball.lastTouch = null;
  ball.dribblePhase = 0;
  ball.lockedInGoal = false;
  bootTrail = new Array();
  replayBuffer = new Array();
  isReplaying = false;
  activeGoalCelebration = null;

  const controls = document.getElementById('controls-layer');
  if (controls) controls.style.display = 'block';

  kickoffTeam = concedingTeam || null;
  kickoffTimer = concedingTeam ? 150 : 0;

  const myStickers = getUserStickersString(playerData);
  const myName = ((playerData ? playerData.nick : 'Ты') + ' ' + myStickers).trim();
  const oppName = remoteOpponent ? (remoteOpponent.nick + ' ' + remoteOpponent.stickers).trim() : "Алекс (Бот)";
  const myKit = getActiveKitColor();
  const myNum = playerData ? (playerData.shirtNumber || '10') : '10';
  const oppKit = remoteOpponent ? (remoteOpponent.kitColor || '#f97316') : '#f97316';
  const oppNum = remoteOpponent ? (remoteOpponent.shirtNumber || '9') : '9';

  const blueStartY = kickoffTeam === 'blue' ? (field.h / 2 + 24) : (field.h * 0.67);
  const orangeStartY = kickoffTeam === 'orange' ? (field.h / 2 - 24) : (field.h * 0.33);

  players = new Array(
    { x: field.w / 2, y: blueStartY, vx: 0, vy: 0, r: 17, team: 'blue', isUser: true, isRemote: false, isAdmin: !!(playerData && playerData.isAdmin), name: myName, kitColor: myKit, shirtNum: myNum, dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 },
    { x: field.w / 2, y: orangeStartY, vx: 0, vy: 0, r: 17, team: 'orange', isUser: false, isRemote: !!remoteOpponent, isAdmin: !!(remoteOpponent && remoteOpponent.isAdmin), name: oppName, kitColor: oppKit, shirtNum: oppNum, dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 }
  );

  goalkeepers = new Array(
    { x: field.w / 2, y: field.h - field.botPad - 10, r: 16, team: 'blue', step: 0, diveX: 0, diveTimer: 0, saveIgnoreTimer: 0 },
    { x: field.w / 2, y: field.topY + 10, r: 16, team: 'orange', step: 0, diveX: 0, diveTimer: 0, saveIgnoreTimer: 0 }
  );

  if (selectedMode === 2) {
    players[0].x = kickoffTeam === 'blue' ? field.w / 2 : field.w * 0.35;
    players.push({ x: field.w * 0.68, y: field.h * 0.70, vx: 0, vy: 0, r: 17, team: 'blue', isUser: false, isRemote: false, isAdmin: false, name: "Макс (Бот)", kitColor: myKit, shirtNum: '7', dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 });
    players[1].x = kickoffTeam === 'orange' ? field.w / 2 : field.w * 0.35;
    players.push({ x: field.w * 0.68, y: field.h * 0.30, vx: 0, vy: 0, r: 17, team: 'orange', isUser: false, isRemote: false, isAdmin: false, name: "Ден (Бот)", kitColor: oppKit, shirtNum: '11', dashTimer: 0, dashCd: 0, step: 0, kickAnim: 0, feintDir: 0, feintTimer: 0, stunTimer: 0 });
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
          isAdmin: !!playerData.isAdmin,
          kitColor: getActiveKitColor(),
          shirtNumber: playerData.shirtNumber || '10'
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
  loopToken++;
  const myToken = loopToken;
  cancelAnimationFrame(animFrame);

  const ov = document.getElementById('countdown-overlay');
  ov.style.display = 'flex';
  let c = 3;
  ov.textContent = c;
  const cdInt = setInterval(() => {
    if (myToken !== loopToken) { clearInterval(cdInt); return; }
    c--;
    if (c > 0) ov.textContent = c;
    else {
      clearInterval(cdInt);
      ov.style.display = 'none';
      gamePaused = false;
      if (kickoffTeam) {
        const who = kickoffTeam === 'blue' ? 'Твой развод мяча!' : 'Развод мяча соперником!';
        showEventCallout('⚽ ' + who, 'rgba(37, 99, 235, 0.9)');
      }
    }
  }, 750);

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!gamePaused && gameActive && !isOvertime && !isPenaltyShootout && !isReplaying) {
      matchSeconds--;
      updateScoreHUD();
      if (matchSeconds <= 0) {
        if (scoreBlue === scoreOrange) {
          isOvertime = true;
          matchSeconds = 45;
          document.getElementById('hud-timer').textContent = "ЗОЛОТОЙ";
          document.getElementById('hud-stage').textContent = "До 1 гола!";
          showEventCallout('⚡ ДОПОЛНИТЕЛЬНОЕ ВРЕМЯ!', 'rgba(217, 119, 6, 0.92)');
        } else {
          finishMatch();
        }
      }
    } else if (!gamePaused && gameActive && isOvertime && !isPenaltyShootout && !isReplaying) {
      matchSeconds--;
      if (matchSeconds <= 0) {
        startPenaltyShootout();
      }
    }
  }, 1000);

  function tick() {
    if (!gameActive || myToken !== loopToken) return;
    if (isReplaying) {
      drawReplayFrame();
    } else {
      if (!gamePaused) {
        updatePhysics();
        recordReplayFrame();
      }
      drawField();
    }
    animFrame = requestAnimationFrame(tick);
  }
  animFrame = requestAnimationFrame(tick);
}

function startPenaltyShootout() {
  isOvertime = false;
  isPenaltyShootout = true;
  penaltyState = { round: 1, maxRounds: 3, blueGoals: 0, orangeGoals: 0, turn: 'blue', shotTimer: 480 };
  document.getElementById('hud-timer').textContent = "БУЛЛИТЫ";
  document.getElementById('hud-stage').textContent = "0 : 0 (Серия 1/3)";
  setupPenaltyRound('blue');
}

function setupPenaltyRound(turnTeam) {
  penaltyState.turn = turnTeam;
  penaltyState.shotTimer = 480;
  ball.owner = null;
  ball.pickupCd = 0;
  ball.vx = 0;
  ball.vy = 0;
  ball.lockedInGoal = false;
  ball.x = field.w / 2;
  ball.y = field.h / 2;

  players.forEach(p => { p.vx = 0; p.vy = 0; p.x = -200; p.y = -200; });
  if (turnTeam === 'blue') {
    players[0].x = field.w / 2;
    players[0].y = field.h * 0.56;
    goalkeepers[1].x = field.w / 2;
    showEventCallout('🎯 БУЛЛИТ: ТВОЙ ВЫХОД 1 НА 1!', 'rgba(37, 99, 235, 0.92)');
  } else {
    players[1].x = field.w / 2;
    players[1].y = field.h * 0.44;
    goalkeepers[0].x = field.w / 2;
    showEventCallout('🧤 БУЛЛИТ: СОПЕРНИК БЬЁТ!', 'rgba(234, 88, 12, 0.92)');
  }
}

function resolvePenaltyAttempt(scored) {
  if (penaltyState.turn === 'blue') {
    if (scored) penaltyState.blueGoals++;
    document.getElementById('hud-stage').textContent = penaltyState.blueGoals + ' : ' + penaltyState.orangeGoals + ' (Серия ' + penaltyState.round + '/3)';
    setupPenaltyRound('orange');
  } else {
    if (scored) penaltyState.orangeGoals++;
    document.getElementById('hud-stage').textContent = penaltyState.blueGoals + ' : ' + penaltyState.orangeGoals + ' (Серия ' + penaltyState.round + '/3)';
    if (penaltyState.round >= penaltyState.maxRounds && penaltyState.blueGoals !== penaltyState.orangeGoals) {
      if (penaltyState.blueGoals > penaltyState.orangeGoals) scoreBlue++;
      else scoreOrange++;
      isPenaltyShootout = false;
      finishMatch();
    } else {
      penaltyState.round++;
      setupPenaltyRound('blue');
    }
  }
}

function updateScoreHUD() {
  document.getElementById('hud-score-blue').textContent = scoreBlue;
  document.getElementById('hud-score-orange').textContent = scoreOrange;
  if (!isOvertime && !isPenaltyShootout) {
    const m = Math.floor(matchSeconds / 60);
    const s = String(matchSeconds % 60).padStart(2, '0');
    document.getElementById('hud-timer').textContent = m + ':' + s;
  }
}

function recordReplayFrame() {
  replayBuffer.push({
    ball: { x: ball.x, y: ball.y },
    players: players.map(p => ({
      x: p.x, y: p.y, r: p.r, team: p.team, isUser: p.isUser,
      isAdmin: p.isAdmin, name: p.name, kitColor: p.kitColor, shirtNum: p.shirtNum,
      step: p.step, kickAnim: p.kickAnim, dashTimer: p.dashTimer, feintTimer: p.feintTimer, hasBall: ball.owner === p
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
    dashFill.style.height = Math.round((me.dashTimer / 90) * 100) + '%';
    dashLabel.textContent = 'РЫВОК!';
  } else if (me.dashCd > 0) {
    dashBtn.classList.remove('active-dash');
    dashBtn.classList.add('on-cooldown');
    dashFill.style.height = Math.round(((90 - me.dashCd) / 90) * 100) + '%';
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
  if (kickoffTimer > 0) {
    kickoffTimer--;
    if (kickoffTimer <= 0) kickoffTeam = null;
  }
  if (isPenaltyShootout) {
    penaltyState.shotTimer--;
    if (penaltyState.shotTimer <= 0) {
      showEventCallout('⏱️ ВРЕМЯ БУЛЛИТА ВЫШЛО!', 'rgba(100, 116, 139, 0.9)');
      resolvePenaltyAttempt(false);
      return;
    }
  }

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
  const speed = me.dashTimer > 0 ? 6.5 : 3.8;
  me.vx = ix * speed;
  me.vy = iy * speed;

  if (Math.hypot(me.vx, me.vy) > 0.5) {
    const bCol = getActiveBootColor();
    if (bCol) {
      bootTrail.push({ x: me.x, y: me.y + 8, color: bCol, alpha: 0.75 });
      if (bootTrail.length > 22) bootTrail.shift();
    }
  }

  const botBaseSpeed = 2.7;

  for (let i = 1; i < players.length; i++) {
    const bot = players[i];
    if (bot.isRemote || bot.x < -50) continue;
    bot.dashTimer = 0;
    bot.dashCd = 0;

    if (kickoffTeam && bot.team !== kickoffTeam) {
      bot.vx = 0;
      bot.vy = 0;
      continue;
    }

    if (bot.stunTimer > 0) {
      bot.stunTimer--;
      bot.vx = 0;
      bot.vy = 0;
      continue;
    }

    if (ball.owner === bot) {
      if (kickoffTeam === bot.team) kickoffTimer = 0;
      const enemyGoalY = bot.team === 'orange' ? (field.h - field.botPad) : field.topY;
      const enemyGk = goalkeepers.find(g => g.team !== bot.team);
      let targetX = field.w / 2;
      let targetY = enemyGoalY;

      const threat = players.find(p => p.team !== bot.team && p.x > 0 && Math.hypot(p.x - bot.x, p.y - bot.y) < 120);
      const distToGk = enemyGk ? Math.hypot(enemyGk.x - bot.x, enemyGk.y - bot.y) : 999;

      if (bot.feintTimer > 0) {
        bot.feintTimer--;
        targetX = Math.max(30, Math.min(field.w - 30, bot.x + bot.feintDir * 135));
        targetY = bot.y + (bot.team === 'orange' ? 40 : -40);
      } else if (threat || distToGk < 115) {
        const blockerX = threat ? threat.x : enemyGk.x;
        bot.feintDir = blockerX > field.w * 0.5 ? -1 : 1;
        bot.feintTimer = 36;
        targetX = Math.max(30, Math.min(field.w - 30, bot.x + bot.feintDir * 135));
        targetY = bot.y + (bot.team === 'orange' ? 40 : -40);
      }

      const distToGoal = Math.abs(enemyGoalY - bot.y);
      if (distToGoal < 145 && bot.feintTimer <= 8) {
        bot.kickAnim = 12;
        const cornerOffset = (enemyGk && enemyGk.x > field.w / 2) ? -field.goalW * 0.36 : field.goalW * 0.36;
        const shotX = (field.w / 2) + cornerOffset;
        const ang = Math.atan2(enemyGoalY - bot.y, shotX - bot.x);
        ball.lastTouch = bot;
        ball.owner = null;
        ball.pickupCd = 18;
        ball.vx = Math.cos(ang) * 11.6;
        ball.vy = Math.sin(ang) * 11.6;
        playBeep(380, 0.07);
        continue;
      }

      const dx = targetX - bot.x;
      const dy = targetY - bot.y;
      const d = Math.hypot(dx, dy) || 1;
      bot.vx = (dx / d) * botBaseSpeed;
      bot.vy = (dy / d) * botBaseSpeed;
    } else {
      bot.feintTimer = 0;
      const ballOnBotHalf = (bot.team === 'orange' && ball.y < field.h * 0.55) || (bot.team === 'blue' && ball.y > field.h * 0.45);
      const mateHasBall = ball.owner && ball.owner.team === bot.team && ball.owner !== bot;
      let tx = ball.x;
      let ty = ball.y;
      if (mateHasBall) {
        tx = bot.x < field.w / 2 ? field.w * 0.25 : field.w * 0.75;
        ty = bot.team === 'orange' ? field.h * 0.65 : field.h * 0.35;
      } else if (!ballOnBotHalf && selectedMode === 2 && i >= 2) {
        tx = field.w / 2;
        ty = bot.team === 'orange' ? field.h * 0.24 : field.h * 0.76;
      }
      const dx = tx - bot.x;
      const dy = ty - bot.y;
      const d = Math.hypot(dx, dy) || 1;
      bot.vx = (dx / d) * botBaseSpeed;
      bot.vy = (dy / d) * botBaseSpeed;
    }
  }

  for (let p of players) {
    if (p.x < -50) continue;
    if (p.dashTimer > 0) p.dashTimer--;
    if (p.dashCd > 0) p.dashCd--;
    if (p.kickAnim > 0) p.kickAnim--;
    if (!p.isRemote) {
      let nextX = Math.max(field.padX + 16, Math.min(field.w - field.padX - 16, p.x + p.vx));
      let nextY = Math.max(field.topY + 10, Math.min(field.h - field.botPad - 10, p.y + p.vy));
      if (kickoffTeam && p.team !== kickoffTeam) {
        if (p.team === 'blue' && nextY < field.h / 2 + 18) nextY = field.h / 2 + 18;
        if (p.team === 'orange' && nextY > field.h / 2 - 18) nextY = field.h / 2 - 18;
      }
      p.x = nextX;
      p.y = nextY;
      if (Math.hypot(p.vx, p.vy) > 0.2) p.step += 0.28;
    }
    const dist = Math.hypot(ball.x - p.x, ball.y - p.y);
    if (!ball.owner && ball.pickupCd <= 0 && dist < p.r + ball.r + 6) {
      if (kickoffTeam && p.team !== kickoffTeam) continue;
      if (kickoffTeam === p.team) kickoffTimer = 0;
      ball.owner = p;
      ball.lastTouch = p;
      ball.vx = 0;
      ball.vy = 0;
    }
    if (ball.owner && ball.owner !== p && ball.owner.team !== p.team && ball.pickupCd <= 0) {
      if (kickoffTeam && p.team !== kickoffTeam) continue;
      const owner = ball.owner;
      const distToOwner = Math.hypot(owner.x - p.x, owner.y - p.y);
      const distToBall = Math.hypot(ball.x - p.x, ball.y - p.y);
      if (p.dashTimer > 0 && distToOwner < p.r + owner.r + 6) {
        if (p.isUser && playerData && playerData.stats) {
          playerData.stats.tackles = (playerData.stats.tackles || 0) + 1;
        }
        const knockAng = Math.atan2(owner.y - p.y, owner.x - p.x) + (Math.random() - 0.5) * 0.7;
        owner.stunTimer = 24;
        ball.owner = null;
        ball.pickupCd = 16;
        ball.vx = Math.cos(knockAng) * 7.5;
        ball.vy = Math.sin(knockAng) * 7.5;
        playBeep(480, 0.08);
      } else if (distToBall < p.r + ball.r + 2 && distToOwner < p.r + owner.r) {
        if (p.isUser && playerData && playerData.stats) {
          playerData.stats.tackles = (playerData.stats.tackles || 0) + 1;
        }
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

  const leftPostX = (field.w - field.goalW) / 2;
  const rightPostX = (field.w + field.goalW) / 2;
  const minGkX = leftPostX + 16;
  const maxGkX = rightPostX - 16;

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
        showEventCallout('🧤 СЕЙВ!', 'rgba(2, 132, 199, 0.92)');
        if (isPenaltyShootout) {
          resolvePenaltyAttempt(false);
          return;
        }
      } else {
        gk.saveIgnoreTimer = 30;
        ball.owner = null;
      }
    }
  }

  if (ball.x - ball.r < field.padX) { ball.x = field.padX + ball.r; ball.vx *= -0.8; ball.owner = null; }
  if (ball.x + ball.r > field.w - field.padX) { ball.x = field.w - field.padX - ball.r; ball.vx *= -0.8; ball.owner = null; }

  const posts = new Array(
    { x: leftPostX, y: field.topY },
    { x: rightPostX, y: field.topY },
    { x: leftPostX, y: field.h - field.botPad },
    { x: rightPostX, y: field.h - field.botPad }
  );
  for (let post of posts) {
    const dp = Math.hypot(ball.x - post.x, ball.y - post.y);
    if (dp < ball.r + 6) {
      const nx = (ball.x - post.x) / (dp || 1);
      const ny = (ball.y - post.y) / (dp || 1);
      const spd = Math.hypot(ball.vx, ball.vy);
      ball.x = post.x + nx * (ball.r + 7);
      ball.y = post.y + ny * (ball.r + 7);
      ball.vx = nx * spd * 0.85;
            ball.vy = ny * spd * 0.85;
      ball.owner = null;
      playBeep(780, 0.09);
      showEventCallout('🥅 ШТАНГА!', 'rgba(234, 88, 12, 0.92)');
    }
  }

  const inGoalX = ball.x > leftPostX + 4 && ball.x < rightPostX - 4;
  if (ball.y - ball.r < field.topY) {
    if (inGoalX) {
      ball.y = field.topY - 14;
      ball.vx = 0;
      ball.vy = 0;
      ball.lockedInGoal = true;
      if (isPenaltyShootout) {
        showEventCallout('⚽ ГОЛ В БУЛЛИТЕ!', 'rgba(22, 163, 74, 0.92)');
        resolvePenaltyAttempt(true);
        return;
      }
      scoreBlue++;
      onGoal('blue');
      return;
    } else {
      if (Math.abs(ball.vy) > 4.5) showEventCallout('💨 МИМО!', 'rgba(71, 85, 105, 0.88)');
      ball.y = field.topY + ball.r;
      ball.vy *= -0.8;
      ball.owner = null;
      if (isPenaltyShootout) { resolvePenaltyAttempt(false); return; }
    }
  }

  if (ball.y + ball.r > field.h - field.botPad) {
    if (inGoalX) {
      ball.y = field.h - field.botPad + 14;
      ball.vx = 0;
      ball.vy = 0;
      ball.lockedInGoal = true;
      if (isPenaltyShootout) {
        showEventCallout('⚽ ГОЛ В БУЛЛИТЕ!', 'rgba(22, 163, 74, 0.92)');
        resolvePenaltyAttempt(true);
        return;
      }
      scoreOrange++;
      onGoal('orange');
      return;
    } else {
      if (Math.abs(ball.vy) > 4.5) showEventCallout('💨 МИМО!', 'rgba(71, 85, 105, 0.88)');
      ball.y = field.h - field.botPad - ball.r;
      ball.vy *= -0.8;
      ball.owner = null;
      if (isPenaltyShootout) { resolvePenaltyAttempt(false); return; }
    }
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
  const concedingTeam = scoringTeam === 'blue' ? 'orange' : 'blue';

  if (scorer && scorer.isUser && playerData && playerData.stats) {
    playerData.stats.goals = (playerData.stats.goals || 0) + 1;
    savePlayer();
  }

  const scorerName = scorer ? scorer.name : (scoringTeam === 'blue' ? 'Синие' : 'Оранжевые');
  const scorerKey = scorerName + '|' + scoringTeam;
  if (!matchScorers[scorerKey]) {
    matchScorers[scorerKey] = { name: scorerName, team: scoringTeam, goals: 0 };
  }
  matchScorers[scorerKey].goals++;

  // Добавляем 10 финальных кадров в повтор, чтобы мяч было чётко видно в сетке ворот
  for (let k = 0; k < 10; k++) recordReplayFrame();

  ball.owner = null;
  replayAuthorIsUser = !!(scorer && scorer.isUser);
  const celebId = (scorer && scorer.isUser && playerData) ? playerData.activeCeleb : 'default';
  const celebObj = CELEBRATIONS_LIST.find(c => c.id === celebId) || CELEBRATIONS_LIST[0];
  activeGoalCelebration = {
    x: scorer ? scorer.x : field.w / 2,
    y: scorer ? scorer.y : field.h / 2,
    icon: celebObj.icon,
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
      setupPositions(concedingTeam);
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
  replayFrames = replayBuffer.slice(-115);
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
  drawBallSkin(f.ball.x, f.ball.y);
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
  if (p.x < -50) return;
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

  if (!isGoalkeeper && p.feintTimer > 0) {
    ctx.beginPath();
    ctx.arc(p.x, p.y + 4, p.r + 12, 0, Math.PI * 2);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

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
    : (p.kitColor || (p.team === 'blue' ? '#2563eb' : '#f97316'));
  ctx.fillStyle = shirtColor;
  ctx.beginPath();
  ctx.roundRect(p.x - 14, p.y - 8, 28, 16, 7);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#1e293b';
  ctx.stroke();

  if (!isGoalkeeper && p.shirtNum) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9.5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(p.shirtNum), p.x, p.y + 4);
  }

  const handOffset = (isGoalkeeper && p.diveTimer > 0) ? 18 : 15;
  ctx.fillStyle = isGoalkeeper ? '#fff' : '#fed7aa';
  ctx.beginPath();
  ctx.arc(p.x - handOffset, p.y - (isGoalkeeper && p.diveTimer > 0 ? 3 : 0), 4.5, 0, Math.PI * 2);
  ctx.arc(p.x + handOffset, p.y - (isGoalkeeper && p.diveTimer > 0 ? 3 : 0), 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(p.x, p.y - 4, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = p.team === 'blue' ? '#1e293b' : '#7c2d12';
  ctx.beginPath();
  ctx.arc(p.x, p.y - 6, 8.5, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (p.name) {
    ctx.font = 'bold 11px sans-serif';
    const adminTag = p.isAdmin ? ' [ADMIN]' : '';
    const labelText = p.name + adminTag;
    const textW = ctx.measureText(labelText).width + 12;
    ctx.fillStyle = p.isAdmin ? '#0f172a' : (p.isUser ? '#fff' : 'rgba(0,0,0,0.68)');
    ctx.beginPath();
    ctx.roundRect(p.x - textW / 2, p.y - 35, textW, 17, 8);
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
    ctx.fillText(labelText, p.x, p.y - 23);
  }
}

function drawDetailedGoal(x, y, w, depth, isTop) {
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.fillRect(x, y, w, depth);

  // Сетка ворот
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 1;
  const step = 10;
  for (let gx = x + step; gx < x + w; gx += step) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + depth);
    ctx.stroke();
  }
  for (let gy = y + 6; gy < y + depth; gy += 6) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }

  // Каркас ворот (задняя планка и боковые штанги)
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  if (isTop) {
    ctx.moveTo(x, y + depth);
    ctx.lineTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + depth);
  } else {
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + depth);
    ctx.lineTo(x + w, y + depth);
    ctx.lineTo(x + w, y);
  }
  ctx.stroke();

  // Белые круглые штанги на линии ворот
  const postY = isTop ? (y + depth) : y;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, postY, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + w, postY, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPitchLines() {
  const stripes = 12;
  const stripeH = field.h / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#46b249' : '#3ea341';
    ctx.fillRect(0, i * stripeH, field.w, stripeH);
  }
  const px = field.padX;
  const ty = field.topY;
  const bh = field.h - field.topY - field.botPad;
  const bw = field.w - px * 2;

  ctx.strokeStyle = 'rgba(255,255,255,0.88)';
  ctx.lineWidth = 3;
  ctx.strokeRect(px, ty, bw, bh);

  // Центральная линия и круг
  ctx.beginPath();
  ctx.moveTo(px, field.h / 2);
  ctx.lineTo(field.w - px, field.h / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(field.w / 2, field.h / 2, 62, 0, Math.PI * 2);
  ctx.stroke();

  // Штрафные площади
  const gw = field.goalW;
  const penW = Math.min(bw - 12, gw * 1.55);
  ctx.strokeRect((field.w - penW) / 2, ty, penW, 72);
  ctx.strokeRect((field.w - penW) / 2, field.h - field.botPad - 72, penW, 72);

  // Объёмные верхние и нижние ворота с сеткой
  const goalX = (field.w - gw) / 2;
  drawDetailedGoal(goalX, ty - 26, gw, 26, true);
  drawDetailedGoal(goalX, field.h - field.botPad, gw, 26, false);
}

function drawBallSkin(bx, by) {
  const skin = getActiveBallSkin();
  if (ball.owner) {
    ctx.beginPath();
    ctx.arc(bx, by, ball.r + 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.45)';
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(bx, by, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = skin.fill;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = skin.stroke;
  ctx.stroke();
}

function drawField() {
  drawPitchLines();

  // Шлейф бутс
  for (let i = bootTrail.length - 1; i >= 0; i--) {
    const t = bootTrail[i];
    t.alpha -= 0.035;
    if (t.alpha <= 0) {
      bootTrail.splice(i, 1);
      continue;
    }
    ctx.beginPath();
    ctx.arc(t.x, t.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = t.color;
    ctx.globalAlpha = t.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  for (let gk of goalkeepers) drawHumanPlayer(gk, true);
  for (let p of players) drawHumanPlayer(p, false);
  drawBallSkin(ball.x, ball.y);

  if (activeGoalCelebration && activeGoalCelebration.timer > 0) {
    activeGoalCelebration.timer--;
    ctx.font = '34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(activeGoalCelebration.icon, activeGoalCelebration.x, activeGoalCelebration.y - 44);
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
    '<div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; font-weight:800; color:#93c5fd; margin-bottom:6px;">' +
    '<span>📋 ПРОТОКОЛ МАТЧА</span><span>GOALRUSH</span></div>' +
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
    '<div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; font-weight:800; color:#93c5fd; margin-bottom:6px;">' +
    '<span>📋 ПРОТОКОЛ МАТЧА</span><span>GOALRUSH</span></div>' +
    '<div style="display:flex; justify-content:center; align-items:center; gap:14px; font-size:28px; font-weight:900; margin-bottom:8px;">' +
    '<span style="color:#60a5fa;">' + scoreBlue + '</span><span style="font-size:18px; color:#94a3b8;">:</span><span style="color:#fb923c;">' + scoreOrange + '</span>' +
    '</div>' +
    '<div style="font-size:11.5px; font-weight:800; color:#cbd5e1; margin-bottom:5px;">Авторы голов:</div>' +
    rowsHTML + '</div>';
}

function finishMatch() {
  gameActive = false;
  clearInterval(timerInterval);
  const won = scoreBlue > scoreOrange;
  if (won && playerData && playerData.stats) {
    playerData.stats.wins = (playerData.stats.wins || 0) + 1;
  }
  const summaryCard = buildMatchSummaryCardHTML();

  if (!tournamentState.active) {
    const isRealMatch = currentMatchType === 'ranked' && !!remoteOpponent;
    const diff = isRealMatch ? (won ? 25 : -15) : 0;
    playerData.mmr = Math.max(0, playerData.mmr + diff);
    let earnedCoins = 0;
    if (won && isRealMatch) {
      earnedCoins = 100;
      playerData.coins += earnedCoins;
    }
    savePlayer();

    let mmrText = isRealMatch
      ? 'Рейтинг: ' + (diff >= 0 ? '+' + diff : diff) + ' MMR'
      : 'Рейтинг: +0 MMR (матч с ботом / друзьями)';
    let coinNote = earnedCoins > 0
      ? '<div style="color:#d97706; font-weight:800; font-size:13px; margin-bottom:10px;">🪙 +' + earnedCoins + ' монет за победу над реальным игроком!</div>'
      : '<div style="color:#64748b; font-size:12px; margin-bottom:10px;">Монеты и рейтинг меняются только в матчах против реальных игроков.</div>';

    showModal(
      '<h2 style="margin:0 0 4px;">' + (won ? "🎉 ПОБЕДА!" : "😔 ПОРАЖЕНИЕ") + '</h2>' +
      summaryCard +
      '<div style="font-size:14px; font-weight:700; color:#475569; margin-bottom:8px;">' + mmrText + '</div>' +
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
      '<p style="font-size:13px; color:#475569; margin-bottom:12px;">Следующая стадия: <b>' + nextStage + '</b></p>' +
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
        '<button class="btn btn-yellow" onclick="closeModal(); startMatchmaking(tournamentState.type);">Играть Финал</button>'
      );
    } else {
      tournamentState.isThirdPlaceMatch = true;
      showModal(
        '<h2 style="margin:0 0 4px;">⚔️ МАТЧ ЗА 3-Е МЕСТО</h2>' +
        summaryCard +
        '<button class="btn btn-blue" onclick="closeModal(); startMatchmaking(tournamentState.type);">Играть за 3-е место</button>'
      );
    }
    return;
  }

  if (isFinal && !tournamentState.isThirdPlaceMatch) {
    if (won) {
      playerData.trophies[tournamentState.type].first++;
      playerData.mmr += meta.mmr[0];
      playerData.coins += meta.coins[0];
      savePlayer();
      showModal(
        '<h2 style="margin:0 0 4px;">🥇 1 МЕСТО В ТУРНИРЕ!</h2>' +
        summaryCard +
        '<div style="background:#fef3c7; border:1px solid #f59e0b; border-radius:12px; padding:10px; margin-bottom:12px; font-weight:800; font-size:13px;">' +
        'Открыт стикер ' + meta.sticker + ' • +' + meta.coins[0] + ' 🪙 • +' + meta.mmr[0] + ' MMR</div>' +
        '<button class="btn btn-yellow" onclick="closeModal(); goHome();">В меню</button>'
      );
    } else {
      playerData.trophies[tournamentState.type].second++;
      playerData.mmr += meta.mmr[1];
      playerData.coins += meta.coins[1];
      savePlayer();
      showModal(
        '<h2 style="margin:0 0 4px;">🥈 2 МЕСТО В ТУРНИРЕ!</h2>' +
        summaryCard +
        '<p style="font-size:13px; font-weight:700; color:#475569; margin-bottom:12px;">+' + meta.coins[1] + ' 🪙 • +' + meta.mmr[1] + ' MMR</p>' +
        '<button class="btn btn-yellow" onclick="closeModal(); goHome();">В меню</button>'
      );
    }
    return;
  }

  if (tournamentState.isThirdPlaceMatch) {
    if (won) {
      playerData.trophies[tournamentState.type].third++;
      playerData.mmr += meta.mmr[2];
      playerData.coins += meta.coins[2];
      savePlayer();
      showModal(
        '<h2 style="margin:0 0 4px;">🥉 3 МЕСТО В ТУРНИРЕ!</h2>' +
        summaryCard +
        '<p style="font-size:13px; font-weight:700; color:#475569; margin-bottom:12px;">+' + meta.coins[2] + ' 🪙 • +' + meta.mmr[2] + ' MMR</p>' +
        '<button class="btn btn-yellow" onclick="closeModal(); goHome();">В меню</button>'
      );
    } else {
      showModal(
        '<h2 style="margin:0 0 4px;">4 МЕСТО В ТУРНИРЕ</h2>' +
        summaryCard +
        '<button class="btn btn-white" onclick="closeModal(); goHome();">В меню</button>'
      );
    }
  }
}

function quitMatch() {
  gameActive = false;
  isReplaying = false;
  loopToken++;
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
