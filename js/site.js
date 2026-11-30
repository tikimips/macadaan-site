// Smooth scroll for in-page links (copied from the Webflow site's custom code)
document.addEventListener("DOMContentLoaded", function () {
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
    });
  }
});
