const youBtn = document.querySelector(".entry-you-btn");
const youSection = document.querySelector(".entry-you");

if (youBtn && youSection) {
  youBtn.addEventListener("click", () => {
    youSection.classList.add("show");
  });
}
