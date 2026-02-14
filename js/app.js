
document.addEventListener('DOMContentLoaded', () => {

    // ═══ VARIABLES ═══
    const intro = document.getElementById('introScreen');
    const musicContainer = document.getElementById('musicContainer');
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const playBtn = document.getElementById('playBtn');
    const progressBar = document.getElementById('progressBar');
    const currTimeEl = document.getElementById('currTime');
    const durTimeEl = document.getElementById('durTime');
    const vinylRecord = document.getElementById('vinylRecord');

    // ═══ INTRO LOGIC (TRIGGER AUDIO) ═══
    if (intro) {
        intro.addEventListener('click', () => {
            // 1. Hide Intro
            intro.classList.add('hide');
            setTimeout(() => intro.style.display = 'none', 1000);

            // 2. Launch Confetti
            launchConfetti();

            // 3. Play Music
            if (bgMusic) {
                bgMusic.volume = 0.5;
                bgMusic.play().then(() => {
                    // Start playing but DON'T expand player automatically
                    // Just show the play state in the collapsed UI controls if any

                    if (playBtn) playBtn.innerHTML = '❚❚';
                    if (vinylRecord) vinylRecord.classList.add('playing');
                }).catch(e => console.log("Audio play error:", e));
            }
        });
    }

    // ═══ MUSIC PLAYER CONTROLS ═══
    // Toggle Container
    if (musicToggle && musicContainer) {
        musicToggle.addEventListener('click', () => {
            musicContainer.classList.toggle('active');
            musicToggle.textContent = musicContainer.classList.contains('active') ? '✕' : '♫';
        });
    }

    // Play/Pause Button
    if (playBtn && bgMusic) {
        playBtn.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play();
                playBtn.innerHTML = '❚❚';
                if (vinylRecord) vinylRecord.classList.add('playing');
            } else {
                bgMusic.pause();
                playBtn.innerHTML = '▶';
                if (vinylRecord) vinylRecord.classList.remove('playing');
            }
        });
    }

    // Update Progress Bar & Time
    if (bgMusic && progressBar) {
        // Set Duration when metadata loads
        bgMusic.addEventListener('loadedmetadata', () => {
            const duration = bgMusic.duration;
            if (!isNaN(duration)) {
                progressBar.max = duration;
                if (durTimeEl) durTimeEl.textContent = formatTime(duration);
            }
        });

        bgMusic.addEventListener('timeupdate', () => {
            const { currentTime, duration } = bgMusic;
            if (!isNaN(duration)) {
                progressBar.value = currentTime;

                // Update Time Text
                if (currTimeEl) currTimeEl.textContent = formatTime(currentTime);
                // Fallback for duration if not set
                if (durTimeEl && (durTimeEl.textContent === '--:--' || durTimeEl.textContent === '')) {
                    durTimeEl.textContent = formatTime(duration);
                    progressBar.max = duration;
                }
            }
        });

        // Seek Functionality
        progressBar.addEventListener('input', () => {
            bgMusic.currentTime = progressBar.value;
        });
    }

    // Format Time Helper (mm:ss)
    function formatTime(time) {
        if (isNaN(time)) return '0:00';
        const min = Math.floor(time / 60);
        const sec = Math.floor(time % 60);
        return `${min}:${sec < 10 ? '0' + sec : sec}`;
    }

    // ═══ VISUAL EFFECTS (Particles, Hearts, etc.) ═══

    // Intro Particles
    const introParticles = document.getElementById('introParticles');
    if (introParticles) {
        for (let i = 0; i < 40; i++) {
            const p = document.createElement('div');
            p.className = 'intro-particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = Math.random() * 100 + '%';
            p.style.animationDelay = Math.random() * 6 + 's';
            p.style.animationDuration = (4 + Math.random() * 4) + 's';
            introParticles.appendChild(p);
        }
    }

    // Floating Hearts Background
    const heartsBg = document.getElementById('heartsBg');
    const heartSymbols = ['❤️', '💕', '💗', '💖', '🩷', '♥', '💘'];
    function createFloatingHeart() {
        if (!heartsBg) return;
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (6 + Math.random() * 8) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
        heartsBg.appendChild(heart);
        setTimeout(() => heart.remove(), 16000);
    }
    setInterval(createFloatingHeart, 700);

    // Cursor Trail
    document.addEventListener('mousemove', (e) => {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.textContent = '♥';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        trail.style.color = `hsl(${340 + Math.random() * 30}, 80%, ${60 + Math.random() * 20}%)`;
        document.body.appendChild(trail);
        requestAnimationFrame(() => {
            trail.style.opacity = '0';
            trail.style.transform = `translateY(-30px) scale(0)`;
            trail.style.transition = 'all 0.8s ease-out';
        });
        setTimeout(() => trail.remove(), 900);
    });

    // Sparkles
    const sparklesEl = document.getElementById('sparkles');
    if (sparklesEl) {
        for (let i = 0; i < 25; i++) {
            const s = document.createElement('div');
            s.className = 'sparkle';
            s.style.left = Math.random() * 100 + '%';
            s.style.top = Math.random() * 100 + '%';
            s.style.animationDelay = Math.random() * 3 + 's';
            s.style.animationDuration = (2 + Math.random() * 2) + 's';
            sparklesEl.appendChild(s);
        }
    }

    // ═══ SCROLL ANIMATIONS ═══
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    cards.forEach(c => observer.observe(c));

    // ═══ TYPING EFFECT ═══
    const message = "Carmen Daniella, desde que llegaste a mi vida todo cambió para bien. Eres la razón de mis sonrisas, la dueña de mis suspiros y la persona con la que quiero compartir cada segundo. No existe un lugar en el mundo donde no quiera estar si tú estás ahí. Te amo infinitamente, hoy y siempre.";
    const typingEl = document.getElementById('typingText');
    let charIndex = 0;

    if (typingEl) {
        const typeObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                const interval = setInterval(() => {
                    if (charIndex < message.length) {
                        typingEl.textContent += message[charIndex];
                        charIndex++;
                    } else clearInterval(interval);
                }, 30);
                typeObserver.disconnect();
            }
        });
        typeObserver.observe(typingEl);
    }

    // ═══ COUNTDOWN ═══
    function updateCountdown() {
        const cDays = document.getElementById('cDays');
        if (!cDays) return;

        const now = new Date();
        let target = new Date(now.getFullYear(), 1, 14); // Feb 14
        if (now > target) target.setFullYear(target.getFullYear() + 1);

        const diff = target - now;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('cDays').textContent = String(days).padStart(2, '0');
        document.getElementById('cHours').textContent = String(hours).padStart(2, '0');
        document.getElementById('cMins').textContent = String(mins).padStart(2, '0');
        document.getElementById('cSecs').textContent = String(secs).padStart(2, '0');

        if (days === 0 && hours === 0 && mins === 0 && secs === 0) {
            document.getElementById('cDays').textContent = '❤️';
            document.getElementById('cHours').textContent = '❤️';
            document.getElementById('cMins').textContent = '❤️';
            document.getElementById('cSecs').textContent = '❤️';
        }
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ═══ LIGHTBOX ═══
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');

    window.openLightbox = function (src) {
        if (lightbox && lightboxImg) {
            lightboxImg.src = src;
            lightbox.classList.add('active');
        }
    }

    if (lightbox) {
        lightbox.addEventListener('click', () => lightbox.classList.remove('active'));
    }

    // ═══ UTILS: CONFETTI ═══
    function launchConfetti() {
        const container = document.getElementById('confettiContainer');
        if (!container) return;

        const colors = ['#e8354a', '#ff6b81', '#ffb3c1', '#fde2e6', '#d4a853', '#fff'];
        const shapes = ['❤️', '💖', '✨', '🩷', '💕', '💘', '🌹'];

        for (let i = 0; i < 100; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.textContent = Math.random() > 0.4 ? shapes[Math.floor(Math.random() * shapes.length)] : '';
            c.style.left = Math.random() * 100 + '%';
            c.style.fontSize = (0.8 + Math.random()) + 'rem';

            if (!c.textContent) {
                c.style.width = (6 + Math.random() * 8) + 'px';
                c.style.height = (6 + Math.random() * 8) + 'px';
                c.style.background = colors[Math.floor(Math.random() * colors.length)];
                c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            }

            c.style.animation = `confettiFall ${2 + Math.random() * 3}s ease-out ${Math.random() * 0.5}s forwards`;
            container.appendChild(c);
            setTimeout(() => c.remove(), 5000);
        }
    }

    // ═══ LOVE BUTTON ═══
    const loveBtn = document.getElementById('loveBtn');
    const btnText = document.getElementById('btnText');
    const loveMessages = [
        '¡Te amo con todo mi corazón! 💕',
        '¡Eres mi mundo entero! 💖',
        '¡Siempre juntos, mi amor! 💗',
        '¡Cada día te amo más! 🩷',
        '¡Eres lo mejor de mi vida! 💘',
        '¡Mi corazón es tuyo! ❤️'
    ];
    let clickCount = 0;

    if (loveBtn) {
        loveBtn.addEventListener('click', () => {
            if (btnText) {
                btnText.textContent = loveMessages[clickCount % loveMessages.length];
            }
            clickCount++;
            launchConfetti();

            for (let i = 0; i < 20; i++) {
                const h = document.createElement('div');
                h.textContent = '❤️';
                h.style.position = 'fixed';
                h.style.left = (loveBtn.getBoundingClientRect().left + Math.random() * loveBtn.offsetWidth) + 'px';
                h.style.top = loveBtn.getBoundingClientRect().top + 'px';
                h.style.fontSize = (1 + Math.random()) + 'rem';
                h.style.pointerEvents = 'none';
                h.style.zIndex = '10000';
                h.style.transition = 'all 1.5s ease-out';
                document.body.appendChild(h);

                requestAnimationFrame(() => {
                    h.style.transform = `translate(${(Math.random() - 0.5) * 300}px, ${-100 - Math.random() * 400}px) rotate(${Math.random() * 360}deg) scale(0)`;
                    h.style.opacity = '0';
                });

                setTimeout(() => h.remove(), 1600);
            }
        });
    }

    // ═══ DYNAMIC KEYFRAMES ═══
    const style = document.createElement('style');
    style.textContent = `
    @keyframes confettiFall {
      0% { transform: translateY(0) rotate(0deg); opacity: 1; top: -10px; }
      100% { transform: translateY(100vh) rotate(720deg); opacity: 0; top: 100vh; }
    }
  `;
    document.head.appendChild(style);

});
