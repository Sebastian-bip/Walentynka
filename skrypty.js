
        // Global state
        const APP = {
            mouse: { x: 0, y: 0 },
            cursor: { x: 0, y: 0 },
            ring: { x: 0, y: 0 },
            clicks: 0,
            loaded: false
        };

        // Heart pattern
        const HEART = [
            [0,0,1,1,0,0,0,0,0,1,1,0,0,0,0],
            [0,1,1,1,1,0,0,0,1,1,1,1,0,0,0],
            [1,1,1,1,1,1,0,1,1,1,1,1,1,0,0],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,0,0],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,0,0],
            [0,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
            [0,0,1,1,1,1,1,1,1,1,1,0,0,0,0],
            [0,0,0,1,1,1,1,1,1,1,0,0,0,0,0],
            [0,0,0,0,1,1,1,1,1,0,0,0,0,0,0],
            [0,0,0,0,0,1,1,1,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],
        ];

        // Utilities
        const lerp = (a, b, t) => a + (b - a) * t;
        const debounce = (fn, ms) => {
            let timeout;
            return (...args) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => fn(...args), ms);
            };
        };

        // Cursor
        const cursorEl = document.getElementById('cursor');
        const ringEl = document.getElementById('cursor-ring');

        document.addEventListener('mousemove', e => {
            APP.mouse.x = e.clientX;
            APP.mouse.y = e.clientY;
        }, { passive: true });

        function updateCursor() {
            APP.cursor.x = lerp(APP.cursor.x, APP.mouse.x, 1);
            APP.cursor.y = lerp(APP.cursor.y, APP.mouse.y, 1);
            APP.ring.x = lerp(APP.ring.x, APP.mouse.x, 0.1);
            APP.ring.y = lerp(APP.ring.y, APP.mouse.y, 0.1);

            cursorEl.style.transform = `translate(${APP.cursor.x}px, ${APP.cursor.y}px) translate(-50%, -50%)`;
            ringEl.style.transform = `translate(${APP.ring.x}px, ${APP.ring.y}px) translate(-50%, -50%)`;

            requestAnimationFrame(updateCursor);
        }
        updateCursor();

        document.querySelectorAll('a, button, canvas, .glass, .reason, .gallery-item').forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-active'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-active'));
        });

        // Hearts canvas
        const canvas = document.getElementById('hearts-canvas');
        const ctx = canvas.getContext('2d', { alpha: true });

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', debounce(resizeCanvas, 250));

        class HeartParticle {
            constructor() {
                this.reset();
                this.y = Math.random() * -canvas.height;
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = -100;
                this.size = Math.random() * 30 + 20;
                this.speed = Math.random() * 1.5 + 0.5;
                this.opacity = Math.random() * 0.4 + 0.3;
                this.rotation = Math.random() * Math.PI * 2;
                this.rotSpeed = (Math.random() - 0.5) * 0.02;
                this.wobble = Math.random() * Math.PI * 2;
                this.wobbleSpeed = Math.random() * 0.03;
                this.color = ['#ff6b9d', '#c44569', '#ffa8c6'][Math.floor(Math.random() * 3)];
            }

            update() {
                this.y += this.speed;
                this.rotation += this.rotSpeed;
                this.wobble += this.wobbleSpeed;
                this.x += Math.sin(this.wobble) * 0.5;
                if (this.y > canvas.height + 100) this.reset();
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                ctx.globalAlpha = this.opacity;

                const px = this.size / 15;
                ctx.fillStyle = this.color;

                for (let row = 0; row < HEART.length; row++) {
                    for (let col = 0; col < HEART[row].length; col++) {
                        if (HEART[row][col] === 1) {
                            ctx.fillRect(
                                col * px - (15 * px) / 2,
                                row * px - (11 * px) / 2,
                                px, px
                            );
                        }
                    }
                }
                ctx.restore();
            }
        }

        const hearts = Array.from({ length: 15 }, () => new HeartParticle());

        function animateHearts() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            hearts.forEach(h => {
                h.update();
                h.draw();
            });
            requestAnimationFrame(animateHearts);
        }
        animateHearts();

        // Pixel heart
        const heartCanvas = document.getElementById('pixel-heart');
        const heartCtx = heartCanvas.getContext('2d');
        const counterEl = document.getElementById('counter');

        let scale = 1;
        let pulse = 0;
        let glow = 0;

        function drawHeart() {
            heartCtx.clearRect(0, 0, 400, 400);
            heartCtx.save();
            heartCtx.translate(200, 200);

            if (glow > 0) {
                heartCtx.shadowColor = '#ff6b9d';
                heartCtx.shadowBlur = 30 * glow;
            }

            const px = 20 * scale;

            for (let row = 0; row < HEART.length; row++) {
                for (let col = 0; col < HEART[row].length; col++) {
                    if (HEART[row][col] === 1) {
                        const grad = heartCtx.createLinearGradient(
                            col * px - (15 * px) / 2, row * px - (11 * px) / 2,
                            col * px - (15 * px) / 2 + px, row * px - (11 * px) / 2 + px
                        );
                        grad.addColorStop(0, '#ff6b9d');
                        grad.addColorStop(1, '#c44569');
                        heartCtx.fillStyle = grad;
                        heartCtx.fillRect(
                            col * px - (15 * px) / 2,
                            row * px - (11 * px) / 2,
                            px, px
                        );
                    }
                }
            }
            heartCtx.restore();
        }

        function animateHeart() {
            pulse += 0.02;
            scale = 1 + Math.sin(pulse) * 0.05;
            glow *= 0.95;
            drawHeart();
            requestAnimationFrame(animateHeart);
        }
        animateHeart();

        heartCanvas.addEventListener('click', () => {
            APP.clicks++;
            counterEl.textContent = `${APP.clicks} ❤`;
            glow = 1;

            if (typeof anime !== 'undefined') {
                anime({
                    targets: heartCanvas,
                    scale: [1, 1.15, 1],
                    duration: 400,
                    easing: 'easeOutElastic(1, .6)'
                });
            }
        });

        // Loading
        const loadingEl = document.getElementById('loading');
        const loadingCanvas = document.getElementById('loading-canvas');
        const loadingCtx = loadingCanvas.getContext('2d');
        const loadingFillEl = document.getElementById('loading-fill');

        let loadPulse = 0;
        function animateLoading() {
            if (APP.loaded) return;

            loadPulse += 0.05;
            const s = 1 + Math.sin(loadPulse) * 0.2;

            loadingCtx.clearRect(0, 0, 80, 80);
            loadingCtx.save();
            loadingCtx.translate(40, 40);

            const px = 5 * s;
            loadingCtx.fillStyle = '#ff6b9d';

            for (let row = 0; row < HEART.length; row++) {
                for (let col = 0; col < HEART[row].length; col++) {
                    if (HEART[row][col] === 1) {
                        loadingCtx.fillRect(
                            col * px - (15 * px) / 2,
                            row * px - (11 * px) / 2,
                            px, px
                        );
                    }
                }
            }

            loadingCtx.restore();
            requestAnimationFrame(animateLoading);
        }
        animateLoading();

        let progressLoad = 0;
        const loadInterval = setInterval(() => {
            progressLoad += Math.random() * 15;
            if (progressLoad >= 100) {
                progressLoad = 100;
                clearInterval(loadInterval);
                setTimeout(() => {
                    APP.loaded = true;
                    loadingEl.classList.add('hide');
                    init();
                }, 500);
            }
            loadingFillEl.style.width = progressLoad + '%';
        }, 150);

        // Scroll effects
        const progressBarEl = document.getElementById('progress-bar');
        const scrollHintEl = document.getElementById('scroll-hint');
        const navEl = document.getElementById('nav');

        window.addEventListener('scroll', debounce(() => {
            const scrolled = window.pageYOffset;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const pct = (scrolled / height) * 100;
            
            progressBarEl.style.width = pct + '%';
            
            if (scrolled > 100) {
                scrollHintEl.classList.add('hide');
                navEl.classList.add('scrolled');
            } else {
                scrollHintEl.classList.remove('hide');
                navEl.classList.remove('scrolled');
            }
        }, 16), { passive: true });

        // Intersection Observer
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    
                    if (typeof anime !== 'undefined') {
                        anime({
                            targets: el,
                            opacity: [0, 1],
                            translateY: [30, 0],
                            translateX: el.classList.contains('timeline-item') ? 
                                (Array.from(el.parentElement.children).indexOf(el) % 2 === 0 ? [-30, 0] : [30, 0]) : 0,
                            scale: el.classList.contains('gallery-item') ? [0.9, 1] : [1, 1],
                            duration: 800,
                            easing: 'easeOutCubic'
                        });
                    } else {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0) translateX(0) scale(1)';
                    }
                    
                    observer.unobserve(el);
                }
            });
        }, observerOptions);

        // Init
        function init() {
            console.log('✨ Initializing...');

            // Hero animations
            if (typeof anime !== 'undefined') {
                anime.timeline({ easing: 'easeOutExpo' })
                    .add({ targets: '.hero-title', opacity: [0, 1], translateY: [100, 0], duration: 1200 })
                    .add({ targets: '.hero-subtitle', opacity: [0, 1], translateY: [50, 0], duration: 1000 }, '-=800')
                    .add({ targets: '.cta', opacity: [0, 1], scale: [0.8, 1], duration: 800 }, '-=600');
            } else {
                document.querySelector('.hero-title').style.opacity = '1';
                document.querySelector('.hero-subtitle').style.opacity = '1';
                document.querySelector('.cta').style.opacity = '1';
            }

            // Typed.js
            if (typeof Typed !== 'undefined') {
                new Typed('#typed', {
                    strings: ['Kocham Cię...', 'Myślę o Tobie...', 'Jesteś wyjątkowa...', 'Dziękuję, że jesteś...'],
                    typeSpeed: 60,
                    backSpeed: 40,
                    backDelay: 2000,
                    loop: true,
                    cursorChar: '|'
                });
            }

            // Observe elements
            document.querySelectorAll('.letter p, .letter-signature, .reason, .timeline-item, .gallery-item, #pixel-heart').forEach(el => {
                observer.observe(el);
            });

            // Smooth scroll
            document.querySelectorAll('a[href^="#"]').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const target = document.querySelector(link.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            });

            console.log('💝 Ready!');
        }

        console.log('Valentine App v4.0 - TESTED');
