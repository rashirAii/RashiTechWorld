/**
 * RashiTechWorld - Launching Logo Engine
 * High-tech animated splash preloader and logo launcher for RashiTechWorld.
 */

class SimpleCosmosLaunchEngine {
    constructor() {
        this.overlay = document.getElementById('launch-overlay');
        this.progressFill = document.getElementById('launch-progress-fill');
        this.progressPercent = document.getElementById('launch-progress-percent');
        this.statusText = document.getElementById('launch-status-text');
        this.isLaunched = false;
        
        this.startLoading();

        // Click anywhere to launch instantly
        if (this.overlay) {
            this.overlay.addEventListener('click', () => this.launchPortfolio());
        }
        
        window.addEventListener('keydown', (e) => {
            if (!this.isLaunched && (e.key === 'Enter' || e.key === ' ')) {
                this.launchPortfolio();
            }
        });
    }

    startLoading() {
        document.body.classList.add('loading-active');
        
        const duration = 1800; // Smooth 1.8 seconds transition
        const startTime = performance.now();
        
        const statusSteps = [
            "Initializing RashiTechWorld...",
            "Loading 3D WebGL Canvas...",
            "Connecting Java & Data Engines...",
            "RashiTechWorld Ready!"
        ];

        const step = (now) => {
            if (this.isLaunched) return;

            const elapsed = now - startTime;
            const progress = Math.min(100, Math.floor((elapsed / duration) * 100));

            if (this.progressFill) {
                this.progressFill.style.width = `${progress}%`;
            }

            if (this.progressPercent) {
                this.progressPercent.textContent = `${progress}%`;
            }

            if (this.statusText) {
                const stepIdx = Math.min(statusSteps.length - 1, Math.floor((progress / 100) * statusSteps.length));
                this.statusText.textContent = statusSteps[stepIdx];
            }

            if (progress < 100) {
                requestAnimationFrame(step);
            } else {
                setTimeout(() => this.launchPortfolio(), 250);
            }
        };

        requestAnimationFrame(step);
    }

    launchPortfolio() {
        if (this.isLaunched) return;
        this.isLaunched = true;

        if (window.soundEngine && typeof window.soundEngine.playClick === 'function') {
            window.soundEngine.playClick();
        }

        if (this.overlay) {
            this.overlay.classList.add('launch-hide');
            setTimeout(() => {
                this.overlay.style.display = 'none';
                document.body.classList.remove('loading-active');
            }, 600);
        }
    }

    relaunch() {
        if (!this.overlay) return;
        this.isLaunched = false;
        if (this.progressFill) this.progressFill.style.width = '0%';
        if (this.progressPercent) this.progressPercent.textContent = '0%';
        if (this.statusText) this.statusText.textContent = 'Initializing RashiTechWorld...';

        this.overlay.style.display = 'flex';
        this.overlay.classList.remove('launch-hide');
        document.body.classList.add('loading-active');

        this.startLoading();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.cosmosLauncher = new SimpleCosmosLaunchEngine();
});

function launchPortfolioSystem() {
    if (window.cosmosLauncher) window.cosmosLauncher.launchPortfolio();
}

function skipLaunchScreen() {
    if (window.cosmosLauncher) window.cosmosLauncher.launchPortfolio();
}

function relaunchLogo() {
    if (window.soundEngine && typeof window.soundEngine.playClick === 'function') {
        window.soundEngine.playClick();
    }
    if (window.cosmosLauncher) window.cosmosLauncher.relaunch();
}
