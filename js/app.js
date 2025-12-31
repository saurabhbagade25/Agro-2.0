/**
 * Agro 2.0 - Core Application Logic
 */

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let currentUser = JSON.parse(localStorage.getItem('user')) || null;

let currentStoreItems = [];
let activeCategoryFilter = [];

const views = {
    home: document.getElementById('homeView'),
    section: document.getElementById('sectionView'),
    weather: document.getElementById('weatherView'),
    market: document.getElementById('activeMarketView'),
    store: document.getElementById('sectionView'),
    scheme: document.getElementById('schemeView'),
    weather: document.getElementById('weatherView'),
    cart: document.getElementById('cartView'),
    orders: document.getElementById('ordersView')
};

const elements = {
    userProfile: document.getElementById('userProfile'),
    loginBtn: document.getElementById('loginBtn'),
    userName: document.getElementById('userName'),
    cartCount: document.getElementById('cart-count'),
    sectionTitle: document.getElementById('sectionTitle'),
    content: document.getElementById('content'),
    schemeContent: document.getElementById('schemeContent'),
    storeContent: document.getElementById('storeContent'),
    homeProductsList: document.getElementById('homeProductsList'),
    homeEquipmentList: document.getElementById('homeEquipmentList'),
    homeSchemesList: document.getElementById('homeSchemesList'),
    homeWeatherList: document.getElementById('homeWeatherList'),
    storeTitle: document.getElementById('storeTitle'),
    categoryFilters: document.getElementById('categoryFilters'),
    priceSlider: document.querySelector('.price-slider'),
    priceValue: document.getElementById('priceValue')
};

document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    updateCartUI();
    showHome();
    renderHomeDashboard();
    renderMarketTicker();

    setInterval(() => moveSlide(1), 5000);

    if (elements.priceSlider) {
        elements.priceSlider.addEventListener('input', (e) => {
            elements.priceValue.textContent = `Up to ₹ ${e.target.value}`;
            filterStore();
        });
    }
});

function initAuth() {
    if (currentUser) {
        elements.loginBtn.classList.add('hidden');
        elements.userProfile.classList.remove('hidden');
        elements.userName.textContent = currentUser.name || "User";
    } else {
        elements.loginBtn.classList.remove('hidden');
        elements.userProfile.classList.add('hidden');
    }
}

function logout() {
    localStorage.removeItem('user');
    currentUser = null;
    window.location.reload();
}

function hideAllViews() {
    Object.values(views).forEach(view => {
        if (view) view.classList.add('hidden');
    });
    window.scrollTo(0, 0);
}

function showHome() {
    hideAllViews();
    views.home.classList.remove('hidden');
}

function loadProducts(preSelectedCategory = null) {
    hideAllViews();
    views.store.classList.remove('hidden');
    elements.storeTitle.textContent = "AgroMart - Seeds, Fertilizers & Pesticides";

    currentStoreItems = window.MOCK_PRODUCTS || [];

    const categories = ['Seeds', 'Fertilizers', 'Pesticides', 'Tools'];
    renderCategoryFilters(categories, preSelectedCategory);

    filterStore();
}

function loadTech(preSelectedCategory = null) {
    hideAllViews();
    views.store.classList.remove('hidden');
    elements.storeTitle.textContent = "Modern Farming Equipment";

    currentStoreItems = window.MOCK_EQUIPMENT || [];

    const categories = ['Tractors', 'Implements', 'Harvesters', 'Modern Tech', 'Machinery', 'Tools'];
    renderCategoryFilters(categories, preSelectedCategory);

    filterStore();
}

function loadSchemes() {
    hideAllViews();
    views.scheme.classList.remove('hidden');

    const container = elements.schemeContent;
    container.innerHTML = '';

    if (!window.MOCK_SCHEMES) {
        container.innerHTML = '<p>Error loading schemes data.</p>';
        return;
    }

    window.MOCK_SCHEMES.forEach(scheme => {
        const card = document.createElement('div');
        card.className = 'card scheme-card';
        card.innerHTML = `
            <div class="card-body">
                <span class="category-tag">Government Scheme</span>
                <h3>${scheme.name}</h3>
                <p style="margin-bottom:10px; color:#4a5568;">${scheme.description}</p>
                <button class="btn" style="width:100%; border:1px solid var(--primary-color); color:var(--primary-color); background:white;"
                    onclick="openSchemeModal(${scheme.id})">
                    View Details
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function loadWeather(city = 'Nagpur') {
    hideAllViews();
    views.weather.classList.remove('hidden');
    document.getElementById('w-city').textContent = `${city}, MH`;
}

function loadMarket() {
    hideAllViews();
    views.market.classList.remove('hidden');

    // Show List, Hide Detail
    document.getElementById('marketCropList').classList.remove('hidden');
    document.getElementById('marketDetailView').classList.add('hidden');
    document.getElementById('marketHeaderTitle').textContent = "Live Mandi Rates - Select Crop";

    renderMarketCrops();
}

function showCart() {
    hideAllViews();
    views.cart.classList.remove('hidden');
    renderCart();
}

function showOrders() {
    hideAllViews();
    views.orders.classList.remove('hidden');
    renderOrders();
}

function renderStoreItems(items) {
    const container = elements.storeContent;
    container.innerHTML = '';

    if (!items || items.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding:2rem; font-size:1.2rem; color:#718096;">No products found matching your criteria.</p>';
        return;
    }

    items.forEach(item => {
        container.appendChild(createProductCard(item));
    });
}

function renderHomeDashboard() {
    renderHorizontalSection(elements.homeProductsList, window.MOCK_PRODUCTS, 5);
    renderHorizontalSection(elements.homeEquipmentList, window.MOCK_EQUIPMENT, 5);
    renderSchemeSection(elements.homeSchemesList, window.MOCK_SCHEMES, 5);
    renderWeatherWidget();
}

function renderWeatherWidget() {
    const container = elements.homeWeatherList;
    if (!container) return;
    container.innerHTML = '';

    const weatherData = [
        { city: 'Nagpur', temp: '32°C', condition: 'Sunny', icon: 'fas fa-sun', type: 'weather-sunny', humidity: '40%', wind: '10 km/h' },
        { city: 'Mumbai', temp: '28°C', condition: 'Humid', icon: 'fas fa-cloud', type: 'weather-cloudy', humidity: '78%', wind: '15 km/h' },
        { city: 'Pune', temp: '25°C', condition: 'Rainy', icon: 'fas fa-cloud-showers-heavy', type: 'weather-rainy', humidity: '85%', wind: '12 km/h' },
        { city: 'Delhi', temp: '42°C', condition: 'Hot', icon: 'fas fa-temperature-high', type: 'weather-sunny', humidity: '30%', wind: '8 km/h' },
        { city: 'Nashik', temp: '26°C', condition: 'Stormy', icon: 'fas fa-poo-storm', type: 'weather-storm', humidity: '90%', wind: '25 km/h' }
    ];

    weatherData.forEach(data => {
        const card = document.createElement('div');
        card.className = `card weather-card ${data.type}`;
        card.style.minWidth = '220px';

        card.innerHTML = `
            <div>
                <h3 style="margin:0; font-size:1.2rem;">${data.city}</h3>
                <p style="opacity:0.9; font-size:0.9rem;">${data.condition}</p>
                <i class="${data.icon}" style="font-size:3rem; margin:15px 0;"></i>
                <h2 style="font-size:2rem; margin:0;">${data.temp}</h2>
                
                <div class="weather-details">
                    <div>
                        <i class="fas fa-tint"></i> ${data.humidity}
                    </div>
                    <div>
                        <i class="fas fa-wind"></i> ${data.wind}
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderHorizontalSection(container, data, limit) {
    if (!container || !data) return;
    container.innerHTML = '';
    const items = data.slice(0, limit);

    items.forEach(item => {
        container.appendChild(createProductCard(item));
    });
}

function renderSchemeSection(container, data, limit) {
    if (!container || !data) return;
    container.innerHTML = '';
    const items = data.slice(0, limit);

    items.forEach(scheme => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.minWidth = '280px';

        card.innerHTML = `
            <div class="card-body">
                <span class="category-tag">Government Scheme</span>
                <h3>${scheme.name}</h3>
                <p style="margin-bottom:10px; color:#4a5568; font-size:0.9rem; height:60px; overflow:hidden;">${scheme.description}</p>
                <button class="btn" style="width:100%; border:1px solid var(--primary-color); color:var(--primary-color); background:white;"
                    onclick="openSchemeModal(${scheme.id})">
                    View Details
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function createProductCard(item) {
    const card = document.createElement('div');
    card.className = 'card';

    const imgSrc = item.image || 'https://placehold.co/300x200?text=No+Image';

    let stockDisplay = '';
    if (item.stock !== undefined) {
        stockDisplay = item.stock > 0
            ? `<span style="color:green;">In Stock (${item.stock})</span>`
            : `<span style="color:red;">Out of Stock</span>`;
    } else {
        stockDisplay = `<span style="color:green;">Available</span>`;
    }

    // Escape single quotes in item name/description for inline JS
    const itemJson = JSON.stringify(item).replace(/'/g, "&#39;");

    card.innerHTML = `
        <img src="${imgSrc}" alt="${item.name}" onerror="this.src='https://placehold.co/300x200?text=Image+Not+Found'">
        <div class="card-body">
            <span class="category-tag">${item.category}</span>
            <h3>${item.name}</h3>
            <div class="price-row" style="display:flex; justify-content:space-between; align-items:center;">
                <div class="price-tag">₹ ${item.price.toLocaleString()}</div>
                <div style="font-size:0.8rem; font-weight:bold;">
                    ${stockDisplay}
                </div>
            </div>
            
            <div class="quantity-control">
                <button class="qty-btn" onclick="decreaseQty(this)">-</button>
                <input type="text" class="qty-input" value="1" readonly>
                <button class="qty-btn" onclick="increaseQty(this)">+</button>
            </div>

            <div class="action-buttons">
                <button class="add-cart-btn" onclick='addToCart(${itemJson}, this)'>
                    <i class="fas fa-shopping-cart" style="margin-right: 8px;"></i> Add
                </button>
                <button class="buy-now-btn" onclick='buyNow(${itemJson}, this)'>
                    <i class="fas fa-bolt" style="margin-right: 8px;"></i> Buy
                </button>
            </div>
        </div>
    `;
    return card;
}

function addToCart(item, btn) {
    const qtyInput = btn.closest('.card-body').querySelector('.qty-input');
    let quantity = 1;
    if (qtyInput) {
        quantity = parseInt(qtyInput.value);
        if (isNaN(quantity) || quantity < 1) quantity = 1;
    }

    const existingItem = cart.find(i => i.id === item.id);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...item, quantity: quantity });
    }

    saveCart();
    updateCartUI();
    // alert(`${item.name} added to cart!`); 

    // Visual feedback instead of alert
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Added';
    btn.style.background = '#2f855a';
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 1500);
}

function buyNow(item, btn) {
    if (!currentUser) {
        alert("Please login to buy.");
        window.location.href = "login.html";
        return;
    }

    const qtyInput = btn.closest('.card-body').querySelector('.qty-input');
    let quantity = 1;
    if (qtyInput) quantity = parseInt(qtyInput.value) || 1;

    const orderItem = [{ ...item, quantity }];
    openBuyModal(orderItem);
}

function increaseQty(btn) {
    const input = btn.parentNode.querySelector('.qty-input');
    if (input) input.value = parseInt(input.value) + 1;
}

function decreaseQty(btn) {
    const input = btn.parentNode.querySelector('.qty-input');
    if (input && input.value > 1) input.value = parseInt(input.value) - 1;
}

function renderCategoryFilters(categories, preSelected = null) {
    const container = elements.categoryFilters;
    const allChecked = preSelected ? '' : 'checked';

    container.innerHTML = `
        <label class="filter-checkbox filter-label">
            <input type="checkbox" value="ALL" ${allChecked} onchange="handleCategoryChange(this)"> All Categories
        </label>
    `;

    categories.forEach(cat => {
        const isChecked = (cat === preSelected) ? 'checked' : '';
        container.innerHTML += `
            <label class="filter-checkbox filter-label">
                <input type="checkbox" value="${cat}" ${isChecked} onchange="handleCategoryChange(this)"> ${cat}
            </label>
        `;
    });
}

function handleCategoryChange(checkbox) {
    const allCheckbox = elements.categoryFilters.querySelector('input[value="ALL"]');
    const otherCheckboxes = elements.categoryFilters.querySelectorAll('input:not([value="ALL"])');

    if (checkbox.value === "ALL") {
        if (checkbox.checked) {
            otherCheckboxes.forEach(cb => cb.checked = false);
        }
    } else {
        if (checkbox.checked) {
            allCheckbox.checked = false;
        }
    }
    filterStore();
}

function filterStore() {
    const checkboxes = elements.categoryFilters.querySelectorAll('input:checked');
    const selectedCategories = Array.from(checkboxes).map(cb => cb.value);
    const maxPrice = parseInt(elements.priceSlider.value) || 1000000;

    const filteredItems = currentStoreItems.filter(item => {
        const categoryMatch = selectedCategories.includes("ALL") ||
            selectedCategories.length === 0 ||
            selectedCategories.includes(item.category);

        const priceMatch = item.price <= maxPrice;
        return categoryMatch && priceMatch;
    });

    renderStoreItems(filteredItems);
}

function renderMarketCrops() {
    try {
        const listContainer = document.getElementById('marketCropList');
        const data = window.MOCK_MARKET_DATA || [];
        listContainer.innerHTML = '';

        if (data.length === 0) {
            listContainer.innerHTML = '<p>No market data available.</p>';
            return;
        }

        // Get unique unique crops
        const validCrops = [...new Set(data.filter(i => i.crop).map(item => item.crop))];

        validCrops.forEach(crop => {
            let icon = '🌾';
            const cropLower = crop.toLowerCase();
            if (cropLower.includes('rice')) icon = '🍚';
            else if (cropLower.includes('cotton')) icon = '☁️';
            else if (cropLower.includes('maize')) icon = '🌽';
            else if (cropLower.includes('onion')) icon = '🧅';
            else if (cropLower.includes('potato')) icon = '🥔';
            else if (cropLower.includes('tomato')) icon = '🍅';
            else if (cropLower.includes('soybean')) icon = '🌱';
            else if (cropLower.includes('dal')) icon = '🥘';

            const card = document.createElement('div');
            card.className = 'category-card';
            card.style.animation = 'fadeIn 0.5s ease';
            card.onclick = () => showCropDetails(crop);

            card.innerHTML = `
                <div style="font-size:3rem; margin-bottom:10px;">${icon}</div>
                <h3>${crop}</h3>
                <p style="color:#718096; font-size:0.9rem;">Click to view rates</p>
            `;
            listContainer.appendChild(card);
        });
    } catch (e) {
        console.error("Error in renderMarketCrops:", e);
    }
}

function showCropDetails(cropName) {
    try {
        document.getElementById('marketCropList').classList.add('hidden');
        document.getElementById('marketDetailView').classList.remove('hidden');
        document.getElementById('marketHeaderTitle').textContent = `${cropName} Market Rates`;

        const tbody = document.getElementById('activeMarketTableBody');
        tbody.innerHTML = '';

        const data = window.MOCK_MARKET_DATA || [];
        const filtered = data.filter(item => item.crop === cropName);

        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;">No data available for this crop.</td></tr>';
            return;
        }

        filtered.forEach(row => {
            if (!row) return;
            const trendIcon = row.trend === 'up' ? '<span style="color:green">▲</span>' :
                row.trend === 'down' ? '<span style="color:red">▼</span>' :
                    '<span style="color:grey">▬</span>';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${row.mandi || 'N/A'}</td>
                <td>₹ ${row.price || 0}</td>
                <td>${trendIcon}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) {
        console.error("Error in showCropDetails:", e);
    }
}

function renderMarketTicker() {
    try {
        const tickerContainer = document.querySelector('.market-ticker');
        if (!tickerContainer) return;

        tickerContainer.innerHTML = '';
        const data = window.MOCK_MARKET_DATA || [];
        const displayData = data.slice(0, 10);

        displayData.forEach(item => {
            if (!item || !item.crop) return;
            const span = document.createElement('span');
            let icon = '🌾';
            const cropLower = item.crop.toLowerCase();
            if (cropLower.includes('rice')) icon = '🍚';
            else if (cropLower.includes('onion')) icon = '🧅';
            else if (cropLower.includes('potato')) icon = '🥔';
            else if (cropLower.includes('tomato')) icon = '🍅';

            const mandiName = item.mandi ? item.mandi.split(' ')[0] : 'Mandi';
            span.textContent = `${icon} ${item.crop} (${mandiName}): ₹${item.price} `;
            tickerContainer.appendChild(span);
        });
    } catch (e) {
        console.error("Error in renderMarketTicker:", e);
    }
}


function sanitizeCart() {
    let valid = true;
    if (!Array.isArray(cart)) valid = false;
    else {
        cart = cart.map(item => ({
            ...item,
            quantity: parseInt(item.quantity) || 1,
            price: parseFloat(item.price) || 0
        })).filter(item => item.id && item.quantity > 0);
    }

    if (!valid) {
        console.warn("Cart corrupted, resetting.");
        cart = [];
        localStorage.removeItem('cart');
    } else {
        saveCart();
    }
}

function addToCart(item, qtyId) {
    const qtyInput = document.getElementById(qtyId);
    let quantity = 1;
    if (qtyInput) {
        quantity = parseInt(qtyInput.value);
        if (isNaN(quantity) || quantity < 1) quantity = 1;
    }

    const existingItem = cart.find(i => i.id === item.id);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...item, quantity: quantity });
    }

    saveCart();
    updateCartUI();
    alert(`${item.name} added to cart!`);
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    sanitizeCart();
    let count = cart.reduce((acc, item) => acc + (parseInt(item.quantity) || 0), 0);

    if (isNaN(count)) {
        cart = [];
        saveCart();
        count = 0;
    }

    if (elements.cartCount) {
        elements.cartCount.textContent = count;

        // Trigger Animation
        const container = elements.cartCount.closest('.cart-icon-container');
        if (container) {
            container.classList.remove('cart-bump');
            void container.offsetWidth; // Trigger reflow
            container.classList.add('cart-bump');
        }
    }
}

function renderCart() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:2rem;">Your cart is empty.</p>';
        totalEl.textContent = '0';
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        const qty = parseInt(item.quantity) || 1;
        const price = parseFloat(item.price) || 0;
        const itemTotal = price * qty;
        total += itemTotal;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid #eee;";

        div.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>₹ ${price} x ${qty}</p>
            </div>
            <div style="text-align:right;">
                <p style="font-weight:bold;">₹ ${itemTotal.toLocaleString()}</p>
                <button onclick="removeFromCart(${index})" style="color:red; background:none; border:none; cursor:pointer;">Remove</button>
            </div>
        `;
        container.appendChild(div);
    });

    totalEl.textContent = total.toLocaleString();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartUI();
}

function checkout() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }
    if (!currentUser) {
        alert("Please login to checkout.");
        window.location.href = "login.html";
        return;
    }

    openBuyModal(cart);
}

function buyNow(item, qtyId) {
    if (!currentUser) {
        alert("Please login to buy.");
        window.location.href = "login.html";
        return;
    }

    const qtyInput = document.getElementById(qtyId);
    let quantity = 1;
    if (qtyInput) quantity = parseInt(qtyInput.value) || 1;

    const orderItem = [{ ...item, quantity }];
    openBuyModal(orderItem);
}

function renderOrders() {
    const container = document.getElementById('ordersList');
    container.innerHTML = '';

    if (orders.length === 0) {
        container.innerHTML = '<p>No past orders.</p>';
        return;
    }

    orders.forEach(order => {
        const div = document.createElement('div');
        div.className = 'card';
        div.style.padding = '1rem';
        div.style.marginBottom = '1rem';

        div.innerHTML = `
            <h3>Order #${order.id}</h3>
            <p>Date: ${new Date(order.date).toLocaleDateString()}</p>
            <p>Total: ₹ ${order.total.toLocaleString()}</p>
            <p>Status: <span style="color:green">${order.status}</span></p>
        `;
        container.appendChild(div);
    });
}

let currentCheckoutItems = [];

function openBuyModal(items) {
    currentCheckoutItems = items;
    const modal = document.getElementById('buyModal');
    const summary = document.getElementById('orderSummary');

    const total = items.reduce((sum, i) => sum + (i.price * i.quantity), 0);

    summary.innerHTML = `
        <h3>Order Summary</h3>
        <p>Items: ${items.length}</p>
        <h2 style="color:var(--secondary-color);">Total: ₹ ${total.toLocaleString()}</h2>
    `;

    if (currentUser) {
        document.getElementById('buyerName').value = currentUser.name || '';
    }

    modal.classList.remove('hidden');
}

function closeBuyModal() {
    document.getElementById('buyModal').classList.add('hidden');
}

function confirmPurchase() {
    const total = currentCheckoutItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);

    const newOrder = {
        id: Date.now(),
        items: currentCheckoutItems,
        total: total,
        date: new Date().toISOString(),
        status: 'Confirmed',
        address: document.getElementById('buyerAddress').value
    };

    orders.unshift(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));

    if (currentCheckoutItems === cart) {
        cart = [];
        saveCart();
    }
    if (JSON.stringify(currentCheckoutItems) === JSON.stringify(cart)) {
        cart = [];
        saveCart();
    }

    alert("Order Placed Successfully!");
    closeBuyModal();
    updateCartUI();
    showOrders();
}

function openSchemeModal(id) {
    if (!window.MOCK_SCHEMES) return;
    const scheme = window.MOCK_SCHEMES.find(s => s.id === id);
    if (!scheme) return;

    document.getElementById('schemeTitle').textContent = scheme.name;
    document.getElementById('schemeDesc').textContent = scheme.description;

    const ulElig = document.createElement('ul');
    scheme.eligibility.forEach(e => ulElig.innerHTML += `<li>${e}</li>`);
    document.getElementById('schemeEligibility').innerHTML = '';
    document.getElementById('schemeEligibility').appendChild(ulElig);

    const ulBen = document.createElement('ul');
    scheme.benefits.forEach(b => ulBen.innerHTML += `<li>${b}</li>`);
    document.getElementById('schemeBenefits').innerHTML = '';
    document.getElementById('schemeBenefits').appendChild(ulBen);

    document.getElementById('schemeLink').href = scheme.link;

    document.getElementById('schemeModal').classList.remove('hidden');
}

function closeSchemeModal() {
    document.getElementById('schemeModal').classList.add('hidden');
}

function increaseQty(id) {
    const input = document.getElementById(id);
    if (input) input.value = parseInt(input.value) + 1;
}

function decreaseQty(id) {
    const input = document.getElementById(id);
    if (input && input.value > 1) input.value = parseInt(input.value) - 1;
}

function handleGlobalSearch(event) {
    if (event.key === 'Enter') {
        const query = event.target.value.toLowerCase();
        alert(`Searching for "${query}"... (Feature implementation in progress)`);
    }
}

let currentSlide = 0;
function moveSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    if (slides.length === 0) return;

    slides[currentSlide].classList.remove('active');
    if (dots.length > currentSlide) dots[currentSlide].classList.remove('active');

    currentSlide = (currentSlide + n + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');
    if (dots.length > currentSlide) dots[currentSlide].classList.add('active');
}

function jumpToSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    if (index < 0 || index >= slides.length) return;

    slides[currentSlide].classList.remove('active');
    if (dots.length > currentSlide) dots[currentSlide].classList.remove('active');

    currentSlide = index;

    slides[currentSlide].classList.add('active');
    if (dots.length > currentSlide) dots[currentSlide].classList.add('active');
}

function loadProfile() {
    hideAllViews();
    views.profile = document.getElementById('profileView');
    if (views.profile) views.profile.classList.remove('hidden');

    if (currentUser) {
        if (document.getElementById('p-name')) document.getElementById('p-name').textContent = currentUser.name;
        if (document.getElementById('p-mobile')) document.getElementById('p-mobile').textContent = currentUser.mobile;
        if (document.getElementById('p-email')) document.getElementById('p-email').textContent = 'farmer@agro2.com';
    }
}

function showProfile() {
    loadProfile();
    toggleProfileMenu();
}

function toggleProfileMenu() {
    const menu = document.getElementById('profileDropdown');
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

document.addEventListener('click', function (event) {
    const profile = document.getElementById('userProfile');
    const menu = document.getElementById('profileDropdown');
    const isClickInside = profile.contains(event.target);

    if (!isClickInside && menu && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
    }
});

function editProfile() {
    if (!currentUser) {
        alert("Please login to edit profile.");
        return;
    }

    const newName = prompt("Enter your Name:", currentUser.name || "");
    if (newName !== null && newName.trim() !== "") {
        currentUser.name = newName.trim();
    }

    const newMobile = prompt("Enter your Mobile Number:", currentUser.mobile || "");
    if (newMobile !== null && newMobile.trim() !== "") {
        currentUser.mobile = newMobile.trim();
    }

    localStorage.setItem('user', JSON.stringify(currentUser));

    loadProfile();
    initAuth();

    alert("Profile Updated Successfully!");
}
