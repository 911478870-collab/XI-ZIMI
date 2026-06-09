(function () {
  const modal = document.getElementById("channelsModal");
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("modalClose");
  const channelsList = document.getElementById("channelsList");
  const downloadLink = document.getElementById("downloadLink");

  function renderChannels() {
    const url = SITE_CONFIG?.channelUrl;
    if (!url) return;
    channelsList.innerHTML = `
      <a class="channel-item" href="${url}" target="_blank" rel="noopener noreferrer">
        <span class="channel-item__icon channel-item__icon--link">→</span>
        <span class="channel-item__body">
          <span class="channel-item__name">前往合作渠道</span>
          <span class="channel-item__detail">${url}</span>
        </span>
        <span class="channel-item__arrow">›</span>
      </a>`;
  }

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initDownload() {
    if (SITE_CONFIG?.downloadUrl) {
      downloadLink.href = SITE_CONFIG.downloadUrl;
    }
  }

  const openTriggers = [
    "openChannelsNav",
    "openChannelsHero",
    "openChannelsDownload",
    "openChannelsFooter",
  ];

  openTriggers.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openModal);
  });

  backdrop.addEventListener("click", closeModal);
  closeBtn.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  function initSiteUrl() {
    const url = SITE_CONFIG?.siteUrl;
    if (!url || url.includes("你的用户名")) return;
    const canonical = document.getElementById("canonicalUrl");
    const ogUrl = document.getElementById("ogUrl");
    if (canonical) canonical.href = url;
    if (ogUrl) ogUrl.content = url;
  }

  renderChannels();
  initDownload();
  initSiteUrl();
})();
