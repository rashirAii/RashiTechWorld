/**
 * 3D WebGL Background & Interactive Scene powered by Three.js
 * Theme: Computer Science & Data Science Quantum Nexus
 */

class Portfolio3DScene {
    constructor() {
        this.container = document.getElementById('webgl-canvas-container');
        this.canvas = document.getElementById('webgl-canvas');
        if (!this.canvas || typeof THREE === 'undefined') return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
        });

        this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
        this.clock = new THREE.Clock();
        this.matrixRainActive = false;

        this.init();
    }

    init() {
        // Renderer config
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;

        // Camera setup
        this.camera.position.set(0, 0, 18);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0x0a1128, 2.5);
        this.scene.add(ambientLight);

        const pointLight1 = new THREE.PointLight(0x00f3ff, 4, 50);
        pointLight1.position.set(10, 10, 10);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0x9d4edd, 4, 50);
        pointLight2.position.set(-10, -10, -5);
        this.scene.add(pointLight2);

        const pointLight3 = new THREE.PointLight(0x00ff9d, 3, 40);
        pointLight3.position.set(0, 15, -10);
        this.scene.add(pointLight3);

        // Objects Creation
        this.createCyberCore();
        this.createParticleConstellation();
        this.createBinaryParticles();
        this.createWireframeGrid();

        // Event listeners
        window.addEventListener('resize', () => this.onWindowResize());
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));

        // Start render loop
        this.animate();
    }

    createCyberCore() {
        this.coreGroup = new THREE.Group();

        // Inner glowing core sphere
        const innerGeo = new THREE.IcosahedronGeometry(2.5, 3);
        const innerMat = new THREE.MeshPhongMaterial({
            color: 0x00f3ff,
            emissive: 0x005577,
            wireframe: true,
            transparent: true,
            opacity: 0.85
        });
        this.innerCore = new THREE.Mesh(innerGeo, innerMat);
        this.coreGroup.add(this.innerCore);

        // Solid central crystal
        const crystalGeo = new THREE.OctahedronGeometry(1.4, 0);
        const crystalMat = new THREE.MeshStandardMaterial({
            color: 0x9d4edd,
            roughness: 0.1,
            metalness: 0.9,
            emissive: 0x3c096c
        });
        this.crystal = new THREE.Mesh(crystalGeo, crystalMat);
        this.coreGroup.add(this.crystal);

        // Orbiting Torus Ring 1 (Cyan)
        const ring1Geo = new THREE.TorusGeometry(4.2, 0.04, 16, 100);
        const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x00f3ff, wireframe: true });
        this.ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
        this.ring1.rotation.x = Math.PI / 3;
        this.coreGroup.add(this.ring1);

        // Orbiting Torus Ring 2 (Purple)
        const ring2Geo = new THREE.TorusGeometry(5.0, 0.03, 16, 100);
        const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x9d4edd, wireframe: true });
        this.ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
        this.ring2.rotation.y = Math.PI / 4;
        this.coreGroup.add(this.ring2);

        // Orbiting Torus Ring 3 (Emerald Data Stream)
        const ring3Geo = new THREE.TorusGeometry(5.8, 0.02, 16, 100);
        const ring3Mat = new THREE.MeshBasicMaterial({ color: 0x00ff9d });
        this.ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
        this.ring3.rotation.z = Math.PI / 6;
        this.coreGroup.add(this.ring3);

        this.scene.add(this.coreGroup);
    }

    createParticleConstellation() {
        const count = 400;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        const color1 = new THREE.Color(0x00f3ff);
        const color2 = new THREE.Color(0x9d4edd);
        const color3 = new THREE.Color(0x00ff9d);

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 55;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 55;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

            const r = Math.random();
            const chosenColor = r < 0.4 ? color1 : r < 0.7 ? color2 : color3;

            colors[i * 3] = chosenColor.r;
            colors[i * 3 + 1] = chosenColor.g;
            colors[i * 3 + 2] = chosenColor.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.18,
            vertexColors: true,
            transparent: true,
            opacity: 0.8
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    createBinaryParticles() {
        this.binaryGroup = new THREE.Group();
        const techKeywords = ["0101", "SELECT *", "predict()", "HDFS", "YARN", "SVM", "SQL", "Python", "C++", "Java", "Tree", "MapReduce", "Axis", "Data", "DBMS"];

        techKeywords.forEach((text, idx) => {
            const sprite = this.createTextSprite(text);
            sprite.position.set(
                (Math.random() - 0.5) * 36,
                (Math.random() - 0.5) * 28,
                (Math.random() - 0.5) * 20
            );
            sprite.scale.set(3.5, 1.75, 1);
            this.binaryGroup.add(sprite);
        });

        this.scene.add(this.binaryGroup);
    }

    createTextSprite(text) {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = 'rgba(0, 0, 0, 0)';
        ctx.fillRect(0, 0, 256, 128);

        ctx.font = 'Bold 36px "Courier New", monospace';
        ctx.fillStyle = Math.random() > 0.5 ? '#00f3ff' : '#00ff9d';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 12;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 128, 64);

        const texture = new THREE.CanvasTexture(canvas);
        const spriteMaterial = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            opacity: 0.85
        });

        return new THREE.Sprite(spriteMaterial);
    }

    createWireframeGrid() {
        const size = 80;
        const divisions = 40;
        this.grid = new THREE.GridHelper(size, divisions, 0x00f3ff, 0x1a2639);
        this.grid.position.y = -12;
        this.grid.material.transparent = true;
        this.grid.material.opacity = 0.45;
        this.scene.add(this.grid);
    }

    onMouseMove(e) {
        this.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        this.mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    setCameraTarget(sectionId) {
        const targets = {
            'home': { x: 0, y: 0, z: 18 },
            'about': { x: -3.5, y: 1.5, z: 15 },
            'skills': { x: 3.5, y: -1.5, z: 14 },
            'terminal-section': { x: 0, y: 0, z: 11 },
            'projects': { x: 0, y: -4, z: 16 },
            'simulators': { x: 2, y: -3, z: 15 },
            'contact': { x: 0, y: 2, z: 17 }
        };

        const targetPos = targets[sectionId] || targets['home'];
        
        // Smooth camera transition animation using JS interpolation
        const startPos = { x: this.camera.position.x, y: this.camera.position.y, z: this.camera.position.z };
        let progress = 0;
        const duration = 1200; // ms
        const startTime = performance.now();

        const step = (now) => {
            const elapsed = now - startTime;
            progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3); // Ease out cubic

            this.camera.position.x = startPos.x + (targetPos.x - startPos.x) * ease;
            this.camera.position.y = startPos.y + (targetPos.y - startPos.y) * ease;
            this.camera.position.z = startPos.z + (targetPos.z - startPos.z) * ease;

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };
        requestAnimationFrame(step);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const elapsedTime = this.clock.getElapsedTime();

        // Mouse Parallax Lerp
        this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
        this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

        // Rotate Cyber Core
        if (this.coreGroup) {
            this.innerCore.rotation.y = elapsedTime * 0.3;
            this.innerCore.rotation.x = elapsedTime * 0.15;

            this.crystal.rotation.y = -elapsedTime * 0.6;
            this.crystal.rotation.z = elapsedTime * 0.4;

            this.ring1.rotation.z = elapsedTime * 0.4;
            this.ring2.rotation.x = elapsedTime * 0.35;
            this.ring3.rotation.y = elapsedTime * 0.5;

            // Pulse effect
            const scale = 1 + Math.sin(elapsedTime * 2) * 0.04;
            this.innerCore.scale.set(scale, scale, scale);
        }

        // Rotate Constellation
        if (this.particles) {
            this.particles.rotation.y = elapsedTime * 0.03 + this.mouse.x * 0.2;
            this.particles.rotation.x = elapsedTime * 0.02 + this.mouse.y * 0.2;
        }

        // Float binary text sprites
        if (this.binaryGroup) {
            this.binaryGroup.children.forEach((sprite, idx) => {
                sprite.position.y += Math.sin(elapsedTime + idx) * 0.008;
                sprite.position.x += Math.cos(elapsedTime * 0.8 + idx) * 0.005;
            });
        }

        // Grid displacement
        if (this.grid) {
            this.grid.position.z = (elapsedTime * 2) % 2;
        }

        // Apply mouse movement to camera slight offset
        this.camera.lookAt(this.scene.position);
        this.camera.position.x += (this.mouse.x * 1.5 - (this.camera.position.x - this.camera.position.x));
        
        this.renderer.render(this.scene, this.camera);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.portfolio3D = new Portfolio3DScene();
});
