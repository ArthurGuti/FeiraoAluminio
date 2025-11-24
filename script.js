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

document.addEventListener("DOMContentLoaded", function () {
  const filtersOffcanvasEl = document.getElementById("filtersOffcanvas");
  if (!filtersOffcanvasEl) return;

  const offcanvasInstance =
    bootstrap.Offcanvas.getOrCreateInstance(filtersOffcanvasEl);

  filtersOffcanvasEl.addEventListener("shown.bs.offcanvas", function () {
    const input = filtersOffcanvasEl.querySelector("#filterSearch");
    if (input) input.focus();
  });
  const resetBtn = document.getElementById("resetFiltersBtn");
  const applyBtn = document.getElementById("applyFiltersBtn");

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      filtersOffcanvasEl.querySelectorAll("input").forEach((i) => {
        if (i.type === "checkbox" || i.type === "radio") i.checked = false;
        else i.value = "";
      });
      const any = filtersOffcanvasEl.querySelector("#brandAny");
      if (any) any.checked = true;
    });
  }

  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      const formData = {};
      formData.categories = Array.from(
        filtersOffcanvasEl.querySelectorAll('input[type="checkbox"]:checked')
      ).map((chk) => chk.nextElementSibling?.textContent?.trim());
      formData.priceMin =
        filtersOffcanvasEl.querySelector('input[placeholder="R$ min"]')
          ?.value || null;
      formData.priceMax =
        filtersOffcanvasEl.querySelector('input[placeholder="R$ max"]')
          ?.value || null;

      console.log("Aplicando filtros:", formData);

      offcanvasInstance.hide();
    });
  }
});

const continueShoppingBtn = document.getElementById("continueShoppingBtn");

if (continueShoppingBtn) {
  continueShoppingBtn.addEventListener("click", (e) => {
    cartOffcanvas.hide();
  });
}

(function () {
  const cartOffcanvasEl = document.getElementById("cartOffcanvas");
  if (!cartOffcanvasEl) return;

  const cartOffcanvas =
    bootstrap.Offcanvas.getOrCreateInstance(cartOffcanvasEl);

  const continueBtn =
    document.getElementById("continueShoppingBtn") ||
    cartOffcanvasEl.querySelector(".cart-empty a");

  if (!continueBtn) return;

  continueBtn.addEventListener("click", function (evt) {
    const href = continueBtn.getAttribute("href") || "";
    const isAnchor = href.startsWith("#") && href.length > 1;

    if (isAnchor) {
      evt.preventDefault();
    }

    cartOffcanvas.hide();

    if (isAnchor) {
      const onHidden = function () {
        cartOffcanvasEl.removeEventListener("hidden.bs.offcanvas", onHidden);

        const targetId = href.slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          location.hash = href;
        }
      };

      cartOffcanvasEl.addEventListener("hidden.bs.offcanvas", onHidden);
    }
  });
})();

document.addEventListener("DOMContentLoaded", function () {
  const loginOffcanvasEl = document.getElementById("loginOffcanvas");
  if (!loginOffcanvasEl) return;
  const loginOffcanvas =
    bootstrap.Offcanvas.getOrCreateInstance(loginOffcanvasEl);

  const loginButton = document.querySelector(
    'button[aria-label="Área do usuário"]'
  );
  if (loginButton) {
    loginButton.addEventListener("click", () => {
      loginOffcanvas.show();
    });
  }

  loginOffcanvasEl.addEventListener("shown.bs.offcanvas", () => {
    const email = loginOffcanvasEl.querySelector("#loginEmail");
    if (email) email.focus();
  });

  const showPassBtn = loginOffcanvasEl.querySelector("#showPassBtn");
  if (showPassBtn) {
    showPassBtn.addEventListener("click", () => {
      const pwd = loginOffcanvasEl.querySelector("#loginPassword");
      if (!pwd) return;
      if (pwd.type === "password") {
        pwd.type = "text";
        showPassBtn.innerHTML = '<i class="bi bi-eye-slash"></i>';
      } else {
        pwd.type = "password";
        showPassBtn.innerHTML = '<i class="bi bi-eye"></i>';
      }
      pwd.focus();
    });
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (evt) {
      evt.preventDefault();

      if (!loginForm.checkValidity()) {
        loginForm.classList.add("was-validated");
        return;
      }

      console.log("Login com email:", loginForm.email.value);

      loginOffcanvas.hide();

      loginOffcanvasEl.addEventListener(
        "hidden.bs.offcanvas",
        function onHidden() {
          loginOffcanvasEl.removeEventListener("hidden.bs.offcanvas", onHidden);
          // TODO: trocar botão de Login por avatar/nome
        }
      );
    });
  }

  const googleBtn = document.getElementById("googleLogin");
  const fbBtn = document.getElementById("facebookLogin");

  if (googleBtn) {
    googleBtn.addEventListener("click", () => {
      console.log("Iniciar OAuth Google");
    });
  }
  if (fbBtn) {
    fbBtn.addEventListener("click", () => {
      console.log("Iniciar OAuth Facebook");
    });
  }

  const openRegister = document.getElementById("openRegister");
  if (openRegister) {
    openRegister.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Abrir tela de cadastro (Em desenvolvimento).");
    });
  }
});

(function () {
  const searchForm = document.querySelector('form[role="search"]');
  const searchInput = document.getElementById("searchInput");
  const resultBox = document.getElementById("searchNoResults");

  if (!searchForm || !searchInput || !resultBox) return;

  function debounce(fn, wait = 250) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  function showNoResults() {
    resultBox.classList.remove("visually-hidden");
    resultBox.classList.add("search-noresults--visible");
  }

  function hideNoResults() {
    resultBox.classList.add("visually-hidden");
    resultBox.classList.remove("search-noresults--visible");
  }

  const onInput = debounce(() => {
    showNoResults();
  }, 180);

  searchInput.addEventListener("input", onInput);

  searchForm.addEventListener("submit", function (evt) {
    evt.preventDefault();
    showNoResults();
  });

  const closeBtn = resultBox.querySelector(".search-noresults__close");
  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      hideNoResults();
      searchInput.focus();
    });
  }

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideNoResults();
      searchInput.value = "";
    }
  });
})();

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const fallbackImage = "/mnt/data/91b19fb9-33a1-4d82-8434-1c969054da10.png";

    document.body.addEventListener("click", (e) => {
      const btn = e.target.closest(".buy-btn, .buy-btn *");
      if (!btn) return;

      e.preventDefault();

      const card =
        btn.closest(".product-card") || btn.closest("article, .card");
      if (!card) {
        Swal.fire({
          icon: "success",
          title: "Adicionado",
          text: "Produto adicionado ao carrinho.",
          timer: 1400,
          showConfirmButton: false,
        });
        return;
      }

      const titleEl = card.querySelector(".product-title, h3, .card-title");
      const priceEl = card.querySelector(".price, .product-price");
      const imgEl = card.querySelector("img");

      const title = titleEl ? titleEl.textContent.trim() : "Produto";
      const priceText = priceEl ? priceEl.textContent.trim() : null;

      let priceValue = 0;
      if (priceText) {
        const numeric = priceText.replace(/[^\d,.\-]/g, "").replace(",", ".");
        priceValue = parseFloat(numeric) || 0;
      }

      const imgSrc = imgEl && imgEl.src ? imgEl.src : fallbackImage;
      const productId =
        card.dataset.productId ||
        title.replace(/\s+/g, "-").toLowerCase().slice(0, 32);

      if (typeof window.addToCart === "function") {
        try {
          window.addToCart({
            id: productId,
            title,
            price: priceValue,
            qty: 1,
            img: imgSrc,
          });
        } catch (err) {
          console.warn("addToCart erro:", err);
        }
      }

      Swal.fire({
        title: "Adicionado ao carrinho",
        html: `
          <div style="display:flex;gap:.75rem;align-items:center;">
            <img src="${imgSrc}" alt="${title}" style="width:72px;height:72px;object-fit:contain;border-radius:8px;border:1px solid #eee;">
            <div style="text-align:left;">
              <strong style="display:block;margin-bottom:.25rem;">${escapeHtml(
                title
              )}</strong>
              ${
                priceText
                  ? `<div style="color:#6c757d">${escapeHtml(priceText)}</div>`
                  : ""
              }
            </div>
          </div>
        `,
        showCancelButton: true,
        confirmButtonText: "Ir para o carrinho",
        cancelButtonText: "Continuar comprando",
        showCloseButton: true,
        width: 420,
        didOpen: () => {},
      }).then((result) => {
        if (result.isConfirmed) {
          const cartEl = document.getElementById("cartOffcanvas");
          if (cartEl) {
            const ins = bootstrap.Offcanvas.getOrCreateInstance(cartEl);
            ins.show();
          } else {
            window.location.href = "/cart";
          }
        } else {
        }
      });
    });

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }
  });
})();

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    const navbar = header?.querySelector(".navbar");

    if (!navbar) return;

    const SCROLL_THRESHOLD = 8; // px

    function onScroll() {
      if (window.scrollY > SCROLL_THRESHOLD) {
        navbar.classList.add("navbar--scrolled");
      } else {
        navbar.classList.remove("navbar--scrolled");
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    window.addEventListener("resize", () => {
    });
  });
})();
