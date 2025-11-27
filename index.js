const textTitle = document.getElementById("text");
const leftBtn = document.getElementById("left");
const rightBtn = document.getElementById("right");

function trackBtnMotion() {
  // generate random x & y positions
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;

  // move the button
  leftBtn.style.left = x + "px";
  leftBtn.style.top = y + "px";
}

function changeText() {
  textTitle.textContent = "አውቄው ነበር አንተ ጀላ ራስ🤣🤣";
  rightBtn.disabled = true;
  leftBtn.disabled = true;
}

leftBtn.addEventListener("click", trackBtnMotion);
rightBtn.addEventListener("click", changeText);
