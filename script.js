const video = document.getElementById("myVideo");
const button = document.getElementById("playButton");

button.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    button.textContent = "⏸️ Пауза видео";
  } else {
    video.pause();
    button.textContent = "▶️ Запустить видео";
  }
});

const video2 = document.getElementById("myVideo2");
const button2 = document.getElementById("playButton2");

button2.addEventListener("click", () => {
  if (video2.paused) {
    video2.play();
    button2.textContent = "⏸️ Пауза видео";
  } else {
    video2.pause();
    button2.textContent = "▶️ Запустить видео";
  }
});