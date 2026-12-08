/**
 * Motor de Fundos Animados
 * - Estrelas em 3 camadas parallax (box-shadow dinâmico + estrelas cadentes)
 * - Nebulosa animada
 * - Chuva fina e brasas em Canvas 60fps
 */

class BackgroundManager {
  constructor() {
    this.canvas = document.getElementById("particles-canvas");
    this.ctx = this.canvas ? this.canvas.getContext("2d") : null;
    this.mode = "stars";
    this.particles = [];
    this.width = 0;
    this.height = 0;

    this.initStarLayers();

    if (this.canvas && this.ctx) {
      this.resize();
      window.addEventListener("resize", () => {
        this.resize();
        this.initStarLayers();
      });
      this.loop();
    }
  }

  generateStarShadows(count, maxX, maxY) {
    const shadows = [];
    for (let i = 0; i < count; i++) {
      const x = Math.floor(Math.random() * maxX);
      const y = Math.floor(Math.random() * maxY);
      const alpha = (0.45 + Math.random() * 0.55).toFixed(2);
      shadows.push(`${x}px ${y}px rgba(242, 232, 213, ${alpha})`);
    }
    return shadows.join(", ");
  }

  initStarLayers() {
    const spanX = Math.max(window.innerWidth, 1400);
    const spanY = 2000;
    const isMobile = window.innerWidth < 768;

    const sm = document.querySelector(".stars-sm");
    const md = document.querySelector(".stars-md");
    const lg = document.querySelector(".stars-lg");

    if (sm) sm.style.boxShadow = this.generateStarShadows(isMobile ? 220 : 480, spanX, spanY);
    if (md) md.style.boxShadow = this.generateStarShadows(isMobile ? 80 : 160, spanX, spanY);
    if (lg) lg.style.boxShadow = this.generateStarShadows(isMobile ? 35 : 75, spanX, spanY);
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  setMode(newMode) {
    this.mode = newMode || "stars";
    document.body.setAttribute("data-bg-mode", this.mode);
    this.particles = [];

    if (this.mode !== "rain" && this.mode !== "embers") return;

    const isMobile = this.width < 768;
    const count = this.mode === "rain" ? (isMobile ? 55 : 110) : (isMobile ? 24 : 45);
    for (let i = 0; i < count; i++) {
      this.particles.push(this.createParticle(true));
    }
  }

  createParticle(randomY = false) {
    const x = Math.random() * this.width;
    if (this.mode === "rain") {
      return {
        x,
        y: randomY ? Math.random() * this.height : -20,
        len: 14 + Math.random() * 16,
        speedY: 7 + Math.random() * 6,
        speedX: -0.5,
        alpha: 0.14 + Math.random() * 0.22
      };
    }
    return {
      x,
      y: randomY ? Math.random() * this.height : this.height + 10,
      r: 1.2 + Math.random() * 2,
      speedY: -(0.3 + Math.random() * 0.65),
      drift: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.22 + Math.random() * 0.42
    };
  }

  loop() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    if (this.mode === "rain" || this.mode === "embers") {
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        if (this.mode === "rain") {
          p.x += p.speedX;
          p.y += p.speedY;
          this.ctx.strokeStyle = `rgba(197, 164, 114, ${p.alpha})`;
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p.x + p.speedX * 1.4, p.y + p.len);
          this.ctx.stroke();
          if (p.y > this.height) this.particles[i] = this.createParticle(false);
        } else {
          p.phase += 0.03;
          p.x += p.drift + Math.sin(p.phase) * 0.22;
          p.y += p.speedY;
          this.ctx.fillStyle = `rgba(224, 145, 78, ${p.alpha})`;
          this.ctx.beginPath();
          this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          this.ctx.fill();
          if (p.y < -10) this.particles[i] = this.createParticle(false);
        }
      }
    }

    requestAnimationFrame(() => this.loop());
  }
}

export const backgrounds = new BackgroundManager();
