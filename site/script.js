// Année dynamique dans le footer
document.getElementById("year").textContent = new Date().getFullYear();

// Formulaire d'inscription (validation simple)
const form = document.getElementById("signupForm");
const email = document.getElementById("email");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = email.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (!valid) {
    msg.textContent = "Merci d'entrer une adresse e-mail valide.";
    msg.className = "form-msg error";
    email.setAttribute("aria-invalid", "true");
    return;
  }

  email.removeAttribute("aria-invalid");
  msg.textContent = "C'est noté ! Vous êtes sur la liste.";
  msg.className = "form-msg success";
  form.reset();
});

// Animation d'apparition au scroll
const reveals = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  reveals.forEach((el) => observer.observe(el));
}