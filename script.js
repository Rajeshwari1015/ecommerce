let products = [
  { name: "Shirt", price: 500 },
  { name: "Shoes", price: 1000 },
  { name: "Watch", price: 1500 }
];

let cart = [];
let total = 0;

function loadProducts() {
  let productDiv = document.getElementById("products");

  products.forEach((p, index) => {
    let div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;

    productDiv.appendChild(div);
  });
}

function addToCart(index) {
  cart.push(products[index]);
  total += products[index].price;

  let cartList = document.getElementById("cart");
  let li = document.createElement("li");

  li.innerHTML = `
    ${products[index].name} - ₹${products[index].price}
    <button onclick="removeItem(this, ${index})">❌</button>
  `;

  cartList.appendChild(li);

  document.getElementById("total").innerText = "Total: ₹" + total;
}

function removeItem(btn, index) {
  total -= products[index].price;

  btn.parentElement.remove();

  document.getElementById("total").innerText = "Total: ₹" + total;
}

loadProducts();