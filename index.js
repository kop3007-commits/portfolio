// 포트폴리오 프로젝트 데이터 (추후 유튜브 URL만 youtubeId에 넣으면 모달에서 바로 재생됩니다)
const PORTFOLIO_WORKS = [
  {

    category: "ai",
    title: "에이클로젯 AI 광고 영상",
    shortDesc: "코디 앱 광고 · 법정 코미디 컨셉",
    thumbnail: "./assets/17de7.png",
    youtubeId: "", // 예: "dQw4w9WgXcQ" (유튜브 영상 ID 입력 시 즉시 재생)
    tags: ["#AI_광고", "#Premiere", "#AfterEffects"],
    subtitle: "에이클로젯 | 코디 앱 광고 (약 1분)",
    quote: "“옷장에 옷은 가득한데, 막상 입을 옷은 없다.”",
    desc: "누구나 한 번쯤 해본 이 고민을 법정 코미디로 풀어낸 코디 앱 '에이클로젯'의 광고 영상입니다.",
    genre: "앱 광고 / 법정 코미디",
    tools: "Adobe Premiere Pro (편집), Adobe After Effects (모션그래픽), 생성형 AI (아이디어 구체화 및 영상 소스 생성)",
    points: [
      { title: "'증거'라는 장치로 기능 소개를 이야기에 녹임", body: "기능 설명이 나열되지 않고, 반전과 해소의 흐름 안에서 자연스럽게 전달됩니다." },
      { title: "흑백에서 컬러로 이어지는 반전 연출", body: "변호사가 입장하며 화면이 서서히 컬러로 바뀌어, 분위기가 전환되는 지점을 시각적으로 강조합니다." },
      { title: "시계 자막 장치의 수미상관", body: "오프닝의 '고민 시간 45분'이 엔딩에서 '10초'로 바뀌며, 앱의 효용을 한눈에 보여줍니다." },
      { title: "타깃 맞춤 구성", body: "20대 초중반에게는 가상피팅을, 시간이 부족한 직장인에게는 AI 스타일리스트와 캘린더 코디를 중심으로 어필합니다." }
    ],
    process: [
      { title: "기획·연출", body: "컨셉 설계, 시나리오 및 콘티 구성 (생성형 AI로 아이디어 구체화)" },
      { title: "편집 (Premiere Pro)", body: "컷 편집, 사운드(의사봉·구두 소리·BGM) 타이밍 및 자막 작업, 흑백→컬러 컬러 전환" },
      { title: "모션그래픽 (After Effects)", body: "증거 자막(EVIDENCE 01~03), 앱 UI 화면 연출, '디지털 옷장' 키워드 모션 시퀀스, 엔딩 로고 애니메이션" }
    ]
  },
  {

    category: "motion",
    title: "써브웨이 브랜드 프로모션 영상",
    shortDesc: "페이퍼 컷아웃 콜라주 모션그래픽",
    thumbnail: "./assets/17de7.png", // 실제 썸네일 이미지 경로로 교체하세요
    youtubeId: "",
    tags: ["#모션그래픽", "#AfterEffects", "#Photoshop"],
    subtitle: "써브웨이 | Stay Fresh, Pick Fresh! (약 30초)",
    quote: "“신선한 재료를 내 취향대로 고르는 즐거움”",
    desc: "종이 질감의 페이퍼 컷아웃 콜라주 스타일과 리드미컬한 타이포그래피로 브랜드의 신선함을 표현한 프로모션 영상입니다.",
    genre: "브랜드 프로모션 / 2D 모션그래픽",
    tools: "Adobe Photoshop (소스 리터칭·텍스처 제작), Adobe After Effects (모션그래픽·합성)",
    points: [
      { title: "아날로그 질감의 페이퍼 컷아웃 연출", body: "식재료 이미지에 종이 텍스처와 드롭 섀도우를 적용해 손으로 오려 붙인 듯한 생동감을 구현했습니다." },
      { title: "브랜드 컬러 시스템 일관성 유지", body: "써브웨이 시그니처 그린(#009945)과 옐로우(#FFCA01)를 중심으로 시선 집중도를 높였습니다." },
      { title: "비트 기반 리드미컬 타이포 모션", body: "경쾌한 BGM 비트에 맞춰 핵심 슬로건 'Stay Fresh, Pick Fresh!'가 역동적으로 등장합니다." }
    ],
    process: [
      { title: "아트 디렉션 & 소스 제작", body: "식재료 누끼 작업 및 종이 질감 매트 소스 제작 (Photoshop)" },
      { title: "모션그래픽 (After Effects)", body: "프레임 바이 프레임 느낌의 스톱모션 키프레임 보간 및 카메라 무빙 연출" }
    ]
  },
  {

    category: "3d",
    title: "겨울 밤 놀이공원 3D 연령고지",
    shortDesc: "Blender 모델링 · 물리 시뮬레이션",
    thumbnail: "./assets/17de7.png", // 실제 썸네일 이미지 경로로 교체하세요
    youtubeId: "",
    tags: ["#3D_모션", "#Blender", "#AfterEffects"],
    subtitle: "3D 채널 연령고지 | Winter Night Amusement Park (10초)",
    quote: "“동화 속 겨울 밤 놀이공원의 설렘을 담은 10초”",
    desc: "서커스 텐트, 대관람차, 마블런과 오뚝이 장난감을 파스텔 톤으로 모델링하고 물리 시뮬레이션을 결합한 3D 연령고지 영상입니다.",
    genre: "채널 ID / 3D 애니메이션",
    tools: "Blender (3D 모델링·라이팅·물리 시뮬레이션), Adobe After Effects (후반 색보정·타이포 합성)",
    points: [
      { title: "물리 시뮬레이션을 활용한 자연스러운 움직임", body: "마블런 구슬의 구름과 오뚝이의 반동을 리지드 바디(Rigid Body) 시뮬레이션으로 구현했습니다." },
      { title: "고채도 파스텔 컬러 팔레트", body: "겨울 밤 배경 위에 파스텔 블루·옐로우·핑크 조명을 배치해 따뜻하고 동화적인 무드를 연출했습니다." }
    ],
    process: [
      { title: "3D 에셋 모델링 & 셰이딩", body: "대관람차, 서커스 텐트, 장난감 오브젝트 직접 모델링 및 재질 설정 (Blender)" },
      { title: "애니메이션 & 후반 작업", body: "키프레임 카메라 워크 세팅 후 After Effects에서 연령고지 그래픽 및 사운드 합성" }
    ]
  }
];

const MORE_WORKS = [
  {
    id: "socar-1",
    title: "쏘카 앱 소개 인포그래픽 영상",
    tags: "#인포그래픽 #앱소개 #Illustrator #AfterEffects",
    summary: "쏘카 어플의 주요 기능을 아이소메트릭 그래픽과 내레이션으로 쉽고 빠르게 소개하는 홍보용 인포그래픽 영상 (약 1분)",
    thumbnail: "./assets/9fde9.png",
    youtubeUrl: "https://www.youtube.com"
  }
];

// 1. 포트폴리오 카드 렌더링 및 필터링
function renderWorks(filter = "all") {
  const grid = document.getElementById("workGrid");
  if (!grid) return;

  const filtered = filter === "all"
    ? PORTFOLIO_WORKS
    : PORTFOLIO_WORKS.filter(item => item.category === filter);

  grid.innerHTML = filtered.map(item => `
    <li class="work-card" data-work-id="${item.id}" tabindex="0" role="button" aria-label="${item.title} 상세 보기">
      <div class="work-card__thumb">
        <img src="${item.thumbnail}" alt="${item.title}">
        <div class="work-card__tags">
          ${item.tags.slice(0, 2).map(t => `<em>${t}</em>`).join("")}
        </div>
        <div class="work-card__overlay">
          <span>작업 과정 보기 ↗</span>
        </div>
      </div>
      <div class="work-card__caption">
        <h3>${item.title}</h3>
        <p>${item.shortDesc}</p>
      </div>
    </li>
  `).join("");

  grid.querySelectorAll(".work-card").forEach(card => {
    const open = () => openWorkModal(card.dataset.workId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

// 2. MORE WORKS 리스트 렌더링
function renderMoreWorks() {
  const list = document.getElementById("moreWorksList");
  if (!list) return;

  list.innerHTML = MORE_WORKS.map(item => `
    <div class="more-row" onclick="window.open('${item.youtubeUrl}', '_blank')">
      <div class="more-row__thumb">
        <img src="${item.thumbnail}" alt="${item.title}">
      </div>
      <div class="more-row__title">
        <strong>${item.title}</strong>
        <span>${item.tags}</span>
      </div>
      <p class="more-row__summary">${item.summary}</p>
      <span class="more-row__btn">VIEW ↗</span>
    </div>
  `).join("");
}

// 3. 상세 모달 열기/닫기
function openWorkModal(workId) {
  const work = PORTFOLIO_WORKS.find(w => w.id === workId);
  const modal = document.getElementById("workModal");
  if (!work || !modal) return;

  document.getElementById("modalTitle").textContent = work.title;
  document.getElementById("modalSubtitle").textContent = work.subtitle;

  // 미디어 영역 (유튜브 ID가 있으면 클릭 시 iframe 재생, 없으면 썸네일 표시)
  const mediaEl = document.getElementById("modalMedia");
  mediaEl.innerHTML = `
    <img src="${work.thumbnail}" alt="${work.title} 썸네일" />
    ${work.youtubeId ? `
      <button type="button" class="work-modal__play" aria-label="영상 재생" id="modalPlayBtn">
        <svg width="20" height="22" viewBox="0 0 22 24" fill="none">
          <path d="M20.5 10.268a2 2 0 0 1 0 3.464L3.5 23.547A2 2 0 0 1 .5 21.815V2.185A2 2 0 0 1 3.5.453l17 9.815Z" fill="#23344f" />
        </svg>
      </button>
    ` : ""}
  `;

  if (work.youtubeId) {
    document.getElementById("modalPlayBtn").addEventListener("click", () => {
      mediaEl.innerHTML = `<iframe src="https://www.youtube.com/embed/${work.youtubeId}?autoplay=1" title="${work.title}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    });
  }

  document.getElementById("modalTags").innerHTML = work.tags.map(t => `<span>${t}</span>`).join("");
  document.getElementById("modalDesc").innerHTML = `
    <p class="work-modal__quote">${work.quote}</p>
    <p>${work.desc}</p>
  `;
  document.getElementById("modalMeta").innerHTML = `
    <p>${work.genre}</p>
    <p>사용 툴 : ${work.tools}</p>
  `;

  document.getElementById("modalPoints").innerHTML = work.points.map(p => `
    <li><strong>${p.title} :</strong> ${p.body}</li>
  `).join("");

  document.getElementById("modalProcess").innerHTML = work.process.map(p => `
    <li><strong>${p.title} :</strong> ${p.body}</li>
  `).join("");

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeWorkModal() {
  const modal = document.getElementById("workModal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.getElementById("modalMedia").innerHTML = ""; // 재생 중이던 영상 정지
  document.body.style.overflow = "";
}

// 4. 초기화 및 이벤트 바인딩
document.addEventListener("DOMContentLoaded", () => {
  renderWorks("all");
  renderMoreWorks();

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