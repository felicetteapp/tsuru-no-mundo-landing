let detailImageContainer;
document.addEventListener("DOMContentLoaded", (event) => {
  detailImageContainer = document.querySelector(".detail-image-container");

  const buttons = document.querySelectorAll(".detail-image-nav-button");

  buttons.forEach((b) =>
    b.addEventListener("mouseenter", (event) => {
      const containerHeight = detailImageContainer.offsetHeight;
      const buttonYPos = event.target.offsetTop + event.target.clientHeight / 2;
      const yPercent = (buttonYPos / containerHeight) * 100;
      detailImageContainer.style.setProperty("--yPercent", `${yPercent}%`);
    }),
  );

  detailImageContainer.addEventListener("mousemove", (event) => {
    const itsNavButton = event.target.classList.contains(
      "detail-image-nav-button",
    );
    const containerHeight = detailImageContainer.offsetHeight;
    const mouseY = event.offsetY;
    if (itsNavButton) {
      return;
    }

    const yPercent = (mouseY / containerHeight) * 100;

    detailImageContainer.style.setProperty("--yPercent", `${yPercent}%`);
  });
});
