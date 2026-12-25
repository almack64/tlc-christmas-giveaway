/* ============================================================================
 * TLC /christmas Post-Giveaway & Holiday Hub Configuration
 * ----------------------------------------------------------------------------
 * PASTE YOUR FINAL YOUTUBE LINKS BELOW WHEN READY — the page automatically
 * swaps each "Coming Soon" poster into a live responsive YouTube player!
 * ========================================================================== */

const VIDEO_CONFIG = {
  // Paste full YouTube watch URL, youtu.be URL, or 11-char video ID:
  homeForTheHolidays: '', // e.g. 'https://www.youtube.com/watch?v=XXXXXXXXXXX'
  cantata: '',            // e.g. 'https://www.youtube.com/watch?v=smhnLE8B_FE'
  christmasSermon: '',    // e.g. 'https://www.youtube.com/watch?v=xtZSltZ-Mcg'

  // Facebook Live Drawing video (start hint: 13:25 = 805s)
  raffleDrawingFacebookUrl: 'https://www.facebook.com/TheLordsChurchofPGH/videos/1690529109187582/',
  raffleDrawingStartSeconds: 805
};

/* ============================================================================
 * PASTOR ARCHIE DENNIS, JR. — MEMORIAL CHRISTMAS ALBUM
 * Set audioMode to 'vercel' if you upload the 13 MP3s into /audio/album/
 * to unlock the built-in on-page audio player while keeping Drive links/QRs.
 * ========================================================================== */
const ALBUM_CONFIG = {
  audioMode: 'drive', // 'drive' | 'vercel'
  driveFolderUrl: 'https://drive.google.com/drive/folders/1S6ALDandszefV1IkVkk2-a854SdG_8AF',
  tracks: [
    {
      num: 1,
      title: 'Silent Night, Holy Night',
      shortTitle: 'Silent Night',
      driveUrl: 'https://drive.google.com/file/d/1QfJGlvB_-5Ocf3qmX98Sbczp7ieY0NI7/view?usp=drivesdk',
      localSrc: 'audio/album/Silent Night Holy Night.mp3',
      featuredRingPos: 4, // bottom-right
      qrColor: '#0284c7'
    },
    {
      num: 2,
      title: 'O Little Town of Bethlehem',
      shortTitle: 'O Little Town of Bethlehem',
      driveUrl: 'https://drive.google.com/file/d/1CxAoBDEVrIFkz0Ik0CQkpurb-tbrEaPY/view?usp=drivesdk',
      localSrc: 'audio/album/O Little Town of Bethlehem.mp3',
      featuredRingPos: 1, // top-center
      qrColor: '#be185d'
    },
    {
      num: 3,
      title: 'One Solitary Life',
      driveUrl: 'https://drive.google.com/file/d/1ksZ_JAr4VFZKPhKGW6V62nAyUKF14_CR/view?usp=drivesdk',
      localSrc: 'audio/album/One Solitary Life.mp3'
    },
    {
      num: 4,
      title: 'Joy To The World',
      shortTitle: 'Joy to the World',
      driveUrl: 'https://drive.google.com/file/d/1hMb6NUF9eMB77UrGUGAG0hJNE460sCx6/view?usp=drivesdk',
      localSrc: 'audio/album/Joy To The World.mp3',
      featuredRingPos: 5, // bottom-left
      qrColor: '#4338ca'
    },
    {
      num: 5,
      title: 'It Came Upon A Midnight Clear',
      driveUrl: 'https://drive.google.com/file/d/1lblDEUJzNDtFGl3MIHpQIZOgx44T4ao8/view?usp=drivesdk',
      localSrc: 'audio/album/It Came Upon A Midnight Clear.mp3'
    },
    {
      num: 6,
      title: 'Ready For Christmas',
      driveUrl: 'https://drive.google.com/file/d/1KCOJyJsiezZ5eh7Hcv2s0NP1iH8gERyY/view?usp=drivesdk',
      localSrc: 'audio/album/Ready For Christmas.mp3'
    },
    {
      num: 7,
      title: 'Hark The Herald Angels Sing',
      shortTitle: 'Hark the Herald Angels Sing',
      driveUrl: 'https://drive.google.com/file/d/1dHqTIa8CAjJghEgQiYC2T49wtHMu8GOZ/view?usp=drivesdk',
      localSrc: 'audio/album/Hark The Herald Angels Sing.mp3',
      featuredRingPos: 3, // lower-right
      qrColor: '#7c3aed'
    },
    {
      num: 8,
      title: 'O Come All Ye Faithful',
      shortTitle: 'O Come All Ye Faithful',
      driveUrl: 'https://drive.google.com/file/d/1o_dXs0DrqPHNk-JJUv9HLw9tyXa6kUAL/view?usp=drivesdk',
      localSrc: 'audio/album/O Come All Ye Faithful.mp3',
      featuredRingPos: 7, // mid-left
      qrColor: '#15803d'
    },
    {
      num: 9,
      title: 'The Greatest Story Ever Told',
      driveUrl: 'https://drive.google.com/file/d/16h4Fu6bBkO1emuZAquIMNm_lBOsmFR_z/view?usp=drivesdk',
      localSrc: 'audio/album/The Greatest Story Ever Told.mp3'
    },
    {
      num: 10,
      title: 'Away In A Manger',
      shortTitle: 'Away in a Manger',
      driveUrl: 'https://drive.google.com/file/d/1f3epixSVZ5AoLWWkLnt5H2GPeTl2A_M9/view?usp=drivesdk',
      localSrc: 'audio/album/Away In A Manger.mp3',
      featuredRingPos: 6, // lower-left
      qrColor: '#ea580c'
    },
    {
      num: 11,
      title: 'White Christmas',
      driveUrl: 'https://drive.google.com/file/d/1TMLBQHA1ao5MlltztIicMJca0FlR_TmR/view?usp=drivesdk',
      localSrc: 'audio/album/White Christmas - org.mp3'
    },
    {
      num: 12,
      title: 'The First Noel',
      shortTitle: 'The First Noel',
      driveUrl: 'https://drive.google.com/file/d/1nwSAwsB8RQvReogTEpyo6MtweLmiVRI8/view?usp=drivesdk',
      localSrc: 'audio/album/The First Noel.mp3',
      featuredRingPos: 2, // upper-right
      qrColor: '#92400e'
    },
    {
      num: 13,
      title: 'A Christmas Prayer',
      shortTitle: 'A Christmas Prayer',
      driveUrl: 'https://drive.google.com/file/d/1uD43FjBZ5CvmqTKxAVnDX0wuRu7im99u/view?usp=drivesdk',
      localSrc: 'audio/album/A Christmas Prayer.mp3',
      featuredRingPos: 0, // top-left
      qrColor: '#111827'
    }
  ]
};

/* ============================================================================
 * 15 GRAND BLESSING PRIZES & 19 WINNERS
 * Cross-referenced from TLC GIVEAWAY SIGN IN SHEET.xlsx (updated 12/24)
 * and repo data/inventory.json. Shows Ticket # + First Name only.
 * ========================================================================== */
const RAFFLE_WINNERS = [
  {
    prize: 'LEGO Home Alone',
    subtitle: 'Collector Set',
    image: 'images/item-21.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl0MLFC0uxYajhZ7ZiKvD04WUhUhfatYmFSwyWFW5Lo6KbZZdnbSZfZk2b&s=10',
    winners: [
      { ticket: '056', firstName: 'Dominque' },
      { ticket: '068', firstName: 'Mike' },
      { ticket: '118', firstName: 'Toni' }
    ]
  },
  {
    prize: 'LEGO The Nightmare Before Christmas',
    subtitle: 'Set #21351 • 2,193 Pieces',
    image: 'images/item-78.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuFmU_vFswbV9q6exRaJnC-UPqx03_4vPofMDjhlBdlRZB3EMIP-mcaCs&s=10',
    winners: [
      { ticket: '047', firstName: 'Amani' }
    ]
  },
  {
    prize: 'LEGO U.S.S. Enterprise / Star Trek',
    subtitle: 'Collector Set',
    image: 'images/item-28.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcoUInBKp-EwMnF7G4_iAD3u78aYoL-aQQIHstoX_qObfzXEBJVeMfNQRq&s=10',
    winners: [
      { ticket: '144', firstName: 'Shawn' }
    ]
  },
  {
    prize: 'LEGO Titanic',
    subtitle: 'Collector Set',
    image: 'images/item-25.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdjiuMqAO7jYdMZ8ZBMA5vwqFYSN6pOqnzCwxj1KzXJTnfhVEIuXxLgHI&s=10',
    winners: [
      { ticket: '050', firstName: 'Peggy' }
    ]
  },
  {
    prize: "LEGO Star Wars Jango Fett's Starship UCS",
    subtitle: 'Set #75409 • 2,970 Pieces',
    image: 'images/item-79.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_ClwUqIL7eR7NuF0q0MMwD6_ShLch4GGrOd3Syv-SJhS_1_VlttAL32Q&s=10',
    winners: [
      { ticket: '095', firstName: 'Tristan' }
    ]
  },
  {
    prize: 'LEGO Pirates of the Caribbean',
    subtitle: 'Jack Sparrow Ship',
    image: 'images/item-23.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_bQgYJngYhiF6z1V31nU7I2Io9RtbDszuvJEgPrpNxwbBtPg7wtazq2U&s=10',
    winners: [
      { ticket: '140', firstName: 'Randal' }
    ]
  },
  {
    prize: 'LEGO Twilight: The Cullen House',
    subtitle: 'Collector Set',
    image: 'images/item-22.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsSDwCZaP-zm6W3HvDm5xxMQyeX3ou6lJ2XPuTEb-nZcSjIDR6upRJDWE&s=10',
    winners: [
      { ticket: '132', firstName: "Ey'Airra" }
    ]
  },
  {
    prize: 'LEGO Batman: Arkham Asylum',
    subtitle: 'Collector Set',
    image: 'images/item-24.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0Y1V8b8qs5dDarkEQUvKnZw7VY5x6Pv79IgNiOzarutNuYtXWm7hyLWQ&s=10',
    winners: [
      { ticket: '112', firstName: 'Adasia' }
    ]
  },
  {
    prize: 'LEGO Jazz Club',
    subtitle: 'Le Club de Jazz',
    image: 'images/item-37.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkJbj3b8CqIEzyWHcYs-9WdG-Cacyi-nO-TDQG2gHluYHahPOcsFnz_qC3&s=10',
    winners: [
      { ticket: '127', firstName: 'Abigail' }
    ]
  },
  {
    prize: 'LEGO Marvel Daily Bugle',
    subtitle: 'Spider-Verse Collector Set',
    image: 'images/item-26.jpg',
    fallbackImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxnf8Q7Ac3l0uGqvJIi5ugCPQ8ASYl94IVa_vVJSTOmuBVx8aVXz8Yyvg&s=10',
    winners: [
      { ticket: '078', firstName: 'Justin' }
    ]
  },
  {
    prize: 'Tatcha Skincare Gift Set',
    subtitle: 'Luxury Beauty Gift Bag',
    giftBag: { brand: 'TATCHA', accent: '#6d28d9', bg: '#f5f3ff', ribbon: '#d4af37' },
    winners: [
      { ticket: '124', firstName: 'Joan' }
    ]
  },
  {
    prize: 'Radiant Grace Gift Set',
    subtitle: 'Fragrance & Body Gift Bag',
    giftBag: { brand: 'RADIANT GRACE', accent: '#be185d', bg: '#fdf2f8', ribbon: '#d4af37' },
    winners: [
      { ticket: '035', firstName: 'Stephanie' },
      { ticket: '060', firstName: 'Tammy' }
    ]
  },
  {
    prize: 'CAT 1750A Lithium Power Station',
    subtitle: 'Jump Starter & Portable Power',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8U_Y0gIT397EkYYHp_K4CukjwYVTyrIrsVAlmeP6yvkz6XnxlSRV8YLo&s=10',
    giftBag: { brand: 'CAT POWER', accent: '#ca8a04', bg: '#fefce8', ribbon: '#111827' },
    winners: [
      { ticket: '032', firstName: 'Antonio' },
      { ticket: '077', firstName: 'David' }
    ]
  },
  {
    prize: 'Wish Gift Set',
    subtitle: 'Holiday Beauty Gift Bag',
    giftBag: { brand: 'WISH SET', accent: '#0f766e', bg: '#f0fdfa', ribbon: '#d4af37' },
    winners: [
      { ticket: '044', firstName: 'Pamela' }
    ]
  },
  {
    prize: 'Baby Car Seat',
    subtitle: 'Family Essential Blessing',
    giftBag: { brand: 'BABY CAR SEAT', accent: '#1d4ed8', bg: '#eff6ff', ribbon: '#d4af37', icon: 'carseat' },
    winners: [
      { ticket: '070', firstName: 'Nicole' }
    ]
  }
];

/* ============================================================================
 * HELPERS
 * ========================================================================== */
function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[s]));
}

function extractYouTubeId(input) {
  if (!input) return '';
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/live\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/
  ];
  for (const re of patterns) {
    const m = trimmed.match(re);
    if (m) return m[1];
  }
  return '';
}

function buildGiftBagSvg(bag) {
  const accent = bag.accent || '#310D5C';
  const bg = bag.bg || '#fbf9f4';
  const ribbon = bag.ribbon || '#d4af37';
  const brandLines = bag.brand.length > 10 ? bag.brand.split(' ') : [bag.brand];
  const textMarkup = brandLines.length > 1
    ? `<text x="90" y="96" text-anchor="middle" fill="#ffffff" font-family="Outfit, sans-serif" font-weight="700" font-size="13" letter-spacing="1.2">${escapeHtml(brandLines[0])}</text>
       <text x="90" y="114" text-anchor="middle" fill="#f6e7b4" font-family="Outfit, sans-serif" font-weight="700" font-size="12" letter-spacing="1.2">${escapeHtml(brandLines.slice(1).join(' '))}</text>`
    : `<text x="90" y="105" text-anchor="middle" fill="#ffffff" font-family="Outfit, sans-serif" font-weight="700" font-size="14" letter-spacing="1.5">${escapeHtml(bag.brand)}</text>`;

  return `
    <svg class="gift-bag-svg" viewBox="0 0 180 150" role="img" aria-label="${escapeHtml(bag.brand)} Gift Bag">
      <rect width="180" height="150" rx="10" fill="${bg}"/>
      <!-- Handles -->
      <path d="M68 48 C68 22, 112 22, 112 48" fill="none" stroke="${ribbon}" stroke-width="5" stroke-linecap="round"/>
      <!-- Tissue paper peek -->
      <polygon points="52,48 70,30 88,48" fill="#ffffff" opacity="0.9"/>
      <polygon points="92,48 110,28 128,48" fill="${ribbon}" opacity="0.35"/>
      <!-- Bag body -->
      <rect x="44" y="46" width="92" height="88" rx="10" fill="${accent}"/>
      <!-- Vertical gold ribbon accent -->
      <rect x="86" y="46" width="8" height="88" fill="${ribbon}" opacity="0.22"/>
      <!-- Bow -->
      <circle cx="90" cy="48" r="6" fill="${ribbon}"/>
      <ellipse cx="78" cy="46" rx="9" ry="5" fill="${ribbon}" transform="rotate(-18 78 46)"/>
      <ellipse cx="102" cy="46" rx="9" ry="5" fill="${ribbon}" transform="rotate(18 102 46)"/>
      <!-- Brand label badge -->
      <rect x="52" y="76" width="76" height="46" rx="6" fill="rgba(0,0,0,0.24)" stroke="${ribbon}" stroke-width="1.2"/>
      ${textMarkup}
    </svg>
  `;
}

function generateQrSvg(url, color = '#111827') {
  if (typeof qrcode === 'undefined') {
    return `<div class="qr-fallback">Open Link</div>`;
  }
  const qr = qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  const raw = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  return raw
    .replace(/fill="black"/g, `fill="${color}"`)
    .replace(/fill="#000000"/g, `fill="${color}"`);
}

/* ============================================================================
 * 1 & 3. RENDER YOUTUBE VIDEO SLOTS
 * ========================================================================== */
function renderYouTubeSlot(containerId, urlOrId, opts) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const ytId = extractYouTubeId(urlOrId);
  if (ytId) {
    el.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${ytId}?rel=0"
        title="${escapeHtml(opts.title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
        loading="lazy">
      </iframe>
    `;
    return;
  }

  el.innerHTML = `
    <div class="video-placeholder">
      <div class="placeholder-play" aria-hidden="true">&#9654;</div>
      <span class="placeholder-badge">${escapeHtml(opts.badge)}</span>
      <h4>${escapeHtml(opts.title)}</h4>
      <p>${escapeHtml(opts.note)}</p>
      ${opts.ctaUrl ? `<a href="${opts.ctaUrl}" target="_blank" rel="noopener" class="btn-gold">${escapeHtml(opts.ctaLabel)}</a>` : ''}
    </div>
  `;
}

function renderFacebookDrawing() {
  const el = document.getElementById('video-raffle-drawing');
  const linkEl = document.getElementById('fb-drawing-link');
  const fbUrl = VIDEO_CONFIG.raffleDrawingFacebookUrl;
  if (linkEl && fbUrl) linkEl.href = fbUrl;
  if (!el || !fbUrl) return;

  const encoded = encodeURIComponent(fbUrl);
  // Note: Facebook's iframe plugin may not honor start time on /share/v/ links;
  // we also display the prominent "Jump to 13:25" pill above the player.
  el.innerHTML = `
    <iframe
      src="https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=false&t=${VIDEO_CONFIG.raffleDrawingStartSeconds || 805}"
      title="TLC Grand Blessing Raffle Live Drawing"
      scrolling="no"
      frameborder="0"
      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
      allowfullscreen="true"
      loading="lazy">
    </iframe>
  `;
}

/* ============================================================================
 * 2. RENDER PASTOR ARCHIE ALBUM (CIRCULAR 8-QR RING + 13-SONG TRACKLIST)
 * ========================================================================== */
function renderPastorArchieAlbum() {
  const ring = document.getElementById('featured-qr-ring');
  const trackList = document.getElementById('full-track-list');
  const masterQr = document.getElementById('master-album-qr');
  const masterLink = document.getElementById('master-album-link');
  const modeHint = document.getElementById('album-mode-hint');

  if (masterLink) masterLink.href = ALBUM_CONFIG.driveFolderUrl;
  if (masterQr) masterQr.innerHTML = generateQrSvg(ALBUM_CONFIG.driveFolderUrl, '#310D5C');
  if (modeHint) {
    modeHint.textContent = ALBUM_CONFIG.audioMode === 'vercel'
      ? 'Tap any song to play right here'
      : 'Tap any song to listen in Google Drive';
  }

  // 8 featured songs positioned around the circular ring (positions 0..7)
  if (ring) {
    const featured = ALBUM_CONFIG.tracks
      .filter(t => typeof t.featuredRingPos === 'number')
      .sort((a, b) => a.featuredRingPos - b.featuredRingPos);

    for (const track of featured) {
      const card = document.createElement('a');
      card.className = `qr-ring-item pos-${track.featuredRingPos}`;
      card.href = track.driveUrl;
      card.target = '_blank';
      card.rel = 'noopener';
      card.style.setProperty('--qr-accent', track.qrColor);
      card.innerHTML = `
        <span class="qr-song-title">${escapeHtml(track.shortTitle || track.title)}</span>
        <span class="qr-svg-wrap">${generateQrSvg(track.driveUrl, track.qrColor)}</span>
        <span class="qr-tap-hint">Tap or Scan</span>
      `;
      if (ALBUM_CONFIG.audioMode === 'vercel') {
        card.addEventListener('click', e => {
          e.preventDefault();
          playLocalTrack(track);
        });
      }
      ring.appendChild(card);
    }
  }

  // Full 13-track list in original CD order
  if (trackList) {
    trackList.innerHTML = '';
    for (const track of ALBUM_CONFIG.tracks) {
      const li = document.createElement('li');
      li.className = 'track-row';
      const isFeatured = typeof track.featuredRingPos === 'number';
      li.innerHTML = `
        <span class="track-num">${String(track.num).padStart(2, '0')}</span>
        <span class="track-name">
          ${escapeHtml(track.title)}
          ${isFeatured ? '<span class="track-featured-dot" title="Featured song">&#9733;</span>' : ''}
        </span>
        <a class="track-action" href="${track.driveUrl}" target="_blank" rel="noopener">
          ${ALBUM_CONFIG.audioMode === 'vercel' ? '&#9654; Play' : 'Listen &#8599;'}
        </a>
      `;
      if (ALBUM_CONFIG.audioMode === 'vercel') {
        li.querySelector('.track-action').addEventListener('click', e => {
          e.preventDefault();
          playLocalTrack(track);
        });
      }
      trackList.appendChild(li);
    }
  }
}

function playLocalTrack(track) {
  const bar = document.getElementById('album-player-bar');
  const titleEl = document.getElementById('player-track-title');
  const audioEl = document.getElementById('album-audio');
  if (!bar || !audioEl) return;
  // Pause background Silent Night if playing
  if (!bgMusic.paused) {
    bgMusic.pause();
    const toggle = document.getElementById('music-toggle');
    const label = document.getElementById('music-label');
    if (toggle) toggle.setAttribute('aria-pressed', 'false');
    if (label) label.textContent = 'Play Silent Night';
  }
  bar.hidden = false;
  titleEl.textContent = `${track.num}. ${track.title} — Pastor Archie Dennis, Jr.`;
  audioEl.src = track.localSrc;
  audioEl.play().catch(() => {});
  bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ============================================================================
 * 4. RENDER GRAND BLESSING WINNERS GRID
 * ========================================================================== */
function renderWinners() {
  const grid = document.getElementById('winners-grid');
  if (!grid) return;
  grid.innerHTML = '';

  for (const entry of RAFFLE_WINNERS) {
    const card = document.createElement('article');
    card.className = 'winner-card';

    const mediaDiv = document.createElement('div');
    mediaDiv.className = 'winner-media';

    if (entry.image) {
      const img = document.createElement('img');
      img.src = entry.image;
      img.alt = entry.prize;
      img.loading = 'lazy';
      img.onerror = () => {
        if (entry.fallbackImage && img.src !== entry.fallbackImage) {
          img.src = entry.fallbackImage;
        } else if (entry.giftBag) {
          mediaDiv.innerHTML = buildGiftBagSvg(entry.giftBag);
        }
      };
      mediaDiv.appendChild(img);
    } else if (entry.giftBag) {
      mediaDiv.innerHTML = buildGiftBagSvg(entry.giftBag);
    }

    const winnersMarkup = entry.winners.map(w => `
      <div class="winner-pill">
        <span class="ticket-tag">#${escapeHtml(w.ticket)}</span>
        <span class="winner-first">${escapeHtml(w.firstName)}</span>
      </div>
    `).join('');

    const body = document.createElement('div');
    body.className = 'winner-body';
    body.innerHTML = `
      <div class="winner-header">
        <span class="badge badge-raffle">Grand Blessing</span>
        <h3 class="winner-prize">${escapeHtml(entry.prize)}</h3>
        ${entry.subtitle ? `<p class="winner-sub">${escapeHtml(entry.subtitle)}</p>` : ''}
      </div>
      <div class="winner-list">
        <span class="winner-list-label">${entry.winners.length > 1 ? 'Winning Tickets' : 'Winning Ticket'}</span>
        <div class="winner-pills">${winnersMarkup}</div>
      </div>
    `;

    card.appendChild(mediaDiv);
    card.appendChild(body);
    grid.appendChild(card);
  }
}

/* ============================================================================
 * BACKGROUND SILENT NIGHT MUSIC (OPT-IN)
 * ========================================================================== */
const bgMusic = new Audio('audio/silent-night.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.5;

const musicToggle = document.getElementById('music-toggle');
if (musicToggle) {
  musicToggle.addEventListener('click', function () {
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
}

/* ============================================================================
 * SUBTLE FALLING SNOW
 * ========================================================================== */
(function initSnow() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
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

/* ============================================================================
 * INITIALIZE PAGE
 * ========================================================================== */
renderYouTubeSlot('video-home-holidays', VIDEO_CONFIG.homeForTheHolidays, {
  badge: 'Premieres Sunday, Dec. 27',
  title: '"Home for the Holidays" by Our Pastors\' Team',
  note: 'Video will appear right here starting Sunday, December 27. You can also join live via Zoom.',
  ctaUrl: 'https://tlcnewlife.org/zoom',
  ctaLabel: 'Open Zoom (tlcnewlife.org/zoom)'
});

renderYouTubeSlot('video-cantata', VIDEO_CONFIG.cantata, {
  badge: 'Video Coming Soon',
  title: '2026 Christmas Cantata: God\'s Love Language Is Jesus',
  note: 'Our edited Christmas Cantata video is being finalized and will be embedded here shortly.'
});

renderYouTubeSlot('video-sermon', VIDEO_CONFIG.christmasSermon, {
  badge: 'Video Coming Soon',
  title: 'Christmas Sunday Sermon (December 20)',
  note: 'The standalone December 20 Word is being edited and will be embedded here shortly.'
});

renderFacebookDrawing();
renderPastorArchieAlbum();
renderWinners();

/* ============================================================================
 * AUTO-RESIZE BRIDGE FOR DUDA IFRAME (ELIMINATES DOUBLE SCROLLBAR)
 * ========================================================================== */
(function initIframeResizeBridge() {
  if (window.self === window.top) return;

  let lastHeight = 0;
  function postHeight() {
    const footer = document.querySelector('.site-footer');
    const height = footer
      ? Math.ceil(footer.getBoundingClientRect().bottom + window.scrollY + 12)
      : Math.ceil(document.body.scrollHeight);

    if (height > 200 && Math.abs(height - lastHeight) > 4) {
      lastHeight = height;
      window.parent.postMessage({ type: 'tlc-christmas-height', height }, '*');
    }
  }

  window.addEventListener('load', postHeight);
  window.addEventListener('resize', postHeight);
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(postHeight);
    ro.observe(document.body);
  }
  // Re-check after images/fonts/embeds finish settling
  setTimeout(postHeight, 400);
  setTimeout(postHeight, 1200);

  // Make quick-nav anchor links smoothly scroll the outer Duda page
  document.querySelectorAll('.quick-nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.scrollY;
      window.parent.postMessage({ type: 'tlc-christmas-scroll', offsetTop }, '*');
    });
  });
})();
