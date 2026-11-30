/**
 * 백재영 Embedded & Robotics Portfolio
 * - 증명사진 자동 로드/폴백 및 클릭 미리보기
 * - 프로젝트 시연 영상 라이트박스 모달 (클릭 시 지연 로드)
 * - 도면 및 실물 사진 확대 라이트박스 모달
 * - 스크롤 Reveal 애니메이션 & 활성 네비게이션 추적
 * - 연락처 원클릭 복사 토스트 & 16:9 PDF 슬라이드 저장
 */

document.addEventListener("DOMContentLoaded", () => {
  initPortrait();
  initVideoModal();
  initImageZoomModal();
  initScrollReveal();
  initActiveNav();
  initCopyTriggers();
  initPrintButton();
});

function initPortrait() {
  const frame = document.getElementById("portraitFrame");
  const img = document.getElementById("portraitImg");
  const uploadBtn = document.getElementById("portraitUploadBtn");
  const input = document.getElementById("portraitInput");

  if (!frame || !img || !input) return;

  const markLoaded = () => frame.classList.remove("is-empty");
  const markEmpty = () => frame.classList.add("is-empty");

  img.addEventListener("load", () => {
    if (img.naturalWidth > 0) {
      markLoaded();
    } else {
      markEmpty();
    }
  });

  img.addEventListener("error", markEmpty);

  if (img.complete) {
    if (img.naturalWidth > 0) {
      markLoaded();
    } else {
      markEmpty();
    }
  }

  const openPicker = () => input.click();

  frame.addEventListener("click", (e) => {
    if (e.target === uploadBtn) return;
    openPicker();
  });

  if (uploadBtn) {
    uploadBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openPicker();
    });
  }

  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    img.src = previewUrl;
    markLoaded();
    showToast("증명사진 미리보기 적용 완료! 영구 반영은 portfolio/assets/profile.jpg로 저장해 주세요.");
  });
}

function initVideoModal() {
  const modal = document.getElementById("videoModal");
  const titleEl = document.getElementById("videoModalTitle");
  const player = document.getElementById("videoModalPlayer");
  const triggers = document.querySelectorAll("[data-video-src]");
  const closers = document.querySelectorAll('[data-close-modal="video"]');

  if (!modal || !player) return;

  const openModal = (src, title) => {
    titleEl.textContent = title || "시연 영상";
    player.src = src;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    player.play().catch(() => {});
  };

  const closeModal = () => {
    player.pause();
    player.removeAttribute("src");
    player.load();
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.videoSrc, btn.dataset.videoTitle);
    });
  });

  closers.forEach((el) => el.addEventListener("click", closeModal));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initImageZoomModal() {
  const modal = document.getElementById("imageModal");
  const captionEl = document.getElementById("imageModalCaption");
  const targetImg = document.getElementById("imageModalTarget");
  const zoomables = document.querySelectorAll(".zoomable");
  const closers = document.querySelectorAll('[data-close-modal="image"]');

  if (!modal || !targetImg) return;

  const openModal = (imgSrc, caption, alt) => {
    targetImg.src = imgSrc;
    targetImg.alt = alt || caption || "";
    captionEl.textContent = caption || alt || "이미지 확대 보기";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.hidden = true;
    targetImg.removeAttribute("src");
    document.body.style.overflow = "";
  };

  zoomables.forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      if (!img) return;
      openModal(img.getAttribute("src"), card.dataset.zoomCaption, img.alt);
    });
  });

  closers.forEach((el) => el.addEventListener("click", closeModal));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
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
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initActiveNav() {
  const navLinks = document.querySelectorAll(".header-nav a");
  const sections = Array.from(document.querySelectorAll(".slide-section"));

  const sectionToNavId = {
    cover: "cover",
    identity: "identity",
    projects: "projects",
    "all-blue": "all-blue",
    "all-blue-cad": "all-blue",
    "all-blue-detail": "all-blue",
    arrati: "arrati",
    "arrati-detail": "arrati",
    cholle: "cholle",
    "cholle-detail": "cholle",
    contact: "contact",
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const targetId = sectionToNavId[entry.target.id] || entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${targetId}`);
        });
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initCopyTriggers() {
  const triggers = document.querySelectorAll(".copy-trigger");
  triggers.forEach((el) => {
    el.addEventListener("click", async () => {
      const value = el.dataset.copy;
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`${value} 복사되었습니다.`);
      } catch {
        showToast(`연락처: ${value}`);
      }
    });
  });
}

function initPrintButton() {
  const portraitBtn = document.getElementById("btnPrintPortrait");
  const landscapeBtn = document.getElementById("btnPrintLandscape");
  const pageStyleEl = document.getElementById("dynamicPageStyle");

  const applyPrintMode = (mode) => {
    const isLandscape = mode === "landscape";
    document.body.dataset.printMode = isLandscape ? "landscape" : "portrait";

    if (pageStyleEl) {
      pageStyleEl.textContent = isLandscape
        ? "@page { size: 13.333in 7.5in; margin: 0; }"
        : "@page { size: A4 portrait; margin: 0; }";
    }

    if (portraitBtn && landscapeBtn) {
      portraitBtn.classList.toggle("is-primary", !isLandscape);
      landscapeBtn.classList.toggle("is-primary", isLandscape);
    }
  };

  // URL 쿼리(?print=landscape 또는 ?print=portrait) 지원
  const params = new URLSearchParams(window.location.search);
  const initialMode = params.get("print") === "landscape" ? "landscape" : "portrait";
  applyPrintMode(initialMode);

  const triggerPrint = (mode) => {
    applyPrintMode(mode);
    const label = mode === "landscape" ? "가로(16:9)" : "세로(A4)";
    showToast(`${label} PDF 설정: 대상 'PDF로 저장' · 여백 '없음' · 머리글/바닥글 해제 · 배경 그래픽 체크`);
    setTimeout(() => window.print(), 300);
  };

  if (portraitBtn) {
    portraitBtn.addEventListener("click", () => triggerPrint("portrait"));
  }
  if (landscapeBtn) {
    landscapeBtn.addEventListener("click", () => triggerPrint("landscape"));
  }
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-shown");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-shown");
  }, 2600);
}
