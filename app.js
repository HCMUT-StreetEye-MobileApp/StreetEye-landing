(function hydrateReleasePage() {
  const cfg = window.STREETEYE_RELEASE_CONFIG;
  if (!cfg) return;

  const setText = (selector, value) => {
    document.querySelectorAll(selector).forEach((el) => {
      if (value !== undefined && value !== null && value !== "") {
        el.textContent = value;
      }
    });
  };

  setText("[data-release-version]", cfg.version);
  setText("[data-target-android]", cfg.targetAndroid);
  setText("[data-release-stage]", cfg.releaseStageLabel);
  setText("[data-release-date]", cfg.releaseDate);
  setText("[data-apk-size]", cfg.apkFileSize);
  setText("[data-apk-filename]", cfg.apkFileName);

  // Hydrate APK download buttons honestly: direct download when URL exists,
  // clear pending notice + GitHub Releases fallback while awaiting final APK.
  const hasRealApk = typeof cfg.apkDownloadUrl === "string" && cfg.apkDownloadUrl.trim().length > 0;
  document.querySelectorAll("[data-apk-cta]").forEach((link) => {
    const labelEl = link.querySelector("[data-apk-cta-label]");
    if (hasRealApk) {
      link.href = cfg.apkDownloadUrl.trim();
      link.setAttribute("download", cfg.apkFileName || "StreetEye.apk");
      link.dataset.state = "ready";
      if (labelEl) labelEl.textContent = `Tải APK ${cfg.version}`;
    } else {
      link.href = cfg.githubReleasesUrl || "#cai-dat";
      link.removeAttribute("download");
      link.dataset.state = "pending";
      if (labelEl) labelEl.textContent = `Chờ link APK ${cfg.version} · Xem Releases`;
    }
  });

  const pendingNote = document.querySelector("[data-apk-pending-note]");
  if (pendingNote) {
    pendingNote.hidden = hasRealApk;
  }

  const shaRow = document.querySelector("[data-apk-sha-row]");
  const shaVal = document.querySelector("[data-apk-sha]");
  if (shaRow && shaVal) {
    const hasSha = typeof cfg.apkSha256 === "string" && cfg.apkSha256.trim().length > 0;
    shaRow.hidden = !hasSha;
    if (hasSha) shaVal.textContent = cfg.apkSha256.trim();
  }

  // Hydrate screenshots: use real APK screenshot when configured, otherwise
  // preserve prototype fallback with an honest status badge (never fake APK photos).
  const slots = cfg.screenshots || {};
  let realSlotCount = 0;
  const totalSlots = Object.keys(slots).length;

  Object.entries(slots).forEach(([slotKey, item]) => {
    const hasReal = Boolean(item && item.isRealApk && item.realSrc && item.realSrc.trim().length > 0);
    if (hasReal) realSlotCount++;

    document.querySelectorAll(`[data-shot-img="${slotKey}"]`).forEach((img) => {
      img.src = hasReal ? item.realSrc.trim() : item.fallbackSrc;
      if (item.alt) img.alt = item.alt;
    });

    document.querySelectorAll(`[data-shot-badge="${slotKey}"]`).forEach((badge) => {
      badge.textContent = hasReal
        ? `Ảnh chụp APK ${cfg.version} (Android 13)`
        : "Minh họa thiết kế v0.3 · chờ ảnh chụp APK thật";
      badge.dataset.shotKind = hasReal ? "real" : "placeholder";
    });
  });

  const galleryStatus = document.querySelector("[data-gallery-status]");
  if (galleryStatus) {
    galleryStatus.textContent =
      realSlotCount === totalSlots && totalSlots > 0
        ? `Đang hiển thị ${realSlotCount}/${totalSlots} ảnh chụp thực tế từ APK ${cfg.version} trên Android 13.`
        : `Đã chuẩn bị ${totalSlots} khung ảnh chụp màn hình APK thật (${realSlotCount}/${totalSlots} đã gắn). Hiện hiển thị ảnh thiết kế v0.3 tương ứng cho các khung chưa chụp thiết bị.`;
  }

  // Hydrate feedback channels
  const hasFeedbackForm =
    typeof cfg.feedbackFormUrl === "string" && cfg.feedbackFormUrl.trim().length > 0;
  const formCta = document.querySelector("[data-feedback-form-cta]");
  const formHint = document.querySelector("[data-feedback-form-hint]");
  if (formCta) {
    if (hasFeedbackForm) {
      formCta.href = cfg.feedbackFormUrl.trim();
      formCta.setAttribute("target", "_blank");
      formCta.setAttribute("rel", "noopener noreferrer");
      formCta.textContent = "Mở phiếu góp ý người dùng";
      formCta.removeAttribute("aria-disabled");
      if (formHint) formHint.hidden = true;
    } else {
      formCta.href = cfg.feedbackIssuesUrl;
      formCta.setAttribute("target", "_blank");
      formCta.setAttribute("rel", "noopener noreferrer");
      formCta.textContent = "Gửi phản hồi qua GitHub Issues";
      if (formHint) formHint.hidden = false;
    }
  }

  document.querySelectorAll("[data-link-github-issues]").forEach((a) => {
    a.href = cfg.feedbackIssuesUrl;
  });
  document.querySelectorAll("[data-link-github-org]").forEach((a) => {
    a.href = cfg.githubOrgUrl;
  });
  document.querySelectorAll("[data-link-github-mobile]").forEach((a) => {
    a.href = cfg.githubMobileRepoUrl;
  });
  document.querySelectorAll("[data-link-figma]").forEach((a) => {
    a.href = cfg.figmaPrototypeUrl;
  });
  document.querySelectorAll("[data-link-behance]").forEach((a) => {
    a.href = cfg.behanceUrl;
  });
})();
