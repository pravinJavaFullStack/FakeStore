let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    products = data;
    populateCategories();
    displayProducts(products);
  });

function populateCategories() {
  const categories = [...new Set(products.map(p => p.category))];
  const select = document.getElementById("category");

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });
}

function displayProducts(items) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" width="150" height="150">
      <h4>${product.title.substring(0, 25)}...</h4>
      <p><strong>$${product.price}</strong></p>
      <button>Add to Cart</button>
    `;

    card.addEventListener("click", () => {
      window.location.href = `detail.html?id=${product.id}`;
    });

    card.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(product.id);
    });

    grid.appendChild(card);
  });
}

// Category Filter
document.getElementById("category").addEventListener("change", function () {
  if (this.value === "all") {
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.category === this.value);
    displayProducts(filtered);
  }
});

// Add To Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product Added to Cart");
}

function filterProducts() {
    let cat = document.getElementById('category').value;
    let searchText = document.getElementById('search').value.toLowerCase();
    
    let filtered = products.filter(p => {
        let matchCat = cat === 'all' || p.category === cat;
        let matchSearch = p.title.toLowerCase().includes(searchText) || 
                          p.description.toLowerCase().includes(searchText);
        return matchCat && matchSearch;
    });
    
    displayProducts(filtered);
}
