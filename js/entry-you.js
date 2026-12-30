const youBtn = document.querySelector(".entry-you-btn");
const youSection = document.querySelector(".entry-you");
const youForm = document.querySelector(".entry-you-form");
const youInput = document.querySelector(".entry-you-input");
const youInvalid = document.querySelector(".entry-you-invalid");
const youThread = document.querySelector(".entry-you-header");

function addText(message, sender) {
  const bubble = document.createElement("p");
  bubble.classList.add("entry-you-text");

  if (sender === "visitor") {
    bubble.classList.add("from-visitor");
  }

  bubble.textContent = message;
  youThread.append(bubble);
  youThread.scrollTop = youThread.scrollHeight;
}

if (youBtn && youSection) {
  youBtn.addEventListener("click", () => {
    youSection.classList.toggle("show");
  });
}

function back() {
  if (youSection && youSection.classList.contains("show")) {
    youSection.classList.remove("show");
    return; // Exit the function if the section was open
  }

  const prev = localStorage.getItem("cameFromTape");
  if (prev) {
    window.location.href = `${prev}`;
  } else {
    // fallback if somehow no data
    window.location.href = "../tapes.html";
  }
}

if (youForm) {
  youForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = youInput.value;

    if (message === "") {
      return;
    }

    addText(message, "visitor");

    if (!youForm.checkValidity()) {
      setTimeout(() => {
        addText("did you write that drunk", "nova");
      }, 300);
      setTimeout(() => {
        addText("wanan try again?", "nova");
      }, 1500);
    }

    youInput.value = "";
  });
}
