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
const filterAll = document.querySelector("#filter-kittens");const filterKittens = document.querySelector("#filter-all");const filterAvailable = document.querySelector("#filter-available");


function updateAdoptedCount() {
  const adoptedCats = cats.filter((cat) => cat.isAdopted == true);
  adoptedCount.textContent = adoptedCats.length > 1 ? `${adoptedCats.length} chats adoptés` : `${adoptedCats.length} chat adopté`;
}

function marksAsAdopted(card, button) {
  card.classList.add("adopted");
  button.textContent = "Adopté ✓";
  button.disabled = true;

}

function renderCards(catList) {
  cardsContainer.textContent = "";
  catList.forEach((cat) =>
  {
    cardsContainer.appendChild(createCard(cat));
  })  
}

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
  cardAge.textContent = cat.age > 1 ? `${cat.age} ans` :
    `${cat.age} an`
  cardBody.appendChild(cardAge);

  const cardButton = document.createElement("button");
  cardButton.classList.add("card-button");
  cardButton.textContent = "Adopter";
  cardBody.appendChild(cardButton);

  cardButton.addEventListener("click", () => {
    cat.isAdopted = true;
    marksAsAdopted(card, cardButton);
    updateAdoptedCount();

  })
  if (cat.isAdopted == true) {
    marksAsAdopted(card, cardButton);
  }

  return card;
}
//  filterAll.addEventListener("click", () => {
//   renderCards(cats);
//  });

//  filterKittens.addEventListener("click", () => {
//   renderCards(cats.filter );
//  });

//   filterAll.addEventListener("click", () => {
//   renderCards(cats.filter((cat) => cat.age < 2));

// cats.forEach((cat) => {
//   cardsContainer.appendChild(createCard(cat));
// });
renderCards(cats);
updateAdoptedCount();