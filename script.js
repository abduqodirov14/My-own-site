const TOKEN = "8319166305:AAGQfknKGoOT7PQLZpuGfa4azqVmd0ogLSM";   // 👉 bu yerga bot tokeningizni yozasiz
const CHAT_ID = "7972843834";   // 👉 bu yerga chat_id yozasiz
const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const text = `📩 Yangi xabar!\n👤 Ism: ${name}\n📧 Email: ${email}\n💬 Xabar: ${message}`;

  fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: text,
    }),
  })
    .then((res) => {
      if (res.ok) {
        alert("Xabaringiz Telegramga yuborildi ✅");
        form.reset();
      } else {
        alert("Xato yuz berdi ❌");
      }
    })
    .catch((err) => alert("Internet xatosi: " + err));
});
// Typing Animation
const roles = [
  "Full Stack Developer",
  "Frontend Specialist",
  "UI/UX Enthusiast",
  "Open Source Contributor"
];
let i = 0, j = 0, isDeleting = false;

function typeEffect() {
  const typingEl = document.querySelector(".typing");
  const current = roles[i];
  typingEl.textContent = current.substring(0, j);

  if (!isDeleting && j < current.length) {
    j++;
    setTimeout(typeEffect, 150);
  } else if (isDeleting && j > 0) {
    j--;
    setTimeout(typeEffect, 80);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
    } else {
      isDeleting = false;
      i = (i + 1) % roles.length;
      setTimeout(typeEffect, 200);
    }
  }
}
typeEffect();

// Footer Year
document.getElementById("year").textContent = new Date().getFullYear();

// Dark/Light Mode
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggleBtn.innerHTML = document.body.classList.contains("light")
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
});

// Project Modal
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".box-item").forEach(item => {
  item.addEventListener("click", () => {
    modal.style.display = "flex";
    modalTitle.textContent = item.dataset.title;
    modalDesc.textContent = item.dataset.desc;
  });
});

closeBtn.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});
