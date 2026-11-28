document.addEventListener("DOMContentLoaded", () => {
  const video1 = document.getElementById("video1");
  const video2 = document.getElementById("video2");
  if (!video1 || !video2) return;

  let current = video1;
  let next = video2;

  video1.play().catch(() => {});

  function swapVideos() {
    next.currentTime = 0;
    next.play().catch(() => {});

    next.classList.add("active");
    current.classList.remove("active");

    const oldCurrent = current;
    current = next;
    next = oldCurrent;
  }

  function monitorVideo(video) {
    video.addEventListener("timeupdate", () => {
      const remaining = video.duration - video.currentTime;

      if (
        remaining <= 2 &&
        video === current &&
        !next.classList.contains("active")
      ) {
        swapVideos();
      }
    });

    video.addEventListener("ended", () => {
      video.pause();
    });
  }

  monitorVideo(video1);
  monitorVideo(video2);
});
