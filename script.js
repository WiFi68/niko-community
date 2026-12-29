/*
 * N i k ø's Community — orientation portal settings
 *
 * Add your Discord invite and server ID below.
 * - inviteUrl: a permanent invite such as https://discord.gg/yourcode
 * - serverId: the numeric Discord server ID (enable Developer Mode in Discord,
 *   then right-click / long-press the server icon and choose Copy Server ID).
 *
 * The server widget must also be enabled in Discord:
 * Server Settings → Widget → Enable Server Widget.
 */
const CONFIG = {
  inviteUrl: "https://discord.gg/A4jtyDZPeq",
  serverId: "1587470563218301052"
};

(() => {
  const toast = document.getElementById("toast");
  const widgetDialog = document.getElementById("widgetDialog");
  const widgetFrameWrap = document.getElementById("widgetFrameWrap");
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3600);
  }

  // Set up the invite button only when a real invite has been provided.
  const joinButton = document.getElementById("joinButton");
  const inviteUrl = CONFIG.inviteUrl.trim();
  if (joinButton && inviteUrl) {
    try {
      const parsedInvite = new URL(inviteUrl);
      if (parsedInvite.protocol === "https:" && (parsedInvite.hostname === "discord.gg" || parsedInvite.hostname === "discord.com" || parsedInvite.hostname === "www.discord.com")) {
        joinButton.href = parsedInvite.href;
        joinButton.target = "_blank";
        joinButton.rel = "noopener noreferrer";
      }
    } catch {
      // Keep the safe setup reminder below if the invite URL is malformed.
    }
  }
  if (joinButton && !joinButton.target) {
    joinButton.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("The Architect hasn't added the invite link yet. Check back after the next construction update. ♡");
    });
  }

  // Create the Discord widget iframe only after the visitor opens its window.
  let widgetLoaded = false;
  function openWidget() {
    if (!widgetDialog) return;
    if (CONFIG.serverId.trim() && !widgetLoaded) {
      const serverId = CONFIG.serverId.trim();
      if (/^\d{15,22}$/.test(serverId)) {
        const iframe = document.createElement("iframe");
        const params = new URLSearchParams({ id: serverId, theme: "dark" });
        iframe.src = `https://discord.com/widget?${params.toString()}`;
        iframe.title = "N i k ø's Community Discord server widget";
        iframe.loading = "lazy";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        widgetFrameWrap.replaceChildren(iframe);
        widgetLoaded = true;
      } else {
        showToast("The server ID doesn't look right yet. Check the setup notes in README.");
      }
    }
    if (!widgetDialog.open) widgetDialog.showModal();
  }

  document.querySelectorAll("[data-open-widget]").forEach((button) => {
    button.addEventListener("click", openWidget);
  });
  document.querySelectorAll("[data-close-widget]").forEach((button) => {
    button.addEventListener("click", () => widgetDialog?.close());
  });
  widgetDialog?.addEventListener("click", (event) => {
    if (event.target === widgetDialog) widgetDialog.close();
  });

  // Small-screen navigation.
  menuToggle?.addEventListener("click", () => {
    const isOpen = siteNav?.classList.toggle("open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Open navigation");
    });
  });

  // The extremely official orientation exam.
  const quizResult = document.getElementById("quizResult");
  document.querySelectorAll("[data-answer]").forEach((option) => {
    option.addEventListener("click", () => {
      const isCorrect = option.dataset.answer === "right";
      if (quizResult) {
        quizResult.textContent = isCorrect
          ? "Correct. You may proceed. The Architect has (probably) approved you. ♡"
          : "Incorrect. Please return to orientation. Your imaginary paperwork is growing. 😭";
        quizResult.style.color = isCorrect ? "#9bd0b0" : "#e7a1b8";
      }
    });
  });
})();
