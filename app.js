let openShopping = document.querySelector(".shopping");
let closeShopping = document.querySelector(".closeShopping");
let list = document.querySelector(".list");
let listCard = document.querySelector(".listCard");
let body = document.querySelector("body");
let total = document.querySelector(".total");
let quantity = document.querySelector(".quantity");

openShopping.addEventListener("click", () => {
  body.classList.add("active");
});
closeShopping.addEventListener("click", () => {
  body.classList.remove("active");
});

let products = [
  {
    id: 1,
    name: "Mushroom sauce",
    image: "1.png",
    price: 10000,
  },
  {
    id: 2,
    name: "Soto",
    image: "2.png",
    price: 12000,
  },
  {
    id: 3,
    name: "Moza/keju",
    image: "3.png",
    price: 22000,
  },
  {
    id: 4,
    name: "Seblak",
    image: "4.png",
    price: 12300,
  },
  {
    id: 5,
    name: "Matah",
    image: "5.png",
    price: 20000,
  },
  {
    id: 6,
    name: "Goreng Ori",
    image: "6.png",
    price: 12000,
  },
  {
    id: 7,
    name: "Carbonara",
    image: "7.png",
    price: 22000,
  },
  {
    id: 8,
    name: "Laksa",
    image: "8.png",
    price: 23000,
  },
  {
    id: 9,
    name: "Ramen",
    image: "9.png",
    price: 32000,
  },
  {
    id: 10,
    name: "Salted egg",
    image: "10.png",
    price: 20000,
  },
];
let listCards = [];
function initApp() {
  products.forEach((value, key) => {
    let newDiv = document.createElement("div");
    newDiv.classList.add("item");
    newDiv.innerHTML = `
            <img src="gambar/${value.image}">
            <div class="title">${value.name}</div>
            <div class="price">${value.price.toLocaleString()}</div>
            <button onclick="addToCard(${key})">Add To Cart</button>`;
    list.appendChild(newDiv);
  });
}
initApp();
function addToCard(key) {
  if (listCards[key] == null) {
    // copy product form list to list card
    listCards[key] = JSON.parse(JSON.stringify(products[key]));
    listCards[key].quantity = 1;
  }
  reloadCard();
}
function reloadCard() {
  listCard.innerHTML = "";
  let count = 0;
  let totalPrice = 0;
  listCards.forEach((value, key) => {
    totalPrice = totalPrice + value.price;
    count = count + value.quantity;
    if (value != null) {
      let newDiv = document.createElement("li");
      newDiv.innerHTML = `
                <div><img src="gambar/${value.image}"/></div>
                <div>${value.name}</div>
                <div>${value.price.toLocaleString()}</div>
                <div>
                    <button onclick="changeQuantity(${key}, ${value.quantity - 1})">-</button>
                    <div class="count">${value.quantity}</div>
                    <button onclick="changeQuantity(${key}, ${value.quantity + 1})">+</button>
                </div>`;
      listCard.appendChild(newDiv);
    }
  });
  total.innerText = totalPrice.toLocaleString();
  quantity.innerText = count;
}
function prepareCheckoutData() {
  const filtered = listCards.filter(Boolean); // buang undefined/null
  document.getElementById("cartData").value = JSON.stringify(filtered);
  document.getElementById("totalHarga").value = total.innerText.replace(/\./g, "").replace(",", ".");
  return true;
}
function changeQuantity(key, quantity) {
  if (quantity == 0) {
    delete listCards[key];
  } else {
    listCards[key].quantity = quantity;
    listCards[key].price = quantity * products[key].price;
  }
  reloadCard();
}
