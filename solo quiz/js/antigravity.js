class AntiGravityEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };

    this.initCanvas();
    this.initParticles(80);
    this.bindEvents();
    this.animate();
  }

  initCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.canvas.style.position = 'fixed';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100vw';
    this.canvas.style.height = '100vh';
    this.canvas.style.zIndex = '-1';
    this.canvas.style.background = 'transparent';
  }

  initParticles(count) {
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 3 + 1,
        speedY: -(Math.random() * 0.5 + 0.1),
        speedX: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    });

    document.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    });

    document.addEventListener('mouseleave', () => {
      this.mouse.active = false;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = 0; i < this.particles.length; i++) {
        let p = this.particles[i];

        // Anti-gravity float
        p.y += p.speedY;
        p.x += p.speedX;

        // Repulsion logic
        if (this.mouse.active) {
            let dx = p.x - this.mouse.x;
            let dy = p.y - this.mouse.y;
            let distSq = dx * dx + dy * dy;
            let maxDist = 150;
            
            if (distSq < maxDist * maxDist) {
                let dist = Math.sqrt(distSq);
                let force = (maxDist - dist) / maxDist;
                
                // Repel outwards
                p.x += (dx / dist) * force * 3;
                p.y += (dy / dist) * force * 3;
            }
        }

        // Loop over top
        if (p.y + p.size < 0) {
            p.y = this.canvas.height + p.size;
            p.x = Math.random() * this.canvas.width;
        }
        if (p.x > this.canvas.width + p.size) p.x = -p.size;
        if (p.x < -p.size) p.x = this.canvas.width + p.size;

        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(0, 243, 255, ${p.opacity})`;
        this.ctx.fill();
    }

    requestAnimationFrame(() => this.animate());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AntiGravityEngine('antiGravityCanvas');
});
