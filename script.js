const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const modal = document.querySelector(".video-modal");
const modalClose = document.querySelector(".modal-close");
const modalFrame = document.querySelector("[data-modal-frame]");

const isDirectVideo = (src) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);

const renderPlaceholder = (title) => {
  if (!modalFrame) return;

  modalFrame.innerHTML = `
    <p class="modal-title">${title || "Video coming soon"}</p>
    <p>Send the video link and this area will become the live player.</p>
  `;
};

const renderVideo = (src, title) => {
  if (!modalFrame) return;

  if (isDirectVideo(src)) {
    modalFrame.innerHTML = `<video src="${src}" controls autoplay playsinline aria-label="${title}"></video>`;
    return;
  }

  modalFrame.innerHTML = `
    <iframe
      src="${src}"
      title="${title}"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowfullscreen
    ></iframe>
  `;
};

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".video-card").forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.dataset.videoTitle || "Video";
    const src = button.dataset.videoSrc?.trim();

    if (src) {
      renderVideo(src, title);
    } else {
      renderPlaceholder(title);
    }

    if (typeof modal?.showModal === "function") {
      modal.showModal();
    }
  });
});

modalClose?.addEventListener("click", () => {
  modal?.close();
  renderPlaceholder("Video coming soon");
});

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
    renderPlaceholder("Video coming soon");
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    siteNav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});
