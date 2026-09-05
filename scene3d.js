/**
 * 3D WebGL Deep Space GitHub Cosmos Engine (Three.js)
 * Theme: Java Software Developer & GitHub Cosmos Galaxy
 */

class PortfolioCosmosScene {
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
        this.warpSpeedActive = false;

        this.init();
    }

    init() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;

        this.camera.position.set(0, 0, 18);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0x0f172a, 2.8);
        this.scene.add(ambientLight);

        const pointLight1 = new THREE.PointLight(0x38bdf8, 4.5, 60); // Starlight Cyan
        pointLight1.position.set(12, 12, 12);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0xa855f7, 4.5, 60); // Cosmic Purple
        pointLight2.position.set(-12, -12, -8);
        this.scene.add(pointLight2);

        const pointLight3 = new THREE.PointLight(0xf97316, 4.0, 50); // Java Orange
        pointLight3.position.set(0, 18, -12);
        this.scene.add(pointLight3);

        // Create 3D Objects
        this.createJavaCelestialCore();
        this.createCosmicStarfield();
        this.createFloatingJavaGlyphs();
        this.createAccretionDisc();

        // Event listeners
        window.addEventListener('resize', () => this.onWindowResize());
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));

        this.animate();
    }

    createJavaCelestialCore() {
        this.coreGroup = new THREE.Group();

        // Inner Java Core Sphere (Wireframe icosahedron)
        const innerGeo = new THREE.IcosahedronGeometry(2.6, 3);
        const innerMat = new THREE.MeshPhongMaterial({
            color: 0xf97316, // Java Orange
            emissive: 0x9a3412,
            wireframe: true,
            transparent: true,
            opacity: 0.85
        });
        this.innerCore = new THREE.Mesh(innerGeo, innerMat);
        this.coreGroup.add(this.innerCore);

        // Central Cosmic Quantum Crystal
        const crystalGeo = new THREE.OctahedronGeometry(1.5, 0);
        const crystalMat = new THREE.MeshStandardMaterial({
            color: 0x38bdf8, // Starlight Cyan
            roughness: 0.1,
            metalness: 0.9,
            emissive: 0x0284c7
        });
        this.crystal = new THREE.Mesh(crystalGeo, crystalMat);
        this.coreGroup.add(this.crystal);

        // Orbiting Torus Ring 1 (Java Orange)
        const ring1Geo = new THREE.TorusGeometry(4.4, 0.04, 16, 100);
        const ring1Mat = new THREE.MeshBasicMaterial({ color: 0xf97316, wireframe: true });
        this.ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
        this.ring1.rotation.x = Math.PI / 3;
        this.coreGroup.add(this.ring1);

        // Orbiting Torus Ring 2 (Starlight Cyan)
        const ring2Geo = new THREE.TorusGeometry(5.2, 0.03, 16, 100);
        const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true });
        this.ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
        this.ring2.rotation.y = Math.PI / 4;
        this.coreGroup.add(this.ring2);

        // Orbiting Torus Ring 3 (Cosmic Violet)
        const ring3Geo = new THREE.TorusGeometry(6.0, 0.02, 16, 100);
        const ring3Mat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
        this.ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
        this.ring3.rotation.z = Math.PI / 6;
        this.coreGroup.add(this.ring3);

        this.scene.add(this.coreGroup);
    }

    createCosmicStarfield() {
        const count = 1400;
        this.starGeometry = new THREE.BufferGeometry();
        this.starPositions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        const c1 = new THREE.Color(0x38bdf8); // Cyan
        const c2 = new THREE.Color(0xa855f7); // Purple
        const c3 = new THREE.Color(0xf97316); // Orange
        const c4 = new THREE.Color(0x10b981); // Emerald

        for (let i = 0; i < count; i++) {
            this.starPositions[i * 3] = (Math.random() - 0.5) * 65;
            this.starPositions[i * 3 + 1] = (Math.random() - 0.5) * 65;
            this.starPositions[i * 3 + 2] = (Math.random() - 0.5) * 50;

            const r = Math.random();
            const chosen = r < 0.35 ? c1 : r < 0.65 ? c2 : r < 0.85 ? c3 : c4;

            colors[i * 3] = chosen.r;
            colors[i * 3 + 1] = chosen.g;
            colors[i * 3 + 2] = chosen.b;
        }

        this.starGeometry.setAttribute('position', new THREE.BufferAttribute(this.starPositions, 3));
        this.starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.16,
            vertexColors: true,
            transparent: true,
            opacity: 0.85
        });

        this.starfield = new THREE.Points(this.starGeometry, material);
        this.scene.add(this.starfield);
    }

    createFloatingJavaGlyphs() {
        this.glyphGroup = new THREE.Group();
        const javaKeywords = [
            "public static void main",
            "@SpringBootApplication",
            "JVM.gc()",
            "SELECT * FROM db",
            "predict(SVM)",
            "HDFS.Block",
            "MapReduce",
            "Java 21",
            "GitHub.Cosmos",
            "Axis Institute",
            "Data Science",
            "OOP.Inheritance"
        ];

        javaKeywords.forEach((text) => {
            const sprite = this.createTextSprite(text);
            sprite.position.set(
                (Math.random() - 0.5) * 38,
                (Math.random() - 0.5) * 30,
                (Math.random() - 0.5) * 22
            );
            sprite.scale.set(4.0, 2.0, 1);
            this.glyphGroup.add(sprite);
        });

        this.scene.add(this.glyphGroup);
    }

    createTextSprite(text) {
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 140;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = 'rgba(0,0,0,0)';
        ctx.fillRect(0, 0, 300, 140);

        ctx.font = 'Bold 32px "Fira Code", monospace';
        const isOrange = Math.random() > 0.5;
        ctx.fillStyle = isOrange ? '#f97316' : '#38bdf8';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 14;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 150, 70);

        const texture = new THREE.CanvasTexture(canvas);
        const spriteMaterial = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            opacity: 0.85
        });

        return new THREE.Sprite(spriteMaterial);
    }

    createAccretionDisc() {
        const size = 90;
        const divisions = 45;
        this.grid = new THREE.GridHelper(size, divisions, 0x38bdf8, 0x1e293b);
        this.grid.position.y = -14;
        this.grid.material.transparent = true;
        this.grid.material.opacity = 0.35;
        this.scene.add(this.grid);
    }

    toggleWarpSpeed() {
        this.warpSpeedActive = !this.warpSpeedActive;
        if (window.soundEngine) window.soundEngine.playWarp();
        return this.warpSpeedActive;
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
            'certificates': { x: -2.5, y: -2, z: 15 },
            'simulators': { x: 2, y: -3, z: 15 },
            'contact': { x: 0, y: 2, z: 17 }
        };

        const targetPos = targets[sectionId] || targets['home'];
        
        const startPos = { x: this.camera.position.x, y: this.camera.position.y, z: this.camera.position.z };
        let progress = 0;
        const duration = 1200;
        const startTime = performance.now();

        const step = (now) => {
            const elapsed = now - startTime;
            progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);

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

        // Mouse Parallax
        this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
        this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

        // Core Rotation
        if (this.coreGroup) {
            this.innerCore.rotation.y = elapsedTime * 0.35;
            this.innerCore.rotation.x = elapsedTime * 0.18;

            this.crystal.rotation.y = -elapsedTime * 0.65;
            this.crystal.rotation.z = elapsedTime * 0.45;

            this.ring1.rotation.z = elapsedTime * 0.45;
            this.ring2.rotation.x = elapsedTime * 0.38;
            this.ring3.rotation.y = elapsedTime * 0.52;

            const scale = 1 + Math.sin(elapsedTime * 2.2) * 0.05;
            this.innerCore.scale.set(scale, scale, scale);
        }

        // Starfield & Warp Speed Animation
        if (this.starfield) {
            const speed = this.warpSpeedActive ? 0.8 : 0.03;
            this.starfield.rotation.y = elapsedTime * speed + this.mouse.x * 0.2;
            this.starfield.rotation.x = elapsedTime * (speed * 0.5) + this.mouse.y * 0.2;

            if (this.warpSpeedActive) {
                const pos = this.starGeometry.attributes.position.array;
                for (let i = 2; i < pos.length; i += 3) {
                    pos[i] += 0.8;
                    if (pos[i] > 25) pos[i] = -35;
                }
                this.starGeometry.attributes.position.needsUpdate = true;
            }
        }

        // Float Glyphs
        if (this.glyphGroup) {
            this.glyphGroup.children.forEach((sprite, idx) => {
                sprite.position.y += Math.sin(elapsedTime * 1.2 + idx) * 0.009;
                sprite.position.x += Math.cos(elapsedTime * 0.9 + idx) * 0.006;
            });
        }

        if (this.grid) {
            this.grid.position.z = (elapsedTime * 2.5) % 2;
        }

        this.camera.lookAt(this.scene.position);
        this.renderer.render(this.scene, this.camera);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.portfolio3D = new PortfolioCosmosScene();
});
