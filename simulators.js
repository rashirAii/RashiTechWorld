/**
 * Interactive Java & CS Simulators
 * 1. Java JVM Memory & Garbage Collector Simulator
 * 2. Machine Learning Decision Boundary Engine
 * 3. Big Data HDFS / MapReduce Pipeline Flow Engine
 */

class JVMSimulator {
    constructor() {
        this.heapSlider = document.getElementById('jvm-heap');
        this.threadSlider = document.getElementById('jvm-threads');

        this.usedHeapDisplay = document.getElementById('jvm-used-heap');
        this.gcCountDisplay = document.getElementById('jvm-gc-count');
        this.gcLatencyDisplay = document.getElementById('jvm-gc-latency');
        this.statusDisplay = document.getElementById('jvm-status');

        this.gcButton = document.getElementById('run-gc-btn');

        this.gcCount = 12;
        this.bindEvents();
        this.update();
        setInterval(() => this.update(), 1400);
    }

    bindEvents() {
        if (this.heapSlider) this.heapSlider.addEventListener('input', () => this.update());
        if (this.threadSlider) this.threadSlider.addEventListener('input', () => this.update());
        if (this.gcButton) {
            this.gcButton.addEventListener('click', () => {
                this.gcCount++;
                if (window.soundEngine) window.soundEngine.playSuccess();
                if (this.statusDisplay) this.statusDisplay.innerText = "System.gc() Triggered! Young Gen Heap Purged.";
                this.update(true);
            });
        }
    }

    update(isManualGC = false) {
        const heap = parseInt(this.heapSlider ? this.heapSlider.value : 60);
        const threads = parseInt(this.threadSlider ? this.threadSlider.value : 25);

        let usedMB = Math.round(heap * 35 + (threads * 18) + (Math.random() * 40 - 20));
        if (isManualGC) usedMB = Math.max(180, Math.round(usedMB * 0.35));

        const gcPauseMs = Math.max(1.2, (usedMB * 0.004 + threads * 0.1).toFixed(1));

        if (this.usedHeapDisplay) this.usedHeapDisplay.innerText = `${usedMB} MB / 4096 MB`;
        if (this.gcCountDisplay) this.gcCountDisplay.innerText = `${this.gcCount} GCs`;
        if (this.gcLatencyDisplay) this.gcLatencyDisplay.innerText = `${gcPauseMs} ms`;
    }
}


class MLSimulator {
    constructor() {
        this.canvas = document.getElementById('ml-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');

        this.algoSelect = document.getElementById('ml-algo');
        this.paramSlider = document.getElementById('ml-param');
        this.paramVal = document.getElementById('ml-param-val');
        this.noiseSlider = document.getElementById('ml-noise');

        this.accuracyDisplay = document.getElementById('ml-accuracy');
        this.precisionDisplay = document.getElementById('ml-precision');

        this.points = [];
        this.generateDataset();
        this.bindEvents();
        this.render();
    }

    generateDataset() {
        this.points = [];
        const count = 75;
        const noise = parseFloat(this.noiseSlider ? this.noiseSlider.value : 0.2);

        for (let i = 0; i < count; i++) {
            const label = i < count / 2 ? -1 : 1;
            let cx = label === -1 ? 0.35 : 0.65;
            let cy = label === -1 ? 0.35 : 0.65;

            const x = cx + (Math.random() - 0.5) * (0.4 + noise);
            const y = cy + (Math.random() - 0.5) * (0.4 + noise);

            this.points.push({ x, y, label });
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
    }

    render() {
        if (!this.ctx) return;
        const w = this.canvas.width;
        const h = this.canvas.height;
        this.ctx.clearRect(0, 0, w, h);

        const algo = this.algoSelect ? this.algoSelect.value : 'svm';
        const param = parseFloat(this.paramSlider ? this.paramSlider.value : 5);

        const resolution = 25;
        const cellW = w / resolution;
        const cellH = h / resolution;

        let correctCount = 0;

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
                    if (param > 3) {
                        pred = (nx > thresholdX && ny > 0.5) || (nx > thresholdX + 0.1) ? 1 : -1;
                    } else {
                        pred = nx > thresholdX ? 1 : -1;
                    }
                }

                this.ctx.fillStyle = pred === 1 ? 'rgba(168, 85, 247, 0.25)' : 'rgba(56, 189, 248, 0.25)';
                this.ctx.fillRect(c * cellW, r * cellH, cellW, cellH);
            }
        }

        this.points.forEach(p => {
            const px = p.x * w;
            const py = p.y * h;

            this.ctx.beginPath();
            this.ctx.arc(px, py, 6, 0, Math.PI * 2);
            if (p.label === 1) {
                this.ctx.fillStyle = '#a855f7'; // Purple
                this.ctx.shadowColor = '#a855f7';
            } else {
                this.ctx.fillStyle = '#38bdf8'; // Cyan
                this.ctx.shadowColor = '#38bdf8';
            }
            this.ctx.shadowBlur = 8;
            this.ctx.fill();

            const distA = Math.hypot(p.x - 0.35, p.y - 0.35);
            const distB = Math.hypot(p.x - 0.65, p.y - 0.65);
            const pred = distB - distA > 0 ? -1 : 1;
            if (pred === p.label) correctCount++;
        });

        const acc = Math.min(99.2, Math.max(72.0, (correctCount / this.points.length * 100) + (param * 1.5))).toFixed(1);
        const prec = (parseFloat(acc) - 1.6).toFixed(1);

        if (this.accuracyDisplay) this.accuracyDisplay.innerText = `${acc}%`;
        if (this.precisionDisplay) this.precisionDisplay.innerText = `${prec}%`;
    }
}


class BigDataSimulator {
    constructor() {
        this.runBtn = document.getElementById('run-bigdata-btn');
        this.statusText = document.getElementById('bigdata-status');
        this.nodes = document.querySelectorAll('.pipeline-step');

        if (this.runBtn) {
            this.runBtn.addEventListener('click', () => this.runPipeline());
        }
    }

    runPipeline() {
        if (window.soundEngine) window.soundEngine.playClick();
        if (!this.nodes || this.nodes.length === 0) return;

        this.runBtn.disabled = true;
        this.nodes.forEach(n => n.classList.remove('active', 'completed'));

        const steps = [
            "Ingesting raw unstructured log stream into HDFS (64MB chunks)...",
            "YARN NodeManager allocating container slots across slave clusters...",
            "Executing parallel Mapper tasks (Key-Value pair generation)...",
            "Shuffling & Sorting intermediate keys across network nodes...",
            "Executing Reducer tasks & committing finalized dataset to HDFS Output!"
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
                index++;
                setTimeout(executeStep, 1000);
            } else {
                if (this.statusText) this.statusText.innerText = "Pipeline execution SUCCESSFUL! 100% blocks processed.";
                if (window.soundEngine) window.soundEngine.playSuccess();
                this.runBtn.disabled = false;
            }
        };

        executeStep();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.jvmSim = new JVMSimulator();
    window.mlSim = new MLSimulator();
    window.bdSim = new BigDataSimulator();
});
