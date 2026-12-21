document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("video").forEach(function (video) {
    video.setAttribute("controlsList", "nodownload noremoteplayback");
    video.setAttribute("disablePictureInPicture", "");
    video.setAttribute("playsinline", "");

    video.addEventListener("contextmenu", function (event) {
      event.preventDefault();
    });

    video.addEventListener("dragstart", function (event) {
      event.preventDefault();
    });
  });

  document.addEventListener("contextmenu", function (event) {
    if (event.target.closest("video")) {
      event.preventDefault();
    }
  });
});
