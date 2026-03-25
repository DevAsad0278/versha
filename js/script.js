console.log("Versha Birthday Script v2.0 Loading...");
document.addEventListener('DOMContentLoaded', () => {
    // --- Initializations ---
    const preloader = document.getElementById('preloader');
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    const enterBtn = document.getElementById('enter-btn');
    const themeBtn = document.getElementById('theme-btn');
    const sections = document.querySelectorAll('section');
    const dots = document.querySelectorAll('.dot');
    
    let currentSectionIndex = 0;
    let musicPlaying = false;

    // --- Preloader ---
    function hidePreloader() {
        gsap.to(preloader, {
            opacity: 0,
            duration: 1,
            onComplete: () => {
                preloader.style.display = 'none';
                initLandingAnimations();
                createStars();
            }
        });
    }

    if (document.readyState === 'complete') {
        hidePreloader();
    } else {
        window.addEventListener('load', hidePreloader);
    }


    // --- GSAP Animations ---
    function initLandingAnimations() {
        const tl = gsap.timeline();
        tl.from('.main-card', { y: 100, opacity: 0, duration: 1.5, ease: 'power4.out' })
          .from('.sparkle-text', { scale: 0.8, opacity: 0, duration: 1, ease: 'back.out(1.7)' }, '-=0.5')
          .from('.subtitle', { y: 20, opacity: 0, duration: 1 }, '-=0.5')
          .fromTo('#enter-btn', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(2)' }, '-=0.3');

        // Staggered reveal for reason cards on scroll (optional, gift opening is the main one)
        gsap.from('.reason-card', {
            scrollTrigger: {
                trigger: '.reasons-grid',
                start: 'top 80%',
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out'
        });
    }

    // --- Balloons ---
    function createBalloons() {
        const container = document.getElementById('balloon-container');
        if(!container || container.children.length > 0) return;
        
        const colors = ['#ff4d6d', '#ffb3c1', '#ffd7e0', '#ff8fa3', '#c9184a'];
        for (let i = 0; i < 30; i++) {
            const balloon = document.createElement('div');
            balloon.className = 'balloon';
            balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            balloon.style.left = Math.random() * 100 + 'vw';
            balloon.style.bottom = '-100px';
            container.appendChild(balloon);

            gsap.to(balloon, {
                y: -window.innerHeight - 200,
                x: '+=100',
                rotation: Math.random() * 45,
                duration: 10 + Math.random() * 10,
                delay: Math.random() * 5,
                repeat: -1,
                ease: 'power1.inOut'
            });
        }
    }

    // --- Background Stars ---
    function createStars() {
        const container = document.querySelector('.stars-container');
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 3}s`;
            container.appendChild(star);
        }
    }

    // --- Music Control ---
    musicToggle.addEventListener('click', () => {
        if (musicPlaying) {
            bgMusic.pause();
            musicToggle.innerHTML = '<span class="icon">🔇</span>';
        } else {
            bgMusic.play().catch(console.error);
            musicToggle.innerHTML = '<span class="icon">🎵</span>';
        }
        musicPlaying = !musicPlaying;
    });

    // --- Enter Button ---
    enterBtn.addEventListener('click', () => {
        console.log("Enter Surprise Clicked - Starting Music");
        if (!musicPlaying) {
            bgMusic.play().then(() => {
                console.log("Music Playing Successfully");
                musicToggle.innerHTML = '<span class="icon">🎵</span>';
                musicPlaying = true;
            }).catch(e => {
                console.warn("Audio play blocked or failed:", e);
                // Fallback: indicate it's muted or needs another click
            });
        }
        scrollToSection('wish');
    });

    // --- Celestial Galaxy ---
    const orbContainer = document.getElementById('wish-orb-container');
    const wishModal = document.getElementById('wish-modal');
    const modalContent = document.getElementById('modal-content');
    const closeModal = document.querySelector('.close-modal');

    const wishes = [
        "May your year be as bright as a star! 🌟",
        "You deserve all the happiness in the universe! 🌌",
        "Wishing you infinite joy and success! 🚀",
        "May your 28th March be magical! ✨",
        "You are the brightest light in our lives! 💖"
    ];

    function createOrbs() {
        if (!orbContainer || orbContainer.children.length > 0) return;
        wishes.forEach((wish, i) => {
            const orb = document.createElement('div');
            orb.className = 'wish-orb';
            orb.innerHTML = '✨';
            orb.style.animationDelay = `${i * 0.5}s`;
            orb.addEventListener('click', () => {
                modalContent.innerHTML = `<h3>Wish for Versha</h3><p>${wish}</p>`;
                wishModal.classList.remove('hidden');
                gsap.from(wishModal, { scale: 0.5, opacity: 0, duration: 0.5, ease: 'back.out' });
            });
            orbContainer.appendChild(orb);
            gsap.from(orb, { scale: 0, opacity: 0, duration: 1, delay: i * 0.2, ease: 'back.out' });
        });
    }

    if(closeModal) {
        closeModal.addEventListener('click', () => {
            gsap.to(wishModal, { scale: 0.5, opacity: 0, duration: 0.3, onComplete: () => wishModal.classList.add('hidden') });
        });
    }

    function initGalaxyCanvas() {
        const canvas = document.getElementById('galaxy-canvas');
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const stars = [];
        for(let i=0; i<200; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2,
                speed: Math.random() * 0.5
            });
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "white";
            stars.forEach(s => {
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
                ctx.fill();
                s.y -= s.speed;
                if(s.y < 0) s.y = canvas.height;
            });
            requestAnimationFrame(animate);
        }
        animate();
    }


    // --- Navigation ---
    window.scrollToSection = (sectionId) => {
        const target = document.getElementById(sectionId);
        gsap.to(window, {
            duration: 1.5,
            scrollTo: { y: target, autoKill: false },
            ease: 'power3.inOut'
        });
    };

    // --- Scroll Triggers ---
    ScrollTrigger.create({
        trigger: "#wish",
        onEnter: () => startWishTypewriter()
    });

    ScrollTrigger.create({
        trigger: "#galaxy",
        onEnter: () => {
            initGalaxyCanvas();
            createOrbs();
        }
    });

    ScrollTrigger.create({
        trigger: "#message",
        onEnter: () => initNebula()
    });

    ScrollTrigger.create({
        trigger: "#surprise",
        onEnter: () => {
            initFireworks();
            createBalloons();
        }
    });

    function updateDots(sectionId) {
        dots.forEach(dot => {
            dot.classList.toggle('active', dot.getAttribute('href') === `#${sectionId}`);
        });
    }

    // Refresh dots on scroll
    sections.forEach(section => {
        ScrollTrigger.create({
            trigger: section,
            start: "top center",
            end: "bottom center",
            onEnter: () => updateDots(section.id),
            onEnterBack: () => updateDots(section.id)
        });
    });


    // --- Typewriter Effect ---
    let typed = false;
    function startWishTypewriter() {
        if(typed) return;
        typed = true;
        new TypeIt("#wish-typing", {
            strings: ["Happy Birthday Versha! 🎂", "Wishing you a day filled with laughter, love, and all your favorite things. May this year be your best one yet! 🎉 ❤️"],
            speed: 50,
            cursor: true,
            waitUntilVisible: true,
        }).go();
        createHearts();
    }

    // --- Canvas Hearts ---
    function createHearts() {
        const layer = document.getElementById('hearts-layer');
        setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = Math.random() * 20 + 20 + 'px';
            heart.style.opacity = Math.random();
            layer.appendChild(heart);
            
            gsap.to(heart, {
                y: -1000,
                x: '+=100',
                rotation: 360,
                duration: 5 + Math.random() * 5,
                ease: 'none',
                onComplete: () => heart.remove()
            });
        }, 300);
    }

    // --- Theme Toggle ---
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        gsap.to(themeBtn, { rotation: isLight ? 180 : 0, duration: 0.5 });
    });

    // --- Fireworks Canvas ---
    function initFireworks() {
        const canvas = document.getElementById('fireworks-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        class Particle {
            constructor(x, y, color) {
                this.x = x;
                this.y = y;
                this.color = color;
                this.velocity = {
                    x: (Math.random() - 0.5) * 12,
                    y: (Math.random() - 0.5) * 12
                };
                this.opacity = 1;
                this.friction = 0.95;
                this.gravity = 0.1;
            }
            draw() {
                ctx.globalAlpha = this.opacity;
                ctx.beginPath();
                ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
            update() {
                this.velocity.x *= this.friction;
                this.velocity.y *= this.friction;
                this.velocity.y += this.gravity;
                this.x += this.velocity.x;
                this.y += this.velocity.y;
                this.opacity -= 0.01;
            }
        }

        function spawnFirework() {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height * 0.4;
            const color = `hsl(${Math.random() * 360}, 100%, 60%)`;
            for (let i = 0; i < 100; i++) {
                particles.push(new Particle(x, y, color));
            }
        }

        function animate() {
            ctx.fillStyle = document.body.classList.contains('light-mode') ? 'rgba(255, 240, 243, 0.2)' : 'rgba(13, 1, 21, 0.2)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p, i) => {
                if (p.opacity > 0) {
                    p.update();
                    p.draw();
                } else {
                    particles.splice(i, 1);
                }
            });
            requestAnimationFrame(animate);
        }
        
        setInterval(spawnFirework, 800);
        animate();
    }

    // --- Nebula BG ---
    function initNebula() {
        const canvas = document.getElementById('nebula-bg');
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        function drawNebula() {
            const grad = ctx.createRadialGradient(
                canvas.width/2, canvas.height/2, 0,
                canvas.width/2, canvas.height/2, Math.max(canvas.width, canvas.height)
            );
            const color1 = document.body.classList.contains('light-mode') ? '#ffb3c1' : '#2b1d31';
            const color2 = document.body.classList.contains('light-mode') ? '#fff0f3' : '#0d0115';
            
            grad.addColorStop(0, color1);
            grad.addColorStop(1, color2);
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Add some noise/clouds
            ctx.globalAlpha = 0.05;
            for(let i=0; i<20; i++) {
                ctx.beginPath();
                ctx.arc(Math.random()*canvas.width, Math.random()*canvas.height, Math.random()*200, 0, Math.PI*2);
                ctx.fillStyle = 'white';
                ctx.fill();
            }
        }
        drawNebula();
    }
});
