// Swap this single SHEET_ID when moving from Beverly's working master to your frozen Web Production Copy:
const SHEET_ID = '1UZIecI3t3uxwqvP1AZFL_ScbtF96JcREk2E9WcAKn4U';
const SHEET_NAME = 'Inventory';

const state = {
  items: [],
  search: '',
  category: 'all',
  tier: 'all',
  age: 'all'
};

function mapCategoryGroup(cat, tier) {
  if (tier === 'Raffle Item') return 'Raffle';
  if (tier === 'Free Item') return 'Free Bonus';
  const c = (cat || '').toLowerCase();
  if (c.includes('toy') || c.includes('game') || c.includes('puzzle') || c.includes('art')) return 'Toys & Games';
  if (c.includes('cloth') || c.includes('shoe') || c.includes('accessor')) return 'Clothing & Shoes';
  if (c.includes('beauty') || c.includes('personal') || c.includes('health')) return 'Beauty & Care';
  return 'Home & Tech';
}

function tierBadgeClass(tier) {
  if (tier === 'Raffle Item') return 'badge-raffle';
  if (tier === 'Blue Item') return 'badge-blue';
  if (tier === 'Green Item') return 'badge-green';
  if (tier === 'Yellow Item') return 'badge-yellow';
  return 'badge-free';
}

function tierDisplay(tier) {
  if (tier === 'Raffle Item') return 'Grand Blessing';
  if (tier === 'Free Item') return 'Free Bonus';
  return (tier || '').replace(' Item', ' Ticket');
}

function statusBadge(item) {
  if (item.tier === 'Raffle Item') return { label: 'Free Entry', cls: 'badge-raffle' };
  if (item.remaining === 0) return { label: 'Claimed', cls: 'badge-claimed' };
  if (item.remaining === 1) return { label: 'Limited', cls: 'badge-limited' };
  return { label: 'Available', cls: 'badge-avail' };
}

function categoryIconSvg(group) {
  const common = 'class="cat-fallback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"';
  if (group === 'Toys & Games') {
    return `<svg ${common}><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 8V4m-4 4c0-2 4-4 4-4s4 2 4 4"/></svg>`;
  }
  if (group === 'Clothing & Shoes') {
    return `<svg ${common}><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`;
  }
  if (group === 'Beauty & Care') {
    return `<svg ${common}><path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8-4.9-3.6h6.1z"/></svg>`;
  }
  if (group === 'Free Bonus') {
    return `<svg ${common}><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`;
  }
  return `<svg ${common}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
}

function consolidateSocks(rawItems) {
  const bombIds = new Set(['198', '199', '228', '229']);
  const out = [];
  let sockGroupAdded = false;
  let totalSockPairs = 0;

  for (const it of rawItems) {
    if (bombIds.has(String(it.id))) {
      totalSockPairs += (it.remaining || 0);
      if (!sockGroupAdded) {
        sockGroupAdded = true;
        out.push({
          id: 'SOCKS-MIX',
          category: 'Clothing & Shoes',
          description: 'Bombas Socks — Mix & Match Any 3 Pairs (Sizes XS, M, L, XL)',
          remaining: 62,
          unit: 'bundles',
          ageRange: 'All Ages / Family',
          tier: 'Yellow Item',
          image: ''
        });
      }
    } else {
      out.push(it);
    }
  }
  return out.map(it => it.id === 'SOCKS-MIX' ? { ...it, remaining: Math.floor(totalSockPairs / 3) || 1 } : it);
}

async function fetchLiveFromSheet() {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(SHEET_NAME)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('Sheet fetch failed');
  const text = await res.text();
  const match = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);/);
  if (!match) throw new Error('Invalid GViz response');
  const json = JSON.parse(match[1]);
  const rows = json.table.rows || [];
  const parsed = [];

  for (const r of rows) {
    const c = r.c || [];
    const val = idx => (c[idx] && c[idx].v !== null && c[idx].v !== undefined) ? String(c[idx].v).trim() : '';
    const iid = val(0);
    const cat = val(1);
    const desc = val(2);
    const remStr = val(6);
    const unit = val(4) || 'each';
    const age = val(9) || 'All Ages / Family';
    const tier = val(13);
    const imgRaw = val(14);
    if (!desc || desc === 'Item description' || remStr === '0') continue;

    let image = '';
    if (imgRaw.startsWith('http')) image = imgRaw;
    else if (imgRaw === 'Use Existing' && iid) image = `images/item-${iid}.jpg`;

    parsed.push({
      id: iid,
      category: cat,
      description: desc,
      remaining: remStr !== '' && !isNaN(Number(remStr)) ? Number(remStr) : null,
      unit,
      ageRange: age,
      tier: tier || 'Green Item',
      image
    });
  }
  if (!parsed.length) throw new Error('No parsed rows');
  return parsed;
}

async function loadInventory() {
  const syncEl = document.getElementById('sync-status');
  try {
    const live = await fetchLiveFromSheet();
    state.items = consolidateSocks(live);
    syncEl.textContent = 'Live Sheet Synced';
  } catch (err) {
    const res = await fetch('data/inventory.json');
    const data = await res.json();
    state.items = consolidateSocks(data.items || []);
    syncEl.textContent = 'Sneak Peek Ready';
  }
  renderRaffle();
  renderGrid();
}

function renderRaffle() {
  const track = document.getElementById('raffle-track');
  const raffles = state.items.filter(i => i.tier === 'Raffle Item');
  track.innerHTML = '';
  for (const item of raffles) {
    const card = document.createElement('article');
    card.className = 'raffle-card';
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="raffle-thumb">
        ${item.image ? `<img src="${item.image}" alt="${escapeHtml(item.description)}" loading="lazy" onerror="this.remove()">` : categoryIconSvg('Raffle')}
      </div>
      <div class="raffle-info">
        <span class="badge badge-raffle">Grand Blessing Entry</span>
        <h3 class="raffle-title">${escapeHtml(item.description)}</h3>
      </div>
    `;
    card.addEventListener('click', () => openModal(item, card));
    card.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(item, card); });
    track.appendChild(card);
  }
}

function renderGrid() {
  const grid = document.getElementById('gift-grid');
  const empty = document.getElementById('empty-state');
  const countEl = document.getElementById('result-count');
  const q = state.search.toLowerCase();

  const filtered = state.items.filter(item => {
    const grp = mapCategoryGroup(item.category, item.tier);
    if (state.category !== 'all' && grp !== state.category) return false;
    if (state.tier !== 'all' && item.tier !== state.tier) return false;
    if (state.age !== 'all' && item.ageRange !== state.age) return false;
    if (q) {
      const hay = `${item.description} ${item.category} ${item.ageRange} ${item.tier}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  // Sort photographed items first so the visual grid looks rich
  filtered.sort((a, b) => {
    const aRank = (a.tier === 'Raffle Item' ? 0 : 1) * 2 + (a.image ? 0 : 1);
    const bRank = (b.tier === 'Raffle Item' ? 0 : 1) * 2 + (b.image ? 0 : 1);
    return aRank - bRank;
  });

  countEl.textContent = `Showing ${filtered.length} of ${state.items.length} gift types`;
  grid.innerHTML = '';

  if (!filtered.length) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  for (const item of filtered) {
    const grp = mapCategoryGroup(item.category, item.tier);
    const st = statusBadge(item);
    const card = document.createElement('article');
    card.className = 'gift-card';
    card.tabIndex = 0;

    const mediaDiv = document.createElement('div');
    mediaDiv.className = item.image ? 'gift-media' : 'gift-media is-icon';
    if (item.image) {
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.description;
      img.loading = 'lazy';
      img.onerror = () => {
        mediaDiv.className = 'gift-media is-icon';
        mediaDiv.innerHTML = categoryIconSvg(grp);
      };
      mediaDiv.appendChild(img);
    } else {
      mediaDiv.innerHTML = categoryIconSvg(grp);
    }

    const body = document.createElement('div');
    body.className = 'gift-body';
    body.innerHTML = `
      <div class="badge-row">
        <span class="badge ${tierBadgeClass(item.tier)}">${tierDisplay(item.tier)}</span>
        <span class="badge ${st.cls}">${st.label}</span>
      </div>
      <h3 class="gift-title">${escapeHtml(item.description)}</h3>
      <div class="gift-meta">
        <span>${escapeHtml(grp)}</span>
        <span>${escapeHtml(item.ageRange)}</span>
      </div>
    `;

    card.appendChild(mediaDiv);
    card.appendChild(body);
    card.addEventListener('click', () => openModal(item, card));
    card.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(item, card); });
    grid.appendChild(card);
  }
}

function openModal(item, triggerEl) {
  const modal = document.getElementById('item-modal');
  const modalCard = document.getElementById('modal-card');
  const media = document.getElementById('modal-media');
  const badges = document.getElementById('modal-badges');
  const title = document.getElementById('modal-title');
  const meta = document.getElementById('modal-meta');
  const note = document.getElementById('modal-note');
  const grp = mapCategoryGroup(item.category, item.tier);
  const st = statusBadge(item);

  media.innerHTML = item.image
    ? `<img src="${item.image}" alt="${escapeHtml(item.description)}" onerror="this.parentElement.innerHTML='${categoryIconSvg(grp).replace(/"/g, '&quot;')}'">`
    : categoryIconSvg(grp);

  badges.innerHTML = `
    <span class="badge ${tierBadgeClass(item.tier)}">${tierDisplay(item.tier)}</span>
    <span class="badge ${st.cls}">${st.label}</span>
  `;
  title.textContent = item.description;
  meta.textContent = `Category: ${item.category || grp} • Recommended Age: ${item.ageRange}`;

  if (item.tier === 'Raffle Item') {
    note.textContent = 'Included in our Grand Blessing Drawing! Every household checking in on Dec 12 or Dec 19 gets 1 free entry.';
  } else if (item.tier === 'Free Item') {
    note.textContent = 'Free Bonus Gift — does not count toward your household ticket limit.';
  } else {
    note.textContent = `Available first-come, first-served using your household ${tierDisplay(item.tier)}.`;
  }

  // If embedded inside a tall iframe (common on mobile website builders),
  // position the modal right where the user tapped instead of off-screen at the center of the tall iframe.
  const inIframe = window.self !== window.top;
  if (inIframe && triggerEl) {
    const rect = triggerEl.getBoundingClientRect();
    const docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    const targetTop = Math.max(16, Math.min(rect.top + window.scrollY - 60, docHeight - 460));
    modal.classList.add('is-iframe-positioned');
    modal.style.height = `${docHeight}px`;
    modalCard.style.marginTop = `${targetTop}px`;
  } else {
    modal.classList.remove('is-iframe-positioned');
    modal.style.height = '';
    modalCard.style.marginTop = '';
    document.body.style.overflow = 'hidden';
  }

  modal.hidden = false;

  if (inIframe) {
    requestAnimationFrame(() => {
      modalCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
}

function closeModal() {
  const modal = document.getElementById('item-modal');
  modal.hidden = true;
  document.body.style.overflow = '';
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, s => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[s]));
}

// Filters & Listeners
document.getElementById('search-input').addEventListener('input', e => {
  state.search = e.target.value;
  renderGrid();
});

document.getElementById('age-select').addEventListener('change', e => {
  state.age = e.target.value;
  renderGrid();
});

document.getElementById('category-tabs').addEventListener('click', e => {
  const btn = e.target.closest('.filter-chip');
  if (!btn) return;
  document.querySelectorAll('#category-tabs .filter-chip').forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  state.category = btn.dataset.cat;
  renderGrid();
});

document.getElementById('tier-pills').addEventListener('click', e => {
  const btn = e.target.closest('.tier-btn');
  if (!btn) return;
  document.querySelectorAll('#tier-pills .tier-btn').forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  state.tier = btn.dataset.tier;
  renderGrid();
});

document.getElementById('reset-filters').addEventListener('click', () => {
  state.search = '';
  state.category = 'all';
  state.tier = 'all';
  state.age = 'all';
  document.getElementById('search-input').value = '';
  document.getElementById('age-select').value = 'all';
  document.querySelectorAll('#category-tabs .filter-chip').forEach((b, i) => b.classList.toggle('is-active', i === 0));
  document.querySelectorAll('#tier-pills .tier-btn').forEach((b, i) => b.classList.toggle('is-active', i === 0));
  renderGrid();
});

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('item-modal').addEventListener('click', e => {
  if (e.target.id === 'item-modal') closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

document.getElementById('carousel-prev').addEventListener('click', () => {
  document.getElementById('raffle-track').scrollBy({ left: -260, behavior: 'smooth' });
});
document.getElementById('carousel-next').addEventListener('click', () => {
  document.getElementById('raffle-track').scrollBy({ left: 260, behavior: 'smooth' });
});

// Holiday Instrumental Music (Silent Night MP3, opt-in)
const bgMusic = new Audio('audio/silent-night.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.5;

document.getElementById('music-toggle').addEventListener('click', function () {
  const playing = this.getAttribute('aria-pressed') === 'true';
  const label = document.getElementById('music-label');
  if (playing) {
    bgMusic.pause();
    this.setAttribute('aria-pressed', 'false');
    label.textContent = 'Play Silent Night';
  } else {
    bgMusic.play().then(() => {
      this.setAttribute('aria-pressed', 'true');
      label.textContent = 'Pause Silent Night';
    }).catch(err => {
      console.warn('Audio playback blocked or file missing:', err);
    });
  }
});

// Subtle Falling Snow
(function initSnow() {
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas.getContext('2d');
  let w = canvas.width = document.documentElement.clientWidth;
  let h = canvas.height = window.innerHeight;
  const flakes = Array.from({ length: 42 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.2 + 0.8,
    s: Math.random() * 0.6 + 0.3
  }));
  window.addEventListener('resize', () => {
    w = canvas.width = document.documentElement.clientWidth;
    h = canvas.height = window.innerHeight;
  });
  function tick() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      f.y += f.s;
      f.x += Math.sin(f.y * 0.01) * 0.3;
      if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

loadInventory();