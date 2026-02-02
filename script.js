const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

yesBtn.addEventListener("click", () => {
  response.innerHTML = "YAY! You’re officially my Valentine 💖🎉";
  document.body.style.background = "linear-gradient(135deg, #ff758f, #ff7eb3)";
});

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.clientWidth);
  const y = Math.random() * (window.innerHeight - noBtn.clientHeight);
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});