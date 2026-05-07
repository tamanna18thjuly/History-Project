function impactAlert() {
    alert("Deforestation is destroying habitats and increasing climate change!");
  }
  
  // SAFE SLIDESHOW (prevents error on other pages)
  let images = [
    "https://upload.wikimedia.org/wikipedia/commons/3/3b/Amazon_rainforest.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/6/6d/Jaguar_head_shot.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/1/1e/Scarlet_Macaw_-_Ara_macao.jpg"
  ];
  
  let i = 0;
  
  if (document.getElementById("slide")) {
    setInterval(() => {
      i = (i + 1) % images.length;
      document.getElementById("slide").src = images[i];
    }, 3000);
  }
function impactMessage() {
  alert("Human actions affect the Amazon Rainforest. Protecting nature protects our future.");
}