const ideas = {
  historias: [
    "Un viajero del tiempo que se enamora en el pasado",
    "Una ciudad donde los sueños se hacen realidad... literalmente",
    "Un robot que escribe poesía para humanos"
  ],
  negocios: [
    "App para compartir herramientas entre vecinos",
    "Consultoría de ideas creativas por suscripción",
    "Tienda online de productos hechos por IA"
  ],
  hobbies: [
    "Crear esculturas con objetos reciclados",
    "Escribir microcuentos en redes sociales",
    "Fotografía de sombras urbanas"
  ]
};

let favorites = [];

function generateIdea() {
  const category = document.getElementById("category").value;
  const ideaList = ideas[category];
  const randomIdea = ideaList[Math.floor(Math.random() * ideaList.length)];
  document.getElementById("ideaDisplay").textContent = randomIdea;
}

function saveFavorite() {
  const idea = document.getElementById("ideaDisplay").textContent;
  if (idea && !favorites.includes(idea)) {
    favorites.push(idea);
    updateFavorites();
  }
}

function updateFavorites() {
  const list = document.getElementById("favoritesList");
  list.innerHTML = "";
  favorites.forEach((idea) => {
    const li = document.createElement("li");
    li.textContent = idea;
    list.appendChild(li);
  });
}
