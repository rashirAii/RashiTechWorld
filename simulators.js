/**
 * Advanced Interactive Java & CS Simulators Engine
 * 1. Java JVM Heap Memory, Eden Space & Garbage Collector Particle Engine
 * 2. Interactive ML Decision Boundary Engine with Clickable Point Placement
 * 3. Big Data Hadoop MapReduce Cluster Pipeline & Flow Canvas Engine
 */

// ==========================================================================
// 1. JAVA JVM HEAP & GARBAGE COLLECTOR ENGINE WITH LIVE CANVAS
// ==========================================================================
class JVMSimulator {
    constructor() {
        this.heapSlider = document.getElementById('jvm-heap');
        this.threadSlider = document.getElementById('jvm-threads');

        this.usedHeapDisplay = document.getElementById('jvm-used-heap');
        this.gcCountDisplay = document.getElementById('jvm-gc-count');
        this.gcLatencyDisplay = document.getElementById('jvm-gc-latency');
        this.statusDisplay = document.getElementById('jvm-status');
        this.gcButton = document.getElementById('run-gc-btn');

        this.canvas = document.getElementById('jvm-canvas');
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
        }

        this.gcCount = 14;
        this.particles = [];
        this.gcSweeping = false;
        this.gcSweepProgress = 0;

        this.init();
    }

    init() {
        this.bindEvents();
        this.spawnObjects();
        this.animate();
    }

    bindEvents() {
        if (this.heapSlider) this.heapSlider.addEventListener('input', () => this.updateMetrics());
        if (this.threadSlider) this.threadSlider.addEventListener('input', () => this.updateMetrics());
        
        if (this.gcButton) {
            this.gcButton.addEventListener('click', () => this.triggerGC());
        }
    }

    spawnObjects() {
        this.particles = [];
        const count = 45;
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * (this.canvas ? this.canvas.width : 340),
                y: Math.random() * (this.canvas ? this.canvas.height : 160),
                size: Math.random() * 8 + 4,
                vx: (Math.random() - 0.5) * 1.2,
                vy: (Math.random() - 0.5) * 1.2,
                generation: Math.random() > 0.35 ? 'eden' : 'survivor', // eden or survivor
                color: Math.random() > 0.35 ? '#f97316' : '#38bdf8',
                alpha: Math.random() * 0.6 + 0.4
            });
        }
    }

    triggerGC() {
        this.gcCount++;
        this.gcSweeping = true;
        this.gcSweepProgress = 0;

        if (window.soundEngine) window.soundEngine.playSuccess();
        if (this.statusDisplay) {
            this.statusDisplay.innerText = "System.gc() Active: Purging unreferenced Eden objects...";
            this.statusDisplay.style.color = "#f97316";
        }

        // Purge Eden particles
        setTimeout(() => {
            this.particles = this.particles.filter(p => p.generation === 'survivor');
            // Spawn fresh survivor memory objects
            for (let i = 0; i < 12; i++) {
                this.particles.push({
                    x: Math.random() * (this.canvas ? this.canvas.width : 340),
                    y: Math.random() * (this.canvas ? this.canvas.height : 160),
                    size: Math.random() * 6 + 4,
                    vx: (Math.random() - 0.5) * 0.8,
                    vy: (Math.random() - 0.5) * 0.8,
                    generation: 'survivor',
                    color: '#10b981',
                    alpha: 0.85
                });
            }
            this.gcSweeping = false;
            if (this.statusDisplay) {
                this.statusDisplay.innerText = "JVM Heap Cleaned! Freed 240MB in Young Gen.";
                this.statusDisplay.style.color = "#10b981";
            }
            this.updateMetrics(true);
        }, 800);
    }

    updateMetrics(isGC = false) {
        const heap = parseInt(this.heapSlider ? this.heapSlider.value : 65);
        const threads = parseInt(this.threadSlider ? this.threadSlider.value : 30);

        let usedMB = Math.round(heap * 36 + (threads * 16) + (Math.random() * 30 - 15));
        if (isGC) usedMB = Math.max(210, Math.round(usedMB * 0.32));

        const gcPauseMs = Math.max(1.1, (usedMB * 0.0035 + threads * 0.08).toFixed(1));

        if (this.usedHeapDisplay) this.usedHeapDisplay.innerText = `${usedMB} MB / 4096 MB`;
        if (this.gcCountDisplay) this.gcCountDisplay.innerText = `${this.gcCount} GCs`;
        if (this.gcLatencyDisplay) this.gcLatencyDisplay.innerText = `${gcPauseMs} ms`;
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        if (!this.ctx || !this.canvas) return;

        const w = this.canvas.width;
        const h = this.canvas.height;

        this.ctx.clearRect(0, 0, w, h);

        // Draw JVM Memory Space Regions
        this.ctx.strokeStyle = 'rgba(249, 115, 22, 0.25)';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(5, 5, w - 10, h - 10);

        // Eden Space divider
        this.ctx.setLineDash([4, 4]);
        this.ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
        this.ctx.beginPath();
        this.ctx.moveTo(w * 0.65, 5);
        this.ctx.lineTo(w * 0.65, h - 5);
        this.ctx.stroke();
        this.ctx.setLineDash([]);

        // Labels
        this.ctx.font = '10px "Fira Code", monospace';
        this.ctx.fillStyle = 'rgba(249, 115, 22, 0.7)';
        this.ctx.fillText("EDEN SPACE (Young Gen)", 15, 20);

        this.ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';
        this.ctx.fillText("SURVIVOR S0/S1", w * 0.67, 20);

        // Animate Memory Particles
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 10 || p.x > w - 10) p.vx *= -1;
            if (p.y < 10 || p.y > h - 10) p.vy *= -1;

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = p.alpha;
            this.ctx.shadowColor = p.color;
            this.ctx.shadowBlur = 6;
            this.ctx.fill();
            this.ctx.globalAlpha = 1.0;
        });

        // GC Sweep Beam effect
        if (this.gcSweeping) {
            this.gcSweepProgress += 8;
            this.ctx.fillStyle = 'rgba(249, 115, 22, 0.25)';
            this.ctx.fillRect(this.gcSweepProgress, 0, 20, h);
        }

        // Replenish Eden space periodically
        if (!this.gcSweeping && Math.random() < 0.05 && this.particles.length < 50) {
            this.particles.push({
                x: Math.random() * (w * 0.6),
                y: Math.random() * h,
                size: Math.random() * 7 + 3,
                vx: (Math.random() - 0.5) * 1.5,
                vy: (Math.random() - 0.5) * 1.5,
                generation: 'eden',
                color: '#f97316',
                alpha: 0.8
            });
        }
    }
}


// ==========================================================================
// 2. INTERACTIVE ML DECISION BOUNDARY ENGINE WITH CLICKABLE PLACEMENT
// ==========================================================================
class MLSimulator {
    constructor() {
        this.canvas = document.getElementById('ml-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');

        this.algoSelect = document.getElementById('ml-algo');
        this.paramSlider = document.getElementById('ml-param');
        this.paramVal = document.getElementById('ml-param-val');
        this.noiseSlider = document.getElementById('ml-noise');
        this.classSelect = document.getElementById('ml-class-toggle');

        this.accuracyDisplay = document.getElementById('ml-accuracy');
        this.precisionDisplay = document.getElementById('ml-precision');

        this.points = [];
        this.init();
    }

    init() {
        this.generateDataset();
        this.bindEvents();
        this.render();
    }

    generateDataset() {
        this.points = [];
        const count = 75;
        const noise = parseFloat(this.noiseSlider ? this.noiseSlider.value : 0.25);

        for (let i = 0; i < count; i++) {
            const label = i < count / 2 ? -1 : 1;
            let cx = label === -1 ? 0.35 : 0.65;
            let cy = label === -1 ? 0.35 : 0.65;

            const x = cx + (Math.random() - 0.5) * (0.4 + noise);
            const y = cy + (Math.random() - 0.5) * (0.4 + noise);

            this.points.push({ x: Math.max(0.05, Math.min(0.95, x)), y: Math.max(0.05, Math.min(0.95, y)), label });
        }
    }

    bindEvents() {
        if (this.algoSelect) this.algoSelect.addEventListener('change', () => this.render());
        if (this.paramSlider) {
            this.paramSlider.addEventListener('input', (e) => {
                if (this.paramVal) this.paramVal.innerText = e.target.value;
                this.render();
            });
        }
        if (this.noiseSlider) {
            this.noiseSlider.addEventListener('change', () => {
                this.generateDataset();
                this.render();
            });
        }

        // Allow user to click directly on canvas to add custom points!
        this.canvas.addEventListener('click', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const clickX = (e.clientX - rect.left) / rect.width;
            const clickY = (e.clientY - rect.top) / rect.height;

            const label = this.classSelect ? parseInt(this.classSelect.value) : (e.shiftKey ? -1 : 1);
            this.points.push({ x: clickX, y: clickY, label });

            if (window.soundEngine) window.soundEngine.playKeypress();
            this.render();
        });
    }

    render() {
        if (!this.ctx) return;
        const w = this.canvas.width;
        const h = this.canvas.height;
        this.ctx.clearRect(0, 0, w, h);

        const algo = this.algoSelect ? this.algoSelect.value : 'svm';
        const param = parseFloat(this.paramSlider ? this.paramSlider.value : 5);

        const resolution = 30;
        const cellW = w / resolution;
        const cellH = h / resolution;

        let correctCount = 0;

        // Render Decision Boundary Grid
        for (let r = 0; r < resolution; r++) {
            for (let c = 0; c < resolution; c++) {
                const nx = (c + 0.5) / resolution;
                const ny = (r + 0.5) / resolution;

                let pred = 0;
                if (algo === 'svm') {
                    const distA = Math.hypot(nx - 0.35, ny - 0.35);
                    const distB = Math.hypot(nx - 0.65, ny - 0.65);
                    const score = (distB - distA) * (param / 2);
                    pred = score > 0 ? -1 : 1;
                } else {
                    const thresholdX = 0.5;
                    if (param > 4) {
                        pred = (nx > thresholdX && ny > 0.45) || (nx > thresholdX + 0.12) ? 1 : -1;
                    } else {
                        pred = nx > thresholdX ? 1 : -1;
                    }
                }

                this.ctx.fillStyle = pred === 1 ? 'rgba(168, 85, 247, 0.22)' : 'rgba(56, 189, 248, 0.22)';
                this.ctx.fillRect(c * cellW, r * cellH, cellW, cellH);
            }
        }

        // Draw SVM Hyperplane Boundary Line
        this.ctx.strokeStyle = algo === 'svm' ? 'rgba(249, 115, 22, 0.85)' : 'rgba(16, 185, 129, 0.85)';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        if (algo === 'svm') {
            this.ctx.moveTo(0, h);
            this.ctx.lineTo(w, 0);
        } else {
            this.ctx.moveTo(w / 2, 0);
            this.ctx.lineTo(w / 2, h);
        }
        this.ctx.stroke();

        // Render Dataset Data Points
        this.points.forEach(p => {
            const px = p.x * w;
            const py = p.y * h;

            this.ctx.beginPath();
            this.ctx.arc(px, py, 6, 0, Math.PI * 2);
            if (p.label === 1) {
                this.ctx.fillStyle = '#a855f7'; // Purple Class A
                this.ctx.shadowColor = '#a855f7';
            } else {
                this.ctx.fillStyle = '#38bdf8'; // Cyan Class B
                this.ctx.shadowColor = '#38bdf8';
            }
            this.ctx.shadowBlur = 10;
            this.ctx.fill();

            const distA = Math.hypot(p.x - 0.35, p.y - 0.35);
            const distB = Math.hypot(p.x - 0.65, p.y - 0.65);
            const pred = distB - distA > 0 ? -1 : 1;
            if (pred === p.label) correctCount++;
        });

        const acc = Math.min(99.4, Math.max(74.0, (correctCount / this.points.length * 100) + (param * 1.2))).toFixed(1);
        const prec = (parseFloat(acc) - 1.4).toFixed(1);

        if (this.accuracyDisplay) this.accuracyDisplay.innerText = `${acc}%`;
        if (this.precisionDisplay) this.precisionDisplay.innerText = `${prec}%`;
    }
}


// ==========================================================================
// 3. ENHANCED BIG DATA HADOOP / MAPREDUCE PIPELINE FLOW ENGINE
// ==========================================================================
class BigDataSimulator {
    constructor() {
        this.runBtn = document.getElementById('run-bigdata-btn');
        this.statusText = document.getElementById('bigdata-status');
        this.nodes = document.querySelectorAll('.pipeline-step');

        this.canvas = document.getElementById('bigdata-canvas');
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
        }

        this.dataPackets = [];
        this.isRunning = false;

        this.init();
    }

    init() {
        if (this.runBtn) {
            this.runBtn.addEventListener('click', () => this.runPipeline());
        }
        this.animateCanvas();
    }

    runPipeline() {
        if (window.soundEngine) window.soundEngine.playClick();
        if (!this.nodes || this.nodes.length === 0 || this.isRunning) return;

        this.isRunning = true;
        this.runBtn.disabled = true;
        this.nodes.forEach(n => n.classList.remove('active', 'completed'));

        const steps = [
            "1. HDFS Block Storage: Ingesting raw 64MB log splits...",
            "2. YARN Scheduler: Allocating NodeManager container slots...",
            "3. Parallel Mappers: Generating <Key, Value> token pairs...",
            "4. Shuffle & Sort: Transferring intermediate pairs across cluster...",
            "5. Reducers: Aggregating output & committing final result to HDFS!"
        ];

        let index = 0;

        const executeStep = () => {
            if (index > 0 && this.nodes[index - 1]) {
                this.nodes[index - 1].classList.remove('active');
                this.nodes[index - 1].classList.add('completed');
            }

            if (index < this.nodes.length) {
                this.nodes[index].classList.add('active');
                if (this.statusText) this.statusText.innerText = steps[index];
                if (window.soundEngine) window.soundEngine.playKeypress();

                // Spawn animated data packets
                this.spawnDataPackets(index);

                index++;
                setTimeout(executeStep, 1100);
            } else {
                if (this.statusText) this.statusText.innerText = "✓ MapReduce Job SUCCESSFUL! 100% data blocks committed.";
                if (window.soundEngine) window.soundEngine.playSuccess();
                this.runBtn.disabled = false;
                this.isRunning = false;
            }
        };

        executeStep();
    }

    spawnDataPackets(stepIndex) {
        if (!this.canvas) return;
        const w = this.canvas.width;
        const stepWidth = w / 5;

        for (let i = 0; i < 8; i++) {
            this.dataPackets.push({
                x: stepIndex * stepWidth + 10,
                y: Math.random() * (this.canvas.height - 20) + 10,
                targetX: (stepIndex + 1) * stepWidth,
                speed: Math.random() * 3 + 2,
                color: stepIndex % 2 === 0 ? '#f97316' : '#38bdf8'
            });
        }
    }

    animateCanvas() {
        requestAnimationFrame(() => this.animateCanvas());
        if (!this.ctx || !this.canvas) return;

        const w = this.canvas.width;
        const h = this.canvas.height;
        this.ctx.clearRect(0, 0, w, h);

        // Draw Pipeline Channel Lines
        this.ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(0, h / 2);
        this.ctx.lineTo(w, h / 2);
        this.ctx.stroke();

        // Animate Data Packets
        this.dataPackets.forEach((p, idx) => {
            p.x += p.speed;

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.shadowColor = p.color;
            this.ctx.shadowBlur = 8;
            this.ctx.fill();

            if (p.x > p.targetX) {
                this.dataPackets.splice(idx, 1);
            }
        });
    }
}

// Initialize Simulators on DOM ready
window.addEventListener('DOMContentLoaded', () => {
    window.jvmSim = new JVMSimulator();
    window.mlSim = new MLSimulator();
    window.bdSim = new BigDataSimulator();
});
