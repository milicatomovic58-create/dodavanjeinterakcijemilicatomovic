const PRODUCT1_NAME = "Cool Jacket";
const PRODUCT1_PRICE = 4999;
let PRODUCT1_QTY = 0;

const PRODUCT2_NAME = "Cool Skirt";
const PRODUCT2_PRICE = 3000;
let PRODUCT2_QTY = 0;

const VAT_RATE = 0.2;
const CURRENCY = "USD";
const USD_PER_EUR = 1.16;

const VALID_COUPONS = ["SAVE10", "SAVE15", "FREESHIP"];

// ispis tipova u konzolu
console.log(typeof PRODUCT1_NAME);
console.log(typeof PRODUCT1_PRICE);
console.log(typeof PRODUCT1_QTY);
console.log(typeof VAT_RATE);
console.log(typeof CURRENCY);
console.log(typeof USD_PER_EUR);

let iznos = Number(localStorage.getItem("iznos")) || 0;
let brojArtikala = Number(localStorage.getItem("brojArtikala")) || 0;

function sacuvajKorpu() {
  localStorage.setItem("iznos", iznos);
  localStorage.setItem("brojArtikala", brojArtikala);
}

function osveziPrikazKorpe() {
  let cartText = document.getElementById("cartText");
  let cartTotal = document.getElementById("cartTotal");

  if (cartText) {
    cartText.textContent = "Cart: " + brojArtikala + " items";
  }

  if (cartTotal) {
    cartTotal.textContent = "RSD " + iznos;
  }
}

function normalizeCoupon(code) {
  let trimmedCode = code.trim();
  let upperCode = trimmedCode.toUpperCase();
  return upperCode;
}

function isValidCoupon(code) {
  return VALID_COUPONS.includes(code);
}

function validateAndNotify() {
  let promoInput = document.getElementById("promo-input");

  if (!promoInput) {
    alert("Promo input ne postoji na ovoj stranici.");
    return;
  }

  let userCode = promoInput.value;
  let normalizedCode = normalizeCoupon(userCode);

  if (!isValidCoupon(normalizedCode)) {
    alert("Kupon nije validan.");
  } else if (normalizedCode === "SAVE10") {
    alert("Vaš kupon donosi 10% popusta.");
  } else if (normalizedCode === "SAVE15") {
    alert("Vaš kupon donosi 15% popusta.");
  } else if (normalizedCode === "FREESHIP") {
    alert("Vaš kupon donosi besplatnu dostavu.");
  }
}

function login() {
  let emailInput = document.getElementById("email");
  let passwordInput = document.getElementById("password");

  if (!emailInput || !passwordInput) {
    return false;
  }

  let email = emailInput.value.trim();
  let password = passwordInput.value.trim();

  if (email === "admin" && password === "admin") {
    return true;
  } else {
    return false;
  }
}

function handleLogin() {
  let uspesanLogin = login();

  if (uspesanLogin) {
    alert("Uspešan login.");
  } else {
    alert("Pogrešan email ili password.");
  }
}

function dodajNaIznos(cena) {
  iznos = iznos + cena;
  brojArtikala = brojArtikala + 1;

  sacuvajKorpu();
  osveziPrikazKorpe();

  console.log("Dodat proizvod. Trenutni iznos:", iznos);
}

console.log("Test pozivi funkcije dodajNaIznos:");
let testIznos = 0;
testIznos = testIznos + 10;
console.log(testIznos);
testIznos = testIznos + 25.5;
console.log(testIznos);
testIznos = testIznos + 7;
console.log(testIznos);

function openCart() {
  alert("Ukupan iznos kupovine je: $" + iznos);
}

const allProducts = [
  { name: "Cool Jacket", price: 4999, qty: 12 },
  { name: "Cool Skirt", price: 3000, qty: 8 },
  { name: "Basic T-Shirt", price: 1800, qty: 25 },
  { name: "Black Dress", price: 4500, qty: 6 },
  { name: "Denim Jeans", price: 5200, qty: 15 }
];

function calculateTotalValue(list) {
  let totalValue = 0;

  for (let i = 0; i < list.length; i++) {
    totalValue = totalValue + list[i].price * list[i].qty;
  }

  console.log("Ukupna vrednost lagera: " + totalValue + " USD");
  return totalValue;
}

let lowStock = [];

for (let i = 0; i < allProducts.length; i++) {
  if (allProducts[i].qty < 10) {
    lowStock.push(allProducts[i]);
  }
}

console.log("Low stock proizvodi:", lowStock);

function findProductByName(list, searchName) {
  let normalizedSearch = searchName.trim().toLowerCase();

  for (let i = 0; i < list.length; i++) {
    let normalizedProductName = list[i].name.trim().toLowerCase();

    if (normalizedProductName === normalizedSearch) {
      return list[i];
    }
  }

  return null;
}

console.log(findProductByName(allProducts, "cool jacket"));
console.log(findProductByName(allProducts, "BLACK DRESS"));
console.log(findProductByName(allProducts, "neki proizvod"));

calculateTotalValue(allProducts);


osveziPrikazKorpe();