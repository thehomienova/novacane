const youBtn = document.querySelector(".entry-you-btn");
const youSection = document.querySelector(".entry-you");
const youForm = document.querySelector(".entry-you-form");
const youInput = document.querySelector(".entry-you-input");
const youInvalid = document.querySelector(".entry-you-invalid");
const youThread = document.querySelector(".entry-you-header");
const youSubmit = document.querySelector(".entry-you-submit");

// The Worker that passes emails to Buttondown (its code is in novacane-signup).
const SIGNUP_URL =
  "https://novacane-signup.thehomienova.workers.dev/subscribe";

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

// Two texts from nova, sent like someone typing.
function novaTexts(first, second) {
  setTimeout(() => addText(first, "nova"), 300);
  setTimeout(() => addText(second, "nova"), 1500);
}

function askForRetry() {
  novaTexts("did you write that drunk", "wanna try again?");
}

// Returns "sent", "invalid" or "failed".
async function sendSignup(email) {
  try {
    const response = await fetch(SIGNUP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const result = await response.json();

    if (response.ok && result.ok) return "sent";
    if (result.error === "invalid_email") return "invalid";
    return "failed";
  } catch {
    // no internet, or the Worker didn't answer properly
    return "failed";
  }
}

function addResendButton(email) {
  const resend = document.createElement("button");
  resend.type = "button";
  resend.classList.add("entry-you-text", "entry-you-resend");
  resend.textContent = "send it again";
  resend.addEventListener("click", () => {
    // Now they've really said it, so it becomes their text.
    resend.remove();
    addText("send it again", "visitor");
    signUp(email);
  });
  youThread.append(resend);
  youThread.scrollTop = youThread.scrollHeight;
}

async function signUp(email) {
  youSubmit.disabled = true; // so a double tap can't send twice
  const result = await sendSignup(email);
  youSubmit.disabled = false;

  if (result === "sent") {
    novaTexts(
      "bet, almost in",
      "check ur email and tap the link so i know its u",
    );
  } else if (result === "invalid") {
    askForRetry();
  } else {
    novaTexts("damn that didnt send", "not you tho, i blame the signal");
    setTimeout(() => addResendButton(email), 2300);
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

    // Check before clearing the box, because clearing it makes it invalid.
    if (youForm.checkValidity()) {
      signUp(message);
    } else {
      askForRetry();
    }

    youInput.value = "";
  });
}

// Buttondown sends people back to 08-taylor.html?confirmed after they tap the
// link in their email.
const pageUrl = new URL(window.location.href);

if (youSection && pageUrl.searchParams.has("confirmed")) {
  youThread.replaceChildren(); // they don't need the "drop ur email" texts
  youSection.classList.add("show");

  // Wait for the loading screen to go, so they see the texts arrive.
  window.addEventListener("load", () => {
    novaTexts("bet you're in!", "i'll email you when i drop something");
  });

  // Tidy the address so a refresh or a shared link doesn't show this again.
  pageUrl.searchParams.delete("confirmed");
  history.replaceState(null, "", pageUrl);
}
