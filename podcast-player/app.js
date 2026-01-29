// Podcast Player Prototype
// Interactive feed with timeline sync

// ============ Sample Content Data ============
const contentItems = [
  {
    id: 1,
    type: 'highlight',
    timestamp: 0,
    title: 'Alle sind am Start!',
    image: 'https://picsum.photos/seed/studio1/400/220',
    likes: 20,
    comments: 20,
    people: ['Klaas'],
  },
  {
    id: 2,
    type: 'comment',
    timestamp: 180, // 3:00
    title: 'Endlich geht es los! Freue mich jede Woche darauf.',
    attribution: 'Treuer Hörer',
    likes: 45,
    comments: 8,
    people: ['Klaas'],
  },
  {
    id: 3,
    type: 'image',
    timestamp: 360, // 6:00
    title: 'Das heutige Getränk der Wahl',
    image: 'https://picsum.photos/seed/drink1/400/220',
    likes: 67,
    comments: 15,
    people: ['Jakob'],
  },
  {
    id: 4,
    type: 'highlight',
    timestamp: 540, // 9:00
    quote: '„Ich hab heute Morgen schon drei Kaffee gehabt"',
    attribution: '— Thomas',
    likes: 38,
    comments: 22,
    people: ['Thomas'],
  },
  {
    id: 6,
    type: 'highlight',
    timestamp: 942, // 15:42
    quote: '„Ich war stinksauer und hab versucht, meine Wut langsam über drei Stunden abzubauen"',
    attribution: '— Jakob Lundt',
    likes: 20,
    comments: 20,
    people: ['Klaas'],
  },
  {
    id: 7,
    type: 'comment',
    timestamp: 994, // 16:34
    title: 'Schon mal zum warm werden!',
    attribution: 'Klaas Heufer-Umlauf',
    role: 'Host',
    verified: true,
    likes: 20,
    comments: 20,
    people: ['Klaas'],
  },
  {
    id: 8,
    type: 'image',
    timestamp: 1500, // 25:00
    title: 'Behind the scenes',
    image: 'https://picsum.photos/seed/studio2/400/220',
    likes: 52,
    comments: 28,
    people: ['Klaas'],
  },
  {
    id: 9,
    type: 'highlight',
    timestamp: 2100, // 35:00
    quote: '„Manchmal muss man einfach lachen, auch wenn nichts lustig ist"',
    attribution: '— Thomas',
    likes: 67,
    comments: 41,
    people: ['Klaas'],
  },
  {
    id: 10,
    type: 'comment',
    timestamp: 2700, // 45:00
    title: 'Die beste Episode bisher!',
    attribution: 'Fan Comment',
    likes: 89,
    comments: 12,
    people: ['Klaas'],
  },
  {
    id: 11,
    type: 'image',
    timestamp: 3300, // 55:00
    title: 'Group photo',
    image: 'https://picsum.photos/seed/studio3/400/220',
    likes: 120,
    comments: 35,
    people: ['Klaas'],
  },
  {
    id: 12,
    type: 'highlight',
    timestamp: 4000, // 1:06:40
    quote: '„Das Ende ist erst der Anfang"',
    attribution: '— Klaas',
    likes: 200,
    comments: 88,
    people: ['Klaas'],
  },
  {
    id: 13,
    type: 'image',
    timestamp: 4200, // 1:10:00
    title: 'Die legendäre Kaffeepause',
    image: 'https://picsum.photos/seed/coffee1/400/220',
    likes: 156,
    comments: 42,
    people: ['Jakob', 'Thomas'],
  },
  {
    id: 14,
    type: 'comment',
    timestamp: 4400, // 1:13:20
    title: 'Diese Folge hat mich zum Weinen gebracht vor Lachen!',
    attribution: 'Super Fan 2000',
    likes: 312,
    comments: 67,
    people: ['Klaas'],
  },
  {
    id: 15,
    type: 'highlight',
    timestamp: 4550, // 1:15:50
    quote: '„Wenn man lange genug wartet, wird alles irgendwann lustig"',
    attribution: '— Jakob Lundt',
    likes: 245,
    comments: 93,
    people: ['Jakob'],
  },
  {
    id: 16,
    type: 'image',
    timestamp: 4700, // 1:18:20
    title: 'Das Setup für nächste Woche',
    image: 'https://picsum.photos/seed/setup2/400/220',
    likes: 178,
    comments: 55,
    people: ['Klaas', 'Thomas'],
  },
  {
    id: 17,
    type: 'comment',
    timestamp: 4850, // 1:20:50
    title: 'Bitte mehr davon! Absolute Goldfolge.',
    attribution: 'Podcast Liebhaber',
    verified: true,
    likes: 421,
    comments: 108,
    people: ['Klaas'],
  },
  {
    id: 18,
    type: 'highlight',
    timestamp: 4950, // 1:22:30
    quote: '„Bis nächste Woche, ihr Lieben!"',
    attribution: '— Das ganze Team',
    likes: 534,
    comments: 156,
    people: ['Klaas', 'Jakob', 'Thomas'],
  },
];

// ============ State ============
const TOTAL_DURATION = 4989; // 1:23:09 in seconds
let currentTime = 0;
let isPlaying = false;
let isInFeedMode = false;
let isManualScrolling = false;
let controlsVisible = false;
let controlsHideTimeout = null;
let playbackInterval = null;
let scrollTimeout = null;
let currentLayout = 'vertical';
let playbackSpeed = 1;
let isAutoScrolling = false;

// ============ Dock Magnification Settings ============
const dockSettings = {
  maxScale: 2.2,
  minScale: 1.0,
  magnifyRadius: 0.08,
  falloffSharpness: 6
};

// ============ DOM Elements ============
const playerContainer = document.querySelector('.player-container');
const headerSection = document.querySelector('.header-section');
const contentFeed = document.querySelector('.content-feed');
const playPauseBtn = document.querySelector('.play-pause');
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.pause-icon');
const progressFill = document.querySelector('.progress-fill');
const progressBar = document.querySelector('.progress-bar');
const timelineIcons = document.querySelector('.timeline-icons');
const currentTimeEl = document.querySelector('.current-time');
const toggleBtns = document.querySelectorAll('.toggle-btn');
const speedOptionBtns = document.querySelectorAll('.speed-option');

// ============ Initialize ============
function init() {
  renderContentFeed();
  renderTimelineIcons();
  setupEventListeners();
  updateContentCards(); // Set initial active state
  updateFeedFades(); // Set initial fade state
}

// ============ Render Functions ============
function renderContentFeed() {
  contentFeed.innerHTML = contentItems.map(item => createContentCard(item)).join('');
}

function createContentCard(item) {
  const timeStr = formatTime(item.timestamp);
  const typeIcon = getTypeIcon(item.type);
  const typeLabel = item.type === 'highlight' ? 'Highlight' : item.type === 'image' ? 'Image' : 'Comment';

  let content = '';

  if (item.type === 'comment') {
    // Comment style with avatar
    content = `
      <div class="card-attribution-block">
        <img src="https://picsum.photos/seed/klaas/80/80" class="attribution-avatar">
        <div>
          <span class="attribution-name">${item.attribution} ${item.verified ? '<span class="verified-badge">✓</span>' : ''}</span>
          ${item.role ? `<span class="attribution-role">${item.role}</span>` : ''}
        </div>
      </div>
      ${item.title ? `<p class="card-title" style="margin-bottom: 12px;">${item.title}</p>` : ''}
    `;
  } else {
    if (item.title) {
      content += `<h3 class="card-title">${item.title}</h3>`;
    }
    if (item.image) {
      content += `<img src="${item.image}" alt="${item.title || 'Image'}" class="card-image">`;
    }
    if (item.quote) {
      content += `<p class="card-quote">${item.quote}</p>`;
    }
    if (item.attribution && item.type !== 'comment') {
      content += `<p class="card-attribution">${item.attribution}</p>`;
    }
  }

  return `
    <div class="content-card" data-id="${item.id}" data-timestamp="${item.timestamp}">
      <div class="card-header">
        <div class="card-type">
          ${typeIcon}
          <span>${typeLabel}</span>
        </div>
        <div class="card-timestamp" onclick="seekTo(${item.timestamp})">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          <span>${timeStr}</span>
        </div>
      </div>
      ${content}
      <div class="card-footer">
        <div class="card-stats">
          <div class="stat">
            <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            <span>${item.likes}</span>
          </div>
          <div class="stat">
            <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
            <span>${item.comments}</span>
          </div>
        </div>
        <div class="card-people">
          <div class="avatars">
            <img src="https://picsum.photos/seed/klaas/48/48" alt="Avatar">
            <img src="https://picsum.photos/seed/jakob/48/48" alt="Avatar">
          </div>
          <span class="people-names">Klaas <span style="color: #1da1f2">✓</span> und Weitere</span>
        </div>
      </div>
    </div>
  `;
}

function getTypeIcon(type) {
  switch (type) {
    case 'highlight':
      return '<svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';
    case 'image':
      return '<svg viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>';
    case 'comment':
      return '<svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>';
    default:
      return '';
  }
}

function renderTimelineIcons() {
  timelineIcons.innerHTML = contentItems.map(item => {
    const position = (item.timestamp / TOTAL_DURATION) * 100;
    const icon = getTimelineIcon(item.type);
    const iconClass = `${item.type}-icon`;

    return `
      <div class="timeline-icon ${iconClass}"
           data-timestamp="${item.timestamp}"
           data-id="${item.id}"
           style="left: ${position}%;"
           onclick="seekTo(${item.timestamp})">
        ${icon}
      </div>
    `;
  }).join('');
}

function getTimelineIcon(type) {
  switch (type) {
    case 'highlight':
      return '<svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';
    case 'image':
      return '<svg viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>';
    case 'comment':
      return '<svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>';
    default:
      return '';
  }
}

// ============ State Transitions ============
function enterFeedMode() {
  if (isInFeedMode) return;

  // Animate header to compact
  headerSection.classList.add('compact');

  // Show feed mode UI
  playerContainer.classList.add('feed-mode');

  isInFeedMode = true;

  // Update timeline icons based on current scroll position
  setTimeout(() => {
    updateTimelineIconsFromScroll();
  }, 100);
}

function exitFeedMode() {
  if (!isInFeedMode) return;

  headerSection.classList.remove('compact');
  playerContainer.classList.remove('feed-mode');
  isInFeedMode = false;
}

// ============ Playback Control ============
function togglePlayPause() {
  if (isPlaying) {
    pause();
  } else {
    play();
  }
}

function play() {
  isPlaying = true;
  playIcon.classList.add('hidden');
  pauseIcon.classList.remove('hidden');

  // Enter feed mode after short delay
  setTimeout(enterFeedMode, 400);

  // Start playback simulation
  startPlaybackInterval();
}

function startPlaybackInterval() {
  if (playbackInterval) clearInterval(playbackInterval);
  const intervalMs = 1000 / playbackSpeed;
  playbackInterval = setInterval(() => {
    currentTime += 1;
    if (currentTime >= TOTAL_DURATION) {
      currentTime = 0;
      pause();
      return;
    }
    updatePlaybackUI();
  }, intervalMs);
}

function pause() {
  isPlaying = false;
  playIcon.classList.remove('hidden');
  pauseIcon.classList.add('hidden');

  if (playbackInterval) {
    clearInterval(playbackInterval);
    playbackInterval = null;
  }
}

function seekTo(timestamp) {
  currentTime = timestamp;
  updatePlaybackUI();

  // Scroll to the relevant card
  const card = document.querySelector(`.content-card[data-timestamp="${timestamp}"]`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// ============ UI Updates ============
function updatePlaybackUI() {
  const progress = (currentTime / TOTAL_DURATION) * 100;

  // Update progress bar
  progressFill.style.width = `${progress}%`;

  // Update time display
  currentTimeEl.textContent = formatTime(currentTime);

  // Update content cards
  updateContentCards();

  // Auto-scroll feed immediately after highlighting (if not manually scrolling)
  if (!isManualScrolling && isInFeedMode) {
    autoScrollFeed();
  }
}

function updateContentCards() {
  const cards = document.querySelectorAll('.content-card');

  cards.forEach(card => {
    const timestamp = parseInt(card.dataset.timestamp);
    const nextCard = card.nextElementSibling;
    const nextTimestamp = nextCard ? parseInt(nextCard.dataset.timestamp) : TOTAL_DURATION;

    card.classList.remove('active', 'past');

    if (currentTime >= timestamp && currentTime < nextTimestamp) {
      card.classList.add('active');
    } else if (currentTime >= nextTimestamp) {
      card.classList.add('past');
    }
  });
}

function autoScrollFeed() {
  const activeCard = document.querySelector('.content-card.active');
  if (activeCard) {
    const feedRect = contentFeed.getBoundingClientRect();
    const cardRect = activeCard.getBoundingClientRect();

    // Check if card is not centered
    const cardCenter = cardRect.top + cardRect.height / 2;
    const feedCenter = feedRect.top + feedRect.height / 2;
    const offset = Math.abs(cardCenter - feedCenter);

    if (offset > 100) {
      // Mark as auto-scrolling to prevent scroll handler interference
      isAutoScrolling = true;
      activeCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Reset after scroll animation completes
      setTimeout(() => {
        isAutoScrolling = false;
      }, 500);
    }
  }
}

// ============ Event Listeners ============
function setupEventListeners() {
  // Play/Pause
  playPauseBtn.addEventListener('click', togglePlayPause);

  // Progress bar seek
  progressBar.addEventListener('click', handleProgressClick);

  // Manual scroll detection
  contentFeed.addEventListener('scroll', handleManualScroll);

  // Tap to show controls
  contentFeed.addEventListener('click', handleFeedTap);

  // Skip buttons
  document.querySelector('.skip-back')?.addEventListener('click', () => {
    seekTo(Math.max(0, currentTime - 15));
    resetControlsHideTimer();
  });

  document.querySelector('.skip-forward')?.addEventListener('click', () => {
    seekTo(Math.min(TOTAL_DURATION, currentTime + 15));
    resetControlsHideTimer();
  });

  // Reset hide timer on any control interaction
  document.querySelector('.controls')?.addEventListener('click', resetControlsHideTimer);

  // Layout toggle buttons
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const layout = btn.dataset.layout;
      if (layout !== currentLayout) {
        setFeedLayout(layout);
      }
    });
  });

  // Speed control buttons
  speedOptionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const speed = parseInt(btn.dataset.speed);
      setPlaybackSpeed(speed);
    });
  });
}

function setPlaybackSpeed(speed) {
  playbackSpeed = speed;

  // Update button states
  speedOptionBtns.forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.speed) === speed);
  });

  // Restart interval if playing
  if (isPlaying) {
    startPlaybackInterval();
  }
}

function setFeedLayout(layout) {
  currentLayout = layout;

  // Update toggle button states
  toggleBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.layout === layout);
  });

  // Update feed class
  if (layout === 'horizontal') {
    contentFeed.classList.add('horizontal');
  } else {
    contentFeed.classList.remove('horizontal');
  }

  // Reset scroll position and restore initial state
  contentFeed.scrollTo(0, 0);
  exitFeedMode();
  updateFeedFades();
}

function resetControlsHideTimer() {
  if (controlsVisible && controlsHideTimeout) {
    clearTimeout(controlsHideTimeout);
    controlsHideTimeout = setTimeout(hideControls, 4000);
  }
}

function handleProgressClick(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const percent = clickX / rect.width;
  seekTo(Math.floor(percent * TOTAL_DURATION));
}

function handleManualScroll() {
  // Always update timeline icons based on scroll position
  updateTimelineIconsFromScroll();
  updateFeedFades();

  // Skip manual scroll tracking if this was triggered by auto-scroll
  if (isAutoScrolling) {
    return;
  }

  isManualScrolling = true;
  contentFeed.classList.add('manual-scroll');

  // Enter feed mode when scrolling (compact header, hide controls)
  const scrollPos = currentLayout === 'horizontal' ? contentFeed.scrollLeft : contentFeed.scrollTop;
  if (scrollPos > 20) {
    enterFeedMode();
  } else if (scrollPos <= 5) {
    // Exit feed mode when scrolled back to start (show large header)
    exitFeedMode();
  }

  if (scrollTimeout) clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    isManualScrolling = false;
    contentFeed.classList.remove('manual-scroll');
  }, 3000);
}

function updateFeedFades() {
  if (currentLayout === 'horizontal') {
    // Horizontal layout - use scrollLeft
    const scrollLeft = contentFeed.scrollLeft;
    const scrollWidth = contentFeed.scrollWidth;
    const clientWidth = contentFeed.clientWidth;
    const scrollRight = scrollWidth - scrollLeft - clientWidth;

    // Show left fade only when scrolled right
    if (scrollLeft > 10) {
      contentFeed.classList.add('fade-left');
    } else {
      contentFeed.classList.remove('fade-left');
    }

    // Hide right fade when scrolled to end
    if (scrollRight < 10) {
      contentFeed.classList.add('no-fade-right');
    } else {
      contentFeed.classList.remove('no-fade-right');
    }

    // Clear vertical fade classes
    contentFeed.classList.remove('fade-top', 'no-fade-bottom');
  } else {
    // Vertical layout - use scrollTop
    const scrollTop = contentFeed.scrollTop;
    const scrollHeight = contentFeed.scrollHeight;
    const clientHeight = contentFeed.clientHeight;
    const scrollBottom = scrollHeight - scrollTop - clientHeight;

    // Show top fade only when scrolled down
    if (scrollTop > 10) {
      contentFeed.classList.add('fade-top');
    } else {
      contentFeed.classList.remove('fade-top');
    }

    // Hide bottom fade when scrolled to bottom
    if (scrollBottom < 10) {
      contentFeed.classList.add('no-fade-bottom');
    } else {
      contentFeed.classList.remove('no-fade-bottom');
    }

    // Clear horizontal fade classes
    contentFeed.classList.remove('fade-left', 'no-fade-right');
  }
}

function updateTimelineIconsFromScroll() {
  // Find which card is currently centered in the feed
  const cards = document.querySelectorAll('.content-card');
  const feedRect = contentFeed.getBoundingClientRect();

  let centeredCard = null;
  let closestDistance = Infinity;

  if (currentLayout === 'horizontal') {
    const feedCenter = feedRect.left + feedRect.width / 2;
    cards.forEach(card => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const distance = Math.abs(feedCenter - cardCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        centeredCard = card;
      }
    });
  } else {
    const feedCenter = feedRect.top + feedRect.height / 2;
    cards.forEach(card => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.top + cardRect.height / 2;
      const distance = Math.abs(feedCenter - cardCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        centeredCard = card;
      }
    });
  }

  if (centeredCard) {
    const centeredTimestamp = parseInt(centeredCard.dataset.timestamp);
    const focusProgress = centeredTimestamp / TOTAL_DURATION;
    applyDockMagnification(focusProgress);
  }
}

function applyDockMagnification(focusProgress) {
  const icons = document.querySelectorAll('.timeline-icon');
  const iconData = [];

  // Collect icon positions and find closest icon
  let closestIndex = 0;
  let closestDistance = Infinity;

  icons.forEach((icon, index) => {
    const timestamp = parseInt(icon.dataset.timestamp);
    const pos = timestamp / TOTAL_DURATION;
    const distance = Math.abs(focusProgress - pos);
    const direction = focusProgress > pos ? -1 : 1;
    iconData.push({ pos, distance, direction });

    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  });

  const { maxScale, minScale, magnifyRadius, falloffSharpness } = dockSettings;

  icons.forEach((icon, index) => {
    const { distance, direction } = iconData[index];
    const isClosest = index === closestIndex;

    // True Gaussian: e^(-k*x²) - sharp falloff like real macOS Dock
    const normalizedDistance = distance / magnifyRadius;
    const magnifyFactor = Math.exp(-falloffSharpness * normalizedDistance * normalizedDistance);

    let scale, opacity, translateX;

    // Only apply effect if factor is significant (>1% contribution)
    if (magnifyFactor > 0.01) {
      scale = minScale + (maxScale - minScale) * magnifyFactor;
      // Push neighboring icons outward proportionally to their scale increase
      const pushAmount = (scale - minScale) * 5;
      translateX = direction * pushAmount * (1 - magnifyFactor);
      opacity = isClosest ? 1 : 0.3 + (0.6 * magnifyFactor);
    } else {
      scale = minScale;
      translateX = 0;
      opacity = 0.3;
    }

    icon.style.transform = `translateX(${translateX}px) scale(${scale})`;
    icon.style.opacity = opacity;
  });
}

function updateDockSetting(setting, value) {
  dockSettings[setting] = parseFloat(value);
  // Update the display value
  const valueDisplay = document.getElementById(`${setting}-value`);
  if (valueDisplay) {
    valueDisplay.textContent = parseFloat(value).toFixed(2);
  }
  // Re-apply magnification with new settings
  updateTimelineIconsFromScroll();
}

function handleFeedTap(e) {
  if (!isInFeedMode) return;
  if (e.target.closest('.card-timestamp')) return;
  if (e.target.closest('.controls')) return; // Don't toggle when clicking controls

  toggleControlsVisibility();
}

function toggleControlsVisibility() {
  if (controlsVisible) {
    hideControls();
  } else {
    showControls();
  }
}

function showControls() {
  if (controlsVisible) return;

  playerContainer.classList.add('controls-visible');
  controlsVisible = true;

  // Reset hide timeout
  if (controlsHideTimeout) clearTimeout(controlsHideTimeout);
  controlsHideTimeout = setTimeout(hideControls, 4000);
}

function hideControls() {
  playerContainer.classList.remove('controls-visible');
  controlsVisible = false;
  if (controlsHideTimeout) clearTimeout(controlsHideTimeout);
}

// ============ Utilities ============
function formatTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

window.seekTo = seekTo;
document.addEventListener('DOMContentLoaded', init);

console.log('Podcast Player Prototype loaded');
