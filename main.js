const text = document.querySelector(".typing");

if (text) {
  const words = ["Web Developer", "UI/UX Designer", "Frontend Developer"];
  let index = 0;

  function typingEffect() {
    text.innerHTML = words[index];
    index = (index + 1) % words.length;
  }

  typingEffect();
  setInterval(typingEffect, 2000);
}
