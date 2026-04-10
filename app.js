// Content Templates
const screens = {
    dashboard: `
        <div class="screen active" id="dashboard">
            <div class="header">
                <div class="profile-avatar">
                   <i data-lucide="user" style="width:32px; height:32px;"></i>
                </div>
                <!-- Simulating Android Status Bar spacing implicitly via padding in css -->
                <h1>¡Hola, Papá!</h1>
                <p>Hoy es 10 de Abril</p>
            </div>

            <div class="overlap-card">
                <h3 style="font-size: 15px; margin-bottom: 8px; text-align: center;">Estado de Ánimo de [Niño]</h3>
                <div class="mood-tracker">
                    <button class="mood-btn active">😁</button>
                    <button class="mood-btn">😐</button>
                    <button class="mood-btn">☹️</button>
                    <button class="mood-btn">😡</button>
                </div>
            </div>

            <h2 class="section-title">Agenda Visual</h2>
            <div class="timeline">
                <div class="timeline-item done">
                    <div class="timeline-time">7:00<br>AM</div>
                    <div class="timeline-icon-wrap" style="background: var(--soft-orange)"><i data-lucide="sun"></i></div>
                    <div class="timeline-content">Despertar</div>
                    <div class="timeline-checkbox"><i data-lucide="check"></i></div>
                </div>
                <div class="timeline-item done">
                    <div class="timeline-time">7:30<br>AM</div>
                    <div class="timeline-icon-wrap" style="background: var(--soft-yellow); color: #d97706;"><i data-lucide="coffee"></i></div>
                    <div class="timeline-content">Desayuno</div>
                    <div class="timeline-checkbox"><i data-lucide="check"></i></div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-time">8:00<br>AM</div>
                    <div class="timeline-icon-wrap" style="background: var(--mint-green)"><i data-lucide="bus"></i></div>
                    <div class="timeline-content">Escuela</div>
                    <div class="timeline-checkbox"><i data-lucide="check"></i></div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-time">3:00<br>PM</div>
                    <div class="timeline-icon-wrap" style="background: var(--soft-red); color: white;"><i data-lucide="puzzle"></i></div>
                    <div class="timeline-content">Terapia Ocupacional</div>
                    <div class="timeline-checkbox"><i data-lucide="check"></i></div>
                </div>
            </div>

            <div class="fab-container">
                <button class="fab">
                    <div class="fab-icon"><i data-lucide="plus" style="color:white; width:18px; height:18px;"></i></div>
                    <div class="fab-texts">
                        <span>REGISTRO RÁPIDO</span>
                        <span class="fab-sub">Agrega Rápido, Crisis, Medicamento</span>
                    </div>
                </button>
            </div>
        </div>
    `,
    sensory: `
        <div class="screen" id="sensory">
            <div class="header" style="padding-bottom: 24px; border-radius: 0;">
                <h1 style="font-size: 20px;">Perfil Sensorial y Entorno</h1>
            </div>
            
            <div class="sensory-tabs" style="margin-top: -15px; position:relative; z-index:5;">
                <button class="s-tab active">Sensorial</button>
                <button class="s-tab">Vestimenta</button>
                <button class="s-tab">Alimentación</button>
            </div>

            <h2 class="section-title" style="margin-top: 30px;">Búsqueda Sensorial</h2>
            <p style="font-size:12px; color:var(--text-muted); margin:0 20px 10px 20px;">Cosas que al niño le gustan</p>
            <div class="grid-3">
                <div class="card theme-green">
                    <div class="card-icon" style="background: rgba(255,255,255,0.4)"><i data-lucide="hand"></i></div>
                    <span style="font-size:11px; font-weight:700;">Presión fuerte</span>
                </div>
                <div class="card theme-green">
                    <div class="card-icon" style="background: rgba(255,255,255,0.4)"><i data-lucide="refresh-cw"></i></div>
                    <span style="font-size:11px; font-weight:700;">Girar objetos</span>
                </div>
                <div class="card theme-green">
                    <div class="card-icon" style="background: rgba(255,255,255,0.4)"><i data-lucide="box"></i></div>
                    <span style="font-size:11px; font-weight:700;">Tacto objetos</span>
                </div>
            </div>

            <h2 class="section-title" style="margin-top: 24px;">Evitación Sensorial</h2>
            <p style="font-size:12px; color:var(--text-muted); margin:0 20px 10px 20px;">Cosas que rechaza</p>
            <div class="grid-3">
                <div class="card theme-blue">
                    <div class="card-icon" style="background: rgba(255,255,255,0.4)"><i data-lucide="volume-2"></i></div>
                    <span style="font-size:11px; font-weight:700; color:#1e293b;">Ruidos fuertes</span>
                </div>
                <div class="card theme-blue">
                    <div class="card-icon" style="background: rgba(255,255,255,0.4)"><i data-lucide="zap"></i></div>
                    <span style="font-size:11px; font-weight:700; color:#1e293b;">Luces LED</span>
                </div>
                <div class="card theme-blue">
                    <div class="card-icon" style="background: rgba(255,255,255,0.4)"><i data-lucide="users"></i></div>
                    <span style="font-size:11px; font-weight:700; color:#1e293b;">Lugares llenos</span>
                </div>
            </div>

            <h2 class="section-title" style="margin-top: 24px;">Vestimenta Segura</h2>
            <div class="grid-2">
                <div class="card" style="border: 2px solid var(--mint-green);">
                    <div class="card-icon" style="background: var(--bg-main)"><i data-lucide="shirt"></i></div>
                    <span style="font-size:12px; font-weight:700;">Camiseta Algodón 100%</span>
                </div>
                <div class="card" style="border: 2px solid var(--azure-blue);">
                    <div class="card-icon" style="background: var(--bg-main)"><i data-lucide="scissors"></i></div>
                    <span style="font-size:12px; font-weight:700;">Pantalón Seamless</span>
                </div>
            </div>
            
            <h2 class="section-title" style="margin-top: 24px;">Intereses Profundos</h2>
            <div class="grid-2" style="padding-bottom: 24px;">
                <div class="card" style="background: #fdf5c9;">
                    <div class="card-icon" style="background: rgba(255,255,255,0.5)"><i data-lucide="skull"></i></div>
                    <span style="font-size:12px; font-weight:700;">Dinosaurios</span>
                </div>
                <div class="card" style="background: #fdf5c9;">
                    <div class="card-icon" style="background: rgba(255,255,255,0.5)"><i data-lucide="train"></i></div>
                    <span style="font-size:12px; font-weight:700;">Trenes</span>
                </div>
            </div>
        </div>
    `,
    library: `
        <div class="screen" id="library" style="background:var(--azure-blue)">
            <div class="header" style="padding-bottom: 24px; border-radius: 0; box-shadow:none;">
                <h1 style="font-size: 20px;">Biblioteca y Ejercicios</h1>
            </div>
            
            <div class="search-bar" style="margin-bottom: 20px;">
                <i data-lucide="search" style="width:18px; color:var(--text-muted)"></i>
                <input type="text" placeholder="Buscar soluciones...">
            </div>

            <div style="background: var(--bg-main); border-top-left-radius: 30px; border-top-right-radius: 30px; flex:1; padding-top: 24px;">
                <h2 class="section-title">Ejercicios de Regulación</h2>
                <div class="grid-2">
                    <div class="lib-card">
                        <img class="lib-image" src="images/deep_breathing.png" alt="Respiración">
                        <div class="lib-content">Respiración Visual</div>
                    </div>
                    <div class="lib-card">
                        <img class="lib-image" src="images/deep_breathing.png" alt="Presión" style="filter: hue-rotate(45deg);">
                        <div class="lib-content">Presión Profunda</div>
                    </div>
                </div>

                <h2 class="section-title" style="margin-top:24px;">Historias Sociales</h2>
                <div class="grid-2">
                    <div class="lib-card">
                        <img class="lib-image" src="images/dentist_visit.png" alt="Dentista">
                        <div class="lib-content">Voy al Dentista</div>
                    </div>
                    <div class="lib-card">
                        <img class="lib-image" src="images/plan_change.png" alt="Cambio">
                        <div class="lib-content">Un Cambio de Plan</div>
                    </div>
                </div>

                <h2 class="section-title" style="margin-top:24px;">Recomendaciones</h2>
                <div style="padding: 0 20px 24px 20px; display:flex; flex-direction:column; gap:12px;">
                    <div class="card" style="flex-direction:row; text-align:left; gap:16px;">
                        <div style="width:40px; height:40px; background:var(--mint-green); border-radius:8px; flex-shrink:0;"></div>
                        <div>
                            <h4 style="font-size:13px; font-weight:700;">Artículos sobre comportamiento</h4>
                            <p style="font-size:11px; color:var(--text-muted); margin-top:4px;">Lee cómo manejar crisis...</p>
                        </div>
                    </div>
                    <div class="card" style="flex-direction:row; text-align:left; gap:16px;">
                        <div style="width:40px; height:40px; background:var(--azure-blue); border-radius:8px; flex-shrink:0;"></div>
                        <div>
                            <h4 style="font-size:13px; font-weight:700;">Nuevas rutinas de noche</h4>
                            <p style="font-size:11px; color:var(--text-muted); margin-top:4px;">Mejora el sueño...</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
};

document.addEventListener('DOMContentLoaded', () => {
    // Inject all screens
    const container = document.getElementById('app-container');
    container.innerHTML = screens.dashboard + screens.sensory + screens.library;

    // Initialize Lucide Icons
    lucide.createIcons();

    // Navigation logic
    const navItems = document.querySelectorAll('.nav-item');
    const screenElements = document.querySelectorAll('.screen');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update active states for nav
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            // Hide all screens
            screenElements.forEach(s => s.classList.remove('active'));
            
            // Show target screen
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            
            // App container scroll reset
            container.scrollTop = 0;
        });
    });

    // Sub-tab logic within Sensorial profile
    const sTabs = document.querySelectorAll('.s-tab');
    sTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            sTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // Mood tracker logic
    const moodBtns = document.querySelectorAll('.mood-btn');
    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            moodBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Update the simulated clock
    const timeElement = document.querySelector('.time');
    setInterval(() => {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        if(timeElement) timeElement.textContent = `${hours}:${minutes}`;
    }, 1000);
});
