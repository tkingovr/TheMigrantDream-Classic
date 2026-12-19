// UI Manager - The Migrant Dream

// Visual Art for key scenes
const GAME_ART = {
    arrival: `
<div style="text-align: center; font-size: 1.2rem; line-height: 1.2; margin: 10px 0;">
    <div style="color: #4a90d9;">🌊⛵🌊</div>
    <div style="font-size: 2rem; margin: 5px 0;">🗽</div>
</div>`,

    deportation: `
<div style="text-align: center; font-size: 1.2rem; line-height: 1.4; margin: 20px 0;">
    <div style="font-size: 2rem; margin-bottom: 10px;">
        🚔 🚨 🚔
    </div>
    <div style="font-size: 2.5rem; margin: 15px 0;">
        👮‍♂️ 😢 👮‍♂️
    </div>
    <div style="font-size: 1.5rem; color: #888;">
        ⛓️ 🧳 ⛓️
    </div>
    <div style="margin-top: 20px; font-size: 2rem;">
        ✈️ → 🌍
    </div>
</div>`,

    returnJourney: `
<div style="text-align: center; font-size: 1.2rem; line-height: 1.4; margin: 20px 0;">
    <div style="font-size: 1.5rem; margin-bottom: 10px;">
        🌙 ✨ 🌙
    </div>
    <div style="color: #4a90d9;">
        ~~~~🌊~~~~🌊~~~~
    </div>
    <div style="font-size: 2rem;">
        🚤
    </div>
    <div style="color: #4a90d9;">
        ~~~~~🌊~~~~~🌊~~~~~
    </div>
    <div style="margin-top: 15px; font-size: 1rem; color: #aaa;">
        Under cover of darkness...
    </div>
</div>`,

    disguise: `
<div style="text-align: center; font-size: 2rem; margin: 20px 0;">
    <div>🥸</div>
    <div style="font-size: 1rem; color: #aaa; margin-top: 10px;">New look, new identity</div>
</div>`
};

// Cost to return after deportation
const RETURN_COST = 500;
const RETURN_HEAT_PENALTY = 30;

// Player names are plain text, including names restored from older saves.
function nameForHTML(name) {
    return String(name).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

class GameUI {
    constructor(game) {
        this.game = game;
        this.currentView = 'location'; // location, work, quests, inventory, menu
        this.modalOpen = false; // Track modal state for ticker queueing
        this.pendingTickerMessages = []; // Queue ticker messages while modal is open
        this.bindElements();
        this.bindEvents();
    }

    bindElements() {
        // Screens
        this.screens = {
            title: document.getElementById('title-screen'),
            character: document.getElementById('character-screen'),
            menu: document.getElementById('menu-screen'),
            about: document.getElementById('about-screen'),
            endgame: document.getElementById('endgame-screen')
        };

        // Title screen buttons
        this.continueBtn = document.getElementById('continue-btn');
        this.aboutBtn = document.getElementById('about-btn');
        this.backToMenuBtn = document.getElementById('back-to-menu');
        this.playAgainBtn = document.getElementById('play-again-btn');

        // Character creation
        this.charNameInput = document.getElementById('char-name');
        this.charOriginSelect = document.getElementById('char-origin');
        this.backgroundBtns = document.querySelectorAll('.background-btn');
        this.startGameBtn = document.getElementById('start-game-btn');

        // Game screen elements
        this.moneyDisplay = document.getElementById('money-display');
        this.healthDisplay = document.getElementById('health-display');
        this.energyDisplay = document.getElementById('energy-display');
        this.heatDisplay = document.getElementById('heat-display');
        this.dayDisplay = document.getElementById('day-display');
        this.locationDisplay = document.getElementById('location-display');
        this.statusBadge = document.getElementById('status-badge');
        this.narrativeText = document.getElementById('narrative-text');
        this.actionArea = document.getElementById('action-area');

        // Navigation
        this.navBtns = document.querySelectorAll('.nav-btn');

        // Modal
        this.modalOverlay = document.getElementById('modal-overlay');
        this.modalIcon = document.getElementById('modal-icon');
        this.modalTitle = document.getElementById('modal-title');
        this.modalText = document.getElementById('modal-text');
        this.modalChoices = document.getElementById('modal-choices');

        // News ticker
        this.newsTicker = document.getElementById('news-ticker');
        this.tickerText = document.getElementById('ticker-text');
        this.tickerClose = document.getElementById('ticker-close');

        // Toast container
        this.toastContainer = document.getElementById('toast-container');

        // Endgame
        this.endgameTitle = document.getElementById('endgame-title');
        this.endgameContent = document.getElementById('endgame-content');
        this.endgameStats = document.getElementById('endgame-stats');

        // Selected background
        this.selectedBackground = null;
    }

    bindEvents() {
        // Title screen
        this.classicGameBtn = document.getElementById('classic-game-btn');
        if (this.classicGameBtn) {
            this.classicGameBtn.addEventListener('click', () => {
                this.showScreen('character');
            });
        }
        if (this.continueBtn) {
            this.continueBtn.addEventListener('click', () => this.continueGame());
        }
        if (this.aboutBtn) {
            this.aboutBtn.addEventListener('click', () => this.showScreen('about'));
        }
        if (this.backToMenuBtn) {
            this.backToMenuBtn.addEventListener('click', () => this.showScreen('title'));
        }
        if (this.playAgainBtn) {
            this.playAgainBtn.addEventListener('click', () => {
                this.game.deleteSave();
                this.showScreen('title');
                if (this.continueBtn) this.continueBtn.disabled = true;
            });
        }

        // Character creation
        if (this.charNameInput) {
            this.charNameInput.addEventListener('input', () => this.validateCharacter());
        }
        if (this.backgroundBtns) {
            this.backgroundBtns.forEach(btn => {
                btn.addEventListener('click', () => this.selectBackground(btn));
            });
        }
        if (this.startGameBtn) {
            this.startGameBtn.addEventListener('click', () => this.startNewGame());
        }

        // Navigation
        if (this.navBtns) {
            this.navBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const action = btn.dataset.action;
                    this.handleNavigation(action);
                });
            });
        }

        // Modal close on overlay click
        if (this.modalOverlay) {
            this.modalOverlay.addEventListener('click', (e) => {
                if (e.target === this.modalOverlay) {
                    // Don't close if it's an important event
                }
            });
        }

        // News ticker close
        if (this.tickerClose) {
            this.tickerClose.addEventListener('click', () => this.hideTicker());
        }

        console.log('UI Events bound successfully');
    }

    showScreen(screenName) {
        Object.values(this.screens).forEach(screen => {
            screen.classList.remove('active');
        });
        if (this.screens[screenName]) {
            this.screens[screenName].classList.add('active');
        }
    }

    selectBackground(btn) {
        this.backgroundBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.selectedBackground = btn.dataset.bg;
        this.validateCharacter();
    }

    validateCharacter() {
        const hasName = this.charNameInput.value.trim().length > 0;
        const hasBg = this.selectedBackground !== null;
        this.startGameBtn.disabled = !(hasName && hasBg);
    }

    startNewGame() {
        const characterData = {
            name: this.charNameInput.value.trim(),
            origin: this.charOriginSelect.value,
            background: this.selectedBackground
        };

        this.game.newGame(characterData);

        // Show menu screen first (so modal appears on top of game screen)
        this.showScreen('menu');
        this.updateGameUI();

        // Then show arrival scene modal
        this.showArrivalScene(characterData.name, () => {
            this.showLocationView();
            // Show karma system tip after a short delay
            setTimeout(() => {
                this.showToast('💡 Tip: Your choices affect Karma. Good deeds help, selfishness hurts!', 'info');
            }, 3000);
            // Show mentor welcome event after arrival
            setTimeout(() => {
                this.triggerMentorWelcome();
            }, 5000);
        });

        // First day achievement
        this.game.unlockAchievement('first_day');
        this.showToast('Achievement: Day One', 'success');
    }

    continueGame() {
        const state = this.game.load();
        if (state) {
            this.showScreen('menu');
            this.updateGameUI();
            this.showLocationView();
            this.setNarrative(`Welcome back, ${state.name}. Day ${state.day} of your American journey.`);
            this.showToast(`Welcome back, ${state.name}. Day ${state.day}`, 'success');
        }
    }

    updateGameUI() {
        const state = this.game.state;
        if (!state) return;

        // Update stats
        this.moneyDisplay.textContent = `$${state.money}`;
        this.healthDisplay.textContent = state.health;
        this.energyDisplay.textContent = state.energy;
        this.heatDisplay.textContent = `${Math.round(state.heat)}%`;

        // Update location bar
        this.dayDisplay.textContent = `Day ${state.day}`;
        const location = GAME_DATA.locations[state.currentLocation];
        this.locationDisplay.textContent = `${location.icon} ${location.name}`;

        // Update status badge
        this.statusBadge.className = 'status-badge';
        switch (state.status) {
            case 'undocumented':
                this.statusBadge.classList.add('status-undocumented');
                this.statusBadge.textContent = 'Undocumented';
                break;
            case 'working_visa':
                this.statusBadge.classList.add('status-working');
                this.statusBadge.textContent = 'Work Visa';
                break;
            case 'resident':
                this.statusBadge.classList.add('status-working');
                this.statusBadge.textContent = 'Resident';
                break;
            case 'citizen':
                this.statusBadge.classList.add('status-citizen');
                this.statusBadge.textContent = state.isPresident ? 'President' : 'Citizen';
                break;
        }

        // Heat color warning
        const heatStat = document.querySelector('.heat-stat');
        if (state.heat > 70) {
            heatStat.style.animation = 'blink 0.5s ease-in-out infinite';
        } else {
            heatStat.style.animation = 'none';
        }

        // Check for low health/energy
        if (state.health <= 20) {
            this.showToast('Health critical! Find medical help!', 'danger');
        }
        if (state.energy <= 10) {
            this.showToast('Exhausted! You need rest.', 'warning');
        }

        // Check for game over conditions
        if (state.health <= 0) {
            this.handleGameOver(this.game.handleDeath());
        }

        // Check for events
        const event = this.game.getNextEvent();
        if (event) {
            this.showEventModal(event);
        }

        // Check for news
        const news = this.game.getNextNews();
        if (news) {
            this.showTicker(news);
        }
    }

    setNarrative(text) {
        this.narrativeText.textContent = text;
    }

    handleNavigation(action) {
        // Update nav button states
        this.navBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.action === action) {
                btn.classList.add('active');
            }
        });

        this.currentView = action;

        switch (action) {
            case 'location':
                this.showLocationView();
                break;
            case 'work':
                this.showWorkView();
                break;
            case 'quests':
                this.showQuestsView();
                break;
            case 'inventory':
                this.showInventoryView();
                break;
            case 'menu':
                this.showMenuView();
                break;
        }
    }

    showLocationView() {
        const state = this.game.state;
        const currentLoc = GAME_DATA.locations[state.currentLocation];

        this.setNarrative(`You're in ${currentLoc.name}. ${currentLoc.description}. ${currentLoc.hasICE ? '⚠️ ICE patrols this area.' : '🛡️ This is a sanctuary zone.'}`);

        // Show heat warning if heat is high
        const heatWarning = state.heat > 50 ? `
            <div style="background: rgba(248, 113, 113, 0.2); border: 1px solid var(--danger-color); padding: 10px; border-radius: 8px; margin-bottom: 10px; text-align: center;">
                <span style="color: var(--danger-color);">🔥 High Heat Level (${state.heat}%) - Consider laying low!</span>
            </div>
        ` : '';

        // Show karma status for extreme levels
        let karmaNotice = '';
        if (state.karma >= 50) {
            karmaNotice = `
                <div style="background: rgba(74, 222, 128, 0.15); border: 1px solid #4ade80; padding: 10px; border-radius: 8px; margin-bottom: 10px; text-align: center;">
                    <span style="color: #4ade80;">😇 Saintly Karma (${state.karma}) - The community supports you!</span>
                </div>
            `;
        } else if (state.karma <= -30) {
            karmaNotice = `
                <div style="background: rgba(139, 92, 246, 0.15); border: 1px solid #8b5cf6; padding: 10px; border-radius: 8px; margin-bottom: 10px; text-align: center;">
                    <span style="color: #c4b5fd;">😈 Bad Karma (${state.karma}) - Bad luck follows you...</span>
                </div>
            `;
        }

        let html = `
            ${heatWarning}
            ${karmaNotice}
            <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                <div class="action-btn" onclick="ui.handleRest()" style="flex: 1;">
                    <span class="action-icon">😴</span>
                    <div class="action-info">
                        <div class="action-title">Rest</div>
                        <div class="action-desc">Next day (+30⚡, -2🔥)</div>
                    </div>
                </div>
                <div class="action-btn" onclick="ui.handleLayLow()" style="flex: 1; ${state.heat > 20 ? '' : 'opacity: 0.5;'}">
                    <span class="action-icon">🙈</span>
                    <div class="action-info">
                        <div class="action-title">Lay Low</div>
                        <div class="action-desc">Hide for 3 days (-$75, -15🔥)</div>
                    </div>
                </div>
            </div>
            <h3 style="margin: 15px 0 10px; color: var(--text-muted);">Travel To:</h3>
        `;

        // Show available locations
        for (const [locId, location] of Object.entries(GAME_DATA.locations)) {
            const isUnlocked = state.unlockedLocations.includes(locId);
            const isCurrent = locId === state.currentLocation;

            if (isCurrent) {
                html += `
                    <div class="location-card current">
                        <span class="location-icon">${location.icon}</span>
                        <div class="location-info">
                            <div class="location-name">${location.name}</div>
                            <div class="location-status">You are here</div>
                        </div>
                    </div>
                `;
            } else if (isUnlocked) {
                html += `
                    <div class="location-card" onclick="ui.handleTravel('${locId}')">
                        <span class="location-icon">${location.icon}</span>
                        <div class="location-info">
                            <div class="location-name">${location.name}</div>
                            <div class="location-status">${location.description}</div>
                        </div>
                        <span class="location-cost">$${location.travelCost || 10}</span>
                        ${location.hasICE && state.heat > 30 ? '<span class="location-danger">ICE Risk</span>' : ''}
                    </div>
                `;
            } else if (location.unlockCost) {
                html += `
                    <div class="location-card" onclick="ui.handleUnlockLocation('${locId}')" style="opacity: 0.7">
                        <span class="location-icon">🔒</span>
                        <div class="location-info">
                            <div class="location-name">${location.name}</div>
                            <div class="location-status">Unlock for $${location.unlockCost}</div>
                        </div>
                    </div>
                `;
            } else {
                let requirement = '';
                if (location.requiresCitizenship) requirement = 'Requires citizenship';
                if (location.requiresVisa) requirement = 'Requires work visa';

                html += `
                    <div class="location-card" style="opacity: 0.5">
                        <span class="location-icon">🔒</span>
                        <div class="location-info">
                            <div class="location-name">${location.name}</div>
                            <div class="location-status">${requirement}</div>
                        </div>
                    </div>
                `;
            }
        }

        this.actionArea.innerHTML = html;
    }

    showWorkView() {
        const jobs = this.game.getAvailableJobs();
        const state = this.game.state;

        this.setNarrative('Find work to earn money. Higher risk jobs pay more but attract attention from ICE.');

        let html = '';

        if (state.energy < 15) {
            html += `<div class="action-btn" style="opacity: 0.5">
                <span class="action-icon">😫</span>
                <div class="action-info">
                    <div class="action-title">Too Tired</div>
                    <div class="action-desc">Rest to recover energy before working</div>
                </div>
            </div>`;
        }

        for (const job of jobs) {
            const canDo = job.available && state.energy >= job.energyCost;
            const skillIcon = this.getSkillIcon(job.skillUsed);
            const skillName = job.skillUsed ? this.capitalizeSkill(job.skillUsed) : '';
            const currentSkillLevel = job.skillUsed ? Math.floor(state.skills[job.skillUsed] || 0) : 0;
            html += `
                <div class="job-card" onclick="${canDo ? `ui.handleWork('${job.id}', '${job.type}')` : ''}"
                     style="${canDo ? '' : 'opacity: 0.5; cursor: not-allowed;'}">
                    <div class="job-header">
                        <div class="job-title">
                            <span>${job.icon}</span>
                            ${job.name}
                        </div>
                        <div class="job-pay">$${job.pay.min}-${job.pay.max}</div>
                    </div>
                    <div class="job-details">
                        <span>⚡ ${job.energyCost}</span>
                        <span class="job-risk">🔥 +${job.heatGain}%</span>
                        ${job.skillUsed ? `<span class="job-skill" title="Trains ${skillName}">${skillIcon} +${skillName} (Lv.${currentSkillLevel})</span>` : ''}
                    </div>
                    ${!job.available ? `<div class="job-locked"><span style="color: var(--warning-color)">🔒 ${job.unavailableReason}</span></div>` : ''}
                </div>
            `;
        }

        if (jobs.length === 0) {
            html = `<div class="action-btn">
                <span class="action-icon">🤷</span>
                <div class="action-info">
                    <div class="action-title">No Jobs Available</div>
                    <div class="action-desc">Travel to a different location to find work</div>
                </div>
            </div>`;
        }

        this.actionArea.innerHTML = html;
    }

    showQuestsView() {
        const state = this.game.state;

        let html = '';

        // Citizenship quests
        if (!state.hasCitizenship) {
            this.setNarrative('Your goal: Become a US citizen. Choose your path wisely - each has its own risks and rewards.');

            html += '<h3 style="margin-bottom: 10px; color: var(--primary-color);">🗽 Path to Citizenship</h3>';

            if (state.citizenshipPath) {
                // Show current path progress
                const path = GAME_DATA.citizenshipPaths[state.citizenshipPath];
                html += this.renderQuestProgress(path, state.citizenshipProgress);
            } else {
                // Show available paths
                for (const [pathId, path] of Object.entries(GAME_DATA.citizenshipPaths)) {
                    html += `
                        <div class="quest-card" onclick="ui.handleStartCitizenshipPath('${pathId}')">
                            <div class="quest-header">
                                <div class="quest-title">${path.icon} ${path.name}</div>
                                <span class="quest-type">${path.difficulty}</span>
                            </div>
                            <div class="quest-desc">${path.description}</div>
                        </div>
                    `;
                }
            }
        } else {
            // Citizen - show endgame paths
            this.setNarrative("You're a citizen now! But Trump is still in power. Time to take him down.");

            html += '<h3 style="margin-bottom: 10px; color: var(--primary-color);">🎯 Defeat Trump</h3>';

            // Dr. Pestein investigation
            html += `
                <div class="quest-card" onclick="ui.handlePeasteinInvestigation()">
                    <div class="quest-header">
                        <div class="quest-title">🔍 The Pestein Files</div>
                        <span class="quest-type">Scandal</span>
                    </div>
                    <div class="quest-desc">Investigate Trump's connection to the infamous Dr. Pestein...</div>
                    <div class="quest-progress">
                        <div class="quest-progress-fill" style="width: ${state.peasteinProgress * 25}%"></div>
                    </div>
                </div>
            `;

            if (state.endgamePath) {
                // Show current endgame progress
                const path = GAME_DATA.endgamePaths[state.endgamePath];
                html += this.renderEndgameProgress(path, state.endgameProgress);
            } else {
                // Show available endgame paths
                for (const [pathId, path] of Object.entries(GAME_DATA.endgamePaths)) {
                    let canStart = true;
                    let blockReason = '';

                    if (path.requirements) {
                        if (path.requirements.birthCertificate && !state.hasBirthCertificate) {
                            canStart = false;
                            blockReason = 'Need birth certificate';
                        }
                        if (path.requirements.money && state.money < path.requirements.money) {
                            canStart = false;
                            blockReason = `Need $${path.requirements.money}`;
                        }
                        if (path.requirements.influence && state.influence < path.requirements.influence) {
                            canStart = false;
                            blockReason = `Need ${path.requirements.influence} influence`;
                        }
                    }

                    html += `
                        <div class="quest-card ${canStart ? '' : 'locked'}"
                             onclick="${canStart ? `ui.handleStartEndgamePath('${pathId}')` : ''}"
                             style="${canStart ? '' : 'opacity: 0.6'}">
                            <div class="quest-header">
                                <div class="quest-title">${path.icon} ${path.name}</div>
                                ${path.warning ? '<span class="quest-type" style="background: var(--danger-color)">Dangerous</span>' : ''}
                            </div>
                            <div class="quest-desc">${path.description}</div>
                            ${blockReason ? `<div style="color: var(--warning-color); font-size: 0.8rem; margin-top: 5px;">⚠️ ${blockReason}</div>` : ''}
                        </div>
                    `;
                }
            }
        }

        // Show completed quests
        if (state.completedQuests.length > 0) {
            html += '<h3 style="margin: 20px 0 10px; color: var(--text-muted);">Completed</h3>';
            for (const quest of state.completedQuests) {
                html += `
                    <div class="quest-card completed">
                        <div class="quest-title">✅ ${quest.pathId}</div>
                        <div class="quest-desc">Completed on Day ${quest.completedDay}</div>
                    </div>
                `;
            }
        }

        this.actionArea.innerHTML = html;
    }

    renderQuestProgress(path, progress) {
        let html = `
            <div class="quest-card active-quest">
                <div class="quest-header">
                    <div class="quest-title">${path.icon} ${path.name}</div>
                    <span class="quest-type">In Progress</span>
                </div>
                <div class="quest-progress">
                    <div class="quest-progress-fill" style="width: ${(progress.currentStep / path.steps.length) * 100}%"></div>
                </div>
            </div>
        `;

        // Show steps
        for (let i = 0; i < path.steps.length; i++) {
            const step = path.steps[i];
            const isCompleted = progress.stepsCompleted.includes(step.id);
            const isCurrent = i === progress.currentStep;
            const isLocked = i > progress.currentStep;

            let stepStatus = '';
            if (isCompleted) stepStatus = '✅';
            else if (isCurrent) stepStatus = '👉';
            else stepStatus = '🔒';

            const waitingDays = progress.daysRemaining && progress.daysRemaining[step.id];

            html += `
                <div class="action-btn"
                     onclick="${isCurrent && !waitingDays ? `ui.handleCitizenshipStep('${step.id}')` : ''}"
                     style="${isLocked ? 'opacity: 0.5' : ''}">
                    <span class="action-icon">${stepStatus}</span>
                    <div class="action-info">
                        <div class="action-title">${step.name}</div>
                        <div class="action-desc">
                            ${step.cost ? `$${step.cost}` : 'Free'}
                            ${step.daysNeeded ? ` • ${waitingDays || step.daysNeeded} days` : ''}
                            ${step.skillCheck ? (() => {
                                const skillVal = this.game.state.skills[step.skillCheck] || 0;
                                const skillLvl = Math.floor(skillVal);
                                const recommended = 3 + i;
                                const icon = this.getSkillIcon(step.skillCheck);
                                const skillColor = skillLvl >= recommended ? '#4ade80' : '#fbbf24';
                                return ` • <span style="color:${skillColor}">${icon} ${this.capitalizeSkill(step.skillCheck)} Lv.${skillLvl}/${recommended}</span>`;
                            })() : ''}
                        </div>
                    </div>
                    ${waitingDays ? `<span class="action-cost">${waitingDays}d left</span>` : ''}
                </div>
            `;
        }

        return html;
    }

    renderEndgameProgress(path, progress) {
        // Similar to citizenship progress
        let html = `
            <div class="quest-card active-quest">
                <div class="quest-header">
                    <div class="quest-title">${path.icon} ${path.name}</div>
                    <span class="quest-type">Final Chapter</span>
                </div>
            </div>
        `;

        // For now, simplified
        html += `<div class="action-btn" onclick="ui.handleEndgameAction()">
            <span class="action-icon">⚔️</span>
            <div class="action-info">
                <div class="action-title">Continue Quest</div>
                <div class="action-desc">Press forward with your plan</div>
            </div>
        </div>`;

        return html;
    }

    showInventoryView() {
        const state = this.game.state;

        this.setNarrative('Your belongings. Some items are essential for survival, others open new opportunities.');

        let html = '<h3 style="margin-bottom: 10px; color: var(--primary-color);">📊 Your Stats</h3>';

        // Stats panel
        html += `
            <div class="stats-panel">
                <div class="stats-header">
                    <span class="stats-avatar">${GAME_DATA.backgrounds[state.background].icon}</span>
                    <div>
                        <div class="stats-name">${nameForHTML(state.name)}</div>
                        <div class="stats-origin">From ${GAME_DATA.origins[state.origin].name} ${GAME_DATA.origins[state.origin].flag}</div>
                    </div>
                </div>
                ${this.renderSkillRowWithTip('💪', 'Strength', state.skills.strength, 'Train by: Construction, Moving, Farm Work, Factory jobs')}
                ${this.renderSkillRowWithTip('🧠', 'Intelligence', state.skills.intelligence, 'Train by: Tech jobs, Freelancing, Tutoring, Investigations')}
                ${this.renderSkillRowWithTip('🗣️', 'Charisma', state.skills.charisma, 'Train by: Bartending, Street Vending, Restaurant work, Political jobs')}
                ${this.renderSkillRowWithTip('🥷', 'Stealth', state.skills.stealth, 'Train by: Smuggling, Criminal jobs, Laying low')}
                ${this.renderSkillRowWithTip('🍀', 'Luck', state.skills.luck, 'Train by: Gambling, Street Hustle, Random encounters')}
                ${this.renderSkillRowWithTip('🏃', 'Endurance', state.skills.endurance, 'Train by: Farm Work, Day Labor, Factory jobs, Construction')}
                <div class="stat-row">
                    <span class="stat-name">⭐ Influence</span>
                    <span class="stat-value">${state.influence}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">😇 Karma</span>
                    <span class="stat-value">${state.karma}</span>
                </div>
            </div>
            <div class="skill-tips-box" style="background: rgba(99, 102, 241, 0.1); border: 1px solid rgba(99, 102, 241, 0.3); padding: 12px; border-radius: 8px; margin-top: 10px; font-size: 0.85rem;">
                <div style="margin-bottom: 8px; font-weight: bold; color: var(--primary-color);">📈 How Skills Grow</div>
                <div style="color: var(--text-muted); font-size: 0.8rem; line-height: 1.5;">
                    Work jobs to train specific skills. Each job trains a skill shown in the work tab.<br>
                    Higher levels take longer to gain (diminishing returns).<br>
                    Tap a skill bar above to see training tips.
                </div>
            </div>
            <div class="karma-info" style="background: rgba(255,255,255,0.05); padding: 10px; border-radius: 8px; margin-top: 10px; font-size: 0.85rem;">
                <div style="margin-bottom: 5px;"><strong>😇 Karma:</strong> ${this.getKarmaDescription(state.karma)}</div>
                <div style="color: var(--text-muted); font-size: 0.8rem;">
                    Good karma: Help others, return lost items, stand up for people<br>
                    Bad karma: Steal, ignore people in need, selfish choices
                </div>
            </div>
        `;

        html += '<h3 style="margin: 20px 0 10px; color: var(--primary-color);">🎒 Inventory</h3>';

        if (state.inventory.length === 0) {
            html += `
                <div class="inventory-item">
                    <span class="item-icon">📭</span>
                    <div class="item-info">
                        <div class="item-name">Empty</div>
                        <div class="item-desc">You have no items yet</div>
                    </div>
                </div>
            `;
        } else {
            for (const itemId of state.inventory) {
                const item = GAME_DATA.items[itemId];
                if (item) {
                    html += `
                        <div class="inventory-item">
                            <span class="item-icon">${item.icon}</span>
                            <div class="item-info">
                                <div class="item-name">${item.name}</div>
                                <div class="item-desc">${item.description}</div>
                            </div>
                            ${item.consumable ? `<button class="item-use-btn" onclick="ui.handleUseItem('${itemId}')">Use</button>` : ''}
                        </div>
                    `;
                }
            }
        }

        // Disguise warning if player needs one
        if (state.needsDisguise && !this.hasDisguise(state)) {
            html += `
                <div style="background: linear-gradient(135deg, #7f1d1d, #991b1b); padding: 15px; border-radius: 10px; margin: 15px 0; border: 2px solid #f87171;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="font-size: 2rem;">⚠️</span>
                        <div>
                            <div style="font-weight: bold; color: #fca5a5;">DANGER: ICE Knows Your Face!</div>
                            <div style="font-size: 0.9rem; color: #fecaca;">You MUST buy a disguise below or you'll be caught again. Wig, moustache, or sunglasses!</div>
                        </div>
                    </div>
                </div>
            `;
        }

        // Housing section
        html += '<h3 style="margin: 20px 0 10px; color: var(--primary-color);">🏠 Housing</h3>';
        html += this.renderHousingSection();

        // Shop section
        html += '<h3 style="margin: 20px 0 10px; color: var(--primary-color);">🛒 Black Market Shop</h3>';

        // Show disguise items first if player needs them
        const disguiseItems = [
            { id: 'wig', price: 150 },
            { id: 'fakeMoustache', price: 100 },
            { id: 'sunglasses', price: 50 }
        ];

        const regularItems = [
            { id: 'firstAidKit', price: 50 },
            { id: 'energyDrink', price: 30 },
            { id: 'burnerPhone', price: 100 },
            { id: 'communityCard', price: 75 },
            { id: 'sanctuaryBlessing', price: 50 },
            { id: 'legalRetainer', price: 200 },
            { id: 'prepaidVisa', price: 25 },
            { id: 'lawyerCard', price: 200 },
            { id: 'workBoots', price: 150 },
            { id: 'fakeID', price: 500 },
            { id: 'megaphone', price: 300 },
            { id: 'mediaContacts', price: 400 },
            { id: 'oldCar', price: 1000 },
            { id: 'laptop', price: 800 }
        ];

        // Prioritize disguise items if player needs them
        const shopItems = state.needsDisguise
            ? [...disguiseItems, ...regularItems]
            : [...regularItems, ...disguiseItems];

        for (const shopItem of shopItems) {
            const item = GAME_DATA.items[shopItem.id];
            const owned = state.inventory.includes(shopItem.id);
            const canAfford = state.money >= shopItem.price;

            if (item && !owned) {
                html += `
                    <div class="inventory-item"
                         onclick="${canAfford ? `ui.handleBuyItem('${shopItem.id}', ${shopItem.price})` : ''}"
                         style="${canAfford ? 'cursor: pointer' : 'opacity: 0.5'}">
                        <span class="item-icon">${item.icon}</span>
                        <div class="item-info">
                            <div class="item-name">${item.name}</div>
                            <div class="item-desc">${item.description}</div>
                        </div>
                        <button class="item-use-btn" style="${canAfford ? '' : 'opacity: 0.5'}">$${shopItem.price}</button>
                    </div>
                `;
            }
        }

        // Achievements
        html += '<h3 style="margin: 20px 0 10px; color: var(--primary-color);">🏆 Achievements</h3>';

        for (const [achId, ach] of Object.entries(GAME_DATA.achievements)) {
            const unlocked = state.achievements.includes(achId);
            html += `
                <div class="inventory-item" style="${unlocked ? '' : 'opacity: 0.4'}">
                    <span class="item-icon">${unlocked ? ach.icon : '🔒'}</span>
                    <div class="item-info">
                        <div class="item-name">${ach.name}</div>
                        <div class="item-desc">${unlocked ? ach.description : '???'}</div>
                    </div>
                </div>
            `;
        }

        this.actionArea.innerHTML = html;
    }

    showMenuView() {
        const state = this.game.state;

        this.setNarrative('Game menu. Save your progress or take a break.');

        const stats = this.game.getGameStats();

        let html = `
            <div class="stats-panel">
                <h3 style="margin-bottom: 15px;">Game Statistics</h3>
                <div class="stat-row">
                    <span class="stat-name">📅 Days Played</span>
                    <span class="stat-value">${stats.daysPlayed}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">💰 Money Earned</span>
                    <span class="stat-value">$${stats.moneyEarned}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">💼 Jobs Completed</span>
                    <span class="stat-value">${stats.jobsCompleted}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">🚨 Times Arrested</span>
                    <span class="stat-value">${stats.timesArrested}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">🏃 ICE Escapes</span>
                    <span class="stat-value">${stats.escapedICE}</span>
                </div>
            </div>

            <div class="menu-panel" style="margin-top: 20px;">
                <button class="menu-btn" onclick="ui.showRelationshipsView()">👥 Relationships</button>
                <button class="menu-btn" onclick="ui.handleSave()">💾 Save Game</button>
                <button class="menu-btn" onclick="ui.showSocialMedia()">📱 Check Social Media</button>
                <button class="menu-btn danger" onclick="ui.handleMainMenu()">🚪 Main Menu</button>
            </div>
        `;

        this.actionArea.innerHTML = html;
    }

    // Event handlers
    handleRest() {
        const result = this.game.rest();
        this.showToast(result.message, 'success');
        this.updateGameUI();
        this.showLocationView();

        // Check if eviction happened
        if (result.evicted) {
            const event = GAME_DATA.events.evicted;
            if (event) {
                setTimeout(() => this.showEventModal(event), 500);
            }
        }
    }

    handleLayLow() {
        const state = this.game.state;
        const cost = 75;

        if (state.heat <= 20) {
            this.showToast('Your heat level is already low.', 'info');
            return;
        }

        if (state.money < cost) {
            this.showToast(`Not enough money. Need $${cost} for supplies.`, 'danger');
            return;
        }

        // Confirm action
        this.showConfirmModal(
            '🙈 Lay Low for 3 Days?',
            `You'll stay hidden for 3 days, buying supplies and avoiding all public places.<br><br>
            <span style="color: #f87171;">Cost: $${cost}</span><br>
            <span style="color: #4ade80;">Heat: -15%</span><br>
            <span style="color: #60a5fa;">3 days will pass</span>`,
            () => {
                // Deduct money
                state.money -= cost;

                // Reduce heat significantly
                state.heat = Math.max(0, state.heat - 15);

                // Advance 3 days
                let wasEvicted = false;
                for (let i = 0; i < 3; i++) {
                    const dayResult = this.game.advanceDay();
                    if (dayResult.evicted) wasEvicted = true;
                }

                this.game.save();
                this.updateGameUI();
                this.showLocationView();

                this.showToast('You stayed hidden for 3 days. Heat reduced.', 'success');

                // Check if eviction happened while laying low
                if (wasEvicted) {
                    const event = GAME_DATA.events.evicted;
                    if (event) {
                        setTimeout(() => this.showEventModal(event), 500);
                    }
                } else if (Math.random() < 0.2) {
                    // Small chance of an event even while laying low
                    const quietEvents = ['community_support', 'know_your_rights', 'evidence_gathering'];
                    const eventId = quietEvents[Math.floor(Math.random() * quietEvents.length)];
                    const event = GAME_DATA.events[eventId];
                    if (event) {
                        setTimeout(() => this.showEventModal(event), 500);
                    }
                }
            }
        );
    }

    handleTravel(locationId) {
        const result = this.game.travel(locationId);

        if (result.success) {
            this.showToast(result.message, 'success');
            this.updateGameUI();
            this.showLocationView();

            if (result.triggeredEvent) {
                const event = GAME_DATA.events[result.triggeredEvent];
                if (event) this.showEventModal(event);
            }
        } else if (result.canUnlock) {
            this.showConfirmModal(
                '🔓 Unlock Location',
                `Unlock this location for $${result.cost}?`,
                () => this.handleUnlockLocation(locationId)
            );
        } else {
            this.showToast(result.message, 'warning');
        }
    }

    handleUnlockLocation(locationId) {
        const location = GAME_DATA.locations[locationId];
        if (!location || !location.unlockCost) {
            this.showToast('Cannot unlock this location', 'danger');
            return;
        }

        // Show confirmation modal
        this.showConfirmModal(
            `🔓 Unlock ${location.name}?`,
            `Pay <span style="color: #f87171;">$${location.unlockCost}</span> to unlock this location?<br><br>
            <span style="color: #fbbf24;">Your current money: $${this.game.state.money}</span>`,
            () => {
                const result = this.game.unlockLocation(locationId);
                if (result.success) {
                    this.showToast(`-$${location.unlockCost} • ${result.message}`, 'success');
                    this.updateGameUI();
                    this.showLocationView();
                } else {
                    this.showToast(result.message, 'danger');
                }
            }
        );
    }

    handleWork(jobId, jobType) {
        const result = this.game.doJob(jobId, jobType);

        if (result.success) {
            // Build message with skill gain info
            let toastMessage = result.message;
            if (result.skillGained) {
                const sg = result.skillGained;
                const icon = this.getSkillIcon(sg.skill);
                if (sg.leveledUp) {
                    // Show a separate prominent toast for level-up
                    this.showToast(`${icon} ${this.capitalizeSkill(sg.skill)} LEVEL UP! Now level ${sg.newLevel}!`, 'success');
                } else {
                    toastMessage += ` • ${icon} +${this.capitalizeSkill(sg.skill)} (${sg.progress}% to Lv.${sg.newLevel + 1})`;
                }
            }
            this.showToast(toastMessage, 'success');
            this.updateGameUI();

            if (result.triggeredEvent) {
                const event = GAME_DATA.events[result.triggeredEvent];
                if (event) this.showEventModal(event);
            }
        } else {
            this.showToast(result.message, 'warning');
        }
    }

    capitalizeSkill(skill) {
        return skill.charAt(0).toUpperCase() + skill.slice(1);
    }

    getSkillIcon(skill) {
        const icons = {
            strength: '💪',
            intelligence: '🧠',
            charisma: '🗣️',
            luck: '🍀',
            stealth: '🥷',
            endurance: '🏃'
        };
        return icons[skill] || '📈';
    }

    renderSkillRow(icon, name, value) {
        const level = Math.floor(value);
        const progress = (value - level) * 100;
        const maxLevel = 10;
        const isMaxed = level >= maxLevel;

        return `
            <div class="stat-row">
                <span class="stat-name">${icon} ${name}</span>
                <div class="skill-progress-container">
                    <span class="stat-value">${level}${isMaxed ? ' MAX' : ''}</span>
                    ${!isMaxed ? `
                        <div class="skill-progress-bar" title="${progress.toFixed(0)}% to level ${level + 1}">
                            <div class="skill-progress-fill" style="width: ${progress}%"></div>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    renderSkillRowWithTip(icon, name, value, tip) {
        const level = Math.floor(value);
        const progress = (value - level) * 100;
        const maxLevel = 10;
        const isMaxed = level >= maxLevel;
        const tipId = `skill-tip-${name.toLowerCase()}`;

        return `
            <div class="stat-row stat-row-expandable" onclick="document.getElementById('${tipId}').classList.toggle('hidden')" style="cursor: pointer;">
                <span class="stat-name">${icon} ${name}</span>
                <div class="skill-progress-container">
                    <span class="stat-value">${level}${isMaxed ? ' MAX' : ''}</span>
                    ${!isMaxed ? `
                        <div class="skill-progress-bar" title="${progress.toFixed(0)}% to level ${level + 1}">
                            <div class="skill-progress-fill" style="width: ${progress}%"></div>
                        </div>
                    ` : ''}
                </div>
            </div>
            <div id="${tipId}" class="hidden" style="padding: 4px 10px 8px 30px; font-size: 0.75rem; color: var(--text-muted); background: rgba(255,255,255,0.03); border-radius: 0 0 6px 6px; margin-top: -2px;">
                ${tip}
            </div>
        `;
    }

    renderHousingSection() {
        const currentHousing = this.game.getCurrentHousing();
        const availableHousing = this.game.getAvailableHousing();
        const state = this.game.state;

        let html = '';

        // Current housing status
        html += `
            <div class="housing-current" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2)); padding: 15px; border-radius: 10px; margin-bottom: 15px; border: 1px solid rgba(99, 102, 241, 0.3);">
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
                    <span style="font-size: 2.5rem;">${currentHousing.icon}</span>
                    <div>
                        <div style="font-weight: bold; font-size: 1.1rem;">${currentHousing.name}</div>
                        <div style="color: var(--text-muted); font-size: 0.9rem;">${currentHousing.description}</div>
                    </div>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; font-size: 0.85rem;">
                    ${currentHousing.rent > 0 ? `<span>💵 Rent: $${currentHousing.rent}/week</span>` : ''}
                    ${currentHousing.mortgage > 0 ? `<span>🏦 Mortgage: $${currentHousing.mortgage}/week</span>` : ''}
                    ${currentHousing.daysUntilRent > 0 ? `<span style="color: var(--success-color);">✓ Paid for ${currentHousing.daysUntilRent} days</span>` : ''}
                    ${currentHousing.rentOverdue > 0 ? `<span style="color: var(--danger-color);">⚠️ ${currentHousing.rentOverdue} week(s) overdue!</span>` : ''}
                </div>
                ${this.renderHousingEffects(currentHousing.effects)}
            </div>
        `;

        // Available housing options
        html += '<div style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 10px;">Change Housing:</div>';

        for (const housing of availableHousing) {
            if (housing.isCurrent) continue; // Skip current housing

            const canAfford = housing.canGet;
            const cost = housing.purchasePrice ? housing.requiresMoney : (housing.deposit || 0);

            html += `
                <div class="housing-option"
                     onclick="${canAfford ? `ui.handleChangeHousing('${housing.id}')` : ''}"
                     style="background: rgba(255,255,255,0.05); padding: 12px; border-radius: 8px; margin-bottom: 8px; cursor: ${canAfford ? 'pointer' : 'not-allowed'}; opacity: ${canAfford ? '1' : '0.6'}; transition: background 0.2s;"
                     onmouseover="this.style.background='rgba(255,255,255,0.1)'"
                     onmouseout="this.style.background='rgba(255,255,255,0.05)'">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <span style="font-size: 1.5rem;">${housing.icon}</span>
                            <div>
                                <div style="font-weight: 600;">${housing.name}</div>
                                <div style="font-size: 0.8rem; color: var(--text-muted);">
                                    ${housing.rent > 0 ? `$${housing.rent}/week` : ''}
                                    ${housing.mortgage > 0 ? `$${housing.mortgage}/week mortgage` : ''}
                                    ${housing.rent === 0 && !housing.mortgage ? 'Free' : ''}
                                </div>
                            </div>
                        </div>
                        <div style="text-align: right;">
                            ${cost > 0 ? `<div style="color: ${canAfford ? 'var(--success-color)' : 'var(--danger-color)'};">$${cost} ${housing.purchasePrice ? 'down' : 'deposit'}</div>` : ''}
                            ${!canAfford ? `<div style="font-size: 0.75rem; color: var(--warning-color);">${housing.unavailableReason}</div>` : ''}
                        </div>
                    </div>
                </div>
            `;
        }

        return html;
    }

    renderHousingEffects(effects) {
        if (!effects) return '';

        const effectsList = [];

        if (effects.energyRecovery && effects.energyRecovery !== 1) {
            const pct = Math.round((effects.energyRecovery - 1) * 100);
            if (pct > 0) effectsList.push(`<span style="color: var(--success-color);">+${pct}% energy recovery</span>`);
            else if (pct < 0) effectsList.push(`<span style="color: var(--danger-color);">${pct}% energy recovery</span>`);
        }

        if (effects.healthDrain) {
            effectsList.push(`<span style="color: var(--danger-color);">-${effects.healthDrain} health/week</span>`);
        }

        if (effects.healthRegen) {
            effectsList.push(`<span style="color: var(--success-color);">+${effects.healthRegen} health/week</span>`);
        }

        if (effects.heatGain) {
            if (effects.heatGain > 0) effectsList.push(`<span style="color: var(--danger-color);">+${effects.heatGain}% heat</span>`);
            else effectsList.push(`<span style="color: var(--success-color);">${effects.heatGain}% heat</span>`);
        }

        if (effects.maxEnergy && effects.maxEnergy !== 100) {
            if (effects.maxEnergy > 100) effectsList.push(`<span style="color: var(--success-color);">Max energy: ${effects.maxEnergy}</span>`);
            else effectsList.push(`<span style="color: var(--warning-color);">Max energy: ${effects.maxEnergy}</span>`);
        }

        if (effects.jobPenalty && effects.jobPenalty.length > 0) {
            effectsList.push(`<span style="color: var(--warning-color);">No ${effects.jobPenalty.join('/')} jobs</span>`);
        }

        if (effects.foodSavings) {
            effectsList.push(`<span style="color: var(--success-color);">${Math.round(effects.foodSavings * 100)}% food savings</span>`);
        }

        if (effects.charismaBonus) {
            effectsList.push(`<span style="color: var(--success-color);">+${effects.charismaBonus} charisma</span>`);
        }

        if (effects.influenceBonus) {
            effectsList.push(`<span style="color: var(--success-color);">+${effects.influenceBonus} influence/week</span>`);
        }

        if (effectsList.length === 0) return '';

        return `<div style="margin-top: 8px; display: flex; flex-wrap: wrap; gap: 8px; font-size: 0.8rem;">${effectsList.join(' • ')}</div>`;
    }

    handleChangeHousing(housingId) {
        const housing = GAME_DATA.housing[housingId];
        if (!housing) return;

        const cost = housing.purchasePrice ? housing.requiresMoney : (housing.deposit || 0);
        const costType = housing.purchasePrice ? 'down payment' : 'deposit';

        let confirmMessage = `Move to <strong>${housing.name}</strong>?<br><br>`;
        confirmMessage += `<div style="margin-bottom: 10px;">${housing.description}</div>`;

        if (housing.rent > 0) {
            confirmMessage += `<div>Weekly rent: <span style="color: var(--warning-color);">$${housing.rent}</span></div>`;
        }
        if (housing.mortgage > 0) {
            confirmMessage += `<div>Weekly mortgage: <span style="color: var(--warning-color);">$${housing.mortgage}</span></div>`;
        }
        if (cost > 0) {
            confirmMessage += `<div>${this.capitalizeSkill(costType)}: <span style="color: var(--danger-color);">$${cost}</span></div>`;
        }

        // Check for deposit refund
        const currentHousing = GAME_DATA.housing[this.game.state.housing];
        if (currentHousing && currentHousing.deposit && this.game.state.rentOverdue === 0) {
            confirmMessage += `<div style="color: var(--success-color);">Previous deposit refund: +$${currentHousing.deposit}</div>`;
        }

        this.showModal(
            `${housing.icon} Change Housing`,
            housing.icon,
            confirmMessage,
            [
                { text: 'Move In', class: 'success', action: () => {
                    const result = this.game.changeHousing(housingId);
                    this.hideModal();
                    if (result.success) {
                        this.showToast(result.message, 'success');
                    } else {
                        this.showToast(result.message, 'warning');
                    }
                    this.updateGameUI();
                    this.showInventoryView();
                }},
                { text: 'Cancel', action: () => this.hideModal() }
            ]
        );
    }

    // === RELATIONSHIPS VIEW ===

    showRelationshipsView() {
        const state = this.game.state;

        this.setNarrative('Your social connections. Build relationships to unlock benefits and opportunities.');

        let html = '';

        // Faction Reputation Section
        html += '<h3 style="margin-bottom: 15px; color: var(--primary-color);">🏛️ Faction Reputation</h3>';

        const factions = this.game.getAllFactionStatuses();
        for (const [factionId, faction] of Object.entries(factions)) {
            const rep = faction.reputation;
            const barWidth = Math.abs(rep);
            const barColor = rep >= 0 ? 'var(--success-color)' : 'var(--danger-color)';
            const barPosition = rep >= 0 ? '50%' : `${50 - barWidth/2}%`;

            html += `
                <div class="faction-card" style="background: rgba(255,255,255,0.05); padding: 12px; border-radius: 8px; margin-bottom: 10px;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                        <span style="font-size: 1.5rem;">${faction.icon}</span>
                        <div style="flex: 1;">
                            <div style="font-weight: 600;">${faction.name}</div>
                            <div style="font-size: 0.8rem; color: var(--text-muted);">${faction.description}</div>
                        </div>
                        <span style="font-weight: bold; color: ${barColor};">${rep > 0 ? '+' : ''}${rep}</span>
                    </div>
                    <div style="background: rgba(255,255,255,0.1); height: 8px; border-radius: 4px; position: relative; overflow: hidden;">
                        <div style="position: absolute; left: 50%; width: 2px; height: 100%; background: rgba(255,255,255,0.3);"></div>
                        <div style="position: absolute; left: ${barPosition}; width: ${barWidth/2}%; height: 100%; background: ${barColor}; border-radius: 4px;"></div>
                    </div>
                    ${faction.activeEffect ? `<div style="margin-top: 8px; font-size: 0.8rem; color: ${rep >= 0 ? 'var(--success-color)' : 'var(--warning-color)'};">${faction.activeEffect}</div>` : ''}
                </div>
            `;
        }

        // Mentor Section
        const mentor = this.game.getMentor();
        if (mentor) {
            html += '<h3 style="margin: 20px 0 15px; color: var(--primary-color);">👴 Your Mentor</h3>';
            html += this.renderMentorCard(mentor);
        }

        // Rival Section
        const rival = this.game.getRival();
        if (rival) {
            html += '<h3 style="margin: 20px 0 15px; color: var(--warning-color);">😤 Your Rival</h3>';
            html += this.renderRivalCard(rival);
        }

        // NPCs at Current Location
        html += '<h3 style="margin: 20px 0 15px; color: var(--primary-color);">👥 People Here</h3>';

        const npcsHere = this.game.getNPCsAtLocation().filter(npc => !npc.isMentor && !npc.isRival);
        if (npcsHere.length === 0) {
            html += '<div style="color: var(--text-muted); padding: 15px; text-align: center;">No one notable at this location.</div>';
        } else {
            for (const npc of npcsHere) {
                html += this.renderNPCCard(npc, true);
            }
        }

        // Known NPCs (Met before) - exclude mentor/rival as they have their own sections
        const mentorId = this.game.state.mentorId;
        const rivalId = this.game.state.rivalId;
        const metNPCs = this.game.getMetNPCs().filter(npc =>
            npc.location !== state.currentLocation &&
            npc.id !== mentorId &&
            npc.id !== rivalId
        );
        if (metNPCs.length > 0) {
            html += '<h3 style="margin: 20px 0 15px; color: var(--primary-color);">📒 Contacts</h3>';
            for (const npc of metNPCs) {
                html += this.renderNPCCard(npc, false);
            }
        }

        // Back button
        html += `
            <div style="margin-top: 20px;">
                <button class="menu-btn" onclick="ui.showMenuView()">← Back to Menu</button>
            </div>
        `;

        this.actionArea.innerHTML = html;
    }

    renderNPCCard(npc, canInteract) {
        const level = npc.level;
        const progressPercent = npc.relationship;

        let statusBadge = '';
        if (npc.isMarried) {
            statusBadge = '<span style="background: #ec4899; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem;">💍 Married</span>';
        } else if (npc.isRomantic) {
            statusBadge = '<span style="background: #f472b6; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem;">💕 Partner</span>';
        }

        let interactionButtons = '';
        if (canInteract) {
            interactionButtons = `
                <div style="display: flex; gap: 8px; margin-top: 10px;">
                    <button class="small-btn" onclick="ui.handleTalkToNPC('${npc.id}')" style="flex: 1;">💬 Talk</button>
                    ${this.game.state.inventory.length > 0 ? `<button class="small-btn" onclick="ui.handleGiftNPC('${npc.id}')" style="flex: 1;">🎁 Gift</button>` : ''}
                </div>
            `;
        }

        return `
            <div class="npc-card" style="background: rgba(255,255,255,0.05); padding: 12px; border-radius: 8px; margin-bottom: 10px; ${canInteract ? 'border-left: 3px solid var(--primary-color);' : ''}">
                <div style="display: flex; align-items: flex-start; gap: 12px;">
                    <span style="font-size: 2rem;">${npc.icon}</span>
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            <span style="font-weight: 600;">${npc.name}</span>
                            ${statusBadge}
                        </div>
                        <div style="font-size: 0.85rem; color: var(--text-muted);">${npc.title}</div>
                        <div style="font-size: 0.8rem; margin-top: 4px;">${npc.description}</div>

                        <div style="margin-top: 8px;">
                            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 4px;">
                                <span style="color: ${level.color};">${level.label}</span>
                                <span>${progressPercent}/100</span>
                            </div>
                            <div style="background: rgba(255,255,255,0.1); height: 6px; border-radius: 3px; overflow: hidden;">
                                <div style="width: ${progressPercent}%; height: 100%; background: ${level.color}; border-radius: 3px;"></div>
                            </div>
                        </div>

                        ${npc.benefits ? `<div style="margin-top: 8px; font-size: 0.75rem; color: var(--success-color);">Active: ${this.formatNPCBenefits(npc.benefits)}</div>` : ''}

                        ${npc.canRomance && !npc.isRomantic && !npc.isMarried ? `
                            <div style="margin-top: 6px; font-size: 0.75rem; color: ${npc.romanceAvailable ? '#f472b6' : 'var(--text-muted)'};">
                                ${npc.romanceAvailable ? '💕 Romance available' : `💔 ${npc.romanceBlocked || 'Not available'}`}
                            </div>
                        ` : ''}

                        ${interactionButtons}
                    </div>
                </div>
            </div>
        `;
    }

    formatNPCBenefits(benefits) {
        const parts = [];
        if (benefits.laborPayBonus) parts.push(`+${Math.round(benefits.laborPayBonus * 100)}% labor pay`);
        if (benefits.techPayBonus) parts.push(`+${Math.round(benefits.techPayBonus * 100)}% tech pay`);
        if (benefits.servicePayBonus) parts.push(`+${Math.round(benefits.servicePayBonus * 100)}% service pay`);
        if (benefits.streetPayBonus) parts.push(`+${Math.round(benefits.streetPayBonus * 100)}% street pay`);
        if (benefits.criminalPayBonus) parts.push(`+${Math.round(benefits.criminalPayBonus * 100)}% criminal pay`);
        if (benefits.heatReduction) parts.push(`-${benefits.heatReduction} heat`);
        if (benefits.legalCostReduction) parts.push(`-${Math.round(benefits.legalCostReduction * 100)}% legal costs`);
        if (benefits.influenceBonus) parts.push(`+${benefits.influenceBonus} influence`);
        if (benefits.iceWarning) parts.push('ICE warnings');
        if (benefits.freeFood) parts.push('Free meals');
        if (benefits.hasLaptop) parts.push('Laptop access');
        if (benefits.marriagePath) parts.push('Marriage path');
        return parts.join(', ') || 'None yet';
    }

    renderMentorCard(mentor) {
        const memory = this.game.getNPCMemory(mentor.id);
        const relationship = this.game.state.npcRelationships[mentor.id] || 0;
        const level = this.game.getRelationshipLevel(relationship);
        const advice = this.game.getMentorAdvice();

        let memoryInfo = '';
        if (memory) {
            memoryInfo = `
                <div style="margin-top: 8px; font-size: 0.75rem; color: var(--text-muted);">
                    Met: Day ${memory.firstMet} | Helped you: ${memory.helpedYou}x | Last seen: Day ${memory.lastInteraction}
                </div>
            `;
        }

        let adviceSection = '';
        if (advice) {
            adviceSection = `
                <div style="margin-top: 10px; padding: 10px; background: rgba(74, 222, 128, 0.1); border-radius: 6px; border-left: 3px solid var(--success-color);">
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;">💡 Current Advice:</div>
                    <div style="font-size: 0.85rem; font-style: italic;">"${advice.message}"</div>
                </div>
            `;
        }

        return `
            <div class="mentor-card" style="background: linear-gradient(135deg, rgba(74, 222, 128, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%); padding: 15px; border-radius: 10px; margin-bottom: 15px; border: 1px solid rgba(74, 222, 128, 0.3);">
                <div style="display: flex; align-items: flex-start; gap: 12px;">
                    <span style="font-size: 2.5rem;">${mentor.icon}</span>
                    <div style="flex: 1;">
                        <div style="font-weight: 700; font-size: 1.1rem;">${mentor.name}</div>
                        <div style="font-size: 0.85rem; color: var(--success-color);">${mentor.title}</div>
                        <div style="font-size: 0.8rem; margin-top: 6px; color: var(--text-muted);">${mentor.description}</div>

                        <div style="margin-top: 10px;">
                            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 4px;">
                                <span style="color: ${level.color};">${level.label}</span>
                                <span>${relationship}/100</span>
                            </div>
                            <div style="background: rgba(255,255,255,0.1); height: 6px; border-radius: 3px; overflow: hidden;">
                                <div style="width: ${relationship}%; height: 100%; background: ${level.color}; border-radius: 3px;"></div>
                            </div>
                        </div>

                        ${memoryInfo}
                        ${adviceSection}
                    </div>
                </div>
            </div>
        `;
    }

    triggerMentorWelcome() {
        const mentor = this.game.getMentor();
        if (!mentor) return;

        const welcomeEvent = {
            id: 'mentor_welcome',
            title: `${mentor.name} Approaches`,
            icon: mentor.icon,
            isMentorEvent: true,
            mentorId: mentor.id,
            text: `${mentor.mentorAdvice?.newGame || `A fellow immigrant approaches you. "I've seen that look before - scared, hopeful, determined. I'm ${mentor.name}. I've been where you are. Let me help you survive this."`}`,
            choices: [
                {
                    text: "Accept their guidance",
                    effect: { karma: 3 },
                    npcEffect: { npcRelationship: 10 },
                    outcomeMessage: `${mentor.name} smiles warmly. "Good. The first lesson: trust is earned slowly here. But I'll be looking out for you. Find me if you need help."`
                },
                {
                    text: "Ask about their story",
                    effect: {},
                    npcEffect: { npcRelationship: 8 },
                    outcomeMessage: `${mentor.name} shares their journey - the hardships, the triumphs, the losses. "That's why I help people like you. So the next generation has it a little easier." You feel less alone.`
                },
                {
                    text: "Politely decline",
                    effect: { karma: -1 },
                    npcEffect: { npcRelationship: -5 },
                    outcomeMessage: `${mentor.name} looks disappointed but understanding. "Independence. I remember that feeling. I'll be around if you change your mind." They leave, but you sense you may have missed something valuable.`
                }
            ]
        };

        this.game.updateNPCMemory(mentor.id, 'talk');
        this.showEventModal(welcomeEvent);
    }

    renderRivalCard(rival) {
        const memory = this.game.getNPCMemory(rival.id);
        const wins = this.game.state.rivalWins || 0;
        const losses = this.game.state.rivalLosses || 0;
        const total = wins + losses;

        let rivalStatus = 'Unknown';
        let statusColor = 'var(--text-muted)';
        if (total > 0) {
            if (wins > losses + 2) {
                rivalStatus = 'You\'re Winning';
                statusColor = 'var(--success-color)';
            } else if (losses > wins + 2) {
                rivalStatus = 'He\'s Ahead';
                statusColor = 'var(--danger-color)';
            } else {
                rivalStatus = 'Evenly Matched';
                statusColor = 'var(--warning-color)';
            }
        }

        let memoryInfo = '';
        if (memory) {
            memoryInfo = `
                <div style="margin-top: 8px; font-size: 0.75rem; color: var(--text-muted);">
                    First met: Day ${memory.firstMet} | Last encounter: Day ${memory.lastInteraction}
                </div>
            `;
        }

        return `
            <div class="rival-card" style="background: linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(239, 68, 68, 0.1) 100%); padding: 15px; border-radius: 10px; margin-bottom: 15px; border: 1px solid rgba(251, 146, 60, 0.3);">
                <div style="display: flex; align-items: flex-start; gap: 12px;">
                    <span style="font-size: 2.5rem;">${rival.icon}</span>
                    <div style="flex: 1;">
                        <div style="font-weight: 700; font-size: 1.1rem;">${rival.name}</div>
                        <div style="font-size: 0.85rem; color: var(--warning-color);">${rival.title}</div>
                        <div style="font-size: 0.8rem; margin-top: 6px; color: var(--text-muted);">${rival.description}</div>

                        <div style="margin-top: 12px; display: flex; gap: 20px;">
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700; color: var(--success-color);">${wins}</div>
                                <div style="font-size: 0.7rem; color: var(--text-muted);">Your Wins</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.5rem; font-weight: 700; color: var(--danger-color);">${losses}</div>
                                <div style="font-size: 0.7rem; color: var(--text-muted);">His Wins</div>
                            </div>
                            <div style="text-align: center; flex: 1;">
                                <div style="font-size: 0.9rem; font-weight: 600; color: ${statusColor};">${rivalStatus}</div>
                                <div style="font-size: 0.7rem; color: var(--text-muted);">Status</div>
                            </div>
                        </div>

                        ${memoryInfo}
                    </div>
                </div>
            </div>
        `;
    }

    handleTalkToNPC(npcId) {
        const encounter = {
            eventType: 'npc_encounter',
            npcId,
            npc: this.game.getNPCStatus(npcId)
        };
        this.showNPCEventModal(encounter);
    }

    handleGiftNPC(npcId) {
        const state = this.game.state;
        const npc = this.game.getNPCStatus(npcId);

        if (state.inventory.length === 0) {
            this.showToast("You don't have any items to gift.", 'warning');
            return;
        }

        // Show gift selection modal
        let itemsHtml = '';
        for (const itemId of state.inventory) {
            const item = GAME_DATA.items[itemId];
            if (item) {
                const isLiked = npc.gifts && npc.gifts.includes(itemId);
                itemsHtml += `
                    <div class="gift-option" onclick="ui.confirmGift('${npcId}', '${itemId}')"
                         style="display: flex; align-items: center; gap: 10px; padding: 10px; background: rgba(255,255,255,0.05); border-radius: 8px; margin-bottom: 8px; cursor: pointer;">
                        <span style="font-size: 1.5rem;">${item.icon}</span>
                        <div style="flex: 1;">
                            <div>${item.name}</div>
                            ${isLiked ? '<span style="font-size: 0.75rem; color: #f472b6;">❤️ They would love this!</span>' : ''}
                        </div>
                    </div>
                `;
            }
        }

        this.showModal(
            `🎁 Gift to ${npc.name}`,
            '🎁',
            `<div style="max-height: 300px; overflow-y: auto;">${itemsHtml}</div>`,
            [{ text: 'Cancel', action: () => this.hideModal() }]
        );
    }

    confirmGift(npcId, itemId) {
        const result = this.game.giftToNPC(npcId, itemId);
        this.hideModal();

        if (result.success) {
            this.showToast(result.message, result.liked ? 'success' : 'info');

            if (result.levelUp) {
                setTimeout(() => {
                    this.showToast(`Relationship with ${result.npc?.name || 'them'} is now: ${result.newLevel.label}!`, 'success');
                }, 1500);
            }
        } else {
            this.showToast(result.message, 'warning');
        }

        this.updateGameUI();
        this.showRelationshipsView();
    }

    showNPCEventModal(encounter) {
        const { eventType, npcId, npc } = encounter;
        const event = GAME_DATA.events[eventType];
        if (!event) return;

        // Customize event text for this NPC
        let eventText = event.text.replace(/someone/gi, npc.name);

        const choices = event.choices.map((choice, index) => {
            // Check requirements
            let canChoose = true;
            let requireText = '';

            if (choice.requires) {
                if (typeof choice.requires === 'object') {
                    if (choice.requires.money && this.game.state.money < choice.requires.money) {
                        canChoose = false;
                        requireText = ` (Need $${choice.requires.money})`;
                    }
                }
            }

            return {
                text: choice.text + requireText,
                class: !canChoose ? 'disabled-choice' : '',
                action: () => {
                    if (!canChoose) return;

                    this.hideModal();

                    // Process the choice
                    let success = true;
                    let effects = choice.effect || {};

                    // Skill check if required
                    if (choice.skill) {
                        const skillValue = this.game.state.skills[choice.skill] || 1;
                        const roll = Math.random() * 10;
                        success = roll < skillValue + 2;
                        effects = success ? (choice.successEffect || choice.effect) : choice.failEffect;
                    }

                    // Apply effects
                    if (effects) {
                        if (effects.money) this.game.state.money += effects.money;
                        if (effects.karma) this.game.state.karma += effects.karma;
                        if (effects.npcRelationship) {
                            this.game.changeNPCRelationship(npcId, effects.npcRelationship);
                        }
                        if (effects.startRomance) {
                            this.game.startRomance(npcId);
                        }
                        if (effects.randomItem) {
                            const items = ['firstAidKit', 'energyDrink', 'prepaidVisa'];
                            this.game.addItem(items[Math.floor(Math.random() * items.length)]);
                        }
                    }

                    this.game.save();

                    // Show outcome
                    const outcomeMsg = success
                        ? (choice.successMessage || choice.outcomeMessage || 'Things went well.')
                        : (choice.failMessage || "That didn't work out.");

                    this.showOutcomeModal(
                        success ? 'Result' : 'Outcome',
                        success ? '✓' : '✗',
                        outcomeMsg,
                        '',
                        success
                    );

                    this.updateGameUI();
                }
            };
        });

        this.showModal(
            `${npc.icon} ${npc.name}`,
            npc.icon,
            `<p style="text-align: center; margin-bottom: 15px; color: var(--text-muted);">${npc.title}</p>
             <p style="text-align: center;">${eventText}</p>`,
            choices
        );
    }

    handleStartCitizenshipPath(pathId) {
        // Show warning for risky paths
        if (pathId === 'bribery') {
            this.showModal('⚠️ Warning: High Risk Path', '💰', `
                <p style="text-align: center; margin-bottom: 15px;">
                    <strong>The Bribery Path</strong> is extremely risky.
                </p>
                <p style="text-align: center; color: #f87171; margin-bottom: 15px;">
                    Corrupt officials may:<br>
                    • Take your money and disappear<br>
                    • Stop responding after being paid<br>
                    • Give you fake documents
                </p>
                <p style="text-align: center; color: #fbbf24;">
                    You can't report them—you'd be arrested for bribery.<br>
                    Total cost if successful: ~$6,500<br>
                    If scammed: You lose everything.
                </p>
            `, [
                { text: 'I understand the risks', class: 'danger', action: () => {
                    this.hideModal();
                    const result = this.game.startCitizenshipPath(pathId);
                    if (result.success) {
                        this.showToast(result.message, 'success');
                    } else {
                        this.showToast(result.message, 'warning');
                    }
                    this.showQuestsView();
                }},
                { text: 'Choose a different path', action: () => {
                    this.hideModal();
                }}
            ]);
            return;
        }

        const result = this.game.startCitizenshipPath(pathId);
        if (result.success) {
            this.showToast(result.message, 'success');
            this.showQuestsView();
        } else {
            this.showToast(result.message, 'warning');
        }
    }

    handleCitizenshipStep(stepId) {
        const result = this.game.progressCitizenship(stepId);

        if (result.citizenshipGranted) {
            this.showModal('🇺🇸 Congratulations!', '🎉', result.message, [
                { text: 'Continue', action: () => {
                    this.hideModal();
                    this.updateGameUI();
                    this.showQuestsView();
                }}
            ]);
        } else if (result.scammed) {
            // Player got scammed - show dramatic modal
            let title = '💸 You Got Scammed!';
            let icon = '😱';

            if (result.scamType === 'ranaway') {
                title = '💸 They Took Everything!';
                icon = '🏃';
            } else if (result.scamType === 'fake') {
                title = '📄 Fake Documents!';
                icon = '💀';
            } else if (result.scamType === 'ghosted') {
                title = '👻 Ghosted!';
                icon = '📵';
            }

            const scamText = `
                <p style="text-align: center; margin-bottom: 15px;">
                    ${result.message}
                </p>
                ${result.scamType !== 'ghosted' ? `
                <p style="text-align: center; color: #f87171; font-style: italic;">
                    Your citizenship path has been reset. You'll need to start over.
                </p>
                ` : `
                <p style="text-align: center; color: #fbbf24; font-style: italic;">
                    You can try this step again, but it will cost you more money.
                </p>
                `}
            `;

            this.showModal(title, icon, scamText, [
                { text: 'This is devastating...', class: 'danger', action: () => {
                    this.hideModal();
                    this.updateGameUI();
                    this.showQuestsView();
                }}
            ]);
        } else if (result.success) {
            this.showToast(result.message, 'success');
            this.showQuestsView();
        } else {
            this.showToast(result.message, result.waiting ? 'warning' : 'danger');
        }
    }

    handleStartEndgamePath(pathId) {
        const result = this.game.startEndgamePath(pathId);
        if (result.success) {
            this.showToast(result.message, 'success');
            this.showQuestsView();
        } else {
            this.showToast(result.message, 'warning');
        }
    }

    handlePeasteinInvestigation() {
        const result = this.game.investigatePestein();

        if (result.evidenceAcquired) {
            this.showModal('🔍 Evidence Acquired!', '📁', result.message, [
                { text: 'Use in Election', class: 'success', action: () => {
                    const useResult = this.game.usePeasteinEvidence('election');
                    this.hideModal();
                    this.showToast(useResult.message, useResult.success ? 'success' : 'danger');
                    this.updateGameUI();
                }},
                { text: 'Release as Scandal', action: () => {
                    const useResult = this.game.usePeasteinEvidence('scandal');
                    this.hideModal();
                    this.showToast(useResult.message, useResult.success ? 'success' : 'danger');
                    this.updateGameUI();
                }},
                { text: 'Save for Later', action: () => this.hideModal() }
            ]);
        } else {
            this.showToast(result.message, result.success ? 'success' : 'warning');
            this.showQuestsView();
        }
    }

    handleEndgameAction() {
        // Simplified endgame progression
        this.showToast('Endgame quest continues...', 'success');
    }

    // Check if player has any disguise item
    hasDisguise(state) {
        const disguiseItems = ['wig', 'fakeMoustache', 'sunglasses'];
        return disguiseItems.some(item => state.inventory.includes(item));
    }

    handleUseItem(itemId) {
        const result = this.game.useItem(itemId);
        this.showToast(result.message, result.success ? 'success' : 'warning');
        this.updateGameUI();
        this.showInventoryView();
    }

    handleBuyItem(itemId, price) {
        const result = this.game.buyItem(itemId, price);

        // Check if player bought a disguise and needed one
        const disguiseItems = ['wig', 'fakeMoustache', 'sunglasses'];
        if (result.success && disguiseItems.includes(itemId)) {
            const state = this.game.state;
            if (state.needsDisguise) {
                state.needsDisguise = false;
                // Reduce heat from having disguise
                const item = GAME_DATA.items[itemId];
                if (item.useEffect && item.useEffect.heatReduction) {
                    state.heat = Math.max(0, state.heat - item.useEffect.heatReduction);
                }
                this.game.save();
                this.showModal('🥸 New Identity', '✓', `
                    ${GAME_ART.disguise}
                    <p style="text-align: center;">
                        With your new ${GAME_DATA.items[itemId].name}, ICE won't recognize you as easily.<br><br>
                        <span style="color: #4ade80;">Heat reduced by ${item.useEffect?.heatReduction || 0}%!</span><br><br>
                        Stay careful out there.
                    </p>
                `, [{ text: 'Continue', action: () => this.hideModal() }]);
            } else {
                this.showToast(result.message, 'success');
            }
        } else {
            this.showToast(result.message, result.success ? 'success' : 'warning');
        }

        this.updateGameUI();
        this.showInventoryView();
    }

    handleSave() {
        this.game.save();
        this.showToast('Game saved!', 'success');
    }

    handleMainMenu() {
        this.game.save();
        this.showScreen('title');
        this.continueBtn.disabled = false;
    }

    showSocialMedia() {
        // Get random posts from different categories
        const social = GAME_DATA.socialMedia;
        const allPosts = [];

        // Gather 5-7 random posts from different categories
        const categories = ['trumpTweets', 'news', 'conspiracies', 'communityPosts', 'memes', 'randomPosts'];
        categories.forEach(cat => {
            if (social[cat] && social[cat].length > 0) {
                const randomPost = social[cat][Math.floor(Math.random() * social[cat].length)];
                allPosts.push(randomPost);
            }
        });

        // Shuffle the posts
        allPosts.sort(() => Math.random() - 0.5);

        // Take 4-5 posts
        const feedPosts = allPosts.slice(0, 5);

        // Build the feed HTML
        let feedHtml = '<div style="max-height: 50vh; overflow-y: auto;">';
        feedPosts.forEach(post => {
            const verifiedBadge = post.verified ? '<span style="color: #1DA1F2;">✓</span>' : '';
            feedHtml += `
                <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 10px; margin-bottom: 10px; border-left: 3px solid #1DA1F2;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <span style="font-weight: bold; color: #e0e0e0;">${post.user} ${verifiedBadge}</span>
                    </div>
                    <div style="color: #fff; margin-bottom: 8px; line-height: 1.4;">${post.text}</div>
                    <div style="color: #888; font-size: 0.8rem;">
                        ❤️ ${post.likes} &nbsp; 🔄 ${post.retweets}
                    </div>
                </div>
            `;
        });
        feedHtml += '</div>';

        this.showModal('📱 Social Media Feed', '📲', feedHtml, [
            { text: 'Refresh Feed', action: () => { this.hideModal(); setTimeout(() => this.showSocialMedia(), 100); }},
            { text: 'Close', action: () => this.hideModal() }
        ]);
    }

    // Show arrival by boat scene
    showArrivalScene(playerName, onComplete) {
        const arrivalText = `
            ${GAME_ART.arrival}
            <p style="text-align: center; font-size: 0.95rem; line-height: 1.5;">
                After days at sea, you see it - the Statue of Liberty.<br><br>
                <strong>${nameForHTML(playerName)}</strong>, your journey begins with <span style="color: #4ade80;">$50</span> and a dream.<br><br>
                President Trump promises to deport all undocumented immigrants.<br><br>
                <em>Find work, stay hidden, find your path to citizenship.</em>
            </p>
        `;

        this.showModal('🗽 Welcome to America', '⛵', arrivalText, [
            { text: 'Begin Your Journey', class: 'success', action: () => {
                this.hideModal();
                if (onComplete) onComplete();
            }}
        ]);
    }

    // Show deportation scene with option to return
    showDeportationScene(playerMoney) {
        const canReturn = playerMoney >= RETURN_COST;

        let deportationText = `
            ${GAME_ART.deportation}
            <p style="margin-top: 20px; text-align: center;">
                ICE agents surround you. There's no escape this time.<br><br>
                You're handcuffed, processed, and put on a plane back to your home country.<br><br>
                <em>Your American dream ends here... or does it?</em>
            </p>
        `;

        if (canReturn) {
            deportationText += `
                <p style="margin-top: 15px; text-align: center; color: #4ade80;">
                    You have <strong>$${playerMoney}</strong>. You could pay a smuggler <strong>$${RETURN_COST}</strong> to sneak back in...<br>
                    <span style="color: #f87171;">But ICE will be watching. You'll need a disguise.</span>
                </p>
            `;
        } else {
            deportationText += `
                <p style="margin-top: 15px; text-align: center; color: #f87171;">
                    You only have <strong>$${playerMoney}</strong>. You need <strong>$${RETURN_COST}</strong> to pay a smuggler.<br>
                    Your journey ends here.
                </p>
            `;
        }

        const choices = [];

        if (canReturn) {
            choices.push({
                text: `Pay $${RETURN_COST} to Return`,
                class: 'success',
                action: () => {
                    this.hideModal();
                    this.handleReturnFromDeportation();
                }
            });
        }

        choices.push({
            text: 'Accept Defeat',
            class: 'danger',
            action: () => {
                this.hideModal();
                this.showFinalGameOver('deported');
            }
        });

        this.showModal('💔 Detained by ICE', '🚨', deportationText, choices);
    }

    // Handle returning from deportation
    handleReturnFromDeportation() {
        const state = this.game.state;

        // Deduct money
        state.money -= RETURN_COST;

        // Increase heat significantly
        state.heat = Math.min(100, state.heat + RETURN_HEAT_PENALTY);

        // Mark that player needs disguise
        state.needsDisguise = true;
        state.returnedFromDeportation = true;
        state.timesDeported = (state.timesDeported || 0) + 1;

        // Reset to border town
        state.currentLocation = 'border_town';

        this.game.save();

        // Show return journey scene
        const returnText = `
            ${GAME_ART.returnJourney}
            <p style="margin-top: 20px; text-align: center;">
                Under cover of darkness, a small boat carries you back to American shores.<br><br>
                <span style="color: #f87171;">Your heat level increased by ${RETURN_HEAT_PENALTY}%!</span><br><br>
                <strong>⚠️ WARNING:</strong> ICE has your face on file now.<br>
                You <strong>MUST</strong> get a disguise (wig or fake moustache) or you'll be caught again!<br><br>
                <em>Check the shop in Sanctuary City for disguises.</em>
            </p>
        `;

        this.showModal('🌙 Second Chance', '🚤', returnText, [
            { text: 'Continue the Fight', class: 'success', action: () => {
                this.hideModal();
                this.showScreen('menu');
                this.updateGameUI();
                this.showLocationView();
                this.showToast('⚠️ Get a disguise quickly!', 'warning');
            }}
        ]);
    }

    // Show final game over (no return option)
    showFinalGameOver(ending) {
        const stats = this.game.getGameStats();

        let endingTitle = '💔 Deported';
        let endingText = 'Your American dream ends here. Detained by ICE, you face deportation back to your home country. But perhaps someone else will carry on the dream...';

        if (ending === 'deported_fraud') {
            endingTitle = '🚨 Fraud Discovered';
            endingText = 'Your fake documents were discovered. Not only are you being deported, but you also face criminal charges. The system is unforgiving.';
        }

        this.endgameTitle.textContent = endingTitle;
        this.endgameContent.innerHTML = `${GAME_ART.deportation}<p>${endingText}</p>`;
        this.endgameStats.innerHTML = `
            <div class="endgame-stat">
                <div class="endgame-stat-label">Days Survived</div>
                <div class="endgame-stat-value">${stats.daysPlayed}</div>
            </div>
            <div class="endgame-stat">
                <div class="endgame-stat-label">Money Earned</div>
                <div class="endgame-stat-value">$${stats.moneyEarned}</div>
            </div>
            <div class="endgame-stat">
                <div class="endgame-stat-label">Jobs Done</div>
                <div class="endgame-stat-value">${stats.jobsCompleted}</div>
            </div>
            <div class="endgame-stat">
                <div class="endgame-stat-label">ICE Escapes</div>
                <div class="endgame-stat-value">${stats.escapedICE}</div>
            </div>
        `;

        this.showScreen('endgame');
    }

    // Modal methods
    showModal(title, icon, text, choices) {
        this.modalTitle.textContent = title;
        this.modalIcon.textContent = icon;
        this.modalText.innerHTML = text;

        this.modalChoices.innerHTML = '';
        for (const choice of choices) {
            const btn = document.createElement('button');
            btn.className = `modal-choice ${choice.class || ''}`;
            btn.innerHTML = choice.text;
            btn.onclick = choice.action;
            this.modalChoices.appendChild(btn);
        }

        this.modalOpen = true;
        // Hide ticker while modal is showing so it doesn't overlap
        this.hideTicker();
        this.modalOverlay.classList.remove('hidden');
    }

    showConfirmModal(title, text, onConfirm) {
        this.showModal(title, '❓', text, [
            { text: 'Yes', class: 'success', action: () => { this.hideModal(); onConfirm(); } },
            { text: 'No', action: () => this.hideModal() }
        ]);
    }

    showEventModal(event) {
        // Handle mentor and rival events specially
        if (event.isMentorEvent || event.isRivalEvent) {
            this.showSpecialNPCEvent(event);
            return;
        }

        // Handle nationality-specific event text
        let eventText = event.text;
        if (event.nationalitySpecific && event.textByOrigin) {
            const playerOrigin = this.game.state.origin;
            if (playerOrigin && event.textByOrigin[playerOrigin]) {
                eventText = event.textByOrigin[playerOrigin];
            }
        }

        const choices = event.choices.map((choice, index) => {
            // Check if this choice requires an item the player doesn't have
            let requiresItem = null;
            let hasRequirement = true;

            if (choice.requires) {
                if (typeof choice.requires === 'string') {
                    requiresItem = choice.requires;
                    hasRequirement = this.game.hasItem(choice.requires) || this.game.state[choice.requires];
                } else if (typeof choice.requires === 'object' && choice.requires.money) {
                    hasRequirement = this.game.state.money >= choice.requires.money;
                }
            }

            // Format the display text
            let displayText = choice.text;
            if (requiresItem && !hasRequirement) {
                const item = GAME_DATA.items[requiresItem];
                const itemName = item ? item.name : requiresItem;
                displayText = `${choice.text} <span class="requires-item">[Need ${itemName}]</span>`;
            }

            return {
            text: displayText,
            class: (!hasRequirement && requiresItem) ? 'disabled-choice' : '',
            action: () => {
                // Check if this choice would lead to arrest BEFORE processing
                const wouldArrest = choice.failEffect?.arrested || choice.effect?.arrested;
                const isICEEvent = event.id === 'ice_raid';

                // Track karma before for tip system
                const karmaBefore = this.game.state.karma;

                const result = this.game.handleEventChoice(event.id, index);
                this.hideModal();

                // Check for karma change and show tip
                if (result.effects && result.effects.karma) {
                    this.showKarmaChange(result.effects.karma, this.game.state.karma);
                }

                if (result.effects && result.effects.arrested) {
                    // If this was an ICE raid, show the fail message first, then last chance
                    if (isICEEvent) {
                        const failMessage = choice.failMessage || "You've been caught!";
                        this.showLastChanceEvent(failMessage);
                    } else {
                        this.handleArrest();
                    }
                } else {
                    // Get the appropriate outcome message
                    let outcomeMessage = '';
                    if (result.success) {
                        outcomeMessage = choice.successMessage || choice.outcomeMessage || 'You handled the situation.';
                    } else {
                        outcomeMessage = choice.failMessage || result.message || 'That didn\'t work...';
                    }

                    // Build effect summary
                    const effectSummary = this.buildEffectSummary(result.effects);

                    // Show outcome modal with message and effects
                    this.showOutcomeModal(
                        result.success ? 'Outcome' : 'Consequence',
                        result.success ? '✓' : '✗',
                        outcomeMessage,
                        effectSummary,
                        result.success
                    );
                }

                this.updateGameUI();
            }
        };
        });

        this.showModal(event.title, event.icon, eventText, choices);
    }

    // Handle special NPC events (mentor and rival)
    showSpecialNPCEvent(event) {
        const isMentor = event.isMentorEvent;
        const npcId = isMentor ? event.mentorId : event.rivalId;

        const choices = event.choices.map((choice, index) => {
            // Check requirements
            let hasRequirement = true;
            if (choice.requires) {
                if (typeof choice.requires === 'string') {
                    hasRequirement = this.game.hasItem(choice.requires) || this.game.state[choice.requires];
                } else if (typeof choice.requires === 'object' && choice.requires.money) {
                    hasRequirement = this.game.state.money >= choice.requires.money;
                }
            }

            return {
                text: choice.text,
                class: !hasRequirement ? 'disabled-choice' : '',
                action: () => {
                    this.hideModal();

                    // Handle skill check if present
                    let success = true;
                    let eventSkillGain = null;
                    if (choice.skill) {
                        const skillValue = this.game.state.skills[choice.skill] || 0;
                        const karmaBonus = this.game.getKarmaBonus();
                        const roll = Math.random() * 10;
                        success = roll < skillValue + 2 + karmaBonus;
                        // Grant skill experience from using skill in NPC events
                        eventSkillGain = this.game.grantEventSkillGain(choice.skill, success ? 0.15 : 0.1);
                    }

                    // Apply effects
                    const effects = success
                        ? (choice.successEffect || choice.effect || {})
                        : (choice.failEffect || {});

                    // Add skill gain info to effects for display
                    if (eventSkillGain && eventSkillGain.totalGain > 0) {
                        effects[choice.skill] = (effects[choice.skill] || 0) + eventSkillGain.totalGain;
                    }

                    this.game.applyEffects(effects);

                    // Handle NPC-specific effects
                    if (choice.npcEffect) {
                        if (choice.npcEffect.npcRelationship) {
                            this.game.changeNPCRelationship(npcId, choice.npcEffect.npcRelationship);
                        }
                        if (choice.npcEffect.ignored) {
                            this.game.updateNPCMemory(npcId, 'ignored');
                        }
                    }

                    // Handle Victor story effects (progressive rival system)
                    if (event.isRivalEvent && choice.storyEffect) {
                        const vs = this.game.state.victorStory;
                        if (vs) {
                            if (choice.storyEffect.relationship) {
                                vs.relationship = choice.storyEffect.relationship;
                            }
                            if (choice.storyEffect.sharedMoments) {
                                vs.sharedMoments = (vs.sharedMoments || 0) + choice.storyEffect.sharedMoments;
                            }
                            if (choice.storyEffect.conflicts) {
                                vs.conflicts = (vs.conflicts || 0) + choice.storyEffect.conflicts;
                            }
                            this.game.save();
                        }
                    }

                    // Handle rival win/loss tracking
                    if (event.isRivalEvent && choice.skill) {
                        this.game.handleRivalEventOutcome(event.id, success);
                    }

                    // Get appropriate outcome message
                    let outcomeMessage = success
                        ? (choice.successMessage || choice.outcomeMessage || 'The interaction went well.')
                        : (choice.failMessage || 'That didn\'t go as planned.');

                    // Build effect summary
                    const effectSummary = this.buildEffectSummary(effects);

                    // Add NPC relationship change to summary if applicable
                    let npcSummary = '';
                    if (choice.npcEffect && choice.npcEffect.npcRelationship) {
                        const change = choice.npcEffect.npcRelationship;
                        const npc = GAME_DATA.npcs[npcId];
                        const name = npc ? npc.name : 'NPC';
                        const color = change > 0 ? '#4ade80' : '#f87171';
                        const sign = change > 0 ? '+' : '';
                        npcSummary = `<span style="color:${color}">${isMentor ? '👴' : '😤'} ${sign}${change} with ${name}</span>`;
                    }

                    const fullSummary = [effectSummary, npcSummary].filter(s => s).join('<br>');

                    // Show outcome
                    this.showOutcomeModal(
                        success ? 'Outcome' : 'Consequence',
                        success ? '✓' : '✗',
                        outcomeMessage,
                        fullSummary,
                        success
                    );

                    this.updateGameUI();
                }
            };
        });

        // Add NPC-specific styling
        const npc = GAME_DATA.npcs[npcId];
        const npcTitle = npc ? `${npc.name} - ${npc.title}` : event.title;

        this.showModal(event.title, event.icon, event.text, choices);
    }

    // Show last chance event when about to be arrested
    showLastChanceEvent(leadInMessage) {
        const lastChanceEvent = GAME_DATA.events.lastChance;

        // Show the lead-in message first
        const dramaticText = `
            <p style="text-align: center; margin-bottom: 20px; color: #f87171;">
                ${leadInMessage}
            </p>
            <p style="text-align: center; font-size: 1.1rem;">
                ${lastChanceEvent.text}
            </p>
        `;

        const choices = lastChanceEvent.choices.map((choice, index) => ({
            text: choice.text,
            class: choice.effect?.arrested ? 'danger' : '',
            action: () => {
                const result = this.game.handleEventChoice('lastChance', index);
                this.hideModal();

                // Check for karma change and show tip
                if (result.effects && result.effects.karma) {
                    this.showKarmaChange(result.effects.karma, this.game.state.karma);
                }

                if (result.effects && result.effects.arrested) {
                    // Really arrested now - process the arrest
                    this.game.state.timesArrested++;
                    this.game.save();

                    // Show captured message then deportation scene
                    const outcomeMsg = choice.failMessage || choice.outcomeMessage || "You couldn't escape.";
                    this.showModal('💔 Captured', '🚨', `<p style="text-align: center;">${outcomeMsg}</p>`, [
                        { text: 'Face Your Fate', class: 'danger', action: () => {
                            this.hideModal();
                            this.showDeportationScene(this.game.state.money);
                        }}
                    ]);
                } else {
                    // Escaped!
                    const outcomeMsg = choice.successMessage || "You escaped!";
                    const effectSummary = this.buildEffectSummary(result.effects);

                    this.showOutcomeModal(
                        '🏃 Narrow Escape!',
                        '✓',
                        outcomeMsg,
                        effectSummary,
                        true
                    );
                }

                this.updateGameUI();
            }
        }));

        this.showModal('🚨 ' + lastChanceEvent.title, lastChanceEvent.icon, dramaticText, choices);
    }

    // Build a summary of effects for display
    buildEffectSummary(effects) {
        if (!effects) return '';

        const lines = [];
        for (const [key, value] of Object.entries(effects)) {
            if (value === 0 || key === 'arrested') continue;

            const isPositive = value > 0;
            const sign = isPositive ? '+' : '';
            const color = isPositive ? '#4ade80' : '#f87171';

            switch (key) {
                case 'money':
                    lines.push(`<span style="color:${color}">💵 ${sign}$${value}</span>`);
                    break;
                case 'health':
                    lines.push(`<span style="color:${color}">❤️ ${sign}${value} Health</span>`);
                    break;
                case 'energy':
                    lines.push(`<span style="color:${color}">⚡ ${sign}${value} Energy</span>`);
                    break;
                case 'heat':
                    // For heat, positive is bad, negative is good
                    const heatColor = value > 0 ? '#f87171' : '#4ade80';
                    lines.push(`<span style="color:${heatColor}">🔥 ${sign}${value}% Heat</span>`);
                    break;
                case 'reputation':
                    lines.push(`<span style="color:${color}">⭐ ${sign}${value} Reputation</span>`);
                    break;
                case 'karma':
                    lines.push(`<span style="color:${color}">😇 ${sign}${value} Karma</span>`);
                    break;
                case 'marriageProgress':
                    lines.push(`<span style="color:#f472b6">💕 +${value} Romance Progress</span>`);
                    break;
                case 'contacts':
                    lines.push(`<span style="color:#60a5fa">📞 +${value} Contact</span>`);
                    break;
                case 'citizenshipBonus':
                    lines.push(`<span style="color:#4ade80">📜 +${value} Citizenship Progress</span>`);
                    break;
                case 'citizenshipPenalty':
                    lines.push(`<span style="color:#f87171">📜 -${value} Citizenship Setback</span>`);
                    break;
                default:
                    // Handle skill gains/losses from events (strength, charisma, etc.)
                    const skillNames = ['strength', 'intelligence', 'charisma', 'stealth', 'luck', 'endurance'];
                    if (skillNames.includes(key) && typeof value === 'number') {
                        const skillIcon = this.getSkillIcon(key);
                        const skillColor = value > 0 ? '#4ade80' : '#f87171';
                        const skillSign = value > 0 ? '+' : '';
                        lines.push(`<span style="color:${skillColor}">${skillIcon} ${skillSign}${value} ${this.capitalizeSkill(key)}</span>`);
                    }
                    break;
            }
        }
        return lines.join('<br>');
    }

    // Show outcome modal with message and effect summary
    showOutcomeModal(title, icon, message, effectSummary, isSuccess) {
        const borderColor = isSuccess ? 'var(--success-color)' : 'var(--danger-color)';

        let html = `<p style="margin-bottom: 15px;">${message}</p>`;
        if (effectSummary) {
            html += `<div style="background: rgba(0,0,0,0.3); padding: 10px; border-radius: 8px; border-left: 3px solid ${borderColor}; margin-top: 10px;">${effectSummary}</div>`;
        }

        this.showModal(title, icon, html, [
            { text: 'Continue', action: () => this.hideModal() }
        ]);
    }

    handleArrest() {
        const result = this.game.handleArrest();

        if (result.gameOver) {
            // Check if this is a deportation ending - show special scene with return option
            if (result.ending === 'deported' || result.ending === 'deported_fraud') {
                this.showDeportationScene(this.game.state.money);
            } else {
                this.handleGameOver(result);
            }
        } else {
            this.showToast(result.message, result.released ? 'warning' : 'danger');
        }
    }

    hideModal() {
        this.modalOverlay.classList.add('hidden');
        this.modalOpen = false;

        // Show any queued ticker messages now that modal is closed
        if (this.pendingTickerMessages.length > 0) {
            const nextMessage = this.pendingTickerMessages.shift();
            setTimeout(() => this._displayTicker(nextMessage), 500);
        }
    }

    // News ticker
    showTicker(text) {
        // If a modal is open, queue the ticker message for later
        if (this.modalOpen) {
            this.pendingTickerMessages.push(text);
            return;
        }
        this._displayTicker(text);
    }

    _displayTicker(text) {
        // Format: "Breaking: [message] ••• Breaking: [message]" (repeats twice)
        const formattedText = `Breaking: ${text}  •••  Breaking: ${text}  •••`;
        this.tickerText.textContent = formattedText;
        this.newsTicker.classList.remove('hidden');

        // Clear any existing auto-hide timer
        if (this._tickerTimer) clearTimeout(this._tickerTimer);

        // Auto-hide after animation completes (34 seconds)
        this._tickerTimer = setTimeout(() => this.hideTicker(), 34000);
    }

    hideTicker() {
        this.newsTicker.classList.add('hidden');
        if (this._tickerTimer) {
            clearTimeout(this._tickerTimer);
            this._tickerTimer = null;
        }
    }

    // Toast notifications
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        this.toastContainer.appendChild(toast);

        // Remove after animation
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Game over handling
    handleGameOver(result) {
        const stats = this.game.getGameStats();

        let endingTitle = '';
        let endingText = '';

        switch (result.ending) {
            case 'deported':
                endingTitle = '💔 Deported';
                endingText = 'Your American dream ends here. Detained by ICE, you face deportation back to your home country. But this isn\'t the end of your story - just this chapter.';
                break;
            case 'deported_fraud':
                endingTitle = '🚨 Fraud Discovered';
                endingText = 'Your fake documents were discovered. Not only are you being deported, but you also face criminal charges. The system is unforgiving.';
                break;
            case 'death':
                endingTitle = '☠️ Game Over';
                endingText = 'The streets of America were not kind to you. Your journey ends here, another forgotten casualty of the pursuit of a dream.';
                break;
            case 'president':
                endingTitle = '🏛️ Mr./Madam President';
                endingText = 'Against all odds, you went from undocumented immigrant to the highest office in the land. Trump is defeated, and you\'ve proven that anyone can achieve the American Dream.';
                break;
            default:
                endingTitle = '🎬 The End';
                endingText = result.message;
        }

        this.endgameTitle.textContent = endingTitle;
        this.endgameContent.innerHTML = `<p>${endingText}</p>`;
        this.endgameStats.innerHTML = `
            <div class="endgame-stat">
                <div class="endgame-stat-label">Days Survived</div>
                <div class="endgame-stat-value">${stats.daysPlayed}</div>
            </div>
            <div class="endgame-stat">
                <div class="endgame-stat-label">Money Earned</div>
                <div class="endgame-stat-value">$${stats.moneyEarned}</div>
            </div>
            <div class="endgame-stat">
                <div class="endgame-stat-label">Jobs Done</div>
                <div class="endgame-stat-value">${stats.jobsCompleted}</div>
            </div>
            <div class="endgame-stat">
                <div class="endgame-stat-label">ICE Escapes</div>
                <div class="endgame-stat-value">${stats.escapedICE}</div>
            </div>
        `;

        this.showScreen('endgame');
    }

    // Get karma description based on karma level
    getKarmaDescription(karma) {
        if (karma >= 50) return `Saint (${karma}) - Others help you more`;
        if (karma >= 25) return `Good Person (${karma}) - +0.5 to skill checks`;
        if (karma >= 10) return `Kind Soul (${karma}) - Positive reputation`;
        if (karma >= -10) return `Neutral (${karma})`;
        if (karma >= -25) return `Selfish (${karma}) - -0.5 to skill checks`;
        if (karma >= -40) return `Scoundrel (${karma}) - People distrust you`;
        return `Villain (${karma}) - Bad luck follows you`;
    }

    // Get a contextual karma tip based on karma change
    getKarmaTip(karmaChange, newKarma) {
        // Milestone tips when crossing thresholds
        if (newKarma >= 50 && newKarma - karmaChange < 50) {
            return "💫 Your good deeds have earned you saintly status! People will go out of their way to help you.";
        }
        if (newKarma >= 25 && newKarma - karmaChange < 25) {
            return "✨ Your kindness is noticed. You get a +0.5 bonus on skill checks!";
        }
        if (newKarma <= -30 && newKarma - karmaChange > -30) {
            return "💀 Your bad reputation precedes you. You get -1 on skill checks and bad luck follows...";
        }
        if (newKarma <= -15 && newKarma - karmaChange > -15) {
            return "⚠️ People are starting to distrust you. -0.5 penalty on skill checks.";
        }

        // Random tips for karma changes
        if (karmaChange > 0) {
            const positiveTips = [
                "😇 Good karma helps with skill checks!",
                "✨ Kind actions attract helpful strangers.",
                "💫 High karma reduces your chance of being scammed!",
                "🌟 Build enough karma and the community will protect you."
            ];
            // Show tip ~30% of the time
            if (Math.random() < 0.3) {
                return positiveTips[Math.floor(Math.random() * positiveTips.length)];
            }
        } else if (karmaChange < 0) {
            const negativeTips = [
                "👿 Bad karma brings bad luck...",
                "⚠️ Selfish choices make skill checks harder.",
                "💀 Low karma makes you an easy target for scams.",
                "😈 Keep this up and people will refuse to help you."
            ];
            // Show tip ~30% of the time
            if (Math.random() < 0.3) {
                return negativeTips[Math.floor(Math.random() * negativeTips.length)];
            }
        }
        return null;
    }

    // Show karma change notification with optional tip
    showKarmaChange(karmaChange, newKarma) {
        const tip = this.getKarmaTip(karmaChange, newKarma);
        if (tip) {
            // Show as toast after a short delay so it doesn't overlap with other notifications
            setTimeout(() => {
                this.showToast(tip, karmaChange > 0 ? 'success' : 'warning');
            }, 1500);
        }
    }
}

// Make it available globally
if (typeof window !== 'undefined') {
    window.GameUI = GameUI;
}
