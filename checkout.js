/* --- CHECKOUT PAGE LOGIC --- */
/* --- (Specific to checkout.html) --- */
document.addEventListener("DOMContentLoaded", function () {
    const orderItemsContainer = document.getElementById("orderItems");
    const orderTotalElem = document.getElementById("orderTotal");
    const checkoutForm = document.getElementById("checkoutForm");
    const successModal = document.getElementById("successModal");

    // Load cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        // If cart is empty, redirect back to home
        window.location.href = 'home.html';
        return;
    }

    function renderSummary() {
        orderItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item) => {
            // Extract numeric value from string like "55 EGP"
            const priceMatch = item.price.match(/[\d.]+/);
            const priceVal = priceMatch ? parseFloat(priceMatch[0]) : 0;
            total += priceVal;

            const itemDiv = document.createElement('div');
            itemDiv.className = 'order-summary-item';
            itemDiv.innerHTML = `
                <div>
                    <span style="font-weight: 600;">${item.name}</span>
                    <br>
                    <small style="color: #777;">Quantity: 1</small>
                </div>
                <span style="font-weight: 700;">${item.price}</span>
            `;
            orderItemsContainer.appendChild(itemDiv);
        });

        orderTotalElem.innerText = `${total.toFixed(2)} EGP`;
    }

    renderSummary();

    // Handle Form Submission
    checkoutForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // Basic validation (browser already handles 'required')
        const name = document.getElementById("fullName").value;
        const phone = document.getElementById("phoneNumber").value;
        const address = document.getElementById("address").value;
        const payment = document.querySelector('input[name="payment"]:checked').value;

        const orderData = {
            customerName: name,
            customerPhone: phone,
            customerAddress: address,
            customerEmail: document.getElementById("email").value,
            items: cart,
            totalPrice: orderTotalElem.innerText,
            paymentMethod: payment
        };

        // Send Order to Backend
        const userToken = localStorage.getItem('userToken');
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

        fetch(`${baseUrl}/api/orders`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userToken}`
            },
            body: JSON.stringify(orderData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                console.log("Order Placed Successfully:", data.order);
                // Clear Cart
                localStorage.removeItem('cart');
                // Show Success Modal
                successModal.classList.add('active');
            } else {
                alert('Error placing order: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Order Error:', error);
            alert('Failed to connect to server. Please try again.');
        });
    });
});
