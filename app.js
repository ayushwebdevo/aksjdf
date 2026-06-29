/* ==========================================================================
   STITCH LANDING PAGE CLIENT SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');

    if (mobileMenuToggle && mobileMenuOverlay) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            mobileMenuOverlay.classList.toggle('open');
            
            // Toggle hamburger icon animation
            const spans = mobileMenuToggle.querySelectorAll('span');
            if (mobileMenuOverlay.classList.contains('open')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu on link click
        const mobileLinks = mobileMenuOverlay.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                mobileMenuOverlay.classList.remove('open');
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // 2. Scroll Reveal Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Hero Visual AI Simulator (Looping Animation)
    const typedPrompt = document.getElementById('typed-prompt');
    const canvasCard = document.getElementById('canvas-ui-preview');
    
    const heroPrompts = [
        "Create a sleek dark-themed newsletter card with neon button",
        "Generate a responsive glassmorphic profile widget",
        "Build a modern SaaS pricing component with gradient border"
    ];

    let promptIndex = 0;
    
    async function runHeroSimulation() {
        if (!typedPrompt || !canvasCard) return;

        while (true) {
            const currentPrompt = heroPrompts[promptIndex];
            
            // Reset UI preview card classes and styles
            canvasCard.className = 'ui-preview-card';
            await sleep(500);

            // Type prompt
            for (let i = 0; i <= currentPrompt.length; i++) {
                typedPrompt.textContent = currentPrompt.slice(0, i);
                await sleep(40);
            }
            await sleep(800);

            // Step 1: Initialize canvas container (fade in outline)
            canvasCard.classList.add('step-1');
            await sleep(600);

            // Step 2: Render card body
            canvasCard.classList.add('step-2');
            await sleep(600);

            // Step 3: Render image
            canvasCard.classList.add('step-3');
            await sleep(600);

            // Step 4: Render text (title & paragraph)
            canvasCard.classList.add('step-4');
            await sleep(600);

            // Step 5: Render button (Final UI)
            canvasCard.classList.add('step-5');
            await sleep(3000); // Hold final state

            // Next prompt
            promptIndex = (promptIndex + 1) % heroPrompts.length;
        }
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    runHeroSimulation();

    // 4. Feature Card Spotlight Hover Effect
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 5. Interactive Playground Tab Switcher
    const playgroundCanvas = document.getElementById('playground-canvas');
    const displayPromptText = document.getElementById('display-prompt-text');
    const codeOutput = document.getElementById('code-output');
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    const playgroundData = {
        dashboard: {
            prompt: "Create a sleek dark-themed analytics dashboard with weekly sales charts.",
            html: `<div class="sim-dashboard">
    <div class="dashboard-sidebar">
        <div class="db-logo">stitch.db</div>
        <div class="db-menu">
            <div class="db-item active"></div>
            <div class="db-item"></div>
            <div class="db-item"></div>
        </div>
    </div>
    <div class="dashboard-main">
        <div class="db-stats-grid">
            <div class="db-stat-card">
                <div class="stat-label" style="font-size:0.75rem; color:#64748b;">Sales</div>
                <div class="db-stat-value">$12,450</div>
            </div>
            <div class="db-stat-card">
                <div class="stat-label" style="font-size:0.75rem; color:#64748b;">Users</div>
                <div class="db-stat-value">1,482</div>
            </div>
            <div class="db-stat-card">
                <div class="stat-label" style="font-size:0.75rem; color:#64748b;">Clicks</div>
                <div class="db-stat-value">84.2K</div>
            </div>
        </div>
        <div class="db-chart-container">
            <div class="db-chart-bar" style="height: 60%"></div>
            <div class="db-chart-bar" style="height: 85%"></div>
            <div class="db-chart-bar" style="height: 40%"></div>
            <div class="db-chart-bar" style="height: 95%"></div>
            <div class="db-chart-bar" style="height: 70%"></div>
        </div>
    </div>
</div>`,
            code: `<div class="dashboard-grid">
  <aside class="sidebar">
    <div class="logo">stitch.db</div>
    <nav class="menu">
      <a href="#" class="active">Overview</a>
      <a href="#">Analytics</a>
      <a href="#">Settings</a>
    </nav>
  </aside>
  <main class="main-content">
    <div class="stats-row">
      <div class="stat-card">
        <h3>Sales</h3>
        <p class="value">$12,450</p>
      </div>
      <div class="stat-card">
        <h3>Users</h3>
        <p class="value">1,482</p>
      </div>
    </div>
    <div class="chart-box">
      <!-- Bar Chart -->
      <div class="bar" style="height: 60%"></div>
      <div class="bar" style="height: 85%"></div>
      <div class="bar" style="height: 40%"></div>
    </div>
  </main>
</div>`
        },
        ecommerce: {
            prompt: "Design an elegant glassmorphic product card for high-end tech hardware.",
            html: `<div class="sim-ecommerce">
    <div class="product-image">
        <div class="product-glow-orb"></div>
        <div class="product-badge">New</div>
        <span style="z-index: 1; font-weight: 800; font-family: 'Outfit'; font-size: 1.5rem; letter-spacing: -0.02em;">Stitch Glass</span>
    </div>
    <div class="product-details">
        <span class="product-category">Hardware</span>
        <h3 class="product-title">Stitch Holographic Lens</h3>
        <p style="font-size: 0.85rem; margin-bottom: 16px; color: #94a3b8;">Next-gen wearable display powered by spatial generative design.</p>
        <div class="product-footer">
            <span class="product-price">$599.00</span>
            <button class="btn btn-primary btn-sm">Add to Cart</button>
        </div>
    </div>
</div>`,
            code: `<div class="product-card">
  <div class="badge">New</div>
  <div class="image-wrapper">
    <img src="lens.png" alt="Holographic Lens">
  </div>
  <div class="details">
    <span class="category">Hardware</span>
    <h2>Stitch Holographic Lens</h2>
    <p>Next-gen wearable display powered by spatial design.</p>
    <div class="footer">
      <span class="price">$599.00</span>
      <button class="btn-buy">Add to Cart</button>
    </div>
  </div>
</div>`
        },
        chat: {
            prompt: "Build an interactive mobile chat interface with clean message bubbles.",
            html: `<div class="sim-chat">
    <div class="chat-header">
        <div class="chat-avatar"></div>
        <div class="chat-status">
            <span class="chat-name">Stitch AI Assistant</span>
            <span class="chat-online">Active Now</span>
        </div>
    </div>
    <div class="chat-body">
        <div class="chat-bubble incoming">Hello! I'm your co-designer. What are we building today?</div>
        <div class="chat-bubble outgoing">Let's create a mobile chat dashboard with glowing bubbles.</div>
        <div class="chat-bubble incoming">Stitching that together now. Here is your initial layout!</div>
    </div>
    <div class="chat-input-area">
        <div class="chat-input-sim">Type a message...</div>
    </div>
</div>`,
            code: `<div class="chat-app">
  <header class="chat-header">
    <div class="avatar"></div>
    <div class="info">
      <h4>Stitch AI Assistant</h4>
      <p class="status">Online</p>
    </div>
  </header>
  <div class="chat-history">
    <div class="message received">
      <p>Hello! I'm your co-designer. What are we building?</p>
    </div>
    <div class="message sent">
      <p>Let's create a mobile chat dashboard.</p>
    </div>
  </div>
  <footer class="chat-input">
    <input type="text" placeholder="Type a message...">
  </footer>
</div>`
        }
    };

    function renderPlaygroundItem(type) {
        if (!playgroundCanvas || !displayPromptText || !codeOutput) return;

        const data = playgroundData[type];
        
        // Update prompt text
        displayPromptText.textContent = data.prompt;
        
        // Render UI preview
        playgroundCanvas.style.opacity = '0';
        setTimeout(() => {
            playgroundCanvas.innerHTML = data.html;
            playgroundCanvas.style.opacity = '1';
        }, 200);

        // Render Code panel
        // Safe escape HTML
        codeOutput.textContent = data.code;
    }

    // Tab switcher click handlers
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const target = btn.getAttribute('data-target');
            renderPlaygroundItem(target);
        });
    });

    // 6. Preview vs Code Toggle
    const btnPreview = document.getElementById('btn-preview');
    const btnCode = document.getElementById('btn-code');
    const panelPreview = document.getElementById('panel-preview');
    const panelCode = document.getElementById('panel-code');

    if (btnPreview && btnCode && panelPreview && panelCode) {
        btnPreview.addEventListener('click', () => {
            btnPreview.classList.add('active');
            btnCode.classList.remove('active');
            panelPreview.classList.add('active');
            panelCode.classList.remove('active');
        });

        btnCode.addEventListener('click', () => {
            btnCode.classList.add('active');
            btnPreview.classList.remove('active');
            panelCode.classList.add('active');
            panelPreview.classList.remove('active');
        });
    }

    // Initialize with Dashboard
    renderPlaygroundItem('dashboard');
});
