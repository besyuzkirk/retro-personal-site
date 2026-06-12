/* ═══════════════════════════════════════════════════════════════
   ★ RETRO 2000s PERSONAL WEBSITE - JAVASCRIPT ★
   ═══════════════════════════════════════════════════════════════ */

// ─── Starfield Background ───
(function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];
    const STAR_COUNT = 200;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createStars() {
        stars = [];
        for (let i = 0; i < STAR_COUNT; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                speed: Math.random() * 0.5 + 0.1,
                opacity: Math.random(),
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                color: ['#ffffff', '#aaccff', '#ccddff', '#88aaee', '#aabbcc'][Math.floor(Math.random() * 5)]
            });
        }
    }

    function drawStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        stars.forEach(star => {
            star.opacity += star.twinkleSpeed;
            if (star.opacity >= 1 || star.opacity <= 0.2) {
                star.twinkleSpeed *= -1;
            }

            star.y += star.speed;
            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = star.color;
            ctx.globalAlpha = Math.max(0.1, Math.min(1, star.opacity));
            ctx.fill();

            // Glow effect for bigger stars
            if (star.size > 1.5) {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2);
                ctx.fillStyle = star.color;
                ctx.globalAlpha = Math.max(0.02, star.opacity * 0.15);
                ctx.fill();
            }
        });

        ctx.globalAlpha = 1;
        requestAnimationFrame(drawStars);
    }

    resizeCanvas();
    createStars();
    drawStars();

    window.addEventListener('resize', () => {
        resizeCanvas();
        createStars();
    });
})();

// ─── Cursor Spark Trail ───
(function initCursorTrail() {
    const trailContainer = document.getElementById('cursor-trail');
    if (!trailContainer) return;

    const sparks = ['✦', '★', '·', '✶', '⋆', '+', '×'];
    const colors = ['#00ffff', '#39ff14', '#ffaa00', '#4d4dff', '#ffffff'];
    let lastTime = 0;
    const THROTTLE_MS = 60;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < THROTTLE_MS) return;
        lastTime = now;

        const star = document.createElement('div');
        star.className = 'trail-star';
        star.textContent = sparks[Math.floor(Math.random() * sparks.length)];
        star.style.left = (e.clientX - 7) + 'px';
        star.style.top = (e.clientY - 7) + 'px';
        star.style.color = colors[Math.floor(Math.random() * colors.length)];
        star.style.fontSize = (Math.random() * 10 + 8) + 'px';

        trailContainer.appendChild(star);

        setTimeout(() => {
            if (star.parentNode) {
                star.parentNode.removeChild(star);
            }
        }, 1000);
    });
})();

// ─── Clock Widget ───
(function initClock() {
    const timeEl = document.getElementById('clockTime');
    const dateEl = document.getElementById('clockDate');
    if (!timeEl || !dateEl) return;

    function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();

        timeEl.textContent = `${hours}:${minutes}:${seconds}`;
        dateEl.textContent = `${day}.${month}.${year}`;
    }

    updateClock();
    setInterval(updateClock, 1000);
})();

// ─── Visitor Counter (simulated with localStorage) ───
(function initVisitorCounter() {
    let count = localStorage.getItem('retroVisitorCount');
    if (!count) {
        count = Math.floor(Math.random() * 900) + 100; // Start with random number
    }
    count = parseInt(count) + 1;
    localStorage.setItem('retroVisitorCount', count);

    const countStr = String(count).padStart(6, '0');
    for (let i = 0; i < 6; i++) {
        const digitEl = document.getElementById('digit' + (i + 1));
        if (digitEl) {
            digitEl.textContent = countStr[i];
        }
    }
})();

// ─── Guestbook (localStorage based) ───
function addGuestbookEntry() {
    const nameInput = document.getElementById('guestName');
    const messageInput = document.getElementById('guestMessage');

    if (!nameInput || !messageInput) return;

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !message) {
        alert('⚠️ Please enter your name and message!');
        return;
    }

    // Get existing entries
    let entries = JSON.parse(localStorage.getItem('retroGuestbook') || '[]');

    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;

    entries.unshift({
        name: name,
        message: message,
        date: dateStr
    });

    // Keep max 50 entries
    if (entries.length > 50) entries = entries.slice(0, 50);

    localStorage.setItem('retroGuestbook', JSON.stringify(entries));

    // Clear inputs
    nameInput.value = '';
    messageInput.value = '';

    // Re-render
    renderGuestbook();
}

function renderGuestbook() {
    const container = document.getElementById('guestbookEntries');
    if (!container) return;

    let entries = JSON.parse(localStorage.getItem('retroGuestbook') || '[]');

    let html = '';

    entries.forEach(entry => {
        html += `
            <div class="guest-entry">
                <div class="guest-header">
                    <span class="guest-name">🌟 ${escapeHtml(entry.name)}</span>
                    <span class="guest-date">${escapeHtml(entry.date)}</span>
                </div>
                <div class="guest-msg">${escapeHtml(entry.message)}</div>
            </div>
        `;
    });

    if (entries.length === 0) {
        html = '<div class="guest-entry"><div class="guest-msg" style="text-align:center; color:#666699;">No entries yet — be the first! ✏️</div></div>';
    }

    container.innerHTML = html;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ─── Music Player ───
let isPlaying = false;

function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    const btn = document.getElementById('musicToggle');
    const bars = document.getElementById('musicBars');
    const nowPlaying = document.getElementById('nowPlaying');

    if (!audio || !btn) return;

    if (isPlaying) {
        audio.pause();
        btn.textContent = '▶ PLAY';
        nowPlaying.textContent = '♪ Paused:';
        bars.classList.remove('playing');
        isPlaying = false;
    } else {
        audio.play().then(() => {
            btn.textContent = '⏸ PAUSE';
            nowPlaying.textContent = '♪ Now playing:';
            bars.classList.add('playing');
            isPlaying = true;
        }).catch(err => {
            console.log('Audio play failed:', err);
        });
    }
}

// Play music on first click anywhere on the page
document.addEventListener('click', () => {
    const audio = document.getElementById('bgMusic');
    if (audio && !isPlaying) {
        toggleMusic();
    }
}, { once: true });


// ─── Initialize on load ───
document.addEventListener('DOMContentLoaded', () => {
    renderGuestbook();
    fetchWeather();
});

// ─── Weather Widget (wttr.in — free, no API key) ───
function fetchWeather() {
    const iconEl = document.getElementById('weatherIcon');
    const textEl = document.getElementById('weatherText');
    if (!iconEl || !textEl) return;

    let city = 'Istanbul';

    // Geolocation-based weather fetching
    fetch('https://ipapi.co/json/')
        .then(res => {
            if (!res.ok) throw new Error('IP API error');
            return res.json();
        })
        .then(loc => {
            if (loc && loc.city) {
                city = loc.city;
            }
            return fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
        })
        .catch(() => {
            // Fallback to default city
            return fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
        })
        .then(res => {
            if (!res.ok) throw new Error('Weather API error');
            return res.json();
        })
        .then(data => {
            if (!data.current_condition || !data.current_condition[0]) {
                throw new Error('Invalid response structure');
            }
            const current = data.current_condition[0];
            const temp = current.temp_C;
            const desc = current.weatherDesc[0].value;
            const code = parseInt(current.weatherCode);

            // Map weather code to emoji
            let emoji = '☀️';
            if (code >= 200 && code < 300) emoji = '⛈️';
            else if (code >= 300 && code < 600) emoji = '🌧️';
            else if (code >= 600 && code < 700) emoji = '❄️';
            else if (code >= 700 && code < 800) emoji = '🌫️';
            else if (code === 113) emoji = '☀️';
            else if (code === 116) emoji = '⛅';
            else if (code >= 119) emoji = '☁️';

            iconEl.textContent = emoji;
            textEl.innerHTML = `<strong>${city}</strong><br>${temp}°C · ${desc}`;
        })
        .catch(() => {
            iconEl.textContent = '☀️';
            textEl.innerHTML = 'Weather<br>unavailable';
        });
}

// ─── Smooth scroll for nav links ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ─── Random visitor counter increment (simulated "live" feel) ───
(function simulateLiveCounter() {
    setInterval(() => {
        let count = parseInt(localStorage.getItem('retroVisitorCount') || '0');
        if (Math.random() > 0.7) {
            count += Math.floor(Math.random() * 3) + 1;
            localStorage.setItem('retroVisitorCount', count);
            const countStr = String(count).padStart(6, '0');
            for (let i = 0; i < 6; i++) {
                const digitEl = document.getElementById('digit' + (i + 1));
                if (digitEl) {
                    digitEl.textContent = countStr[i];
                }
            }
        }
    }, 10000);
})();

// ─── Make Playlist Cards Fully Clickable ───
document.querySelectorAll('.playlist-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
        const link = card.querySelector('.playlist-link');
        if (link && e.target !== link && link.getAttribute('href') !== '#') {
            link.click();
        }
    });
});
