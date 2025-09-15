// API base URLs
const API_BASE = 'https://openapi.programming-hero.com/api';

// DOM elements
const categoryList = document.getElementById('category-list');
const treeCards = document.getElementById('tree-cards');
const cartList = document.getElementById('cart-list');
const cartTotal = document.getElementById('cart-total');

let categories = [];
let plants = [];
let cart = [];

// Utility: Show loading spinner
function showLoading(container) {
  container.innerHTML = '<div class="loading-spinner">Loading...</div>';
}

// Utility: Format price
function formatPrice(price) {
  return price ? price.toFixed(2) : '0.00';
}

// Fetch categories and render
async function loadCategories() {
  showLoading(categoryList);
  try {
    const res = await fetch(`${API_BASE}/categories`);
    const data = await res.json();
    console.log('Categories API response:', data);
    if (Array.isArray(data.categories)) {
      categories = data.categories;
    } else {
      categories = [];
    }
    renderCategories();
    if (categories.length > 0) {
      loadPlantsByCategory(categories[0].id);
    }
  } catch (error) {
    console.error('Error loading categories:', error);
    categoryList.innerHTML = '<li>Error loading categories</li>';
  }
}

// Render categories list
function renderCategories() {
  categoryList.innerHTML = '';
  // Add "All Trees" category with id 0
  const allItem = document.createElement('li');
  allItem.textContent = 'All Trees';
  allItem.dataset.id = '0';
  allItem.classList.add('active');
  allItem.style.color = '#000000'; // Force black text color
  allItem.addEventListener('click', () => {
    setActiveCategory('0');
    loadPlants();
  });
  categoryList.appendChild(allItem);

  categories.forEach(cat => {
    const li = document.createElement('li');
    li.textContent = cat.category_name;
    li.dataset.id = cat.id;
    li.style.color = '#000000'; // Force black text color
    li.addEventListener('click', () => {
      setActiveCategory(cat.id);
      loadPlantsByCategory(cat.id);
    });
    categoryList.appendChild(li);
  });
}

// Set active category button highlight
function setActiveCategory(id) {
  const items = categoryList.querySelectorAll('li');
  items.forEach(item => {
    if (item.dataset.id === id.toString()) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

// Load all plants
async function loadPlants() {
  showLoading(treeCards);
  try {
    const res = await fetch(`${API_BASE}/plants`);
    const data = await res.json();
    console.log('All Plants API response:', data);
    if (Array.isArray(data.plants)) {
      plants = data.plants;
    } else {
      plants = [];
    }
    renderPlants(plants);
  } catch (error) {
    console.error('Error loading plants:', error);
    treeCards.innerHTML = '<p>Error loading plants</p>';
  }
}

// Load plants by category id
async function loadPlantsByCategory(id) {
  showLoading(treeCards);
  try {
    if (id === 0 || id === '0') {
      await loadPlants();
      return;
    }
    const res = await fetch(`${API_BASE}/category/${id}`);
    const data = await res.json();
    console.log(`Plants by Category ${id} API response:`, data);
    if (Array.isArray(data.plants)) {
      plants = data.plants;
    } else {
      plants = [];
    }
    renderPlants(plants);
  } catch (error) {
    console.error(`Error loading plants for category ${id}:`, error);
    treeCards.innerHTML = '<p>Error loading plants for category</p>';
  }
}

// Render plant cards
function renderPlants(plants) {
  treeCards.innerHTML = '';
  if (plants.length === 0) {
    treeCards.innerHTML = '<p>No plants found.</p>';
    return;
  }
  plants.forEach(plant => {
    const card = document.createElement('div');
    card.className = 'tree-card';

    const img = document.createElement('img');
    img.src = plant.image || 'assets/hero-leaf2.png';
    img.alt = plant.name;
    card.appendChild(img);

    const name = document.createElement('h4');
    name.textContent = plant.name;
    name.style.cursor = 'pointer';
    name.addEventListener('click', () => {
      openModal(plant.id);
    });
    card.appendChild(name);

    const desc = document.createElement('p');
    desc.textContent = plant.description ? plant.description.slice(0, 80) + '...' : 'No description available.';
    card.appendChild(desc);

    const category = document.createElement('div');
    category.className = 'category';
    category.textContent = plant.category || 'Unknown Category';
    card.appendChild(category);

    const price = document.createElement('div');
    price.className = 'price';
    price.textContent = '৳' + (plant.price || '0');
    card.appendChild(price);

    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.textContent = 'Add to Cart';
    btn.addEventListener('click', () => {
      addToCart(plant);
    });
    card.appendChild(btn);

    treeCards.appendChild(card);
  });
}

// Add plant to cart
function addToCart(plant) {
  const existing = cart.find(item => item.id === plant.id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...plant, quantity: 1});
  }
  renderCart();
}

// Remove plant from cart
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

// Render cart list and total
function renderCart() {
  cartList.innerHTML = '';
  if (cart.length === 0) {
    cartList.innerHTML = '<li>Your cart is empty.</li>';
    cartTotal.textContent = '0.00';
    return;
  }
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} x${item.quantity} - ৳${item.price * item.quantity}`;
    const btn = document.createElement('button');
    btn.textContent = '❌';
    btn.addEventListener('click', () => {
      removeFromCart(item.id);
    });
    li.appendChild(btn);
    cartList.appendChild(li);
    total += item.price * item.quantity;
  });
  cartTotal.textContent = '৳' + total.toFixed(2);
}

// Modal for plant details
function openModal(id) {
  // Fetch plant details and show modal
  fetch(`${API_BASE}/plant/${id}`)
    .then(res => res.json())
    .then(data => {
      const plant = data.data;
      if (!plant) return;
      showModal(plant);
    })
    .catch(() => alert('Error loading plant details'));
}

function showModal(plant) {
  // Create modal elements
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay';

  const modal = document.createElement('div');
  modal.className = 'modal';

  const closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close';
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', () => {
    document.body.removeChild(modalOverlay);
  });

  const title = document.createElement('h2');
  title.textContent = plant.name;

  const img = document.createElement('img');
  img.src = plant.image || 'assets/hero-leaf2.png';
  img.alt = plant.name;

  const desc = document.createElement('p');
  desc.textContent = plant.description || 'No description available.';

  modal.appendChild(closeBtn);
  modal.appendChild(title);
  modal.appendChild(img);
  modal.appendChild(desc);

  modalOverlay.appendChild(modal);
  document.body.appendChild(modalOverlay);
}

// Initialize
loadCategories();

// Form submission handler (optional)
const form = document.getElementById('plant-tree-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you for your donation!');
  form.reset();
});
