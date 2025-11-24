// LOAD HEADER
fetch("header.html")
  .then((res) => res.text())
  .then((html) => {
    document.getElementById("header").innerHTML = html;

    initMenu();
    initCartSystem();
    initSearch();
    
  })
  .catch((err) => console.error("Header load error:", err));

// SIDE MENU

function initMenu() {
  const menuBtn = document.getElementById("menuBtn");
  const sideMenu = document.getElementById("sideMenu");
  const overlay = document.getElementById("overlay");

  if (!menuBtn || !sideMenu || !overlay) return;

  menuBtn.addEventListener("click", () => {
    sideMenu.classList.add("open");
    overlay.classList.add("show");
  });

  overlay.addEventListener("click", () => {
    sideMenu.classList.remove("open");
    overlay.classList.remove("show");
  });
}

let cart = JSON.parse(localStorage.getItem("global_cart") || "{}");

// Save cart
function saveCart() {
  localStorage.setItem("global_cart", JSON.stringify(cart));
}

// Count
function cartCount() {
  return Object.values(cart).reduce((total, item) => total + item.qty, 0);
}

// Money format
function formatMoney(val) {
  return "$" + val.toFixed(2);
}

// -------------------------
function initCartSystem() {
  const cartToggle = document.getElementById("cartToggle"); //Cart icon
  const cartDrawer = document.getElementById("cartDrawer");
  const cartItems = document.getElementById("cartItems");
  const cartSubtotal = document.getElementById("cartSubtotal");
  const cartCountEl = document.getElementById("cartCount"); //Small number on cart icon
  const closeCartBtn = document.getElementById("closeCart");
  const clearCartBtn = document.getElementById("clearCart");
  const checkoutBtn = document.getElementById("checkoutBtn");

  if (!cartToggle || !cartDrawer) return;

  updateBadge();
  renderCartItems();

  cartToggle.addEventListener("click", () => openCart());
  closeCartBtn.addEventListener("click", () => closeCart());
  clearCartBtn.addEventListener("click", () => {
    if (confirm("Clear entire cart?")) {
      cart = {};
      saveCart();
      renderCartItems();
      updateBadge();
    }
  });

  checkoutBtn.addEventListener("click", () => {
    alert("Order Placed Successfully.");
  });

  // Global click listener for all pages
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("add-btn")) {
      const id = e.target.dataset.id;
      const price = parseFloat(e.target.dataset.price);
      const title = e.target.dataset.title;
      const img = e.target.dataset.img;

      addToCart(id, price, title, img);
    }
  });

  function addToCart(id, price, title, img) {
    if (!cart[id]) {
      cart[id] = { qty: 1, price, title, img };
    } else {
      cart[id].qty++;
    }

    saveCart();
    updateBadge();
    renderCartItems();
    openCart();
  }

  function updateBadge() { 
    cartCountEl.textContent = cartCount();
  } //Display number of item in cart on cart icon
  

  function openCart() {
    cartDrawer.classList.add("open");
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
  }

  function removeItem(id) {
    delete cart[id];
    saveCart();
    renderCartItems();
    updateBadge();
  }

  function changeQty(id, delta) {
    cart[id].qty += delta;
    if (cart[id].qty <= 0) delete cart[id];

    saveCart();
    renderCartItems();
    updateBadge();
  }

  function renderCartItems() {
    cartItems.innerHTML = "";
    let subtotal = 0;

    Object.keys(cart).forEach((id) => {
      const item = cart[id];

      subtotal += item.price * item.qty;

      cartItems.innerHTML += `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.title}" />
          <div class="ci-right">
            <strong>${item.title}</strong>
            <div>${formatMoney(item.price)} × ${item.qty}</div>

            <div class="qty-control">
              <button class="dec" data-id="${id}">-</button>
              <span>${item.qty}</span>
              <button class="inc" data-id="${id}">+</button>
              <button class="remove" data-id="${id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    });

    cartSubtotal.textContent = formatMoney(subtotal);

    document
      .querySelectorAll(".inc")
      .forEach((btn) =>
        btn.addEventListener("click", () => changeQty(btn.dataset.id, +1))
      );

    document
      .querySelectorAll(".dec")
      .forEach((btn) =>
        btn.addEventListener("click", () => changeQty(btn.dataset.id, -1))
      );

    document
      .querySelectorAll(".remove")
      .forEach((btn) =>
        btn.addEventListener("click", () => removeItem(btn.dataset.id))
      );
  }
}

// SEARCH
function initSearch() {
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");

  if (!searchInput || !searchBtn) return;

  function filterProducts(query) {
    query = query.toLowerCase();
    const cards = document.querySelectorAll(".card");

    cards.forEach((card) => {
      const title = card.querySelector("h4").textContent.toLowerCase();
      card.style.display = title.includes(query) ? "block" : "none";
    });
  }

  searchBtn.addEventListener("click", () => {
    filterProducts(searchInput.value.trim());
  });

  searchInput.addEventListener("keyup", () => {
    filterProducts(searchInput.value.trim());
  });
}
