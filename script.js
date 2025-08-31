const playbtn = document.querySelector(".playbtn");
const pausebtn = document.querySelector(".pausebtn");
const videoDiv = document.querySelector(".video-div");

playbtn.addEventListener("click", () => {
  pausebtn.style.display = "block";
  playbtn.style.display = "none";
  videoDiv.classList.add("active");
});
pausebtn.addEventListener("click", () => {
  playbtn.style.display = "block";
  pausebtn.style.display = "none";
  videoDiv.classList.remove("active");
});

const frequentlyAskedButton = document.querySelectorAll(
  ".frequently-asked-button"
);
frequentlyAskedButton.forEach((btn) => {
  btn.addEventListener("click", () => {
    frequentlyAskedButton.forEach((btn) => {
      btn.classList.remove("active");
    });
    btn.classList.add("active");
  });
});

const accordionHeads = document.querySelectorAll(".accordion-head");
accordionHeads.forEach((head) => {
  head.addEventListener("click", (event) => {
    event.preventDefault();
    head.classList.toggle("active");
  });
});
