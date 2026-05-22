const track = document.querySelector('.carrusel-track');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

const cards = document.querySelectorAll('.proyecto');

let index = 0;
const cardWidth = 320;
const maxIndex = cards.length - 1;

next.addEventListener('click', () => {
    if(index < maxIndex){
        index++;
        updateCarousel();
    }
});

prev.addEventListener('click', () => {
    if(index > 0){
        index--;
        updateCarousel();
    }
});

function updateCarousel(){
    track.style.transform = `translateX(-${index * cardWidth}px)`;
}