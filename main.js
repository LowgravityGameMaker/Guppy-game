const SAVE_KEY = 'guppy_tank_save_v2';
const DAY_START_MIN = 9 * 60;
const DAY_END_MIN = 17 * 60;

const state = {
  day: 1,
  minutes: DAY_START_MIN,
  speed: 1,
  gold: 10,
  reputation: 0,
  orders: [],
  guppies: [],
  shrimps: [],
  inventory: {},
  adultFoodToday: 0,
  babyFoodToday: 0,
  shrimpFedToday: false,
  shrimpPellet: null,
  foods: [],
  bubbles: [],
  parasites: [],
  tenDayScores: [],
  hasMultiTonic: false,
  waterLevel: 0,
  mossLevel: 0,
  hasParasite: false,
  cleanedToday: false,
  isCleaning: false,
  cleanTimer: 0,
  cleanLabel: '',
  hasBabyBox: false,
  equippedDecors: [],
  equippedSubstrate: null,
  unlockedDex: new Set(['red_tail']),
  dexCompletedRewarded: false,
  lastPlayTime: 0
};

const canvas = document.getElementById('tank-canvas');
const ctx = canvas.getContext('2d');
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const logBar = document.getElementById('log-bar');
const actionOverlay = document.getElementById('action-overlay');

function setLog(msg) {
  logBar.textContent = msg;
}

function saveGame() {
  const payload = {
    day: state.day,
    minutes: state.minutes,
    gold: state.gold,
    reputation: state.reputation,
    orders: state.orders,
    inventory: state.inventory,
    shrimps: state.shrimps.map(s => ({ colorId: s.color.id })),
    tenDayScores: state.tenDayScores,
    waterLevel: state.waterLevel,
    mossLevel: state.mossLevel,
    hasParasite: state.hasParasite,
    cleanedToday: state.cleanedToday,
    adultFoodToday: state.adultFoodToday,
    babyFoodToday: state.babyFoodToday,
    shrimpFedToday: state.shrimpFedToday,
    hasMultiTonic: state.hasMultiTonic,
    hasBabyBox: state.hasBabyBox,
    equippedDecors: state.equippedDecors,
    equippedSubstrate: state.equippedSubstrate,
    unlockedDex: Array.from(state.unlockedDex),
    dexCompletedRewarded: state.dexCompletedRewarded,
    guppies: state.guppies.map(g => ({
      speciesId: g.species.id,
      isBaby: g.isBaby,
      ageDays: g.ageDays
    }))
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return false;
  try {
    const data = JSON.parse(raw);
    state.day = data.day || 1;
    state.minutes = Math.max(DAY_START_MIN, data.minutes || DAY_START_MIN);
    state.gold = data.gold ?? 10;
    state.reputation = data.reputation || 0;
    state.orders = data.orders || [];
    state.inventory = data.inventory || {};
    state.tenDayScores = data.tenDayScores || [];
    state.waterLevel = data.waterLevel || 0;
    state.mossLevel = data.mossLevel || 0;
    state.hasParasite = !!data.hasParasite;
    state.cleanedToday = !!data.cleanedToday;
    state.adultFoodToday = data.adultFoodToday || 0;
    state.babyFoodToday = data.babyFoodToday || 0;
    state.shrimpFedToday = !!data.shrimpFedToday;
    state.hasMultiTonic = !!data.hasMultiTonic;
const SAVE_KEY = 'guppy_tank_save_v2';
const DAY_START_MIN = 9 * 60;
const DAY_END_MIN = 17 * 60;

const state = {
  day: 1,
  minutes: DAY_START_MIN,
  speed: 1,
  gold: 10,
  reputation: 0,
  orders: [],
  guppies: [],
  shrimps: [],
  inventory: {},
  adultFoodToday: 0,
  babyFoodToday: 0,
  shrimpFedToday: false,
  shrimpPellet: null,
  foods: [],
  bubbles: [],
  parasites: [],
  tenDayScores: [],
  hasMultiTonic: false,
  waterLevel: 0,
  mossLevel: 0,
  hasParasite: false,
  cleanedToday: false,
  isCleaning: false,
  cleanTimer: 0,
  cleanLabel: '',
  hasBabyBox: false,
  equippedDecors: [],
  equippedSubstrate: null,
  unlockedDex: new Set(['red_tail']),
  dexCompletedRewarded: false,
  lastPlayTime: 0
};

const canvas = document.getElementById('tank-canvas');
const ctx = canvas.getContext('2d');
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const logBar = document.getElementById('log-bar');
const actionOverlay = document.getElementById('action-overlay');

function setLog(msg) {
  logBar.textContent = msg;
}

function saveGame() {
  const payload = {
    day: state.day,
    minutes: state.minutes,
    gold: state.gold,
    reputation: state.reputation,
    orders: state.orders,
    inventory: state.inventory,
    shrimps: state.shrimps.map(s => ({ colorId: s.color.id })),
    tenDayScores: state.tenDayScores,
    waterLevel: state.waterLevel,
    mossLevel: state.mossLevel,
    hasParasite: state.hasParasite,
    cleanedToday: state.cleanedToday,
    adultFoodToday: state.adultFoodToday,
    babyFoodToday: state.babyFoodToday,
    shrimpFedToday: state.shrimpFedToday,
    hasMultiTonic: state.hasMultiTonic,
    hasBabyBox: state.hasBabyBox,
    equippedDecors: state.equippedDecors,
    equippedSubstrate: state.equippedSubstrate,
    unlockedDex: Array.from(state.unlockedDex),
    dexCompletedRewarded: state.dexCompletedRewarded,
    guppies: state.guppies.map(g => ({
      speciesId: g.species.id,
      isBaby: g.isBaby,
      ageDays: g.ageDays
    }))
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return false;
  try {
    const data = JSON.parse(raw);
    state.day = data.day || 1;
    state.minutes = Math.max(DAY_START_MIN, data.minutes || DAY_START_MIN);
    state.gold = data.gold ?? 10;
    state.reputation = data.reputation || 0;
    state.orders = data.orders || [];
    state.inventory = data.inventory || {};
    state.tenDayScores = data.tenDayScores || [];
    state.waterLevel = data.waterLevel || 0;
    state.mossLevel = data.mossLevel || 0;
    state.hasParasite = !!data.hasParasite;
    state.cleanedToday = !!data.cleanedToday;
    state.adultFoodToday = data.adultFoodToday || 0;
    state.babyFoodToday = data.babyFoodToday || 0;
    state.shrimpFedToday = !!data.shrimpFedToday;
    state.hasMultiTonic = !!data.hasMultiTonic;
    state.hasBabyBox = !!data.hasBabyBox;
    state.equippedDecors = data.equippedDecors || [];
    state.equippedSubstrate = data.equippedSubstrate || null;
    state.unlockedDex = new Set(data.unlockedDex || ['red_tail']);
    state.dexCompletedRewarded = !!data.dexCompletedRewarded;
    state.guppies = (data.guppies || []).map(g => {
      const fish = new Guppy(g.speciesId, g.isBaby, canvas.width, canvas.height);
      fish.ageDays = g.ageDays ?? (g.isBaby ? 0 : 2);
      return fish;
    });
    state.shrimps = (data.shrimps || []).slice(0, 5).map(s =>
      new CherryShrimp(canvas.width, canvas.height, s.colorId)
    );
    if (state.orders.length === 0) fillInitialOrders();
    syncParasiteVisuals();
    return state.guppies.length > 0;
  } catch (e) {
    return false;
  }
}

    syncParasiteVisuals();
    return state.guppies.length > 0;
  } catch (e) {
    return false;
  }
}
function syncParasiteVisuals() {
  if (state.hasParasite) {
    if (state.parasites.length === 0) {
      for (let i = 0; i < 8; i++) {
        state.parasites.push({
          x: 20 + Math.random() * (canvas.width - 40),
          y: 20 + Math.random() * (canvas.height - 40),
          phase: Math.random() * Math.PI * 2
        });
      }
    }
  } else {
    state.parasites = [];
  }
}

(function checkSavedData() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (raw) {
    try {
      const data = JSON.parse(raw);
      if (data.guppies && data.guppies.length > 0) {
        const contBtn = document.getElementById('btn-continue');
        contBtn.textContent = `CONTINUE (${data.day}일차)`;
        contBtn.classList.remove('hidden');
      }
    } catch (e) {}
  }
})();

function resizeTankCanvas() {
  const rect = canvas.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    canvas.width = 240;
    canvas.height = Math.round(240 * (rect.height / rect.width));
    ctx.imageSmoothingEnabled = false;
  }
}

window.addEventListener('resize', resizeTankCanvas);

document.getElementById('btn-sound').addEventListener('click', () => {
  const isMuted = sound.toggleMute();
  document.getElementById('btn-sound').textContent = isMuted ? '소리:끔' : '소리:켬';
  if (!isMuted) sound.playPop();
});

canvas.addEventListener('click', e => {
  if (state.isCleaning || state.minutes >= DAY_END_MIN) return;
  const rect = canvas.getBoundingClientRect();
  const tapX = ((e.clientX - rect.left) / rect.width) * canvas.width;
  const tapY = ((e.clientY - rect.top) / rect.height) * canvas.height;

  for (let i = state.bubbles.length - 1; i >= 0; i--) {
    const b = state.bubbles[i];
    if (Math.hypot(b.x - tapX, b.y - tapY) <= 22) {
      state.bubbles.splice(i, 1);
      state.gold += 1;
      sound.playPop();
      setLog('큰 공기방울을 터뜨렸습니다! (+1G)');
      saveGame();
      updateUI();
      return;
    }
  }

  for (let i = state.guppies.length - 1; i >= 0; i--) {
    const g = state.guppies[i];
    if (Math.hypot(g.x - tapX, g.y - tapY) <= 32) {
      if (typeof g.playWith === 'function') {
        g.playWith();
      }
      const now = Date.now();
      if (now - state.lastPlayTime >= 800 && Math.random() < 0.4) {
        state.lastPlayTime = now;
        state.gold += 1;
        sound.playCoin();
        setLog(`${g.species.name}와 놀아주어 +1G 획득!`);
        saveGame();
        updateUI();
      } else {
        sound.playPop();
        setLog(`${g.species.name}가 반가워합니다!`);
      }
      break;
    }
  }
});

document.getElementById('btn-continue').addEventListener('click', () => {
  sound.playChime();
  startScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  resizeTankCanvas();
  if (loadGame()) {
    lastTick = performance.now();
    if (state.minutes >= DAY_END_MIN) {
      updateUI();
      triggerNightPhase();
    } else {
      setLog(`${state.day}일차 어항을 불러왔습니다.`);
      updateUI();
    }
    requestAnimationFrame(gameLoop);
  }
});
document.getElementById('btn-start').addEventListener('click', () => {
  sound.playChime();
  localStorage.removeItem(SAVE_KEY);
  startScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  resizeTankCanvas();

  state.guppies = [
    new Guppy('red_tail', false, canvas.width, canvas.height),
    new Guppy('red_tail', false, canvas.width, canvas.height)
  ];
  state.shrimps = [];
  state.inventory = {};
  state.tenDayScores = [];
  state.orders = [];
  fillInitialOrders();
  lastTick = performance.now();
  saveGame();
  updateUI();
  requestAnimationFrame(gameLoop);
});

document.getElementById('btn-restart').addEventListener('click', () => {
  localStorage.removeItem(SAVE_KEY);
  location.reload();
});

document.getElementById('btn-pause').addEventListener('click', () => {
  sound.playPop();
  state.speed = state.speed === 0 ? 1 : 0;
  document.getElementById('btn-pause').textContent = state.speed === 0 ? '재생' : '정지';
});

document.getElementById('btn-speed').addEventListener('click', () => {
  sound.playPop();
  if (state.speed === 0) state.speed = 1;
  else if (state.speed === 1) state.speed = 3;
  else state.speed = 1;

  document.getElementById('btn-pause').textContent = '정지';
  document.getElementById('btn-speed').textContent = `${state.speed}배속`;
});

const skipBtn = document.getElementById('btn-skip-day');
if (skipBtn) {
  skipBtn.addEventListener('click', () => {
    if (state.isCleaning) {
      setLog('청소 중에는 낮을 건너뛸 수 없습니다!');
      return;
    }
    if (state.minutes >= DAY_END_MIN) return;
    sound.playPop();
    state.minutes = DAY_END_MIN;
    triggerNightPhase();
  });
}

document.getElementById('btn-feed-shrimp').addEventListener('click', () => {
  if (state.isCleaning || state.minutes >= DAY_END_MIN) return;
  if (state.shrimps.length === 0 || state.shrimpFedToday) return;
  if (state.gold < 2) {
    setLog('골드가 부족합니다. (새우 밥 = 2G)');
    return;
  }
  sound.playFeed();
  state.gold -= 2;
  state.shrimpFedToday = true;
  state.shrimpPellet = {
    x: 40 + Math.random() * (canvas.width - 80),
    y: 16,
    landed: false,
    eatTimer: 20,
    eaten: false
  };
  setLog('새우 밥 한 덩이를 뿌렸습니다! 체리새우들이 모여듭니다.');
  updateUI();
});

document.getElementById('btn-feed-adult').addEventListener('click', () => {
  if (state.isCleaning || state.minutes >= DAY_END_MIN) return;
  const adults = state.guppies.filter(g => !g.isBaby).length;
  if (adults === 0) return;
  if (state.gold < 1) {
    setLog('골드가 부족합니다. (성체 밥 = 1G)');
    return;
  }
  sound.playFeed();
  state.gold -= 1;
  state.adultFoodToday += 1;
  for (let i = 0; i < 6; i++) {
    state.foods.push({
      x: 20 + Math.random() * (canvas.width - 40),
      y: 12 + Math.random() * 14,
      eaten: false,
      targetType: 'adult'
    });
  }
  setLog(`성체 밥 급여 완료 (오늘 ${state.adultFoodToday}숟갈)`);
  updateUI();
});

document.getElementById('btn-feed-baby').addEventListener('click', () => {
  if (state.isCleaning || state.minutes >= DAY_END_MIN) return;
  const babies = state.guppies.filter(g => g.isBaby).length;
  if (babies === 0) return;
  if (state.gold < 1) {
    setLog('골드가 부족합니다. (새끼 밥 = 1G)');
    return;
  }
  sound.playFeed();
  state.gold -= 1;
  state.babyFoodToday += 1;
  for (let i = 0; i < 6; i++) {
    const fx = state.hasBabyBox
      ? canvas.width - BABY_BOX_RECT.w + 4 + Math.random() * (BABY_BOX_RECT.w - 18)
      : 20 + Math.random() * (canvas.width - 40);
    state.foods.push({
      x: fx,
      y: 10 + Math.random() * 10,
      eaten: false,
      targetType: 'baby'
    });
  }
  setLog(`새끼 밥 급여 완료 (오늘 ${state.babyFoodToday}숟갈)`);
  updateUI();
});
function startCleaning(durationMin, cost, label, callback) {
  if (state.cleanedToday || state.isCleaning || state.minutes >= DAY_END_MIN) return;
  if (state.gold < cost) {
    setLog(`골드가 부족합니다! (${label}: ${cost}G 필요)`);
    return;
  }
  sound.playPop();
  state.gold -= cost;
  state.isCleaning = true;
  state.cleanTimer = durationMin;
  state.cleanLabel = label;
  actionOverlay.textContent = `${label} 중 (${durationMin}분)`;
  actionOverlay.classList.remove('hidden');
  setLog(`${label} 시작 (-${cost}G 차감)`);
  state.onCleanFinish = () => {
    state.cleanedToday = true;
    callback();
    updateUI();
  };
  updateUI();
}

document.getElementById('btn-water').addEventListener('click', () => {
  startCleaning(30, 5, '물 갈기', () => {
    sound.playChime();
    state.waterLevel = Math.max(0, state.waterLevel - 1);
    setLog('물 갈기 완료: 수질이 한 단계 좋아졌습니다.');
    saveGame();
  });
});

document.getElementById('btn-wall').addEventListener('click', () => {
  startCleaning(15, 3, '벽 닦기', () => {
    sound.playChime();
    state.mossLevel = 0;
    setLog('벽 닦기 완료: 이끼가 제거되었습니다.');
    saveGame();
  });
});

let lastTick = performance.now();
function gameLoop(now) {
  const dt = Math.min((now - lastTick) / 1000, 0.1);
  lastTick = now;

  if (state.speed > 0 && state.minutes < DAY_END_MIN) {
    const prevMin = Math.floor(state.minutes);
    state.minutes += dt * state.speed;
    const currMin = Math.floor(state.minutes);

    if (!state.isCleaning) {
      if (state.bubbles.length < 3 && Math.random() < 0.012 * state.speed) {
        state.bubbles.push({
          x: 20 + Math.random() * (canvas.width - 40),
          y: canvas.height - 18,
          wobble: Math.random() * 10
        });
      }
    }

    if (currMin > prevMin) {
      const diff = currMin - prevMin;
      if (state.isCleaning) {
        state.cleanTimer = Math.max(0, state.cleanTimer - diff);
        actionOverlay.textContent = `${state.cleanLabel} 중 (${state.cleanTimer}분)`;
        if (state.cleanTimer <= 0) {
          state.isCleaning = false;
          actionOverlay.classList.add('hidden');
          if (state.onCleanFinish) {
            state.onCleanFinish();
            state.onCleanFinish = null;
          }
        }
      }

      if (state.shrimpPellet && !state.shrimpPellet.eaten && state.shrimpPellet.landed) {
        const nibblingCount = state.shrimps.filter(s => s.isNibbling).length;
        if (nibblingCount > 0) {
          state.shrimpPellet.eatTimer -= diff;
          if (state.shrimpPellet.eatTimer <= 0) {
            state.shrimpPellet.eaten = true;
            state.shrimpPellet = null;
          }
        }
      }
      updateUI();
    }

    if (state.minutes >= DAY_END_MIN) {
      state.minutes = DAY_END_MIN;
      triggerNightPhase();
    }
  }

  renderTank();
  requestAnimationFrame(gameLoop);
}

function renderTank() {
  if (state.waterLevel === 0) ctx.fillStyle = '#48cae4';
  else if (state.waterLevel === 1) ctx.fillStyle = '#64dfdf';
  else ctx.fillStyle = '#8d99ae';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const subItem = SHOP_ITEMS.find(i => i.id === state.equippedSubstrate);
  ctx.fillStyle = subItem ? subItem.color : '#e9c46a';
  ctx.fillRect(0, canvas.height - 14, canvas.width, 14);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
  for (let gx = 4; gx < canvas.width; gx += 12) {
    ctx.fillRect(gx, canvas.height - 11, 3, 2);
    ctx.fillRect(gx + 5, canvas.height - 6, 4, 2);
  }

  state.equippedDecors.forEach((decorId, idx) => {
    const baseX = idx === 0 ? 32 : canvas.width - 66;
    const baseY = canvas.height - 14;
    drawDecorSprite(ctx, decorId, baseX, baseY);
  });

  if (state.hasBabyBox) {
    const bx = canvas.width - BABY_BOX_RECT.w - 6;
    const by = 6;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, BABY_BOX_RECT.w, BABY_BOX_RECT.h);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.fillRect(bx, by, BABY_BOX_RECT.w, BABY_BOX_RECT.h);
  }

  if (state.shrimpPellet && !state.shrimpPellet.eaten) {
    const p = state.shrimpPellet;
    const floorY = canvas.height - 18;
    if (!p.landed) {
      if (state.speed > 0) p.y += 0.45 * state.speed;
      if (p.y >= floorY) {
        p.y = floorY;
        p.landed = true;
      }
    } else {
      p.y = floorY;
    }
    const px = Math.round(p.x);
    const py = Math.round(p.y);
    ctx.fillStyle = '#582f0e';
    ctx.fillRect(px - 5, py, 10, 4);
    ctx.fillStyle = '#936639';
    ctx.fillRect(px - 4, py, 8, 2);
  }

  state.shrimps.forEach(s => {
    s.update(canvas.width, canvas.height, state.speed, state.shrimpPellet);
    s.draw(ctx);
  });

  state.guppies.forEach(g => {
    g.update(
      canvas.width,
      canvas.height,
      state.speed,
      state.foods,
      state.hasBabyBox
    );
    g.draw(ctx);
  });
  if (state.hasParasite) {
    syncParasiteVisuals();
    ctx.fillStyle = '#ff4d6d';
    state.parasites.forEach(p => {
      if (state.speed > 0) p.phase += 0.15 * state.speed;
      const px = Math.round(p.x + Math.sin(p.phase) * 3);
      const py = Math.round(p.y + Math.cos(p.phase * 1.3) * 2);
      ctx.fillRect(px, py, 2, 2);
      ctx.fillRect(px + 2, py + 1, 2, 1);
    });
  }

  state.bubbles = state.bubbles.filter(b => b.y > 10);
  state.bubbles.forEach(b => {
    if (state.speed > 0) {
      b.y -= 0.35 * state.speed;
      b.wobble += 0.1 * state.speed;
      b.x += Math.sin(b.wobble) * 0.25;
    }
    const bx = Math.round(b.x);
    const by = Math.round(b.y);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx - 5, by - 5, 10, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx - 3, by - 3, 2, 2);
  });

  state.foods = state.foods.filter(f => !f.eaten && f.y < canvas.height - 14);
  state.foods.forEach(f => {
    if (state.speed > 0) {
      const fallSpeed = f.targetType === 'baby' ? 0.14 : 0.25;
      f.y += fallSpeed * state.speed;
    }
    if (f.targetType === 'baby') {
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(Math.round(f.x), Math.round(f.y), 2, 2);
    } else {
      ctx.fillStyle = '#7f4f24';
      ctx.fillRect(Math.round(f.x), Math.round(f.y), 3, 3);
    }
  });

  if (state.mossLevel > 0) {
    ctx.fillStyle = `rgba(45, 106, 79, ${state.mossLevel * 0.25})`;
    const b = state.mossLevel * 4;
    ctx.fillRect(0, 0, canvas.width, b);
    ctx.fillRect(0, 0, b, canvas.height);
    ctx.fillRect(canvas.width - b, 0, b, canvas.height);
  }
}

// 심플하고 높이가 높은 장식품 9종
function drawDecorSprite(ctx, id, x, y) {
  ctx.save();
  if (id === 'fake_plant1') {
    ctx.fillStyle = '#40916c';
    ctx.fillRect(x + 6, y - 54, 4, 54);
    ctx.fillRect(x, y - 46, 6, 4);
    ctx.fillRect(x + 10, y - 38, 6, 4);
    ctx.fillRect(x, y - 28, 6, 4);
    ctx.fillRect(x + 10, y - 20, 6, 4);
  } else if (id === 'fake_plant2') {
    ctx.fillStyle = '#2d6a4f';
    ctx.fillRect(x + 2, y - 56, 4, 56);
    ctx.fillRect(x + 12, y - 48, 4, 48);
    ctx.fillStyle = '#52b788';
    ctx.fillRect(x - 2, y - 44, 12, 4);
    ctx.fillRect(x + 8, y - 34, 12, 4);
    ctx.fillRect(x - 2, y - 22, 12, 4);
  } else if (id === 'real_plant1') {
    ctx.fillStyle = '#1b4332';
    ctx.fillRect(x + 7, y - 58, 3, 58);
    ctx.fillStyle = '#40916c';
    ctx.fillRect(x + 1, y - 56, 6, 10);
    ctx.fillRect(x + 10, y - 48, 6, 10);
    ctx.fillRect(x + 1, y - 36, 6, 10);
    ctx.fillRect(x + 10, y - 26, 6, 10);
  } else if (id === 'real_plant2') {
    ctx.fillStyle = '#9b2226';
    ctx.fillRect(x + 7, y - 58, 3, 58);
    ctx.fillStyle = '#e63946';
    ctx.fillRect(x + 1, y - 54, 6, 6);
    ctx.fillRect(x + 10, y - 46, 6, 6);
    ctx.fillRect(x + 1, y - 36, 6, 6);
    ctx.fillRect(x + 10, y - 28, 6, 6);
    ctx.fillRect(x + 1, y - 18, 6, 6);
  } else if (id === 'fake_coral') {
    ctx.fillStyle = '#ff4d6d';
    ctx.fillRect(x + 6, y - 52, 6, 52);
    ctx.fillRect(x, y - 42, 6, 6);
    ctx.fillRect(x, y - 48, 4, 6);
    ctx.fillRect(x + 12, y - 34, 6, 6);
    ctx.fillRect(x + 14, y - 42, 4, 8);
  } else if (id === 'sunken_ship') {
    ctx.fillStyle = '#7f4f24';
    ctx.fillRect(x - 4, y - 16, 30, 16);
    ctx.fillStyle = '#ddb892';
    ctx.fillRect(x + 9, y - 56, 3, 40);
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(x + 12, y - 52, 14, 18);
    ctx.fillStyle = '#e63946';
    ctx.fillRect(x + 12, y - 56, 8, 4);
  } else if (id === 'shell') {
    ctx.fillStyle = '#ff8fa3';
    ctx.fillRect(x, y - 42, 20, 42);
    ctx.fillStyle = '#ffccd5';
    ctx.fillRect(x + 3, y - 36, 14, 30);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 8, y - 22, 4, 4);
  } else if (id === 'starfish') {
    ctx.fillStyle = '#f77f00';
    ctx.fillRect(x + 7, y - 50, 6, 50);
    ctx.fillRect(x, y - 34, 20, 6);
    ctx.fillStyle = '#fcbf49';
    ctx.fillRect(x + 9, y - 32, 2, 2);
  } else {
    ctx.fillStyle = '#6c757d';
    ctx.fillRect(x + 2, y - 54, 16, 54);
    ctx.fillStyle = '#adb5bd';
    ctx.fillRect(x + 5, y - 50, 4, 44);
  }
  ctx.restore();
}
function triggerNightPhase() {
  state.bubbles = [];
  state.shrimpPellet = null;

  if (state.isCleaning) {
    state.isCleaning = false;
    state.cleanTimer = 0;
    actionOverlay.classList.add('hidden');
    if (state.onCleanFinish) {
      state.onCleanFinish();
      state.onCleanFinish = null;
    }
  }

  const adults = state.guppies.filter(g => !g.isBaby).length;
  const babies = state.guppies.filter(g => g.isBaby).length;
  const totalCount = state.guppies.length;
  const perFish = state.mossLevel === 1 ? 2 : 3;
  const recAdult = adults * perFish;
  const recBaby = babies * 2;

  let score = 100;
  let envDeadCount = 0;
  let eatenCount = 0;
  let shrimpDeadCount = 0;
  let shrimpCleanedMoss = false;

  if (state.adultFoodToday < recAdult) {
    score -= (recAdult - state.adultFoodToday) * 10;
    if (adults > 0 && state.adultFoodToday === 0) envDeadCount += 1;
  } else if (state.adultFoodToday > recAdult + adults) {
    state.waterLevel = Math.min(2, state.waterLevel + 1);
    score -= 10;
  }

  if (babies > 0 && state.babyFoodToday < recBaby) {
    score -= (recBaby - state.babyFoodToday) * 8;
    if (state.babyFoodToday === 0) envDeadCount += 1;
  }

  if (state.shrimps.length > 0) {
    if (!state.shrimpFedToday) {
      state.shrimps.pop();
      shrimpDeadCount = 1;
      score -= 10;
    } else if (state.mossLevel >= 2) {
      const cleanChance = Math.min(0.85, state.shrimps.length * 0.25);
      if (Math.random() < cleanChance) {
        state.mossLevel = Math.max(0, state.mossLevel - 1);
        shrimpCleanedMoss = true;
      }
    }
  }

  state.equippedDecors.forEach(id => {
    const item = SHOP_ITEMS.find(i => i.id === id);
    if (item) score += item.score;
  });

  if (state.equippedSubstrate) {
    const sub = SHOP_ITEMS.find(i => i.id === state.equippedSubstrate);
    if (sub) score += sub.score;
  }

  if (state.mossLevel === 2) score -= 5;
  if (state.mossLevel === 3) score -= 10;
  if (state.waterLevel === 1) score -= 5;
  if (state.waterLevel === 2) {
    score -= 15;
    if (Math.random() < 0.5) envDeadCount += 1;
  }
  if (totalCount > 30) score -= 10;
  if (state.hasParasite) {
    score -= 15;
    envDeadCount += Math.floor(Math.random() * 5) + 1;
  }

  if (!state.hasBabyBox) {
    state.guppies = state.guppies.filter(g => {
      if (!g.isBaby) return true;
      const eatChance = state.mossLevel === 3 ? 0.65 : 0.4;
      if (Math.random() < eatChance) {
        eatenCount += 1;
        return false;
      }
      return true;
    });
  }

  score = Math.min(100, Math.max(0, score));
  envDeadCount = Math.min(state.guppies.length, envDeadCount);

  for (let i = 0; i < envDeadCount; i++) {
    state.guppies.pop();
  }

  state.tenDayScores.push(score);
  let tenDayBonusMsg = '';
  if (state.day % 10 === 0 && state.tenDayScores.length > 0) {
    const avg = Math.round(
      state.tenDayScores.reduce((a, b) => a + b, 0) / state.tenDayScores.length
    );
    state.tenDayScores = [];
    if (avg >= 80) {
      const prize = avg >= 95 ? 300 : 150;
      state.gold += prize;
      tenDayBonusMsg = `<p style="color:#ffd166;">★ 10일 평균 ${avg}점! 우수 수족관 상금 +${prize}G 획득!</p>`;
    } else {
      tenDayBonusMsg = `<p>- 10일 평균 ${avg}점 (80점 이상 시 상금 지급)</p>`;
    }
  }

  const totalDead = eatenCount + envDeadCount;
  saveGame();

  const reportEl = document.getElementById('night-report');
  let extraLines = '';
  if (shrimpCleanedMoss) extraLines += `<p>- 체리새우가 이끼를 청소했습니다! (이끼 1단계 감소)</p>`;
  if (shrimpDeadCount > 0) extraLines += `<p>- 새우 밥 미급여로 체리새우 1마리가 죽었습니다.</p>`;

  reportEl.innerHTML = `
    <p>- 성체 밥: ${state.adultFoodToday}/${recAdult}숟갈 | 새끼 밥: ${state.babyFoodToday}/${recBaby}숟갈</p>
    <p>- 종합 점수: <strong>${score}점</strong></p>
    <p>- 생존 구피: <strong>${state.guppies.length}마리</strong> / 사망: <strong>${totalDead}마리</strong></p>
    ${extraLines}
    ${tenDayBonusMsg}
  `;
  document.getElementById('night-modal').classList.remove('hidden');
}

document.getElementById('btn-next-day').addEventListener('click', () => {
  document.getElementById('night-modal').classList.add('hidden');

  if (state.guppies.length === 0) {
    localStorage.removeItem(SAVE_KEY);
    document.getElementById('gameover-modal').classList.remove('hidden');
    return;
  }

  state.day += 1;
  state.minutes = DAY_START_MIN;
  state.adultFoodToday = 0;
  state.babyFoodToday = 0;
  state.shrimpFedToday = false;
  state.cleanedToday = false;

  state.orders.forEach(o => { o.daysLeft -= 1; });
  const expiredCount = state.orders.filter(o => o.daysLeft <= 0).length;
  state.orders = state.orders.filter(o => o.daysLeft > 0);
  while (state.orders.length < 3) {
    state.orders.push(generateNewOrder());
  }

  state.guppies.forEach(g => {
    g.ageDays += 1;
    if (g.isBaby && g.ageDays >= 2) {
      g.isBaby = false;
    }
  });

  const adults = state.guppies.filter(g => !g.isBaby);
  let birthMsg = '';
  if (adults.length >= 2 && state.guppies.length <= 30) {
    const birthProb = Math.max(0.25, 0.85 - state.guppies.length * 0.02);

    if (Math.random() < birthProb) {
      let babyCount = 1;
      if (state.hasMultiTonic) {
        babyCount = Math.random() < 0.8 ? (Math.random() < 0.4 ? 3 : 2) : 1;
      } else if (Math.random() < 0.15) {
        babyCount = 2;
      }

      let newSpeciesUnlocked = false;
      let lastSpeciesName = '';

      for (let b = 0; b < babyCount; b++) {
        if (state.guppies.length >= 35) break;
        const newSpecies = pickOffspringSpecies(adults);
        const baby = new Guppy(newSpecies.id, true, canvas.width, canvas.height);
        state.guppies.push(baby);
        lastSpeciesName = newSpecies.name;

        if (!state.unlockedDex.has(newSpecies.id)) {
          newSpeciesUnlocked = true;
          state.unlockedDex.add(newSpecies.id);
          const bonus = newSpecies.rarity === 'rare' ? 150 : 40;
          state.gold += bonus;
        }
      }

      if (newSpeciesUnlocked) {
        sound.playChime();
        birthMsg = ` 신종 포함 새끼 ${babyCount}마리 탄생!`;
        if (state.unlockedDex.size === 14 && !state.dexCompletedRewarded) {
          state.dexCompletedRewarded = true;
          state.gold += 1000;
          alert('축하합니다! 14종 구피 도감을 모두 완성했습니다! (+1000G)');
        }
      } else {
        sound.playPop();
        birthMsg = babyCount > 1
          ? ` 다산 성공! 새끼 ${babyCount}마리 탄생!`
          : ` 새끼 [${lastSpeciesName}]가 태어났습니다!`;
      }
    }
  }

  state.hasMultiTonic = false;

  if (Math.random() < 0.45) state.mossLevel = Math.min(3, state.mossLevel + 1);
  if (Math.random() < 0.35) state.waterLevel = Math.min(2, state.waterLevel + 1);
  if (!state.hasParasite && state.waterLevel === 2 && Math.random() < 0.3) {
    state.hasParasite = true;
    syncParasiteVisuals();
  }

  const orderMsg = expiredCount > 0 ? ` (만료 주문 ${expiredCount}건 교체)` : '';
  saveGame();
  setLog(`${state.day}일차 아침!${birthMsg}${orderMsg}`);
  updateUI();
});

function pickOffspringSpecies(adults) {
  if (Math.random() < 0.2) {
    const rarePool = GUPPY_SPECIES.filter(s => s.rarity === 'rare');
    return rarePool[Math.floor(Math.random() * rarePool.length)];
  }

  if (adults && adults.length > 0 && Math.random() < 0.65) {
    const parent = adults[Math.floor(Math.random() * adults.length)];
    return parent.species;
  }

  const normalPool = GUPPY_SPECIES.filter(s => s.rarity === 'normal');
  return normalPool[Math.floor(Math.random() * normalPool.length)];
}
