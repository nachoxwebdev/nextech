// ===== PRODUCT DATA =====
const products = [
    // Celulares
    { id: 1, name: "iPhone 16 Pro Max", category: "celulares", price: 2850000, oldPrice: 3200000, img: "📱", badge: "Nuevo", desc: "Apple A18, 256GB" },
    { id: 2, name: "Samsung Galaxy S25 Ultra", category: "celulares", price: 2480000, oldPrice: null, img: "📱", badge: "", desc: "Snapdragon 8 Gen4, 512GB" },
    { id: 3, name: "Google Pixel 9 Pro", category: "celulares", price: 1960000, oldPrice: 2150000, img: "📱", badge: "-10%", desc: "Tensor G4, 128GB" },
    { id: 4, name: "Xiaomi 15 Ultra", category: "celulares", price: 1820000, oldPrice: null, img: "📱", badge: "", desc: "Leica Optics, 512GB" },
    { id: 5, name: "Motorola Edge 50 Pro", category: "celulares", price: 950000, oldPrice: 1100000, img: "📱", badge: "Oferta", desc: "Snapdragon 8s Gen3, 256GB" },
    // Notebooks
    { id: 6, name: "MacBook Pro 16\" M4 Pro", category: "notebooks", price: 4980000, oldPrice: null, img: "💻", badge: "Nuevo", desc: "M4 Pro, 36GB RAM" },
    { id: 7, name: "Dell XPS 16 (2026)", category: "notebooks", price: 3850000, oldPrice: 4200000, img: "💻", badge: "", desc: "Intel Core Ultra 9, 32GB" },
    { id: 8, name: "Lenovo ThinkPad X1 Carbon", category: "notebooks", price: 2720000, oldPrice: null, img: "💻", badge: "", desc: "i7-155H, 16GB RAM" },
    { id: 9, name: "ASUS ROG Zephyrus G16", category: "notebooks", price: 3250000, oldPrice: 3600000, img: "💻", badge: "Gamer", desc: "RTX 5070, 32GB" },
    // Computadoras (PCs armadas)
    { id: 10, name: "PC Gamer RTX 5080", category: "computadoras", price: 2750000, oldPrice: 3100000, img: "🖥️", badge: "Armada", desc: "Ryzen 9 9950X, 32GB" },
    { id: 11, name: "Workstation Intel i9", category: "computadoras", price: 3480000, oldPrice: null, img: "🖥️", badge: "Pro", desc: "i9-14900K, RTX 5000 Ada" },
    { id: 12, name: "All-in-One Dell OptiPlex", category: "computadoras", price: 1650000, oldPrice: 1850000, img: "🖥️", badge: "", desc: "i7, 16GB, 512SSD" },
    // Auriculares
    { id: 13, name: "Sony WH-1000XM6", category: "auriculares", price: 580000, oldPrice: 650000, img: "🎧", badge: "Top", desc: "Cancelación de ruido" },
    { id: 14, name: "Bose QuietComfort Ultra", category: "auriculares", price: 620000, oldPrice: null, img: "🎧", badge: "", desc: "Audio espacial" },
    { id: 15, name: "AirPods Pro 3", category: "auriculares", price: 480000, oldPrice: 520000, img: "🎧", badge: "Nuevo", desc: "Chip H3" },
    { id: 16, name: "Samsung Galaxy Buds3 Pro", category: "auriculares", price: 350000, oldPrice: null, img: "🎧", badge: "", desc: "Sonido 360" },
    { id: 17, name: "JBL Tour Pro 3", category: "auriculares", price: 290000, oldPrice: 330000, img: "🎧", badge: "Oferta", desc: "Estuche con pantalla" },
    // Tablets
    { id: 18, name: "iPad Pro M4 12.9\"", category: "tablets", price: 2150000, oldPrice: null, img: "📋", badge: "Nuevo", desc: "M4, 256GB WiFi" },
    { id: 19, name: "Samsung Galaxy Tab S10 Ultra", category: "tablets", price: 1890000, oldPrice: 2100000, img: "📋", badge: "", desc: "Dynamic AMOLED 2X" },
    { id: 20, name: "Xiaomi Pad 7 Pro", category: "tablets", price: 890000, oldPrice: null, img: "📋", badge: "", desc: "Snapdragon 8 Gen3" },
    // Accesorios
    { id: 21, name: "Teclado Mecánico Logitech G915", category: "accesorios", price: 320000, oldPrice: 380000, img: "⌨️", badge: "Gamer", desc: "Wireless RGB" },
    { id: 22, name: "Mouse Logitech MX Master 4S", category: "accesorios", price: 180000, oldPrice: null, img: "🖱️", badge: "", desc: "Ergonómico, 8K DPI" },
    { id: 23, name: "Monitor Samsung Odyssey G9", category: "accesorios", price: 1750000, oldPrice: 2000000, img: "🖥️", badge: "Curvo", desc: "49\" QLED, 240Hz" },
    { id: 24, name: "Cargador Inalámbrico MagSafe", category: "accesorios", price: 120000, oldPrice: null, img: "🔌", badge: "", desc: "Carga rápida 20W" },
];

// ===== STATE =====
let cart = [];
let currentFilter = 'all';
let searchTerm = '';

// ===== DOM ELEMENTS =====
const productsGrid = document.getElementById('productsGrid');
const offersGrid = document.getElementById('offersGrid');
const categoriesGrid = document.getElementById('categoriesGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartCountEl = document.getElementById('cartCount');
const cartBadge = document.getElementById('cartBadge');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartDiscountEl = document.getElementById('cartDiscount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutOverlay = document.getElementById('checkoutModalOverlay');
const checkoutSummaryEl = document.getElementById('checkoutSummary');
const modalTotalEl = document.getElementById('modalTotal');
const searchInput = document.getElementById('searchInput');
const searchBar = document.getElementById('searchBar');
const productsEmpty = document.getElementById('productsEmpty');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// ===== INITIAL RENDER =====
function renderProducts(filter = 'all', search = '') {
    let filtered = products;
    if (filter !== 'all') {
        filtered = filtered.filter(p => p.category === filter);
    }
    if (search.trim() !== '') {
        const term = search.toLowerCase().trim();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(term) || p.desc.toLowerCase().includes(term));
    }
    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        productsEmpty.style.display = 'block';
    } else {
        productsEmpty.style.display = 'none';
        productsGrid.innerHTML = filtered.map(product => productCardHTML(product)).join('');
    }
    attachAddToCartEvents();
}

function renderOffers() {
    const offers = products.filter(p => p.oldPrice && p.oldPrice > p.price).slice(0, 6);
    offersGrid.innerHTML = offers.map(product => productCardHTML(product)).join('');
    attachAddToCartEvents();
}

function renderCategories() {
    const cats = ['celulares', 'notebooks', 'computadoras', 'auriculares', 'tablets', 'accesorios'];
    const icons = { celulares: 'fa-mobile-screen', notebooks: 'fa-laptop', computadoras: 'fa-desktop', auriculares: 'fa-headphones', tablets: 'fa-tablet', accesorios: 'fa-gamepad' };
    categoriesGrid.innerHTML = cats.map(cat => `
        <div class="category-card" data-category="${cat}">
            <i class="fas ${icons[cat]}"></i>
            <h4>${cat.charAt(0).toUpperCase() + cat.slice(1)}</h4>
        </div>
    `).join('');
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.dataset.category;
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelector(`.filter-btn[data-filter="${cat}"]`)?.classList.add('active');
            currentFilter = cat;
            renderProducts(cat, searchTerm);
        });
    });
}

function productCardHTML(product) {
    const hasDiscount = product.oldPrice && product.oldPrice > product.price;
    return `
        <div class="product-card" data-category="${product.category}">
            <div class="product-card__img">
                <span class="product-emoji">${product.img}</span>
                ${product.badge ? `<span class="product-card__badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-card__body">
                <div class="product-card__category">${product.category}</div>
                <h3 class="product-card__title">${product.name}</h3>
                <p style="color:#a0a0b5;font-size:0.8rem;margin-bottom:8px;">${product.desc}</p>
                <div class="product-card__price">
                    <span class="price-current">$${product.price.toLocaleString('es-AR')}</span>
                    ${hasDiscount ? `<span class="price-old">$${product.oldPrice.toLocaleString('es-AR')}</span>` : ''}
                </div>
                <div class="product-card__actions">
                    <button class="btn btn--primary btn--add" data-id="${product.id}">Agregar</button>
                </div>
            </div>
        </div>
    `;
}

function attachAddToCartEvents() {
    document.querySelectorAll('.btn--add').forEach(btn => {
        btn.removeEventListener('click', handleAddToCart);
        btn.addEventListener('click', handleAddToCart);
    });
}

function handleAddToCart(e) {
    const id = parseInt(e.target.dataset.id);
    addToCart(id);
    showToast('Producto agregado al carrito');
}

// ===== CART LOGIC =====
function addToCart(productId) {
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity++;
    } else {
        const product = products.find(p => p.id === productId);
        if (product) {
            cart.push({ ...product, quantity: 1 });
        }
    }
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function clearCart() {
    cart = [];
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    cartCountEl.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Tu carrito está vacío</p></div>`;
        cartFooter.style.display = 'none';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item__img">${item.img}</div>
                <div class="cart-item__info">
                    <div class="cart-item__title">${item.name}</div>
                    <div class="cart-item__price">$${item.price.toLocaleString('es-AR')}</div>
                </div>
                <div class="cart-item__actions">
                    <div class="cart-item__qty">
                        <button class="qty-btn" data-action="minus" data-id="${item.id}">−</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" data-action="plus" data-id="${item.id}">+</button>
                    </div>
                    <i class="fas fa-trash-alt cart-item__remove" data-id="${item.id}" style="cursor:pointer;"></i>
                </div>
            </div>
        `).join('');
        cartFooter.style.display = 'block';

        // Attach quantity and remove events
        document.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                const action = e.target.dataset.action;
                changeQuantity(id, action === 'plus' ? 1 : -1);
            });
        });
        document.querySelectorAll('.cart-item__remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                removeFromCart(id);
            });
        });
    }

    updateTotals();
}

function updateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = cart.reduce((sum, item) => {
        if (item.oldPrice && item.oldPrice > item.price) {
            return sum + ((item.oldPrice - item.price) * item.quantity);
        }
        return sum;
    }, 0);
    const total = subtotal;

    cartSubtotalEl.textContent = `$${subtotal.toLocaleString('es-AR')}`;
    cartDiscountEl.textContent = `-$${discount.toLocaleString('es-AR')}`;
    cartTotalEl.textContent = `$${total.toLocaleString('es-AR')}`;
}

// ===== CHECKOUT MODAL =====
function openCheckout() {
    if (cart.length === 0) return;
    checkoutSummaryEl.innerHTML = cart.map(item => `
        <div class="checkout-summary__item">
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toLocaleString('es-AR')}</span>
        </div>
    `).join('');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    modalTotalEl.textContent = `$${total.toLocaleString('es-AR')}`;
    checkoutOverlay.classList.add('active');
    checkoutModal.style.display = 'block';
    closeCart();
}

function closeCheckout() {
    checkoutOverlay.classList.remove('active');
    checkoutModal.style.display = 'none';
}

// ===== TOAST =====
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('active');
    setTimeout(() => toast.classList.remove('active'), 2500);
}

// ===== CART TOGGLE =====
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
}
function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

// ===== SEARCH =====
function toggleSearch() {
    searchBar.classList.toggle('active');
    if (searchBar.classList.contains('active')) {
        searchInput.focus();
    } else {
        searchInput.value = '';
        searchTerm = '';
        renderProducts(currentFilter, searchTerm);
    }
}

// ===== EVENT LISTENERS =====
document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
document.getElementById('clearCartBtn').addEventListener('click', clearCart);
document.getElementById('checkoutBtn').addEventListener('click', openCheckout);
document.getElementById('checkoutClose').addEventListener('click', closeCheckout);
checkoutOverlay.addEventListener('click', closeCheckout);
document.getElementById('confirmPurchase').addEventListener('click', () => {
    showToast('¡Pedido confirmado! Gracias por tu compra.');
    clearCart();
    closeCheckout();
});
document.getElementById('searchToggle').addEventListener('click', toggleSearch);
document.getElementById('searchClose').addEventListener('click', toggleSearch);
searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderProducts(currentFilter, searchTerm);
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderProducts(currentFilter, searchTerm);
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    header.classList.toggle('header--scrolled', window.scrollY > 50);
});

// Payment method conditional form
document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const creditForm = document.getElementById('creditCardForm');
        creditForm.style.display = e.target.value === 'credit' ? 'block' : 'none';
    });
});

// Mobile menu toggle (basic)
document.getElementById('menuToggle').addEventListener('click', () => {
    const nav = document.getElementById('nav');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    if (nav.style.display === 'flex') {
        nav.style.position = 'absolute';
        nav.style.top = '100%';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.background = 'var(--bg-secondary)';
        nav.style.padding = '20px';
        nav.style.flexDirection = 'column';
    }
});

// ===== INIT =====
renderProducts();
renderOffers();
renderCategories();
updateCartUI();