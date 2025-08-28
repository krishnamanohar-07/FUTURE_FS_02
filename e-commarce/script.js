const products = [
  // Clothes
  {
    id: 1,
    name: "T-Shirt",
    price: 499,
    category: "clothes",
    image: "https://images.unsplash.com/photo-1585386959984-a4155228f0e4?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Jeans",
    price: 899,
    category: "clothes",
    image: "https://images.unsplash.com/photo-1583001801954-1c1b9c3d6b6d?auto=format&fit=crop&w=400&q=80"
  },

  // Electronics
  {
    id: 3,
    name: "Smartphone",
    price: 14999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    name: "Headphones",
    price: 1999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1585386959984-5f6f6f6f6f6f?auto=format&fit=crop&w=400&q=80"
  },

  // Home Decor
  {
    id: 5,
    name: "Wall Clock",
    price: 799,
    category: "home",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    name: "Table Lamp",
    price: 1299,
    category: "home",
    image: "https://images.unsplash.com/photo-1582719478171-2f6c7f1f1f1f?auto=format&fit=crop&w=400&q=80"
  },

  // Books
  {
    id: 7,
    name: "JavaScript Mastery",
    price: 599,
    category: "books",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80"
  },

  // Accessories
  {
    id: 8,
    name: "Leather Wallet",
    price: 699,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1600180758890-3c3c3c3c3c3c?auto=format&fit=crop&w=400&q=80"
  }
];

const sections = {
  clothes: document.getElementById("clothesSection"),
  electronics: document.getElementById("electronicsSection"),
  home: document.getElementById("homeSection"),
  books: document.getElementById("booksSection"),
  accessories: document.getElementById("accessoriesSection")
};

function renderProducts(filter = "") {
  Object.values(sections).forEach(section => section.innerHTML = "");

  products
    .filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="alert('Added to cart')">Add to Cart</button>
      `;
      sections[product.category].appendChild(card);
    });
}

document.getElementById("searchInput").addEventListener("input", () => {
  renderProducts(searchInput.value);
});

renderProducts(); // Initial render