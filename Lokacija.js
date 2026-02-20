document.addEventListener("DOMContentLoaded", () => {
  
  const vsiGumbi = document.querySelectorAll('[class*="Pointer"]');

  vsiGumbi.forEach(gumb => {
    gumb.addEventListener("click", (e) => {
      e.stopPropagation();
      
      const ciljId = gumb.getAttribute("href");
      const sekcija = document.querySelector(ciljId);

      if (sekcija) {
        sekcija.classList.add("aktivno");
      }
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".aktivno").forEach(el => {
      el.classList.remove("aktivno");
    });
  });
});