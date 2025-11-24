document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("btnMostrarMais");
  if (btn) {
    const revealPerClick = 4;
    btn.addEventListener("click", function () {
      const hidden = Array.from(document.querySelectorAll(".js-hidden"));
      if (!hidden.length) {
        btn.disabled = true;
        btn.setAttribute("aria-disabled", "true");
        btn.innerText = "NENHUM A MAIS";
        return;
      }
      const toShow = hidden.slice(0, revealPerClick);
      toShow.forEach((el) => {
        el.classList.remove("js-hidden");

        el.style.opacity = 0;
        el.style.transform = "translateY(6px)";
        el.style.transition = "opacity .28s ease, transform .28s ease";
        requestAnimationFrame(() => {
          el.style.opacity = "";
          el.style.transform = "";
        });
      });
      if (!document.querySelector(".js-hidden")) {
        btn.disabled = true;
        btn.setAttribute("aria-disabled", "true");
        btn.innerText = "0 MOSTRADOS";
      }
    });
  }

  document.querySelectorAll(".product-card[tabindex]").forEach((card) => {
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const btn = card.querySelector("button, a");
        if (btn) btn.click();
      }
    });
  });
});
