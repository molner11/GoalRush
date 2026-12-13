<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>GoalRush — Футбол Онлайн</title>
<link rel="stylesheet" href="style.css">
<script src="https://unpkg.com"></script>
</head>
<body>
<div id="app">
  <!-- ЭКРАН ЗАГРУЗКИ ПРИ ВХОДЕ -->
  <div id="splash-screen">
    <div class="emblem-core splash-emblem">
      <div class="emblem-ring"></div>
      <div class="emblem-net"></div>
      <div class="emblem-ball">⚽</div>
    </div>
    <div class="splash-title">GOALRUSH</div>
    <div class="splash-sub">ARENA MULTIPLAYER</div>
    <div class="splash-loader">
      <div class="splash-bar" id="splash-bar"></div>
    </div>
    <div class="splash-status" id="splash-status">Загрузка стадиона...</div>
  </div>

  <!-- ВЕРХНЯЯ ПАНЕЛЬ С ЭМБЛЕМОЙ -->
  <div class="top-bar">
    <div style="display:flex; align-items:center; gap:8px;">
      <button class="top-bar-btn" onclick="goHome()">&#10094;</button>
      <div class="header-emblem" onclick="goHome()" title="GoalRush">
        <div class="emblem-core mini-emblem">
          <div class="emblem-net"></div>
          <div class="emblem-ball">⚽</div>
        </div>
        <span class="header-brand">GR</span>
      </div>
    </div>

    <div class="online-pill" onclick="openOnlineModal()">
      <span class="online-dot" id="net-status-dot"></span>
      <span>Онлайн: <b id="ui-total-online">1</b></span>
    </div>

    <div style="display:flex; align-items:center; gap:6px;">
      <div class="coins-pill" onclick="openShopModal()">🪙 <b id="ui-coins">0</b></div>
      <button class="top-bar-btn" onclick="openProfileModal()">🏆</button>
    </div>
  </div>

  <!-- ГЛАВНОЕ МЕНЮ -->
  <div id="home-screen" class="screen active">
    <div class="profile-bar" onclick="openProfileModal()">
      <div class="player-info">
        <span>👤</span>
        <span id="ui-nick">Игрок</span>
        <span id="ui-stickers"></span>
        <span id="ui-admin-badge" class="admin-badge" style="display:none;">ADMIN</span>
      </div>
      <div class="rank-badge" id="ui-rank">Бронза (1000)</div>
    </div>

    <div class="emblem-core main-emblem">
      <div class="emblem-ring"></div>
      <div class="emblem-net"></div>
      <div class="emblem-ball">⚽</div>
    </div>

    <h1 class="title">GoalRush</h1>
    <p class="subtitle">
      Стик — бег. «Удар»: тап — пас, держи — сильный удар. «Рывок» — отбор.<br>
      Кто первым забьёт 3 — победил!
    </p>

    <div class="mode-selector">
      <div class="mode-card active" id="mode-1v1" onclick="selectMode(1)">
        <div class="dots"><span class="dot blue"></span><span class="dot orange"></span></div>
        <div class="mode-label">1 на 1</div>
      </div>
      <div class="mode-card" id="mode-2v2" onclick="selectMode(2)">
        <div class="dots"><span class="dot blue"></span><span class="dot blue"></span><span class="dot orange"></span><span class="dot orange"></span></div>
        <div class="mode-label">2 на 2</div>
      </div>
    </div>

    <button class="btn btn-yellow" onclick="startMatchmaking('ranked')">Играть</button>
    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px;">
      <button class="btn btn-white" onclick="openFriendsRoom()">Позвать друга</button>
      <button class="btn btn-blue" onclick="openShopModal()">🎉 Празднования</button>
    </div>

    <div class="tournaments-box">
      <div class="tournaments-header">
        <span>🏆 ТУРНИРЫ (🌍 &gt; 👑 &gt; 🏆)</span>
        <span style="color:#2563eb; cursor:pointer;" onclick="openProfileModal()">Награды &#10095;</span>
      </div>
      <div id="tournaments-list"></div>
    </div>
  </div>

  <!-- ЭКРАН ЛОББИ -->
  <div id="lobby-screen" class="screen">
    <div style="display:flex; align-items:center; gap:12px; margin-bottom:10px;">
      <div class="emblem-core" style="width:52px; height:52px; margin:0; border-radius:14px;">
        <div class="emblem-net" style="width:32px; height:22px;"></div>
        <div class="emblem-ball" style="font-size:18px;">⚽</div>
      </div>
      <div>
        <div style="font-weight:900; font-size:19px; color:var(--text-main);" id="lobby-title">GoalRush</div>
        <div style="font-size:12.5px; color:var(--text-muted);" id="lobby-subtitle">Ищем игроков онлайн</div>
      </div>
    </div>

    <div id="tournament-bracket-bar" class="bracket-pill-bar" style="display:none;">
      <span id="bracket-players-info">Участников: 1</span>
      <button onclick="openBracketModal()" style="background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; border-radius:8px; padding:4px 8px; font-weight:800; cursor:pointer;">Сетка 📊</button>
    </div>

    <div class="teams-grid" id="lobby-teams"></div>

    <p style="text-align:center; font-size:13px; font-weight:700; color:var(--text-main); margin-bottom:14px;" id="lobby-timer-text">
      Старт через 6 с • кого не найдём — сыграют боты
    </p>

    <div id="friends-actions" style="display:none;">
      <button class="btn btn-yellow" onclick="copyInviteLink()">Скопировать ссылку-приглашение</button>
      <button class="btn btn-blue" onclick="launchGame()">Начать игру</button>
    </div>

    <button class="btn btn-white" onclick="cancelMatchmaking()">Отмена</button>
  </div>

  <!-- ИГРОВОЕ ПОЛЕ -->
  <div id="game-screen" class="screen">
    <canvas id="gameCanvas"></canvas>
    <div class="hud-top">
      <button class="hud-btn" onclick="quitMatch()">✕</button>
      <div class="scoreboard">
        <span class="score-blue" id="hud-score-blue">0</span>
        <div class="timer-box">
          <div class="timer-val" id="hud-timer">3:00</div>
          <div class="timer-sub" id="hud-stage">до 3 голов</div>
        </div>
        <span class="score-orange" id="hud-score-orange">0</span>
      </div>
      <div style="display:flex; gap:6px;">
        <button class="hud-btn" id="hud-bracket-btn" onclick="openBracketModal()" style="display:none;">📊</button>
        <button class="hud-btn" id="btn-sound" onclick="toggleSound()">🔊</button>
      </div>
    </div>
    <div id="countdown-overlay">3</div>
    <div id="goal-banner">
      <div class="goal-text" id="goal-title-text">⚽ ГОЛ!</div>
      <div id="goal-celeb-text" style="color:#38bdf8; font-weight:900; font-size:20px; margin-top:4px; text-shadow:0 2px 6px #000;"></div>
      <div id="goal-scorer" style="color:#fff; font-weight:800; font-size:16px; margin-top:4px; text-shadow:0 2px 4px #000;"></div>
    </div>
    <div id="replay-badge" style="display:none;">
      <span>🎬 ПОВТОР ГОЛА</span>
      <span id="replay-skip-hint" style="font-size:11px; opacity:0.9;">Нажми на экран, чтобы пропустить</span>
    </div>
    <div class="controls-layer" id="controls-layer">
      <div id="joystick-zone"><div id="joystick-knob"></div></div>
      <button id="btn-dash" onclick="triggerDash()">
        <div id="dash-cd-fill"></div>
        <span style="font-size:16px;">&#8614;</span>
        <span id="dash-label">РЫВОК</span>
      </button>
      <button id="btn-kick">УДАР</button>
    </div>
  </div>

  <!-- МОДАЛЬНОЕ ОКНО -->
  <div class="modal-backdrop" id="modal">
    <div class="modal-card" id="modal-content"></div>
  </div>
</div>
<script src="script.js"></script>
</body>
</html>
