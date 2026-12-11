let detailImageContainer;
document.addEventListener("DOMContentLoaded", (event) => {
  detailImageContainer = document.querySelector(".detail-image-container");

  detailImageContainer.addEventListener("mousemove", (event) => {
    const itsNavButton = event.target.classList.contains(
      "detail-image-nav-button",
    );
    if (itsNavButton) {
      return;
    }
    const containerHeight = detailImageContainer.offsetHeight;
    const mouseY = event.offsetY;

    const yPercent = (mouseY / containerHeight) * 100;

    detailImageContainer.style.setProperty("--yPercent", `${yPercent}%`);
  });
});
