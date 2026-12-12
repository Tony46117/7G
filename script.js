/* WA-JOSE — interactions */
(() => {
  "use strict";

  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menuBtn");

  /* sticky header state */
  const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  };
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", (e) => {
    if (e.target.matches("a")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* reveal on scroll */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-in"));
  }

  /* gallery filter */
  const filters = document.querySelectorAll(".filter");
  const shots = [...document.querySelectorAll(".shot")];
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((f) => {
        f.classList.toggle("is-active", f === btn);
        f.setAttribute("aria-selected", String(f === btn));
      });
      const cat = btn.dataset.filter;
      shots.forEach((shot) => {
        shot.classList.toggle("is-hidden", cat !== "all" && shot.dataset.cat !== cat);
      });
    });
  });

  /* lightbox */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  let index = 0;

  const visibleShots = () => shots.filter((s) => !s.classList.contains("is-hidden"));

  const show = (i) => {
    const list = visibleShots();
    if (!list.length) return;
    index = (i + list.length) % list.length;
    const shot = list[index];
    const img = shot.querySelector("img");
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = shot.querySelector("figcaption span").textContent;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lb-close").focus();
  };

  const hide = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  shots.forEach((shot) => {
    shot.addEventListener("click", () => show(visibleShots().indexOf(shot)));
  });

  document.getElementById("lbClose").addEventListener("click", hide);
  document.getElementById("lbPrev").addEventListener("click", () => show(index - 1));
  document.getElementById("lbNext").addEventListener("click", () => show(index + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) hide();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") hide();
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  });

  /* year */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
