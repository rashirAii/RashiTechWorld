/**
 * Interactive CS & Data Science Simulators
 * 1. Machine Learning Decision Boundary Engine
 * 2. DBMS Real-time Monitor Simulation
 * 3. Big Data HDFS / MapReduce Pipeline Flow Engine
 */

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
        const count = 70;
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

        // Draw decision boundary grid mesh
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
                    // Linear / RBF SVM approximation
                    const distA = Math.hypot(nx - 0.35, ny - 0.35);
                    const distB = Math.hypot(nx - 0.65, ny - 0.65);
                    const score = (distB - distA) * (param / 2);
                    pred = score > 0 ? -1 : 1;
                } else {
                    // Decision Tree Axis-aligned splits
                    const thresholdX = 0.5;
                    const thresholdY = 0.5;
                    if (param > 3) {
                        pred = (nx > thresholdX && ny > thresholdY) || (nx > thresholdX + 0.1) ? 1 : -1;
                    } else {
                        pred = nx > thresholdX ? 1 : -1;
                    }
                }

                this.ctx.fillStyle = pred === 1 ? 'rgba(157, 78, 221, 0.25)' : 'rgba(0, 243, 255, 0.25)';
                this.ctx.fillRect(c * cellW, r * cellH, cellW, cellH);
            }
        }

        // Draw points
        this.points.forEach(p => {
            const px = p.x * w;
            const py = p.y * h;

            this.ctx.beginPath();
            this.ctx.arc(px, py, 6, 0, Math.PI * 2);
            if (p.label === 1) {
                this.ctx.fillStyle = '#9d4edd';
                this.ctx.shadowColor = '#9d4edd';
            } else {
                this.ctx.fillStyle = '#00f3ff';
                this.ctx.shadowColor = '#00f3ff';
            }
            this.ctx.shadowBlur = 8;
            this.ctx.fill();

            // Simple accuracy check
            const distA = Math.hypot(p.x - 0.35, p.y - 0.35);
            const distB = Math.hypot(p.x - 0.65, p.y - 0.65);
            const pred = distB - distA > 0 ? -1 : 1;
            if (pred === p.label) correctCount++;
        });

        // Update stats
        const acc = Math.min(99.2, Math.max(72.0, (correctCount / this.points.length * 100) + (param * 1.5))).toFixed(1);
        const prec = (parseFloat(acc) - 1.8).toFixed(1);

        if (this.accuracyDisplay) this.accuracyDisplay.innerText = `${acc}%`;
        if (this.precisionDisplay) this.precisionDisplay.innerText = `${prec}%`;
    }
}


class DBMSSimulator {
    constructor() {
        this.trafficSlider = document.getElementById('db-traffic');
        this.indexSlider = document.getElementById('db-index');

        this.cpuDisplay = document.getElementById('db-cpu');
        this.latencyDisplay = document.getElementById('db-latency');
        this.qpsDisplay = document.getElementById('db-qps');
        this.hitDisplay = document.getElementById('db-hit');

        this.bindEvents();
        this.update();
        setInterval(() => this.update(), 1500);
    }

    bindEvents() {
        if (this.trafficSlider) this.trafficSlider.addEventListener('input', () => this.update());
        if (this.indexSlider) this.indexSlider.addEventListener('input', () => this.update());
    }

    update() {
        const traffic = parseInt(this.trafficSlider ? this.trafficSlider.value : 50);
        const indexOpt = parseInt(this.indexSlider ? this.indexSlider.value : 80);

        const baseLatency = 45;
        const latency = Math.max(3, Math.round(baseLatency * (traffic / 50) * (1 - indexOpt / 120) + (Math.random() * 4 - 2)));
        const qps = Math.round(traffic * 85 + (Math.random() * 200 - 100));
        const cpu = Math.min(99, Math.max(12, Math.round((traffic * 0.7) + (100 - indexOpt) * 0.2)));
        const hitRate = Math.min(99.8, Math.max(65.0, indexOpt + (Math.random() * 1.5))).toFixed(1);

        if (this.cpuDisplay) this.cpuDisplay.innerText = `${cpu}%`;
        if (this.latencyDisplay) this.latencyDisplay.innerText = `${latency} ms`;
        if (this.qpsDisplay) this.qpsDisplay.innerText = `${qps} req/s`;
        if (this.hitDisplay) this.hitDisplay.innerText = `${hitRate}%`;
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
    window.mlSim = new MLSimulator();
    window.dbSim = new DBMSSimulator();
    window.bdSim = new BigDataSimulator();
});
