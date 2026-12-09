const cats = [
  {
    name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300"
  },
  {
    name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301"
  },
  {
    name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302"
  },
  {
    name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303"
  },
  {
    name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304"
  },
  {
    name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305"
  },
];

// Écris ton code sous cette ligne

console.log(` ${cats.length} chats à adopter `);

const cardsContainer = document.querySelector(".cards");
const adoptedCount = document.querySelector("#adopted-count");

// console.log(cardsContainer);
// console.log(adoptedCount);

function createCard(cat) {
  const card = document.createElement("figure");
  card.classList.add("card");
  const cardImg = document.createElement("img");
  cardImg.classList.add("card-img");
  cardImg.src = cat.picture;
  cardImg.alt = cat.name;
  card.appendChild(cardImg);

  const cardBody = document.createElement("figcaption");
  cardBody.classList.add("card-body");
  card.appendChild(cardBody);

  const cardTitle = document.createElement("h2");
  cardTitle.textContent = cat.name;
  cardBody.appendChild(cardTitle);

  const cardAge = document.createElement("p");
  cardAge.textContent = `${cat.name} ans`;
  cardBody.appendChild(cardAge);
  
  
  return card;
};

cardsContainer.appendChild(createCard(cats[0]));