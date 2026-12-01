// Menu data
const menu = [
  { id: 1, name: "Espresso",   price: 250, emoji: "☕" },
  { id: 2, name: "Cappuccino", price: 350, emoji: "☕" },
  { id: 3, name: "Latte",      price: 400, emoji: "🥛" },
  { id: 4, name: "Cold Coffee", price: 450, emoji: "🧊" },
  { id: 5, name: "Brownie",    price: 200, emoji: "🍫" },
  { id: 6, name: "Croissant",  price: 300, emoji: "🥐" }
];

let cart = [];

const menuList = document.getElementById("menu-list");
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");
const messageEl = document.getElementById("message");

function renderMenu() {
  menuList.innerHTML = "";
  menu.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div class="emoji">${item.emoji}</div>
      <h3>${item.name}</h3>
      <p>Rs. ${item.price}</p>
      <button onclick="addToCart(${item.id})">Add</button>`;
    menuList.appendChild(div);
  });
}

function addToCart(id) {
  const item = menu.find(m => m.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...item, qty: 1 });
  messageEl.textContent = "";
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(c => {
    total += c.price * c.qty;
    const li = document.createElement("li");
    li.textContent = `${c.name} x${c.qty} - Rs. ${c.price * c.qty}`;
    cartItems.appendChild(li);
  });
  totalEl.textContent = total;
}

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) { messageEl.textContent = "Cart is empty!"; return; }
  messageEl.textContent = "Order placed! Total: Rs. " + totalEl.textContent;
  cart = [];
  renderCart();
});

document.getElementById("clear-btn").addEventListener("click", () => {
  cart = [];
  messageEl.textContent = "";
  renderCart();
});

renderMenu();
renderCart();
