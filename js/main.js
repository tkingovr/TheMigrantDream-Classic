// Main Entry Point - The Migrant Dream

// Global game and UI instances (exposed on window for cross-file access)
let game;
let ui;

// Expose globally for UI access
window.game = null;
window.ui = null;

// Check if running in Capacitor (native app)
const isNative = () => {
    return window.Capacitor && window.Capacitor.isNativePlatform();
};

// Initialize Capacitor plugins
async function initNative() {
    if (!isNative()) return;

    try {
        // Capacitor injects the bridge when running inside its native shell.
        const { SplashScreen, StatusBar, App } = window.Capacitor.Plugins;

        // Hide splash screen after app is ready
        await SplashScreen.hide();

        // Configure status bar
        await StatusBar.setStyle({ style: 'DARK' });
        await StatusBar.setBackgroundColor({ color: '#1a1a2e' });

        // Handle app state changes
        App.addListener('appStateChange', ({ isActive }) => {
            if (!isActive && game && game.state) {
                game.save();
                console.log('Game saved on background');
            }
        });

        // Handle back button on Android
        App.addListener('backButton', ({ canGoBack }) => {
            if (ui && ui.modalOverlay && !ui.modalOverlay.classList.contains('hidden')) {
                ui.hideModal();
            } else if (game && game.state && ui.currentView !== 'location') {
                ui.handleNavigation('location');
            } else {
                App.exitApp();
            }
        });

        console.log('Native platform initialized');
    } catch (e) {
        console.log('Native initialization skipped:', e.message);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    try {
        // Create game instance
        game = new MigrantManiaGame();
        window.game = game;

        // Create UI instance
        ui = new GameUI(game);
        window.ui = ui;

        // Check for existing save
        if (game.hasSave()) {
            document.getElementById('continue-btn').disabled = false;
        }

        // Initialize native features if running as app
        await initNative();
    } catch (e) {
        console.error('Game initialization failed:', e);
    }

    // Prevent pull-to-refresh on mobile
    document.body.addEventListener('touchmove', (e) => {
        if (e.target === document.body) {
            e.preventDefault();
        }
    }, { passive: false });

    // Handle visibility change (save when app goes to background)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && game.state) {
            game.save();
        }
    });

    // Service worker registration for PWA (web only)
    if (!isNative() && location.protocol !== 'file:' && 'serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(() => {
            // Service worker registration failed, but app still works
        });
    }

    // Keyboard shortcuts (for desktop)
    document.addEventListener('keydown', (e) => {
        if (!game.state) return;

        switch (e.key) {
            case '1':
                ui.handleNavigation('location');
                break;
            case '2':
                ui.handleNavigation('work');
                break;
            case '3':
                ui.handleNavigation('quests');
                break;
            case '4':
                ui.handleNavigation('inventory');
                break;
            case '5':
                ui.handleNavigation('menu');
                break;
            case 'Escape':
                ui.hideModal();
                break;
        }
    });

    // Haptic feedback helper for native
    window.haptic = async (type = 'light') => {
        if (!isNative()) return;
        try {
            const { Haptics } = window.Capacitor.Plugins;
            switch (type) {
                case 'light':
                    await Haptics.impact({ style: 'LIGHT' });
                    break;
                case 'medium':
                    await Haptics.impact({ style: 'MEDIUM' });
                    break;
                case 'heavy':
                    await Haptics.impact({ style: 'HEAVY' });
                    break;
            }
        } catch (e) {
            // Haptics not available
        }
    };

    console.log('🗽 The Migrant Dream loaded!');
    console.log('Platform:', isNative() ? 'Native App' : 'Web Browser');
    console.log('An RPG about the immigrant experience in America.');
});
