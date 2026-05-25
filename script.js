const products = [
  {
    id: "solitaire-ring",
    name: "Round Solitaire Diamond Ring 1.20 CT",
    category: "rings",
    price: 185000,
    compareAt: 225000,
    badge: "Certified",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=82",
    detail: "18K white gold, VS clarity, made for bridal buyers."
  },
  {
    id: "emerald-band",
    name: "Emerald Cut Diamond Band 2.10 CT",
    category: "rings",
    price: 246000,
    compareAt: 298000,
    badge: "New",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=82",
    detail: "Stackable band with clean emerald-cut brilliance."
  },
  {
    id: "tennis-necklace",
    name: "Classic Tennis Diamond Necklace 8.50 CT",
    category: "necklaces",
    price: 620000,
    compareAt: 725000,
    badge: "Sale",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=82",
    detail: "High-polish setting with secure clasp and premium finish."
  },
  {
    id: "diamond-pendant",
    name: "Pear Diamond Pendant With Chain 0.90 CT",
    category: "necklaces",
    price: 128000,
    compareAt: 154000,
    badge: "Gift",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=82",
    detail: "Everyday pendant designed for easy customization."
  },
  {
    id: "tennis-bracelet",
    name: "Round Diamond Tennis Bracelet 5.00 CT",
    category: "bracelets",
    price: 335000,
    compareAt: 410000,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=82",
    detail: "Flexible clasp and consistent stone matching."
  },
  {
    id: "bangle-bracelet",
    name: "Pave Diamond Bangle Bracelet 2.35 CT",
    category: "bracelets",
    price: 212000,
    compareAt: 262000,
    badge: "Limited",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=82",
    detail: "Modern bangle profile with pave diamond rows."
  },
  {
    id: "diamond-studs",
    name: "Solitaire Diamond Stud Earrings 1.00 CT",
    category: "earrings",
    price: 98000,
    compareAt: 125000,
    badge: "Best",
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=82",
    detail: "Classic screw-back studs for daily wear."
  },
  {
    id: "halo-earrings",
    name: "Halo Diamond Drop Earrings 1.75 CT",
    category: "earrings",
    price: 168000,
    compareAt: 205000,
    badge: "New",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=82",
    detail: "Statement sparkle for evening and bridal looks."
  }
];

const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const cart = [];
const productGrid = document.querySelector("#productGrid");
const cartCount = document.querySelector("#cartCount");
const cartDrawer = document.querySelector("#cartDrawer");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const checkoutMessage = document.querySelector("#checkoutMessage");
const checkoutButton = document.querySelector("#checkoutButton");
const regionSelect = document.querySelector("#regionSelect");
const searchInput = document.querySelector("#searchInput");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#navLinks");
const navActions = document.querySelector(".nav-actions");

function renderProducts(items = products) {
  productGrid.innerHTML = items
    .map(
      (product) => `
        <article class="product-card" id="${product.category}">
          <span class="badge">${product.badge}</span>
          <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.detail}</p>
            <div class="price-row">
              <strong>${formatter.format(product.price)}</strong>
              <del>${formatter.format(product.compareAt)}</del>
            </div>
            <button type="button" data-add="${product.id}">Add to cart</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCart() {
  cartCount.textContent = cart.length;

  if (!cart.length) {
    cartItems.innerHTML = "<p>Your cart is empty. Add a diamond piece to continue.</p>";
    cartTotal.textContent = formatter.format(0);
    checkoutMessage.textContent = "Choose products to start checkout.";
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-line">
          <div>
            <strong>${item.name}</strong>
            <span>${formatter.format(item.price)}</span>
          </div>
          <button type="button" data-remove="${item.id}">Remove</button>
        </div>
      `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = formatter.format(total);
  updateCheckoutMessage();
}

function updateCheckoutMessage() {
  if (!cart.length) {
    checkoutMessage.textContent = "Choose products to start checkout.";
    return;
  }

  checkoutMessage.textContent =
    regionSelect.value === "india"
      ? "UPI selected. Show QR/UPI ID after confirming stock and customer details."
      : "Razorpay selected. Add your Razorpay key and order API when backend is ready.";
}

function openCart() {
  document.body.classList.add("cart-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.body.classList.remove("cart-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const removeButton = event.target.closest("[data-remove]");

  if (addButton) {
    const product = products.find((item) => item.id === addButton.dataset.add);
    cart.push(product);
    renderCart();
    openCart();
  }

  if (removeButton) {
    const index = cart.findIndex((item) => item.id === removeButton.dataset.remove);
    if (index >= 0) {
      cart.splice(index, 1);
      renderCart();
    }
  }

  if (event.target.closest("[data-open-cart]")) {
    openCart();
  }

  if (event.target.closest("[data-close-cart]")) {
    closeCart();
  }
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    const filtered = filter === "all" ? products : products.filter((product) => product.category === filter);
    renderProducts(filtered);
  });
});

searchInput.addEventListener("input", () => {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = products.filter((product) =>
    [product.name, product.category, product.detail].join(" ").toLowerCase().includes(term)
  );
  renderProducts(filtered);
});

regionSelect.addEventListener("change", updateCheckoutMessage);

checkoutButton.addEventListener("click", () => {
  if (!cart.length) {
    checkoutMessage.textContent = "Add at least one product before continuing.";
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  checkoutMessage.textContent =
    regionSelect.value === "india"
      ? `UPI payment prepared for ${formatter.format(total)} to shuvin@upi.`
      : `Razorpay checkout placeholder ready for ${formatter.format(total)}.`;
});

document.querySelector("#razorpayDemo").addEventListener("click", () => {
  openCart();
  regionSelect.value = "global";
  updateCheckoutMessage();
});

document.querySelector(".inquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.querySelector("button").textContent = "Inquiry received";
});

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
  navActions.classList.toggle("open", !isOpen);
});

renderProducts();
renderCart();
