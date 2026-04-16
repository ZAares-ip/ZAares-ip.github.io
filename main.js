(() => {
  const revealElements = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;

  if (!reduceMotion) {
    const canvas = document.createElement("canvas");
    canvas.className = "space-particles";
    canvas.setAttribute("aria-hidden", "true");
    body.prepend(canvas);
    const ctx = canvas.getContext("2d");
    let animationFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let tick = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const densityMap = {
      hero: 1.4,
      about: 0.85,
      highlights: 0.78,
      achievements: 0.86,
      activities: 0.8,
      skills: 0.76,
      game: 0.92,
      gallery: 0.74,
      contact: 0.7
    };

    const getDensityByY = (yPos) => {
      const pageY = yPos + window.scrollY;
      const section = sections.find((item) => {
        const top = item.offsetTop;
        const bottom = top + item.offsetHeight;
        return pageY >= top && pageY < bottom;
      });
      if (!section) return 0.72;
      return densityMap[section.id] ?? 0.72;
    };

    const drawDnaStrand = (baseX, phaseOffset, density) => {
      const amplitude = Math.max(22, canvas.width * 0.024);
      const yStep = 16;
      const speed = 0.018;
      const centerShiftX = pointerX * 16;
      const centerShiftY = pointerY * 8;
      for (let y = -24; y <= canvas.height + 24; y += yStep) {
        const worldY = y + centerShiftY;
        const phase = worldY * 0.036 + tick * speed + phaseOffset;
        const x1 = baseX + centerShiftX + Math.sin(phase) * amplitude;
        const x2 = baseX + centerShiftX - Math.sin(phase) * amplitude;
        const alpha = Math.max(0.1, density * 0.32);

        if (Math.floor((worldY + tick * 0.7 + phaseOffset * 100) / 38) % 2 === 0) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(190, 215, 220, ${alpha * 0.75})`;
          ctx.lineWidth = 1;
          ctx.moveTo(x1, worldY);
          ctx.lineTo(x2, worldY);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.fillStyle = `rgba(126, 220, 205, ${alpha})`;
        ctx.shadowColor = "rgba(126, 220, 205, 0.7)";
        ctx.shadowBlur = 6;
        ctx.arc(x1, worldY, 1.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 152, 0, ${alpha * 0.72})`;
        ctx.shadowColor = "rgba(255, 152, 0, 0.45)";
        ctx.shadowBlur = 6;
        ctx.arc(x2, worldY, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      tick += 1;
      const strandCount = Math.max(3, Math.floor(canvas.width / 280));
      const laneWidth = canvas.width / (strandCount + 1);
      for (let i = 0; i < strandCount; i += 1) {
        const baseX = laneWidth * (i + 1);
        const density = getDensityByY(canvas.height * 0.22 + i * (canvas.height / strandCount));
        drawDnaStrand(baseX, i * 1.3, density);
      }

      animationFrame = window.requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", (event) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    });
    window.addEventListener("mouseleave", () => {
      pointerX = 0;
      pointerY = 0;
    });
    window.addEventListener("beforeunload", () => window.cancelAnimationFrame(animationFrame));
  }

  if (reduceMotion) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealElements.forEach((el) => observer.observe(el));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-list a");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { threshold: 0.55 }
  );
  sections.forEach((section) => sectionObserver.observe(section));
})();
