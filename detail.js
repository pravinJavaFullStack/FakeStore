let cart = JSON.parse(localStorage.getItem("cart")) || [];

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

fetch(`https://fakestoreapi.com/products/${productId}`)
  .then(res => res.json())
  .then(product => {
    displayProduct(product);
  });

function displayProduct(product) {
  const container = document.getElementById("productDetail");

  container.innerHTML = `
    <img src="${product.image}" width="200">
    <h2>${product.title}</h2>
    <p>${product.description}</p>
    <h3>$${product.price}</h3>
    <button id="addBtn">Add to Cart</button>
  `;

  document.getElementById("addBtn").addEventListener("click", () => {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart");
  });
}