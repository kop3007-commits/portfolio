let portfolioWorks = [];
let moreWorks = [];
let currentModalList = [];
let currentModalIndex = -1;

// 유튜브 URL 또는 영상 ID에서 embed용 ID 추출
function extractYoutubeId(urlOrId) {
  if (!urlOrId) return "";
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = urlOrId.match(regExp);
  return match ? match[1] : urlOrId.trim();
}

// 1. JSON 데이터 로드 (data.json & more.json)
async function loadPortfolioData() {
  try {
    const [workRes, moreRes] = await Promise.all([
      fetch("./data.json"),
      fetch("./more.json")
    ]);

    if (!workRes.ok || !moreRes.ok) {
      throw new Error("JSON 파일을 불러오는 데 실패했습니다.");
    }

    portfolioWorks = await workRes.json();
    moreWorks = await moreRes.json();

    renderWorks("all");
    renderMoreWorks();
  } catch (error) {
    console.error("데이터 로드 오류:", error);
    const grid = document.getElementById("workGrid");
    if (grid) {
      grid.innerHTML = `<p style="grid-column: 1/-1; color: #dfa7b4; text-align: center; padding: 32px 0;">
        데이터(data.json / more.json)를 불러올 수 없습니다. 로컬 서버(Live Server 등) 환경에서 실행해주세요.
      </p>`;
    }
  }
}

// 2. 메인 PORTFOLIO 그리드 렌더링 (data.json 기반)
function renderWorks(filter = "all") {
  const grid = document.getElementById("workGrid");
  if (!grid) return;

  const filtered = filter === "all"
    ? portfolioWorks
    : portfolioWorks.filter(item => item.category === filter);

  grid.innerHTML = filtered.map((item) => {
    const originIndex = portfolioWorks.indexOf(item);
    const shortDesc = item.shortDesc || item.summary?.genre || "";
    return `
      <li class="work-card" data-source="work" data-index="${originIndex}" tabindex="0" role="button" aria-label="${item.title} 상세 보기">
        <div class="work-card__thumb">
          <img src="${item.thumbnail}" alt="${item.title}">
          <div class="work-card__tags">
            ${(item.tags || []).slice(0, 2).map(t => `<em>${t}</em>`).join("")}
          </div>
          <div class="work-card__overlay">
            <span>영상 보기 ↗</span>
          </div>
        </div>
        <div class="work-card__caption">
          <h3>${item.title}</h3>
          <p>${shortDesc}</p>
        </div>
      </li>
    `;
  }).join("");

  bindCardEvents(grid);
}

// 3. MORE WORKS 리스트 렌더링 (more.json 기반)
function renderMoreWorks() {
  const list = document.getElementById("moreWorksList");
  if (!list) return;

  list.innerHTML = moreWorks.map((item, idx) => `
    <div class="more-row" data-index="${idx}" tabindex="0" role="button" aria-label="${item.title} 상세 보기">
      <div class="more-row__thumb">
        <img src="${item.thumbnail || './assets/9fde9.png'}" alt="${item.title}">
      </div>
      <div class="more-row__title">
        <strong>${item.title}</strong>
        <span>${(item.tags || []).join(" ")}</span>
      </div>
      <p class="more-row__summary">${item.description || ""}</p>
      <span class="more-row__btn">VIEW ↗</span>
    </div>
  `).join("");

  bindCardEvents(list);
}

// 카드 및 리스트 클릭/키보드 이벤트 바인딩
function bindCardEvents(container) {
  container.querySelectorAll("[data-source]").forEach(el => {
    const open = () => {
      const source = el.dataset.source;
      const index = Number(el.dataset.index);
      const list = source === "work" ? portfolioWorks : moreWorks;
      const item = list[index];
      if (item) openWorkModal(item, list, index);
    };

    el.addEventListener("click", open);
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  container.querySelectorAll(".more-row").forEach(el => {
    const open = () => {
      const index = Number(el.dataset.index);
      const item = moreWorks[index];
      if (item?.youtubeUrl) {
        window.open(item.youtubeUrl, "_blank", "noopener,noreferrer");
      }
    };

    el.addEventListener("click", open);
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

// 이전/다음 화살표 활성/비활성 갱신
function updateModalArrows() {
  const prevBtn = document.getElementById("modalPrevBtn");
  const nextBtn = document.getElementById("modalNextBtn");
  if (prevBtn) {
    prevBtn.disabled = currentModalIndex <= 0;
  }
  if (nextBtn) {
    nextBtn.disabled = currentModalIndex < 0 || currentModalIndex >= currentModalList.length - 1;
  }
}

// 4. 상세 모달 열기
function openWorkModal(work, list = portfolioWorks, index = -1) {
  const modal = document.getElementById("workModal");
  if (!work || !modal) return;

  currentModalList = list;
  currentModalIndex = index !== -1 ? index : list.indexOf(work);
  updateModalArrows();

  document.getElementById("modalTitle").textContent = work.title || "";
  document.getElementById("modalSubtitle").textContent = work.subtitle || work.title || "";

  const mediaEl = document.getElementById("modalMedia");
  mediaEl.innerHTML = `
    <iframe width="560" height="315" src="${work.videoUrl}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  `;

  document.getElementById("modalTags").innerHTML = (work.tags || [])
    .map(t => `<span>${t}</span>`)
    .join("");

  const summary = work.summary || {};
  document.getElementById("modalDesc").innerHTML = `
    ${summary.quote ? `<p class="work-modal__quote">${summary.quote}</p>` : ""}
    <p>${summary.description || work.description || ""}</p>
  `;

  document.getElementById("modalMeta").innerHTML = `
    ${summary.genre ? `<p>${summary.genre}</p>` : ""}
    ${summary.tools ? `<p>사용 툴 : ${summary.tools}</p>` : ""}
  `;

  const points = work.process?.planningPoints || [];
  const roles = work.process?.productionRoles || [];

  document.getElementById("modalPoints").innerHTML = Array.isArray(points)
    ? points.map(p => `<li><strong>${p.title} :</strong> ${p.body}</li>`).join("")
    : `<li>${points}</li>`;

  document.getElementById("modalProcess").innerHTML = Array.isArray(roles)
    ? roles.map(p => `<li><strong>${p.title} :</strong> ${p.body}</li>`).join("")
    : `<li>${roles}</li>`;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeWorkModal() {
  const modal = document.getElementById("workModal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.getElementById("modalMedia").innerHTML = "";
  document.body.style.overflow = "";
}

// 5. 초기화 및 이벤트 바인딩
document.addEventListener("DOMContentLoaded", () => {
  loadPortfolioData();

// 모바일 버거 메뉴 토글
  const burgerBtn = document.getElementById("gnbBurger");
  const gnbMenu = document.getElementById("gnbMenu");

  function setBurgerMenu(open) {
    if (!burgerBtn || !gnbMenu) return;
    burgerBtn.classList.toggle("is-open", open);
    gnbMenu.classList.toggle("is-open", open);
    burgerBtn.setAttribute("aria-expanded", String(open));
    burgerBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  burgerBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !gnbMenu?.classList.contains("is-open");
    setBurgerMenu(isOpen);
  });

  gnbMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setBurgerMenu(false));
  });

  document.addEventListener("click", (e) => {
    if (!gnbMenu?.classList.contains("is-open")) return;
    if (!e.target.closest(".gnb")) {
      setBurgerMenu(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 767) {
      setBurgerMenu(false);
    }
  });

// 맨 위로 가기 버튼
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  function toggleScrollTopBtn() {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle("is-visible", window.scrollY > 320);
  }

  toggleScrollTopBtn();
  window.addEventListener("scroll", toggleScrollTopBtn, { passive: true });

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 카테고리 필터 버튼
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderWorks(btn.dataset.filter);
    });
  });

  // 모달 닫기
  document.querySelectorAll("[data-close-modal]").forEach(el => {
    el.addEventListener("click", closeWorkModal);
  });

  // 왼쪽 이전 프로젝트 화살표 클릭
  const prevBtn = document.getElementById("modalPrevBtn");
  prevBtn?.addEventListener("click", () => {
    if (currentModalIndex > 0) {
      const targetIdx = currentModalIndex - 1;
      openWorkModal(currentModalList[targetIdx], currentModalList, targetIdx);
    }
  });

  // 오른쪽 다음 프로젝트 화살표 클릭
  const nextBtn = document.getElementById("modalNextBtn");
  nextBtn?.addEventListener("click", () => {
    if (currentModalIndex >= 0 && currentModalIndex < currentModalList.length - 1) {
      const targetIdx = currentModalIndex + 1;
      openWorkModal(currentModalList[targetIdx], currentModalList, targetIdx);
    }
  });

  window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeWorkModal();
  });

  // 연락처 원클릭 복사 + 토스트 알림
  const toast = document.getElementById("copyToast");
  let toastTimer;
  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        toast.textContent = `${text} 복사되었습니다!`;
        toast.classList.add("is-show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("is-show"), 2200);
      } catch (err) {
        console.error("복사 실패:", err);
      }
    });
  });

  // 스크롤 등장 애니메이션 & 숙련도 바 게이지 애니메이션
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll(".prof-item").forEach(item => {
          const fill = item.querySelector(".prof-fill");
          if (fill) fill.style.width = `${item.dataset.percent}%`;
        });
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".section-reveal").forEach(sec => observer.observe(sec));
});