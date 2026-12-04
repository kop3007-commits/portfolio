setTimeout(()=>{

  (() => {
    const root = document.documentElement;
  
    const fitDesign = () => {
      const scale = Math.min(window.innerWidth / 1920, 1);
      root.style.setProperty("--design-scale", String(scale));
    };
  
    document.querySelectorAll("[data-scroll-target]").forEach((button) => {
      button.addEventListener("click", () => {
        const target = document.querySelector(`[data-node-id="${button.dataset.scrollTarget}"]`);
        if (!target) return;
        const scale = Number(getComputedStyle(root).getPropertyValue("--design-scale")) || 1;
        const canvas = document.querySelector("#design-canvas");
        const top = Number.parseFloat(getComputedStyle(target).top) || target.offsetTop;
        const canvasTop = canvas.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: canvasTop + top * scale, behavior: "smooth" });
      });
    });
  
    fitDesign();
    window.addEventListener("resize", fitDesign, { passive: true });
  
    const revealTargets = document.querySelectorAll([
      '[data-node-id="1:39"]',
      '[data-node-id="1:70"]',
      '.work-item',
      '[data-node-id="1:198"]',
      '[data-node-id="1:268"]',
      '[data-node-id="1:20"]',
      '[data-node-id="1:27"]'
    ].join(","));
  
    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
      }
    );
  
    const viewportHeight = window.innerHeight;
    revealTargets.forEach((el) => {
      el.setAttribute("data-reveal", "");
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.9) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  })();

},500);
