document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('toggle');
            });
        });
    }

    // Particles Animation
    const hero = document.querySelector('.hero');
    if (hero) {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.zIndex = '1';
        canvas.style.pointerEvents = 'none';
        hero.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let particlesArray;

        // Settings Variables and State
        let settings = {
            count: 100,
            speed: 2.0,
            size: 3.0,

            // Profile
            name: "Youssef Mohamed Morsi",
            role: "Artificial Intelligence Student | <span class='highlight'>Python Developer</span>",
            image: "youssef_profile.jpg",
            bio: "I am an Artificial Intelligence student with a strong passion for programming and problem-solving, highly skilled in Python and interested in building intelligent, real-world applications.",
            cv: "#",

            // Contact
            phone: "",
            email: "yousfmhmdmorsy@gmail.com",
            linkedin: "#",
            github: "#",

            // Theme
            theme: "dark"
        };

        // Load from LocalStorage
        const savedSettings = localStorage.getItem('youssef_portfolio_settings');
        if (savedSettings) {
            try {
                const parsed = JSON.parse(savedSettings);
                settings = { ...settings, ...parsed };
            } catch (e) { console.error("Error loading settings", e); }
        }

        // Apply Theme Immediately
        if (settings.theme === 'light') {
            document.body.classList.add('light-mode');
        }

        // --- DOM Elements ---
        // Settings UI
        const settingsBtn = document.getElementById('settingsBtn');
        const settingsPanel = document.getElementById('settingsPanel');
        const closeSettings = document.getElementById('closeSettings');
        const saveBtn = document.getElementById('saveSettings');
        const resetBtn = document.getElementById('resetSettings');
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        // Visuals Inputs
        const particleCountInput = document.getElementById('particleCount');
        const particleSpeedInput = document.getElementById('particleSpeed');
        const particleSizeInput = document.getElementById('particleSize');
        const countValue = document.getElementById('countValue');
        const speedValue = document.getElementById('speedValue');
        const sizeValue = document.getElementById('sizeValue');

        // Theme Input
        const checkboxTheme = document.getElementById('checkboxTheme');
        const themeLabel = document.getElementById('themeLabel');


        // Profile Inputs
        const inputName = document.getElementById('inputName');
        const inputRole = document.getElementById('inputRole');
        const inputImage = document.getElementById('inputImage');
        const inputBio = document.getElementById('inputBio');
        const inputCV = document.getElementById('inputCV');

        // Contact Inputs
        const inputPhone = document.getElementById('inputPhone');
        const inputEmail = document.getElementById('inputEmail');
        const inputLinkedin = document.getElementById('inputLinkedin');
        const inputGithub = document.getElementById('inputGithub');

        // Display Elements (Live Preview)
        const heroName = document.getElementById('heroName');
        const heroRole = document.getElementById('heroRole');
        const heroIntro = document.getElementById('heroIntro');
        const heroImgDisplay = document.querySelector('.hero-image img');
        const btnDownloadCV = document.getElementById('btnDownloadCV');

        const footerLinkedin = document.getElementById('footerLinkedin');
        const footerGithub = document.getElementById('footerGithub');
        const footerEmail = document.getElementById('footerEmail');
        const footerPhone = document.getElementById('footerPhone');


        // --- Functions ---

        function toggleSettings() {
            settingsPanel.classList.toggle('active');
        }

        function switchTab(e) {
            // Remove active class from all tabs
            tabBtns.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active to clicked
            e.target.classList.add('active');
            const tabName = e.target.getAttribute('data-tab');
            document.getElementById(tabName).classList.add('active');
        }

        function updateDOM() {
            // Profile
            if (heroName) heroName.textContent = settings.name;
            if (heroRole) heroRole.innerHTML = settings.role; // Allow innerHTML for span.highlight
            if (heroIntro) heroIntro.textContent = settings.bio;
            if (heroImgDisplay) heroImgDisplay.src = settings.image;

            // CV Button
            if (btnDownloadCV) {
                if (settings.cv && settings.cv !== "#") {
                    btnDownloadCV.href = settings.cv;
                    btnDownloadCV.style.display = 'inline-block';
                    btnDownloadCV.textContent = "Download CV";
                } else {
                    btnDownloadCV.style.display = 'none';
                }
            }

            // Contact
            if (footerLinkedin) footerLinkedin.href = settings.linkedin;
            if (footerGithub) footerGithub.href = settings.github;
            if (footerEmail) footerEmail.href = `mailto:${settings.email}`;

            // Phone Logic
            if (footerPhone) {
                if (settings.phone) {
                    footerPhone.style.display = 'inline-block';
                    footerPhone.href = `tel:${settings.phone}`;
                    // Ensure icon is inside if wiped
                    if (footerPhone.innerHTML.trim() === "") {
                        footerPhone.innerHTML = '<i class="fa-solid fa-phone"></i>';
                    }
                } else {
                    footerPhone.style.display = 'none';
                }
            }
        }

        function initInputs() {
            // Visuals
            if (particleCountInput) { particleCountInput.value = settings.count; countValue.textContent = settings.count; }
            if (particleSpeedInput) { particleSpeedInput.value = settings.speed * 10; speedValue.textContent = settings.speed.toFixed(1); }
            if (particleSizeInput) { particleSizeInput.value = settings.size * 10; sizeValue.textContent = settings.size.toFixed(1); }

            // Profile
            if (inputName) inputName.value = settings.name;
            if (inputRole) inputRole.value = settings.role;
            if (inputBio) inputBio.value = settings.bio;
            if (inputCV) inputCV.value = settings.cv;

            // Contact
            if (inputPhone) inputPhone.value = settings.phone;
            if (inputEmail) inputEmail.value = settings.email;
            if (inputLinkedin) inputLinkedin.value = settings.linkedin;
            if (inputGithub) inputGithub.value = settings.github;

            // Theme
            if (checkboxTheme) {
                checkboxTheme.checked = settings.theme === 'light';
                if (themeLabel) themeLabel.textContent = settings.theme === 'light' ? "Light" : "Dark";
            }
        }

        function saveState() {
            localStorage.setItem('youssef_portfolio_settings', JSON.stringify(settings));
            alert('Settings Saved Successfully!');
        }

        function resetState() {
            if (confirm("Are you sure you want to reset all settings to default?")) {
                localStorage.removeItem('youssef_portfolio_settings');
                location.reload();
            }
        }

        // --- Event Listeners ---
        if (settingsBtn) settingsBtn.addEventListener('click', toggleSettings);
        if (closeSettings) closeSettings.addEventListener('click', toggleSettings);
        if (saveBtn) saveBtn.addEventListener('click', saveState);
        if (resetBtn) resetBtn.addEventListener('click', resetState);

        tabBtns.forEach(btn => btn.addEventListener('click', switchTab));

        // Real-time Inputs Listeners
        if (inputName) inputName.addEventListener('input', (e) => { settings.name = e.target.value; updateDOM(); });
        if (inputRole) inputRole.addEventListener('input', (e) => { settings.role = e.target.value; updateDOM(); });
        if (inputBio) inputBio.addEventListener('input', (e) => { settings.bio = e.target.value; updateDOM(); });
        if (inputCV) inputCV.addEventListener('input', (e) => { settings.cv = e.target.value; updateDOM(); });

        if (inputPhone) inputPhone.addEventListener('input', (e) => { settings.phone = e.target.value; updateDOM(); });
        if (inputEmail) inputEmail.addEventListener('input', (e) => { settings.email = e.target.value; updateDOM(); });
        if (inputLinkedin) inputLinkedin.addEventListener('input', (e) => { settings.linkedin = e.target.value; updateDOM(); });
        if (inputGithub) inputGithub.addEventListener('input', (e) => { settings.github = e.target.value; updateDOM(); });

        // Image Upload
        if (inputImage) {
            inputImage.addEventListener('change', function () {
                const file = this.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function (e) {
                        settings.image = e.target.result;
                        updateDOM();
                    }
                    reader.readAsDataURL(file);
                }
            });
        }

        // Particle Inputs
        if (particleCountInput) {
            particleCountInput.addEventListener('input', (e) => {
                settings.count = parseInt(e.target.value);
                countValue.textContent = settings.count;
                adjustParticleCount();
            });
        }
        if (particleSpeedInput) {
            particleSpeedInput.addEventListener('input', (e) => {
                let val = parseInt(e.target.value);
                settings.speed = val / 10;
                speedValue.textContent = settings.speed.toFixed(1);
            });
        }
        if (particleSizeInput) {
            particleSizeInput.addEventListener('input', (e) => {
                let val = parseInt(e.target.value);
                settings.size = val / 10;
                sizeValue.textContent = settings.size.toFixed(1);
            });
        }

        // Theme Toggle
        if (checkboxTheme) {
            checkboxTheme.addEventListener('change', (e) => {
                if (e.target.checked) {
                    document.body.classList.add('light-mode');
                    settings.theme = 'light';
                    themeLabel.textContent = "Light";
                } else {
                    document.body.classList.remove('light-mode');
                    settings.theme = 'dark';
                    themeLabel.textContent = "Dark";
                }
                saveState();
            });
        }

        // Share Button Logic
        const shareBtn = document.getElementById('shareBtn');
        if (shareBtn) {
            shareBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const url = window.location.href;
                navigator.clipboard.writeText(url).then(() => {
                    alert("Link copied to clipboard: " + url + "\n\nNote: If this is a local file (file:///), others cannot access it. You need to host it on GitHub Pages or Netlify.");
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                });
            });
        }

        // Initialize
        initInputs();
        updateDOM();

        // --- Particle System (Restored) ---
        function setCanvasSize() {
            canvas.width = hero.offsetWidth;
            canvas.height = hero.offsetHeight;
        }

        setCanvasSize();

        window.addEventListener('resize', () => {
            setCanvasSize();
            init(); // Re-init on resize
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * settings.size + 1;
                this.baseSpeedX = Math.random() * 1 - 0.5;
                this.baseSpeedY = Math.random() * 1 - 0.5;
                this.color = '#66fcf1';
            }
            update() {
                let currentSpeedX = this.baseSpeedX * settings.speed;
                let currentSpeedY = this.baseSpeedY * settings.speed;
                this.x += currentSpeedX;
                this.y += currentSpeedY;

                if (this.size > 0.2) this.size -= 0.01;

                if (this.size <= 0.2 || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;
                    this.size = Math.random() * settings.size + 1;
                }
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.strokeStyle = this.color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.closePath();
                ctx.fill();
            }
        }

        function init() {
            particlesArray = [];
            for (let i = 0; i < settings.count; i++) {
                particlesArray.push(new Particle());
            }
        }

        function adjustParticleCount() {
            const currentLength = particlesArray.length;
            const targetCount = settings.count;
            if (targetCount > currentLength) {
                for (let i = 0; i < targetCount - currentLength; i++) {
                    particlesArray.push(new Particle());
                }
            } else if (targetCount < currentLength) {
                particlesArray.splice(targetCount, currentLength - targetCount);
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            requestAnimationFrame(animate);
        }

        init();
        animate();
    }

    // Active Link Highlight
    const sections = document.querySelectorAll('section, header');
    const navLi = document.querySelectorAll('.nav-links li a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLi.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });
});
