document.addEventListener("DOMContentLoaded", function() {
    let slideIndex = 0;
    const slides = document.querySelectorAll(".carousel-slide img");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    // Vérifie si le carrousel existe sur la page actuelle
    if (slides.length > 0) {
        showSlides(slideIndex);

        // Changement automatique toutes les 4 secondes
        let autoSlide = setInterval(function() {
            changeSlide(1);
        }, 4000);

        // Fonction pour afficher une image spécifique
        function showSlides(n) {
            // Revenir au début ou à la fin si on dépasse les limites
            if (n >= slides.length) { slideIndex = 0; }
            if (n < 0) { slideIndex = slides.length - 1; }

            // Masquer toutes les images
            slides.forEach(slide => slide.style.display = "none");

            // Afficher l'image active
            slides[slideIndex].style.display = "block";
        }

        // Fonction pour avancer/reculer
        function changeSlide(n) {
            slideIndex += n;
            showSlides(slideIndex);
            
            // Réinitialiser le chronomètre automatique après un clic manuel
            clearInterval(autoSlide);
            autoSlide = setInterval(function() {
                changeSlide(1);
            }, 4000);
        }

        // Événements des boutons
        nextBtn.addEventListener("click", () => changeSlide(1));
        prevBtn.addEventListener("click", () => changeSlide(-1));
    }
});