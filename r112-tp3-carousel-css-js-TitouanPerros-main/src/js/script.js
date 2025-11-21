const carousel = document.querySelector(".carousel__container");
const prevButton = document.querySelector(".carousel__button--prev");
const nextButton = document.querySelector(".carousel__button--next");
const firstItem = document.querySelector(".carousel__item");

// Largeur de défilement d’un item (déterminée dynamiquement)
let scrollAmount = 260; // valeur par défaut au cas où
if (firstItem) {
  scrollAmount = firstItem.clientWidth;
}

if (carousel && prevButton && nextButton) {
  // Scroll au clic sur le bouton précédent
  prevButton.addEventListener("click", () => {
    carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  // Scroll au clic sur le bouton suivant
  nextButton.addEventListener("click", () => {
    carousel.scrollBy({ left: +scrollAmount, behavior: "smooth" });
  });
}
