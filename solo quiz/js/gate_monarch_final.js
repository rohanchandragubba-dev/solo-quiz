/* gate_monarch_final.js — THREE.JS CINEMATIC MONARCH ENGINE 
   Aesthetics: 3D, Cinematic, Dark Fantasy, Solo Leveling
   Features: 3D Swinging Doors, Glowing Runes, Particle Vortex */

window.DungeonGate = {
    container: null,
    scene: null,
    camera: null,
    renderer: null,
    doors: [],
    particles: null,
    particleGeometry: null,
    runesTexture: null,
    animationId: null,
    clock: null,
    isAnimating: false,

    init() {
        if (document.getElementById('gate-v3-container')) return;

        this.container = document.createElement('div');
        this.container.id = 'gate-v3-container';
        this.container.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
            z-index: 100000; display: none; background: #020205;
            overflow: hidden; opacity: 0; transition: opacity 0.5s ease;
        `;
        document.body.appendChild(this.container);

        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x020205, 0.015);

        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 0, 40);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        this.container.appendChild(this.renderer.domElement);

        this.clock = new THREE.Clock();

        this.createLighting();
        this.createVortex();
        this.createDoors();

        window.addEventListener('resize', this.onWindowResize.bind(this));
    },

    createLighting() {
        const ambient = new THREE.AmbientLight(0x111122, 0.5);
        this.scene.add(ambient);

        this.glowLight = new THREE.PointLight(0x00f3ff, 0, 100);
        this.glowLight.position.set(0, 0, 5);
        this.scene.add(this.glowLight);
        
        this.insideLight = new THREE.PointLight(0x8b5cf6, 2, 100);
        this.insideLight.position.set(0, 0, -20);
        this.scene.add(this.insideLight);
    },

    createRunesTexture(colorHex) {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');
        
        // Base dark stone
        ctx.fillStyle = '#0a0a0c';
        ctx.fillRect(0, 0, 512, 1024);
        
        // Draw some stone cracks
        ctx.strokeStyle = '#050505';
        ctx.lineWidth = 2;
        for(let i=0; i<20; i++) {
            ctx.beginPath();
            ctx.moveTo(Math.random()*512, Math.random()*1024);
            ctx.lineTo(Math.random()*512, Math.random()*1024);
            ctx.stroke();
        }

        // Draw glowing runes
        ctx.fillStyle = colorHex;
        ctx.shadowColor = colorHex;
        ctx.shadowBlur = 15;
        ctx.font = 'bold 40px "Orbitron", sans-serif';
        ctx.textAlign = 'center';
        
        const runes = ['⍙','⍚','⍎','⍏','⍜','⍫','⍟','⍝','⍡','⍋','⍒','⍨'];
        for(let i=0; i<15; i++) {
            const char = runes[Math.floor(Math.random() * runes.length)];
            const x = 100 + Math.random() * 312;
            const y = 100 + Math.random() * 824;
            ctx.fillText(char, x, y);
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
        return tex;
    },

    createDoors() {
        const doorGeom = new THREE.BoxGeometry(16, 40, 2);
        
        // We will update material color based on difficulty later
        this.doorMaterial = new THREE.MeshStandardMaterial({
            color: 0x222222,
            roughness: 0.8,
            metalness: 0.2
        });

        // Left Door (pivot at left edge)
        const leftPivot = new THREE.Group();
        leftPivot.position.set(-16, 0, 0);
        const leftDoor = new THREE.Mesh(doorGeom, this.doorMaterial);
        leftDoor.position.set(8, 0, 0); // shift mesh so pivot is at -8 relative to mesh center
        leftPivot.add(leftDoor);
        this.scene.add(leftPivot);
        
        // Right Door (pivot at right edge)
        const rightPivot = new THREE.Group();
        rightPivot.position.set(16, 0, 0);
        const rightDoor = new THREE.Mesh(doorGeom, this.doorMaterial);
        rightDoor.position.set(-8, 0, 0);
        rightPivot.add(rightDoor);
        this.scene.add(rightPivot);

        this.doors = [leftPivot, rightPivot];
        
        // Outer Gate Frame
        const frameGeom = new THREE.BoxGeometry(40, 50, 4);
        const frameMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
        const frame = new THREE.Mesh(frameGeom, frameMat);
        frame.position.set(0, 0, -1);
        
        // Create an opening in the frame
        // (Using a simple visual trick: the frame is actually just 3 pieces)
        const frameTop = new THREE.Mesh(new THREE.BoxGeometry(40, 8, 4), frameMat);
        frameTop.position.set(0, 24, -1);
        const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(8, 48, 4), frameMat);
        frameLeft.position.set(-20, -4, -1);
        const frameRight = new THREE.Mesh(new THREE.BoxGeometry(8, 48, 4), frameMat);
        frameRight.position.set(20, -4, -1);
        
        this.scene.add(frameTop);
        this.scene.add(frameLeft);
        this.scene.add(frameRight);
    },

    createVortex() {
        const particleCount = 2000;
        this.particleGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        const color1 = new THREE.Color(0x00f3ff); // Blue
        const color2 = new THREE.Color(0x8b5cf6); // Purple

        for (let i = 0; i < particleCount; i++) {
            // Spiral distribution
            const theta = Math.random() * Math.PI * 2;
            const radius = Math.random() * 20;
            const height = (Math.random() - 0.5) * 50;

            positions[i * 3] = Math.cos(theta) * radius;
            positions[i * 3 + 1] = height;
            positions[i * 3 + 2] = Math.sin(theta) * radius - 10; // Behind doors

            const mixedColor = color1.clone().lerp(color2, Math.random());
            colors[i * 3] = mixedColor.r;
            colors[i * 3 + 1] = mixedColor.g;
            colors[i * 3 + 2] = mixedColor.b;
        }

        this.particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        this.particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const particleMaterial = new THREE.PointsMaterial({
            size: 0.15,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.particles = new THREE.Points(this.particleGeometry, particleMaterial);
        this.particles.position.set(0, 0, -15);
        this.scene.add(this.particles);
    },

    onWindowResize() {
        if (!this.camera || !this.renderer) return;
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    },

    async play(difficulty = 'normal') {
        if (!this.scene) this.init();
        
        this.isAnimating = true;
        this.container.style.display = 'block';
        
        // Force reflow
        void this.container.offsetWidth;
        this.container.style.opacity = '1';

        // Set theme colors based on difficulty
        const isHard = difficulty === 'hard';
        const themeColorHex = isHard ? '#ff0000' : '#00f3ff';
        const themeColorThree = new THREE.Color(themeColorHex);

        this.doorMaterial.map = this.createRunesTexture(themeColorHex);
        this.doorMaterial.needsUpdate = true;
        this.glowLight.color = themeColorThree;
        
        // Reset state
        this.doors[0].rotation.y = 0;
        this.doors[1].rotation.y = 0;
        this.camera.position.set(0, 0, 45);
        this.particles.rotation.y = 0;
        this.particles.position.z = -15;
        this.glowLight.intensity = 0;

        let startTime = this.clock.getElapsedTime();
        const duration = 6.0; // 6 seconds total

        return new Promise(resolve => {
            const animate = () => {
                if (!this.isAnimating) return;
                this.animationId = requestAnimationFrame(animate);

                const elapsed = this.clock.getElapsedTime() - startTime;
                const p = Math.min(elapsed / duration, 1.0);

                // 1. Swirling Vortex Rotation
                this.particles.rotation.y -= 0.02 + (p * 0.05);
                this.particles.rotation.z += 0.005;

                // 2. Camera approach
                if (p < 0.3) {
                    // Slow approach
                    this.camera.position.z = 45 - (p / 0.3) * 5;
                    this.glowLight.intensity = (p / 0.3) * 3;
                } else if (p < 0.8) {
                    // Doors open, heavy cinematic motion
                    const openP = (p - 0.3) / 0.5;
                    // Easing out sine
                    const easeOpen = Math.sin((openP * Math.PI) / 2);
                    
                    this.doors[0].rotation.y = easeOpen * (Math.PI / 1.8); // Swing inwards/outwards
                    this.doors[1].rotation.y = -easeOpen * (Math.PI / 1.8);
                    
                    // Camera slowly moves closer to the opening
                    this.camera.position.z = 40 - (easeOpen * 20);
                    
                    // Shake effect
                    const shake = Math.random() * 0.1 * easeOpen;
                    this.camera.position.x = shake;
                    this.camera.position.y = shake;
                } else {
                    // Dive into vortex
                    const diveP = (p - 0.8) / 0.2;
                    const easeDive = diveP * diveP * diveP; // Accelerate
                    
                    this.camera.position.z = 20 - (easeDive * 35); // Fly past doors into vortex
                    this.particles.position.z = -15 + (easeDive * 10); // Vortex rushes forward
                    
                    // White flash transition
                    if (diveP > 0.5) {
                        const flashP = (diveP - 0.5) * 2;
                        this.container.style.background = `rgba(255, 255, 255, ${flashP})`;
                        this.renderer.domElement.style.opacity = 1 - flashP;
                    }
                }

                this.renderer.render(this.scene, this.camera);

                if (p >= 1.0) {
                    this.isAnimating = false;
                    cancelAnimationFrame(this.animationId);
                    
                    // Cleanup visual state
                    setTimeout(() => {
                        this.container.style.opacity = '0';
                        setTimeout(() => {
                            this.container.style.display = 'none';
                            this.container.style.background = '#020205';
                            this.renderer.domElement.style.opacity = '1';
                            resolve();
                        }, 500);
                    }, 100);
                }
            };
            animate();
        });
    }
};

// Initialize early so it's ready
window.addEventListener('DOMContentLoaded', () => {
    if (typeof THREE !== 'undefined') {
        DungeonGate.init();
    }
});
