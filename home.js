/* --- GLOBAL: CART STATE & INITIAL FUNCTIONS --- */
/* --- (Used across all pages) --- */
/* GLOBAL CART STATE */
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 1. Define Global Functions first for immediate availability
window.openCart = function () {
    const cartSidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("overlay");
    if (cartSidebar) cartSidebar.classList.add("active");
    if (overlay) overlay.classList.add("active");
};

window.closeCart = function () {
    const cartSidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("overlay");
    if (cartSidebar) cartSidebar.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
};

window.toggleCart = function () {
    const cartSidebar = document.getElementById("cartSidebar");
    if (cartSidebar && cartSidebar.classList.contains("active")) {
        window.closeCart();
    } else {
        window.openCart();
    }
};

window.toggleDarkMode = function() {
    const body = document.body;
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    
    // Update all toggle icons
    const icons = document.querySelectorAll('#darkModeToggle i');
    icons.forEach(icon => {
        if (isDark) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
};

window.saveCart = function() {
    localStorage.setItem('cart', JSON.stringify(cart));
};

window.renderCart = function() {
    const cartSidebar = document.getElementById("cartSidebar");
    if (!cartSidebar) return;
    
    let itemsContainer = cartSidebar.querySelector('.cart-items-container');
    if (!itemsContainer) {
        itemsContainer = document.createElement('div');
        itemsContainer.className = 'cart-items-container';
        itemsContainer.style.flex = '1';
        itemsContainer.style.overflowY = 'auto';
        itemsContainer.style.padding = '15px';
        const emptyMsg = cartSidebar.querySelector('.empty');
        if (emptyMsg) cartSidebar.insertBefore(itemsContainer, emptyMsg.nextSibling);
        else cartSidebar.appendChild(itemsContainer);
    }

    const emptyMsg = cartSidebar.querySelector('.empty');
    const cartBadgeList = document.querySelectorAll('.cart-icon span');
    const totalElem = cartSidebar.querySelector('.cart-footer p');

    cartBadgeList.forEach(badge => badge.innerText = cart.length);

    if (cart.length === 0) {
        if (emptyMsg) emptyMsg.style.display = 'block';
        itemsContainer.innerHTML = '';
        if (totalElem) totalElem.innerText = 'Total: 0.00 EGP';
        return;
    }

    if (emptyMsg) emptyMsg.style.display = 'none';
    itemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const priceMatch = item.price.match(/[\d.]+/);
        const priceVal = priceMatch ? parseFloat(priceMatch[0]) : 0;
        total += priceVal;

        const itemDiv = document.createElement('div');
        itemDiv.style.display = 'flex';
        itemDiv.style.alignItems = 'center';
        itemDiv.style.marginBottom = '15px';
        itemDiv.style.borderBottom = '1px solid #eee';
        itemDiv.style.paddingBottom = '10px';

        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width:50px;height:50px;object-fit:cover;border-radius:5px;margin-right:10px;">
            <div style="flex:1;">
                <h4 style="margin:0;font-size:14px;color:#333;">${item.name}</h4>
                <p style="margin:0;font-size:14px;color:#7b42f6;font-weight:bold;">${item.price}</p>
            </div>
            <button class="remove-btn" data-index="${index}" style="background:#ff4d4d;color:white;border:none;border-radius:5px;padding:5px 8px;cursor:pointer;font-size:12px;">✖</button>
        `;
        itemsContainer.appendChild(itemDiv);
    });

    if (totalElem) totalElem.innerText = `Total: ${total.toFixed(2)} EGP`;

    const removeBtns = itemsContainer.querySelectorAll('.remove-btn');
    removeBtns.forEach(btn => {
        btn.onclick = function() {
            const idx = parseInt(this.getAttribute('data-index'));
            cart.splice(idx, 1);
            window.saveCart();
            window.renderCart();
        };
    });
};

/* --- GLOBAL: ADD TO CART DIRECT --- */
/* --- (Used across all pages) --- */
window.addToCartDirect = function (name, img, price) {
    cart.push({ name: name, image: img, price: price });
    window.saveCart();
    window.renderCart();
    window.openCart();
};

/* --- SHARED: PRODUCT DETAILS MODAL --- */
/* --- (Used in home, medicine, and skincera pages) --- */
window.viewDetails = function (name, img, desc, price) {
    const detailsBox = document.getElementById("detailsBox");
    if (detailsBox) {
        detailsBox.style.display = "block";
        document.getElementById("medicineName").innerText = name;
        document.getElementById("medicineImg").src = img;
        document.getElementById("medicineDesc").innerText = desc;
        document.getElementById("medicinePrice").innerText = price;
    }
};

window.closeDetails = function () {
    const detailsBox = document.getElementById("detailsBox");
    if (detailsBox) detailsBox.style.display = "none";
};

window.addToCart = function () {
    const name = document.getElementById("medicineName").innerText;
    const img = document.getElementById("medicineImg").src;
    const price = document.getElementById("medicinePrice").innerText;
    window.addToCartDirect(name, img, price);
    window.closeDetails();
};

window.openPortal = function () {
    const portal = document.getElementById("explorePortal");
    if (portal) portal.classList.add("active");
};

window.closePortal = function () {
    const portal = document.getElementById("explorePortal");
    if (portal) portal.classList.remove("active");
};

/* --- GLOBAL: LOGOUT FUNCTION --- */
/* --- (Used across all pages) --- */
window.logout = function() {
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userProfilePic');
    localStorage.removeItem('userToken');
    localStorage.removeItem('userRole');
    location.reload();
};

/* --- GLOBAL: ORDERS SYSTEM --- */
/* --- (User profile orders modal - all pages) --- */
window.openOrders = function() {
    const modal = document.getElementById('ordersModal');
    if (modal) {
        modal.classList.add('active');
        window.fetchOrders();
    }
};

window.closeOrders = function() {
    const modal = document.getElementById('ordersModal');
    if (modal) modal.classList.remove('active');
};

window.fetchOrders = function() {
    const container = document.getElementById('ordersListContainer');
    if (!container) return;
    
    container.innerHTML = '<p style="text-align:center; padding:20px;">Loading your orders...</p>';
    
    // Smart API Detection: Works locally and in production
    const getApiBaseUrl = () => {
        if (window.location.protocol === 'file:') return 'http://localhost:5000';
        const hostname = window.location.hostname;
        if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname.startsWith('192.168.') || hostname.startsWith('10.')) {
            return `${window.location.protocol}//${hostname}:5000`;
        }
        return window.location.origin;
    };
    const baseUrl = getApiBaseUrl();
    
    const userToken = localStorage.getItem('userToken');
    if (!userToken) {
        container.innerHTML = '<p style="text-align:center; padding:20px;">Please <a href="login.html" style="color:var(--primary);">login</a> to view your orders.</p>';
        return;
    }

    fetch(`${baseUrl}/api/orders/my-orders`, {
        headers: { 'Authorization': `Bearer ${userToken}` }
    })
    .then(async res => {
        if (res.status === 401) throw new Error("Unauthorized");
        if (!res.ok) throw new Error("Server Error");
        return res.json();
    })
    .then(data => {
        if (data.success && data.orders && data.orders.length > 0) {
            container.innerHTML = '';
            data.orders.forEach(order => {
                const orderCard = document.createElement('div');
                orderCard.className = 'order-card';
                // Use default values for missing data
                const status = order.status || 'Pending';
                let items = [];
                try {
                    items = typeof order.items === 'string' ? JSON.parse(order.items) : (order.items || []);
                } catch (e) {
                    items = [];
                }
                const total = order.totalPrice || '0.00 EGP';
                const orderId = order.id || order._id || 'N/A';

                orderCard.innerHTML = `
                    <div class="order-card-header">
                        <span class="order-id">Order #${orderId}</span>
                        <span class="order-status status-${status.toLowerCase()}">${status}</span>
                    </div>
                    <div class="order-items-list">
                        ${items.map(item => `<div>• ${item.name} (${item.price || ''})</div>`).join('')}
                    </div>
                    <div class="order-total">Total: ${total}</div>
                `;
                container.appendChild(orderCard);
            });
        } else {
            container.innerHTML = '<div style="text-align:center; padding:40px;"><i class="fa-solid fa-box-open" style="font-size:40px; color:#cbd5e1; margin-bottom:15px; display:block;"></i><p>No orders found yet. Start shopping!</p></div>';
        }
    })
    .catch(err => {
        console.error("Error fetching orders:", err);
        if (err.message === "Unauthorized") {
            container.innerHTML = '<p style="text-align:center; padding:20px;">Your session expired. Please <a href="login.html" style="color:var(--primary);">login again</a>.</p>';
        } else {
            container.innerHTML = `
                <div style="text-align:center; padding:20px; color:#ef4444;">
                    <i class="fa-solid fa-triangle-exclamation" style="font-size:30px; margin-bottom:10px;"></i>
                    <p>Connection Error</p>
                    <small style="color:#64748b; display:block; margin-top:5px;">Error details: ${err.message}</small>
                    <div style="font-size:10px; color:#94a3b8; margin-top:10px; border-top:1px solid #fee2e2; padding-top:5px;">
                        Debug: Attempting to reach ${baseUrl}
                    </div>
                </div>
            `;
        }
    });
};

// 2. DOMContentLoaded for Initialization
/* --- GLOBAL: DOM INITIALIZATION --- */
/* --- (Runs on all pages to setup common UI) --- */
document.addEventListener("DOMContentLoaded", function () {
    // A. HOME PAGE: Carousel Logic
    // (Specific to home.html)
    const carouselItems = document.querySelectorAll(".carousel-item");
    const dots = document.querySelectorAll(".dot");
    let currentSlide = 0;
    let autoPlayInterval;

    if (carouselItems.length > 0) {
        function showSlide(index) {
            carouselItems.forEach(item => item.classList.remove("active"));
            dots.forEach(dot => dot.classList.remove("active"));
            carouselItems[index].classList.add("active");
            if (dots[index]) dots[index].classList.add("active");
            currentSlide = index;
        }
        function nextSlide() { showSlide((currentSlide + 1) % carouselItems.length); }
        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                showSlide(index);
                clearInterval(autoPlayInterval);
                autoPlayInterval = setInterval(nextSlide, 4000);
            });
        });
        autoPlayInterval = setInterval(nextSlide, 4000);
    }

    // B. User Sidebar & Profile
    const username = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');
    if (username) {
        // Update Navbar Profile Link
        const loginLink = document.querySelector('a[href="login.html"]');
        if (loginLink) {
            const userProfilePic = localStorage.getItem('userProfilePic');
            if (userProfilePic) {
                loginLink.innerHTML = `<img src="${userProfilePic}" style="width:24px; height:24px; border-radius:50%; object-fit:cover; margin-right:8px; vertical-align:middle;"> ${username}`;
            } else {
                loginLink.innerHTML = `<i class="fa-solid fa-circle-user"></i> ${username}`;
            }
            loginLink.href = "javascript:void(0)";
            loginLink.classList.add("logged-in-user");
            loginLink.onclick = () => window.openUserSidebar();
        }

        // Update User Sidebar Profile
        const nameDisplay = document.getElementById('userNameDisplay');
        const emailDisplay = document.getElementById('userEmailDisplay');
        const profileImg = document.getElementById('userProfileImg');
        
        if (nameDisplay) nameDisplay.innerText = username;
        if (emailDisplay) emailDisplay.innerText = userEmail || 'user@example.com';
        
        const userProfilePic = localStorage.getItem('userProfilePic');
        if (userProfilePic && profileImg) {
            profileImg.src = userProfilePic;
        }

        // Profile Picture Upload Logic
        const profileUpload = document.getElementById('profileUpload');
        if (profileUpload) {
            profileUpload.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        const base64Image = event.target.result;
                        localStorage.setItem('userProfilePic', base64Image);
                        if (profileImg) profileImg.src = base64Image;
                        
                        // Update navbar icon if it exists
                        const loginLink = document.querySelector('a[href="login.html"], .logged-in-user');
                        if (loginLink) {
                            loginLink.innerHTML = `<img src="${base64Image}" style="width:24px; height:24px; border-radius:50%; object-fit:cover; margin-right:8px; vertical-align:middle;"> ${username}`;
                        }
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
    }

    // C. Initialize Systems
    window.renderCart();
    window.renderWishlist();
    
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) document.body.classList.add('dark-mode');
    const toggleBtn = document.getElementById('darkModeToggle');
    if (toggleBtn) toggleBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';

    // D. Search Logic
    const allProducts = [
        // Medicines
        { name: 'Panadol', image: 'panadol.png', price: '55 EGP' },
        { name: 'Augmentin', image: 'augmentin.png', price: '210 EGP' },
        { name: 'Brufen', image: 'brufen.jpg', price: '100 EGP' },
        { name: 'Apixaguard 2.5 Mg 30 Tab', image: 'Apixaguard.jpg', price: '316.50 EGP' },
        { name: 'Omega 3 RX', image: 'omega 3 RX2.png', price: '240 EGP' },
        { name: 'Pravotin', image: 'pravotin.png', price: '315 EGP' },
        { name: 'Centrum Adult Women', image: 'Centrum Adult Women.jpg', price: '265 EGP' },
        { name: 'Aldara 5% Cream 12 Sachets', image: 'Aldara 5% Cream.png', price: '879 EGP' },
        { name: 'Anastrozol Sandoz 1 Mg 30 Tab', image: 'Anastrozol Sandoz.webp', price: '495 EGP' },
        { name: 'Arimidex 1 Mg 28 Tab', image: 'Arimidex.webp', price: '706 EGP' },
        { name: 'Aromalock 2.5 Mg 30 Tab', image: 'Aromalock.png', price: '621 EGP' },
        { name: 'Aromasin 25 Mg 30 Tab', image: 'Aromasin.png', price: '1382 EGP' },
        { name: 'Avastin 100 Mg / 4 Ml', image: 'Avastin.jpg', price: '7656 EGP' },
        { name: 'Becalocyt 50 Mg 28 Tab', image: 'Becalocyt.jpg', price: '432 EGP' },
        { name: 'Disprelone-Od 5 Mg 30 Tab', image: 'Disprelone-Od 5 Mg 30 Tab.jpg', price: '128 EGP' },
        { name: 'Campto 100 Mg / 5 Ml', image: 'Campto.png', price: '1550 EGP' },
        { name: 'Campto 300 Mg / 15 Ml', image: 'campto 300.jpg', price: '4290 EGP' },
        { name: 'Campto 40 Mg / 2 Ml', image: 'campto 40.jpg', price: '650 EGP' },
        { name: 'Aggrex 75 Mg 60 Tab', image: 'aggrex.webp', price: '33 EGP' },
        { name: 'Power Caps 20 Cap', image: 'Power Caps 20 Cap.jpg', price: '130 EGP' },
        { name: 'Amocebral Plus 30 Tab', image: 'amocebral.webp', price: '36 EGP' },
        { name: 'Ampofer I.V 5 Amp', image: 'ampofer.jpg', price: '275 EGP' },
        { name: 'Amri K1 Vitamin K 1 Mg', image: 'amri k.jpg', price: '40 EGP' },
        { name: 'Andorkaban 10 Mg 20 Tab', image: 'andorivaban.jpg', price: '152 EGP' },
        { name: 'Andorkaban 15 Mg 20 Tab', image: 'andorivaban 15.jpg', price: '260 EGP' },
        { name: 'Andorkaban 2.5 Mg 20 Tab', image: 'andorivaban 2.5.jpg', price: '64 EGP' },
        { name: 'Andorkaban 20 Mg 20 Tab', image: 'andorivaban 20.jpg', price: '260 EGP' },
        { name: 'Andavit Iron Plus Syrup', image: 'andavit iron.jpg', price: '130 EGP' },
        { name: 'Angosmooth 75 Mg 30 Tab', image: 'angosmooth.jpg', price: '108 EGP' },
        
        // Skincare & Haircare
        { name: 'Eva Niacinamide Serum', image: 'eva.jpg', price: '215 EGP' },
        { name: 'Feel Good Seba Pure Cleanser 250ml', image: 'Feel Good Seba Pure Cleanser.webp', price: '95 EGP' },
        { name: 'Feel Good Seba Pure Body Spray 120ml', image: 'Feel Good Seba Pure Body Spray.webp', price: '160 EGP' },
        { name: 'Celimax Retinol Shot Tightening Booster 15ml', image: 'Celimax Retinal Shot Tightening Booster.webp', price: '199 EGP' },
        { name: 'Derma 10 Retinol 1% 3 Vitamins HA', image: 'Derma 10 retinol 1% + 3 vitamins + HA.webp', price: '199 EGP' },
        { name: 'Leylak Moisturizing Gel 300ml', image: 'Leylak-moisturizing-gel-100ml.webp', price: '225 EGP' },
        { name: 'Moist-1 Body Milk Moisturizer 300ml', image: 'Moist-1 Body Milk Moisturizes.jpeg', price: '82 EGP' },
        { name: 'Starville Acne-Prone Skin Face Mask Sheet', image: 'Starville Acne-Prone Skin Face Mask 1sheet.jpg', price: '55 EGP' },
        { name: 'Dermaelle Glycotoner Glycolic Acid Toner 300ml', image: 'Dermaelle Glycotoner Glycolic Acid Toner.webp', price: '220 EGP' },
        { name: 'Tetra Hydro Daily Gel Cleanser 200ml', image: 'Tetra Hydro Daily Gel Cleanser.jpg', price: '35 EGP' },
        { name: 'Soralone Cica Cream Gel 60ml', image: 'Soralone Cica Cream Gel 60ml.webp', price: '205 EGP' },
        { name: 'Melanthenol Gel 40gm', image: 'Melanthenol gel 40gm.jpg', price: '62 EGP' },
        { name: 'Dermactive Eye Contour Cream Gel 15ml', image: 'dermactive-eye-contour-cream-gel-15ml.webp', price: '206 EGP' },
        { name: 'Flourish Salicylic Acid 30ml', image: 'Flourish Salicylic Acid 30ml.webp', price: '250 EGP' },
        { name: 'Shine and White Eye Cream 15gm', image: 'Shine and white eye cream 15gm.webp', price: '250 EGP' },
        { name: 'Acretin 0.025', image: 'Acretin 0.025.webp', price: '36 EGP' },
        { name: 'Leaves Hydrating Creamy Gel 75ml', image: 'Leaves Hydrating Creamy Gel 75ml..webp', price: '125 EGP' },
        { name: 'Dear Moisturizing Cream 200gm', image: 'Dear Moisturizing Cream 200gm.webp', price: '145 EGP' },
        { name: 'Ecobel Hydra Gel Moisturizer 150gm', image: 'Ecobel Hydra Gel Moisturizer 150gm.jpeg', price: '150 EGP' },
        { name: 'Oily Skin Offer — Nano Treat + Derma 10 Niacinamide', image: 'oily skin offer ( Nano Treat Oily cleanser +Derma 10 niacinamide + kolagra sunscreen gel + Dear Gel 60g).jpeg', price: '550 EGP' },
        { name: 'Vacation Sebio-Control Offer | Cleansing Gel 200ml', image: 'Vacation Sebio Control Offer ( Cleansing Gel 200ml +Moisturizer Gel 60ml ).jpeg', price: '295 EGP' },
        { name: 'Vacation Sebio-Control Acne Cream 60ml', image: 'Vacation Sebio-Control Acne Cream 60ml.jpeg', price: '190 EGP' },
        { name: 'Nuvera Sebio-Control Cleanser 200ml', image: 'Nuvera Sebio-Control Cleanser 200ml.jpg', price: '80 EGP' },
        { name: 'XQ Moisturizer Cream Gel 50mg', image: 'XQ Moisturizer Cream Gel 50mg.webp', price: '80 EGP' },
        { name: 'NATAVIS Brightening Serum 30ml', image: 'NATAVIS Brightening Serum 30ml.webp', price: '70 EGP' },
        { name: 'Derma 10 Glycolic Acid 10%', image: 'images-3.jpg', price: '199 EGP' },
        { name: 'Capixy Lashes Treatment', image: 'capixy-lashes-treatment-serum-10ml.webp', price: '450 EGP' },
        { name: 'Twist & Go Length Intensive Treatment', image: 'twist-and-go-length-intensive-treatment-lotion-125ml.jpg', price: '250 EGP' },
        { name: 'Capixy Intense', image: 'capixy hair.webp', price: '490 EGP' },
        { name: 'Root to End Leave In Conditioner', image: 'root to end.webp', price: '150 EGP' }
    ];

    const searchInputs = document.querySelectorAll('.search-bar input');
    searchInputs.forEach(input => {
        const dropdown = document.createElement('div');
        dropdown.className = 'search-results-dropdown';
        input.parentElement.appendChild(dropdown);

        input.oninput = function(e) {
            const query = e.target.value.toLowerCase().trim();
            if (!query) { dropdown.classList.remove('active'); return; }
            
            const results = allProducts.filter(p => p.name.toLowerCase().includes(query));

            if (results.length > 0) {
                dropdown.innerHTML = results.map(p => `
                    <div class="search-result-item" onclick="window.addToCartDirect('${p.name.replace(/'/g, "\\'")}', '${p.image}', '${p.price}')">
                        <img src="${p.image}" width="30"> ${p.name} - ${p.price}
                    </div>
                `).join('');
                dropdown.classList.add('active');
            } else {
                dropdown.classList.remove('active');
            }
        };
    });

    // E. Checkout Logic
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert("Your cart is empty!");
                return;
            }
            window.location.href = "checkout.html";
        });
    }

    // Sync wishlist heart icons on load
    const btns = document.querySelectorAll('.wishlist-btn');
    btns.forEach(btn => {
        const name = btn.getAttribute('onclick').split("'")[1];
        if (wishlist.some(item => item.name === name)) {
            btn.classList.add('active');
            btn.querySelector('i').classList.replace('fa-regular', 'fa-solid');
        }
    });
});

window.openUserSidebar = function() {
    const sidebar = document.getElementById("userSidebar");
    if (sidebar) sidebar.classList.add("active");
};

window.closeUserSidebar = function() {
    const sidebar = document.getElementById("userSidebar");
    if (sidebar) sidebar.classList.remove("active");
};

function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) navLinks.classList.toggle('mobile-active');
}

/* --- GLOBAL: WISHLIST SYSTEM --- */
/* --- (Used across all pages) --- */
/* --- WISHLIST SYSTEM --- */
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

window.toggleWishlist = function(name, image, price, btn) {
    const index = wishlist.findIndex(item => item.name === name);
    if (index === -1) {
        wishlist.push({ name, image, price });
        btn.classList.add('active');
        btn.querySelector('i').classList.replace('fa-regular', 'fa-solid');
        window.showToast(`${name} added to wishlist!`, 'success');
    } else {
        wishlist.splice(index, 1);
        btn.classList.remove('active');
        btn.querySelector('i').classList.replace('fa-solid', 'fa-regular');
        window.showToast(`${name} removed from wishlist.`, 'success');
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    window.renderWishlist();
};

window.renderWishlist = function() {
    const container = document.getElementById('wishlistBody');
    if (!container) return;
    
    if (wishlist.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:var(--text-muted); padding: 40px;">Your wishlist is empty.</p>';
        return;
    }

    container.innerHTML = wishlist.map((item, index) => `
        <div class="wishlist-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="wishlist-item-info">
                <h4>${item.name}</h4>
                <p>${item.price}</p>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <button onclick="addToCartDirect('${item.name}', '${item.image}', '${item.price}')" style="background:var(--primary); color:white; border:none; padding:8px 12px; border-radius:8px; cursor:pointer;">
                    <i class="fa-solid fa-cart-plus"></i>
                </button>
                <i class="fa-solid fa-trash-can" onclick="removeFromWishlist(${index})" style="color:#ef4444; cursor:pointer;"></i>
            </div>
        </div>
    `).join('');
};

window.removeFromWishlist = function(index) {
    const item = wishlist[index];
    wishlist.splice(index, 1);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    window.renderWishlist();
    window.showToast(`${item.name} removed.`, 'success');
    
    // Sync heart icons on page if they exist
    const btns = document.querySelectorAll('.wishlist-btn');
    btns.forEach(btn => {
        const name = btn.getAttribute('onclick').split("'")[1];
        if (name === item.name) {
            btn.classList.remove('active');
            btn.querySelector('i').classList.replace('fa-solid', 'fa-regular');
        }
    });
};

window.openWishlist = function() {
    const modal = document.getElementById('wishlistModal');
    if (modal) {
        window.renderWishlist();
        modal.classList.add('active');
    }
    window.closeUserSidebar();
};

window.closeWishlist = function() {
    const modal = document.getElementById('wishlistModal');
    if (modal) modal.classList.remove('active');
};

/* --- GLOBAL: SECURITY SYSTEM --- */
/* --- (User profile security modal - all pages) --- */
/* --- SECURITY SYSTEM --- */
window.openSecurity = function() {
    const modal = document.getElementById('securityModal');
    if (modal) modal.classList.add('active');
    window.closeUserSidebar();
};

window.closeSecurity = function() {
    const modal = document.getElementById('securityModal');
    if (modal) modal.classList.remove('active');
};

window.changePassword = async function() {
    const oldPass = document.getElementById('oldPassword').value;
    const newPass = document.getElementById('newPassword').value;
    
    if (!oldPass || !newPass) {
        window.showToast('Please fill both fields', 'error');
        return;
    }

    const token = localStorage.getItem('userToken');
    if (!token) {
        window.showToast('You must be logged in', 'error');
        return;
    }

    try {
        // Smart API Detection: Works locally and in production
        const getApiBaseUrl = () => {
            if (window.location.protocol === 'file:') return 'http://localhost:5000';
            const hostname = window.location.hostname;
            if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname.startsWith('192.168.') || hostname.startsWith('10.')) {
                return `${window.location.protocol}//${hostname}:5000`;
            }
            return window.location.origin;
        };
        const baseUrl = getApiBaseUrl();
        
        const response = await fetch(`${baseUrl}/api/auth/change-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ oldPassword: oldPass, newPassword: newPass })
        });

        const data = await response.json();
        if (response.ok) {
            window.showToast('Password updated successfully!', 'success');
            window.closeSecurity();
        } else {
            window.showToast(data.message || 'Failed to update password', 'error');
        }
    } catch (error) {
        console.error('Change password error:', error);
        window.showToast('Connection error', 'error');
    }
};

/* --- EDIT PROFILE --- */
window.openEditProfile = function() {
    window.closeUserSidebar();
    const editProfileModal = document.getElementById('editProfileModal');
    if (editProfileModal) {
        editProfileModal.classList.add('active');
        
        // Pre-fill the inputs with current data
        const currentName = localStorage.getItem('userName') || '';
        const currentEmail = localStorage.getItem('userEmail') || '';
        
        const nameInput = document.getElementById('editProfileName');
        const emailInput = document.getElementById('editProfileEmail');
        
        if (nameInput) nameInput.value = currentName;
        if (emailInput) emailInput.value = currentEmail;
    }
};

window.closeEditProfile = function() {
    const editProfileModal = document.getElementById('editProfileModal');
    if (editProfileModal) {
        editProfileModal.classList.remove('active');
    }
};

window.updateProfile = async function() {
    const nameInput = document.getElementById('editProfileName');
    const emailInput = document.getElementById('editProfileEmail');
    
    if (!nameInput || !emailInput) return;
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    
    if (!name || !email) {
        window.showToast('Please provide both name and email', 'error');
        return;
    }
    
    const userToken = localStorage.getItem('userToken');
    if (!userToken) {
        window.showToast('You must be logged in to update profile', 'error');
        return;
    }
    
    try {
        // Smart API Detection: Works locally and in production
        const getApiBaseUrl = () => {
            if (window.location.protocol === 'file:') return 'http://localhost:5000';
            const hostname = window.location.hostname;
            if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname.startsWith('192.168.') || hostname.startsWith('10.')) {
                return `${window.location.protocol}//${hostname}:5000`;
            }
            return window.location.origin;
        };
        const baseUrl = getApiBaseUrl();
        
        const response = await fetch(`${baseUrl}/api/auth/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userToken}`
            },
            body: JSON.stringify({ name, email })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Update local storage
            localStorage.setItem('userName', data.user.name);
            localStorage.setItem('userEmail', data.user.email);
            if (data.token) {
                localStorage.setItem('userToken', data.token); // Token might change due to email update
            }
            
            // Update UI dynamically
            if (typeof updateSidebarUI === 'function') updateSidebarUI();
            const userNameDisplay = document.getElementById('userNameDisplay');
            const userEmailDisplay = document.getElementById('userEmailDisplay');
            if (userNameDisplay) userNameDisplay.innerText = data.user.name;
            if (userEmailDisplay) userEmailDisplay.innerText = data.user.email;
            
            window.closeEditProfile();
            window.showToast('Profile updated successfully!', 'success');
        } else {
            window.showToast(data.message || 'Failed to update profile', 'error');
        }
    } catch (error) {
        console.error('Update Profile Error:', error);
        window.showToast('Failed to connect to server', 'error');
    }
};

/* --- GLOBAL: TOAST NOTIFICATIONS --- */
/* --- (Utility for all pages) --- */
window.showToast = function(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.style.position = 'fixed';
    toast.style.top = '20px';
    toast.style.right = '20px';
    toast.style.background = type === 'error' ? '#ef4444' : '#10b981';
    toast.style.color = 'white';
    toast.style.padding = '15px 25px';
    toast.style.borderRadius = '10px';
    toast.style.zIndex = '20000';
    toast.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
    toast.style.transition = 'all 0.3s';
    toast.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-circle-xmark' : 'fa-circle-check'}"></i> ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};
