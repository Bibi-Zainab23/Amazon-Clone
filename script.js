let qbIndex = 0;
const track = document.querySelector(".qb-slider-track");
const items = document.querySelectorAll(".qb-item");

// Show 5 items at once (20%)
const itemsPerView = 5;
const totalItems = items.length;
const maxIndex = Math.ceil(totalItems / itemsPerView) - 1;

document.querySelector(".qb-right").onclick = () => {
  qbIndex++;
  if (qbIndex > maxIndex) qbIndex = maxIndex;
  track.style.transform = `translateX(-${qbIndex * 100}%)`;
};

document.querySelector(".qb-left").onclick = () => {
  qbIndex--;
  if (qbIndex < 0) qbIndex = 0;
  track.style.transform = `translateX(-${qbIndex * 100}%)`;
};

