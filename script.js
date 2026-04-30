// buttons
const btn1 = document.getElementById("play-first");
const btn2 = document.getElementById("play-second");

// media
const video1 = document.getElementById("video-one");
const audio1 = document.getElementById("audio-one");
const video2 = document.getElementById("video-two");
const audio2 = document.getElementById("audio-two");

// play first set
btn1.addEventListener("click", function () {
  console.log("Playing first set");

  video1.play();
  audio1.play();

  // optional: stop second set
  video2.pause();
  audio2.pause();
});

// play second set
btn2.addEventListener("click", function () {
  console.log("Playing second set");

  video2.play();
  audio2.play();

  // optional: stop first set
  video1.pause();
  audio1.pause();
});