const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const previews = document.querySelectorAll(".research-project-cover, video[data-auto-preview]");
const visiblePreviews = new Set();
const pausedByViewer = new WeakSet();
const pausedByPage = new WeakSet();

function updatePlayback() {
  if (motionPreference.matches) {
    return;
  }

  previews.forEach((preview) => {
    if (document.hidden || !visiblePreviews.has(preview)) {
      if (!preview.paused) {
        pausedByPage.add(preview);
        preview.pause();
      }
      return;
    }

    if (preview.paused && !pausedByViewer.has(preview) && !preview.ended) {
      preview.play().catch(() => {
        // The poster and any manual controls remain available.
      });
    }
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.intersectionRatio >= 0.25) {
      visiblePreviews.add(entry.target);
    } else {
      visiblePreviews.delete(entry.target);
    }
  });
  updatePlayback();
}, { threshold: 0.25 });

previews.forEach((preview) => {
  preview.addEventListener("pause", () => {
    if (!pausedByPage.delete(preview)) {
      pausedByViewer.add(preview);
    }
  });
  preview.addEventListener("play", () => pausedByViewer.delete(preview));
  observer.observe(preview);
});
motionPreference.addEventListener("change", updatePlayback);
document.addEventListener("visibilitychange", updatePlayback);
