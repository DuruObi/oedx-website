// Simple scroll animation
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  cards.forEach(card => {
    let top = card.getBoundingClientRect().top;

    if(top < window.innerHeight - 50){
      card.style.transform = "translateY(0)";
      card.style.opacity = "1";
    }
  });
});
