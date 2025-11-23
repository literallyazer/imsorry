// Custom Cursor - Disabled

// Splash Screen Typing Animation
const splashLines = document.querySelectorAll('.splash-typing');
const splashHint = document.querySelector('.splash-hint');
const splashBtn = document.querySelector('.splash-button');

function typeSplashLines(lines, index) {
    if (index >= lines.length) {
        // Show hint and button after typing is done
        setTimeout(() => {
            splashHint.classList.add('visible');
            document.querySelector('.splash-device-hint').classList.add('visible');
            splashBtn.classList.add('visible');
        }, 300);
        return;
    }
    
    const line = lines[index];
    const text = line.getAttribute('data-text');
    line.textContent = '';
    line.classList.add('active');
    
    let charIndex = 0;
    const typeInterval = setInterval(() => {
        if (charIndex < text.length) {
            line.textContent += text[charIndex];
            charIndex++;
        } else {
            clearInterval(typeInterval);
            line.classList.remove('active');
            line.classList.add('done');
            setTimeout(() => typeSplashLines(lines, index + 1), 400);
        }
    }, 40);
}

// Start splash typing on load
setTimeout(() => typeSplashLines(splashLines, 0), 300);

// Splash Screen Handler
const splashScreen = document.querySelector('.splash-screen');
const splashButton = document.querySelector('.splash-button');
const mainContent = document.querySelector('main');

// Hide main content initially
mainContent.style.opacity = '0';
  mainContent.style.visibility = 'hidden';

splashButton.addEventListener('click', () => {
    splashScreen.classList.add('fade-out');
    
    setTimeout(() => {
        splashScreen.style.display = 'none';
        mainContent.style.transition = 'opacity 1s ease, visibility 0s';
        mainContent.style.visibility = 'visible';
        mainContent.style.opacity = '1';
        
        // Start animations after splash is gone
        initAnimations();
    }, 1000);
});

function initAnimations() {
    // Cursor hover states
    const interactives = document.querySelectorAll('button, .reveal-card, a');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });

    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero 3D reveal
    gsap.to('.line', {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: 'power4.out',
        delay: 0.5
    });

    gsap.to('.subtitle', {
        opacity: 1,
        delay: 1.3,
        duration: 1
    });

    gsap.to('.timeline-badge', {
        opacity: 1,
        delay: 1.8,
        duration: 1.2,
        ease: 'power2.out'
    });

    gsap.to('.scroll-indicator', {
        opacity: 1,
        delay: 2.2,
        duration: 1
    });

    // Scroll progress percentage
    const progressText = document.querySelector('.scroll-progress-text');
    ScrollTrigger.create({
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
            const progress = Math.round(self.progress * 100);
            progressText.textContent = `${progress}%`;
            if (progress > 5) {
                progressText.classList.add('visible');
            } else {
                progressText.classList.remove('visible');
            }
        }
    });

    // Progress bar
    gsap.to('.progress-bar', {
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3
        },
        width: '100%'
    });

    // Typewriter effect for chapter titles
    const typewriterTitles = document.querySelectorAll('.typewriter-title');
    
    typewriterTitles.forEach(title => {
        const text = title.getAttribute('data-text');
        const lines = text.split('|');
        title.innerHTML = ''; // Clear existing content
        
        lines.forEach(line => {
            const span = document.createElement('span');
            span.classList.add('typing-line');
            span.textContent = line;
            title.appendChild(span);
        });
        
        ScrollTrigger.create({
            trigger: title,
            start: 'top 70%',
            once: true,
            onEnter: () => {
                title.classList.add('typing');
                typeWriterEffect(title);
            }
        });
    });
    
    function typeWriterEffect(element) {
        const lines = element.querySelectorAll('.typing-line');
        let currentLine = 0;
        
        function typeLine() {
            if (currentLine >= lines.length) return;
            
            const line = lines[currentLine];
            const text = line.textContent;
            line.textContent = '';
            line.classList.add('active');
            
            let charIndex = 0;
            const typeInterval = setInterval(() => {
                if (charIndex < text.length) {
                    line.textContent += text[charIndex];
                    charIndex++;
                } else {
                    clearInterval(typeInterval);
                    line.classList.remove('active');
                    line.classList.add('done');
                    currentLine++;
                    setTimeout(typeLine, 100); // Delay before next line
                }
            }, 25); // Typing speed
        }
        
        typeLine();
    }

    // Reveal cards on scroll with enhanced effects
    gsap.utils.toArray('.reveal-card').forEach((card, index) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 50%',
                scrub: 1
            },
            opacity: 1,
            x: 0
        });

        // Special shimmer effect on hover
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });

    // Finale typing animation
    ScrollTrigger.create({
        trigger: '.finale',
        start: 'top 60%',
        once: true,
        onEnter: () => {
            const messages = document.querySelectorAll('.typing-message');
            typeMessages(messages, 0);
        }
    });

    function typeMessages(messages, index) {
        if (index >= messages.length) return;
        
        const message = messages[index];
        const text = message.getAttribute('data-text');
        message.textContent = '';
        message.classList.add('active');
        
        let charIndex = 0;
        const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
                message.textContent += text[charIndex];
                charIndex++;
            } else {
                clearInterval(typeInterval);
                message.classList.remove('active');
                message.classList.add('done');
                setTimeout(() => typeMessages(messages, index + 1), 150);
            }
        }, 20);
    }

    // Magnetic button effect
    const finalCta = document.querySelector('.final-cta');
    if (finalCta) {
        finalCta.addEventListener('mousemove', (e) => {
            const rect = finalCta.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(finalCta, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        finalCta.addEventListener('mouseleave', () => {
            gsap.to(finalCta, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    }
}

// WebGL Fluid Simulation
const canvas = document.getElementById('fluid');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Particle Cloud
const particlesGeometry = new THREE.BufferGeometry();
const count = 5000;
const positions = new Float32Array(count * 3);
const colors = new Float32Array(count * 3);

for(let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 40;
    positions[i + 1] = (Math.random() - 0.5) * 40;
    positions[i + 2] = (Math.random() - 0.5) * 40;
    
    colors[i] = 1;
    colors[i + 1] = 0.2;
    colors[i + 2] = 0.4;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.03,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

camera.position.z = 10;

// Mouse influence
let targetRotationX = 0, targetRotationY = 0;

document.addEventListener('mousemove', (e) => {
    targetRotationX = ((e.clientY / window.innerHeight) - 0.5) * 0.5;
    targetRotationY = ((e.clientX / window.innerWidth) - 0.5) * 0.5;
});

// Animation
const clock = new THREE.Clock();

function animateFluid() {
    const elapsed = clock.getElapsedTime();
    
    particles.rotation.x += (targetRotationX - particles.rotation.x) * 0.05;
    particles.rotation.y += (targetRotationY - particles.rotation.y) * 0.05;
    particles.rotation.z = elapsed * 0.02;
    
    // Wave motion
    const posArray = particlesGeometry.attributes.position.array;
    for(let i = 0; i < count; i++) {
        const i3 = i * 3;
        const x = posArray[i3];
        const z = posArray[i3 + 2];
        posArray[i3 + 1] = Math.sin(elapsed + x) * Math.cos(elapsed + z) * 0.5;
    }
    particlesGeometry.attributes.position.needsUpdate = true;
    
    renderer.render(scene, camera);
    requestAnimationFrame(animateFluid);
}

animateFluid();

// Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero 3D reveal
gsap.to('.line', {
    opacity: 1,
    y: 0,
    rotateX: 0,
    duration: 1.5,
    stagger: 0.3,
    ease: 'power4.out',
    delay: 0.5
});

// Progress bar
gsap.to('.progress-bar', {
    scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5
    },
    width: '100%'
});

// Reveal cards with stagger
const cards = document.querySelectorAll('.reveal-card');

cards.forEach((card, i) => {
    gsap.to(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 20%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        x: 0,
        duration: 1,
        delay: i * 0.1,
        ease: 'power3.out'
    });
});

// Chapter color morphing
const chapters = document.querySelectorAll('.chapter');
const colorSchemes = [
    { particle: [1, 0.2, 0.4], accent: '#ff3366' },
    { particle: [0.2, 0.4, 1], accent: '#3366ff' },
    { particle: [0.2, 1, 0.6], accent: '#00ff88' }
];

chapters.forEach((chapter, i) => {
    ScrollTrigger.create({
        trigger: chapter,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
            const colors = particlesGeometry.attributes.color.array;
            gsap.to({}, {
                duration: 1.5,
                onUpdate: function() {
                    const progress = this.progress();
                    for(let j = 0; j < count; j++) {
                        const j3 = j * 3;
                        colors[j3] += (colorSchemes[i].particle[0] - colors[j3]) * progress * 0.1;
                        colors[j3 + 1] += (colorSchemes[i].particle[1] - colors[j3 + 1]) * progress * 0.1;
                        colors[j3 + 2] += (colorSchemes[i].particle[2] - colors[j3 + 2]) * progress * 0.1;
                    }
                    particlesGeometry.attributes.color.needsUpdate = true;
                }
            });
            document.documentElement.style.setProperty('--accent', colorSchemes[i].accent);
        }
    });
});

// Magnetic CTA
const cta = document.querySelector('.final-cta');

cta.addEventListener('mousemove', (e) => {
    const rect = cta.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(cta, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.3,
        ease: 'power2.out'
    });
});

cta.addEventListener('mouseleave', () => {
    gsap.to(cta, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
});

// Particle intensity on CTA hover
cta.addEventListener('mouseenter', () => {
    gsap.to(particlesMaterial, { size: 0.04, opacity: 1, duration: 0.5 });
});

cta.addEventListener('mouseleave', () => {
    gsap.to(particlesMaterial, { size: 0.03, opacity: 0.8, duration: 0.5 });
});



// Particle intensity on CTA hover
cta.addEventListener('mouseenter', () => {
    gsap.to(particlesMaterial, { size: 0.04, opacity: 1, duration: 0.5 });
});

cta.addEventListener('mouseleave', () => {
    gsap.to(particlesMaterial, { size: 0.03, opacity: 0.8, duration: 0.5 });
});

// Modal Easter Egg
const secretTrigger = document.querySelector('.secret-trigger');
const modalOverlay = document.querySelector('.modal-overlay');
const modalClose = document.querySelector('.modal-close');

secretTrigger.addEventListener('click', () => {
    modalOverlay.classList.add('active');
});

modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});




