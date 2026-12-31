document.getElementById('btn-dex').addEventListener('click', () => {
  sound.playPop();
  state.prevSpeedBeforeModal = state.speed;
  state.speed = 0;
  renderDexModal();
  document.getElementById('dex-modal').classList.remove('hidden');
});

document.getElementById('btn-close-dex').addEventListener('click', () => {
  sound.playPop();
  document.getElementById('dex-modal').classList.add('hidden');
  state.speed = state.prevSpeedBeforeModal ?? 1;
  document.getElementById('btn-pause').textContent = state.speed === 0 ? '재생' : '정지';
  updateUI();
});

function renderDexModal() {
  const prog = document.getElementById('dex-progress');
  prog.textContent = `${state.unlockedDex.size}/14`;
  const grid = document.getElementById('dex-grid');
  grid.innerHTML = '';

  GUPPY_SPECIES.forEach(sp => {
    const unlocked = state.unlockedDex.has(sp.id);
    const card = document.createElement('div');
    const rareClass = sp.rarity === 'rare' ? 'rare' : '';
    card.className = `dex-card ${rareClass}`;

    const miniCanvas = document.createElement('canvas');
    miniCanvas.width = 64;
    miniCanvas.height = 36;
    miniCanvas.style.imageRendering = 'pixelated';
    const mCtx = miniCanvas.getContext('2d');
    mCtx.imageSmoothingEnabled = false;
    drawGuppySprite(mCtx, sp, 34, 18, 1, 1.3, 0, false, !unlocked);

    const tag = document.createElement('span');
    tag.className = 'rarity-tag';
    tag.textContent = sp.rarity === 'rare' ? '희귀' : '일반';

    const name = document.createElement('div');
    name.textContent = unlocked ? sp.name : '???';

    card.appendChild(tag);
    card.appendChild(miniCanvas);
    card.appendChild(name);
    grid.appendChild(card);
  });
}

document.getElementById('btn-inv').addEventListener('click', () => {
  sound.playPop();
  state.prevSpeedBeforeModal = state.speed;
  state.speed = 0;
  renderInventoryModal();
  document.getElementById('inv-modal').classList.remove('hidden');
});

document.getElementById('btn-close-inv').addEventListener('click', () => {
  sound.playPop();
  document.getElementById('inv-modal').classList.add('hidden');
  state.speed = state.prevSpeedBeforeModal ?? 1;
  document.getElementById('btn-pause').textContent = state.speed === 0 ? '재생' : '정지';
  updateUI();
});

function renderInventoryModal() {
  const list = document.getElementById('inv-list');
  list.innerHTML = '';

  const categories = [
    { key: 'supply', title: '소모품 (터치하여 즉시 사용)' },
    { key: 'decor', title: `보유 장식품 (배치 ${state.equippedDecors.length}/2개)` },
    { key: 'substrate', title: `보유 바닥재 (배치 ${state.equippedSubstrate ? 1 : 0}/1개)` }
  ];

  let hasAny = false;

  categories.forEach(cat => {
    const ownedItems = SHOP_ITEMS.filter(item => {
      if (item.category !== cat.key) return false;
      const count = state.inventory[item.id] || 0;
      const isEquipped =
        state.equippedDecors.includes(item.id) ||
        state.equippedSubstrate === item.id;
      return count > 0 || isEquipped;
    });

    if (ownedItems.length === 0) return;
    hasAny = true;

    const header = document.createElement('div');
    header.className = 'shop-cat';
    header.textContent = cat.title;
    list.appendChild(header);
    ownedItems.forEach(item => {
      const row = document.createElement('div');
      row.className = 'shop-item';
      const count = state.inventory[item.id] || 0;

      if (cat.key === 'supply') {
        const descHtml = item.desc ? `<br><small>${item.desc}</small>` : '';
        row.innerHTML = `<div><strong>${item.name}</strong> (${count}개)${descHtml}</div>`;

        const btn = document.createElement('button');
        btn.className = 'pixel-btn primary';
        btn.style.width = 'auto';

        const disabled =
          (item.id === 'shrimp_food' && (state.shrimps.length === 0 || state.shrimpFedToday || state.minutes >= DAY_END_MIN)) ||
          (item.id === 'multi_birth_tonic' && state.hasMultiTonic) ||
          (item.id === 'anti_parasite' && !state.hasParasite) ||
          (item.id === 'anti_moss' && state.mossLevel === 0);

        btn.textContent = disabled ? '사용불가' : '사용하기';
        btn.disabled = disabled;
        btn.onclick = () => useInventoryItem(item);
        row.appendChild(btn);
      } else if (cat.key === 'decor') {
        const isEquipped = state.equippedDecors.includes(item.id);
        row.innerHTML = `<div><strong>${item.name}</strong> <small>(점수 +${item.score})</small></div>`;

        const btn = document.createElement('button');
        btn.className = isEquipped ? 'pixel-btn' : 'pixel-btn dex';
        btn.textContent = isEquipped ? '배치해제' : '배치하기';
        btn.onclick = () => toggleDecorEquip(item);
        row.appendChild(btn);
      } else if (cat.key === 'substrate') {
        const isEquipped = state.equippedSubstrate === item.id;
        row.innerHTML = `<div><strong>${item.name}</strong> <small>(점수 +${item.score})</small></div>`;

        const btn = document.createElement('button');
        btn.className = isEquipped ? 'pixel-btn' : 'pixel-btn dex';
        btn.textContent = isEquipped ? '해제하기' : '깔기';
        btn.onclick = () => toggleSubstrateEquip(item);
        row.appendChild(btn);
      }

      list.appendChild(row);
    });
  });

  if (!hasAny) {
    list.innerHTML = '<div class="shop-item">가방이 비어 있습니다. 상점에서 아이템을 구매해 보세요!</div>';
  }
}

function useInventoryItem(item) {
  if ((state.inventory[item.id] || 0) <= 0) return;

  if (item.id === 'shrimp_food') {
    if (state.shrimps.length === 0 || state.shrimpFedToday || state.minutes >= DAY_END_MIN) return;
    sound.playFeed();
    state.inventory[item.id] -= 1;
    state.shrimpFedToday = true;
    for (let i = 0; i < 4; i++) {
      state.foods.push({
        x: 20 + Math.random() * (canvas.width - 40),
        y: 12 + Math.random() * 10,
        eaten: false,
        targetType: 'shrimp'
      });
    }
    setLog('새우 밥을 뿌렸습니다! (오늘 체리새우 급여 완료)');
  } else if (item.id === 'multi_birth_tonic') {
    if (state.hasMultiTonic) return;
    sound.playChime();
    state.inventory[item.id] -= 1;
    state.hasMultiTonic = true;
    setLog('다산 영양제를 사용했습니다! 내일 다산 확률이 상승합니다.');
  } else if (item.id === 'anti_parasite') {
    if (!state.hasParasite) return;
    sound.playChime();
    state.inventory[item.id] -= 1;
    state.hasParasite = false;
    syncParasiteVisuals();
    setLog('기생충 제거제를 사용했습니다! 기생충이 사라졌습니다.');
  } else if (item.id === 'anti_moss') {
    if (state.mossLevel === 0) return;
    sound.playChime();
    state.inventory[item.id] -= 1;
    state.mossLevel = 0;
    setLog('이끼 제거제를 사용했습니다! 이끼가 사라졌습니다.');
  }

  saveGame();
  updateUI();
  renderInventoryModal();
}

function toggleDecorEquip(item) {
  sound.playPop();
  const idx = state.equippedDecors.indexOf(item.id);
  if (idx !== -1) {
    state.equippedDecors.splice(idx, 1);
    setLog(`${item.name}을(를) 가방에 넣었습니다.`);
  } else {
    if (state.equippedDecors.length >= 2) {
      state.equippedDecors.shift();
    }
    state.equippedDecors.push(item.id);
    setLog(`${item.name}을(를) 어항에 배치했습니다.`);
  }
  saveGame();
  updateUI();
  renderInventoryModal();
}

function toggleSubstrateEquip(item) {
  sound.playPop();
  if (state.equippedSubstrate === item.id) {
    state.equippedSubstrate = null;
    setLog(`${item.name}을(를) 걷어냈습니다.`);
  } else {
    state.equippedSubstrate = item.id;
    setLog(`${item.name}을(를) 바닥에 깔았습니다.`);
  }
  saveGame();
  updateUI();
  renderInventoryModal();
}
document.getElementById('btn-shop').addEventListener('click', () => {
  sound.playPop();
  state.prevSpeedBeforeModal = state.speed;
  state.speed = 0;
  renderShopModal();
  document.getElementById('shop-modal').classList.remove('hidden');
});

document.getElementById('btn-close-shop').addEventListener('click', () => {
  sound.playPop();
  document.getElementById('shop-modal').classList.add('hidden');
  state.speed = state.prevSpeedBeforeModal ?? 1;
  document.getElementById('btn-pause').textContent = state.speed === 0 ? '재생' : '정지';
  updateUI();
});

function renderShopModal() {
  document.getElementById('shop-gold').textContent = `${state.gold}G`;
  const list = document.getElementById('shop-list');
  list.innerHTML = '';

  const sellHeader = document.createElement('div');
  sellHeader.className = 'shop-cat';
  sellHeader.textContent = `구피 일반 분양하기 (현재 ${state.guppies.length}마리 / 최소 1마리 유지)`;
  list.appendChild(sellHeader);

  const adults = state.guppies.filter(g => !g.isBaby);
  const grouped = {};
  adults.forEach(g => {
    grouped[g.species.id] = (grouped[g.species.id] || 0) + 1;
  });

  Object.keys(grouped).forEach(spId => {
    const sp = GUPPY_SPECIES.find(s => s.id === spId);
    const count = grouped[spId];
    const sellPrice = sp.rarity === 'rare' ? 50 : 15;

    const row = document.createElement('div');
    row.className = 'shop-item';
    row.innerHTML = `<div><strong>${sp.name}</strong> (${count}마리)</div>`;

    const btn = document.createElement('button');
    btn.className = 'pixel-btn dex';
    btn.textContent = `+${sellPrice}G 분양`;
    btn.disabled = state.guppies.length <= 1;
    btn.onclick = () => sellGuppy(spId, sellPrice, sp.name);

    row.appendChild(btn);
    list.appendChild(row);
  });

  const categories = [
    { key: 'creature', title: `생물 (체리새우 ${state.shrimps.length}/5마리)` },
    { key: 'facility', title: '어항 시설 (영구)' },
    { key: 'supply', title: '소모품 (구매 시 가방 보관)' },
    { key: 'decor', title: '장식품 (구매 시 가방 보관)' },
    { key: 'substrate', title: '바닥재 (구매 시 가방 보관)' }
  ];

  categories.forEach(cat => {
    const header = document.createElement('div');
    header.className = 'shop-cat';
    header.textContent = cat.title;
    list.appendChild(header);

    SHOP_ITEMS.filter(i => i.category === cat.key).forEach(item => {
      const row = document.createElement('div');
      row.className = 'shop-item';

      const ownedCount = state.inventory[item.id] || 0;
      const isOwnedPermanent =
        (item.id === 'baby_box' && state.hasBabyBox) ||
        ((item.category === 'decor' || item.category === 'substrate') && ownedCount > 0);
      const isMaxShrimp = item.id === 'cherry_shrimp' && state.shrimps.length >= 5;

      let btnLabel = `${item.price}G 구매`;
      let disabled = state.gold < item.price;

      if (isMaxShrimp) {
        btnLabel = '최대보유';
        disabled = true;
      } else if (isOwnedPermanent) {
        btnLabel = '보유중';
        disabled = true;
      }

      const countTag = item.category === 'supply' && ownedCount > 0 ? ` [보유:${ownedCount}]` : '';
      const scoreTag = item.score ? ` (점수 +${item.score})` : '';
      const descHtml = item.desc ? `<br><small>${item.desc}</small>` : '';
      row.innerHTML = `<div><strong>${item.name}</strong>${scoreTag}${countTag}${descHtml}</div>`;

      const btn = document.createElement('button');
      btn.className = 'pixel-btn shop';
      btn.textContent = btnLabel;
      btn.disabled = disabled;
      btn.onclick = () => buyItem(item);

      row.appendChild(btn);
      list.appendChild(row);
    });
  });
}

function sellGuppy(speciesId, price, name) {
  if (state.guppies.length <= 1) return;
  const idx = state.guppies.findIndex(g => !g.isBaby && g.species.id === speciesId);
  if (idx !== -1) {
    sound.playCoin();
    state.guppies.splice(idx, 1);
    state.gold += price;
    setLog(`${name} 1마리를 분양했습니다. (+${price}G)`);
    saveGame();
    updateUI();
    renderShopModal();
  }
}

function buyItem(item) {
  if (state.gold < item.price) return;

  if (item.id === 'cherry_shrimp') {
    if (state.shrimps.length >= 5) return;
    sound.playCoin();
    state.gold -= item.price;
    state.shrimps.push(new CherryShrimp(canvas.width, canvas.height));
    setLog(`체리새우 입양 완료! (현재 ${state.shrimps.length}/5마리)`);
  } else if (item.id === 'baby_box') {
    if (state.hasBabyBox) return;
    sound.playCoin();
    state.gold -= item.price;
    state.hasBabyBox = true;
    setLog('새끼장을 설치했습니다! 새끼 보호 및 성체 진입이 차단됩니다.');
  } else {
    if ((item.category === 'decor' || item.category === 'substrate') && (state.inventory[item.id] || 0) > 0) {
      return;
    }
    sound.playCoin();
    state.gold -= item.price;
    state.inventory[item.id] = (state.inventory[item.id] || 0) + 1;
    setLog(`${item.name} 구매 완료! [가방]에서 확인하세요.`);
  }

  saveGame();
  updateUI();
  renderShopModal();
}

function updateUI() {
  const h = Math.floor(state.minutes / 60);
  const m = String(Math.floor(state.minutes % 60)).padStart(2, '0');
  document.getElementById('game-day').textContent = `${state.day}일차`;
  document.getElementById('game-clock').textContent = `${h}시 ${m}분`;

  const adults = state.guppies.filter(g => !g.isBaby).length;
  const babies = state.guppies.filter(g => g.isBaby).length;
  document.getElementById('stat-count').textContent = `성체:${adults} 새끼:${babies} 새우:${state.shrimps.length}`;
  document.getElementById('stat-gold').textContent = `${state.gold}G`;
  document.getElementById('stat-water').textContent = `수질:${WATER_LEVELS[state.waterLevel]}`;
  document.getElementById('stat-moss').textContent = `이끼:${MOSS_LEVELS[state.mossLevel]}`;

  const perFish = state.mossLevel === 1 ? 2 : 3;
  const recAdult = adults * perFish;
  const recBaby = babies * 2;

  const adultBadge = document.getElementById('stat-food-adult');
  adultBadge.textContent = `성체밥:${state.adultFoodToday}/${recAdult}`;
  adultBadge.classList.toggle('warn', state.adultFoodToday > recAdult + adults);
  adultBadge.classList.toggle('gold', recAdult > 0 && state.adultFoodToday >= recAdult && state.adultFoodToday <= recAdult + adults);

  const babyBadge = document.getElementById('stat-food-baby');
  babyBadge.classList.toggle('hidden', babies === 0);
  babyBadge.textContent = `새끼밥:${state.babyFoodToday}/${recBaby}`;
  babyBadge.classList.toggle('warn', state.babyFoodToday > recBaby + babies);
  babyBadge.classList.toggle('gold', babies > 0 && state.babyFoodToday >= recBaby && state.babyFoodToday <= recBaby + babies);

  const shrimpBadge = document.getElementById('stat-food-shrimp');
  shrimpBadge.classList.toggle('hidden', state.shrimps.length === 0);
  shrimpBadge.textContent = `새우밥:${state.shrimpFedToday ? 1 : 0}/1`;
  shrimpBadge.classList.toggle('gold', state.shrimpFedToday);

  const rank = getCurrentRank();
  document.getElementById('stat-rep').textContent = `★Lv.${rank.level} (${state.reputation})`;
  document.getElementById('btn-order').innerHTML = `주문서 <small>(${state.orders.length}/3)</small>`;
  document.getElementById('btn-dex').innerHTML = `도감 <small>(${state.unlockedDex.size}/14)</small>`;

  document.getElementById('stat-babybox').classList.toggle('hidden', !state.hasBabyBox);
  document.getElementById('stat-parasite').classList.toggle('hidden', !state.hasParasite);
  document.getElementById('stat-overcrowd').classList.toggle('hidden', state.guppies.length <= 30);

  const disableClean = state.cleanedToday || state.isCleaning;
  document.getElementById('btn-water').disabled = disableClean;
  document.getElementById('btn-wall').disabled = disableClean;
  document.getElementById('btn-clean-all').disabled = disableClean;
  document.getElementById('btn-feed-adult').disabled = state.isCleaning || state.minutes >= DAY_END_MIN || adults === 0;
  document.getElementById('btn-feed-baby').disabled = state.isCleaning || state.minutes >= DAY_END_MIN || babies === 0;
}
