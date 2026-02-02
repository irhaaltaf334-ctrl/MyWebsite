let selectedProduct = null;
let cart = [];

function openSizeMenu(button) {
    selectedProduct = button.closest('.productCard');
    document.getElementById('sizeMenu').style.display = 'block';
}

function closeSizeMenu() {
    document.getElementById('sizeMenu').style.display = 'none';
}

function addToCart() {
    const size = document.getElementById('sizeSelect').value;
    const name = selectedProduct.getAttribute('data-name');
    const price = parseFloat(selectedProduct.getAttribute('data-price'));

    cart.push({ name, price, size });
    updateCart();
    closeSizeMenu();
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartSummary = document.querySelector('.cartSummary');

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} (Size: ${item.size}) - $${item.price}`;
        cartItems.appendChild(li);
        total += item.price;
    });

    cartTotal.textContent = total;

    // Show cart only if there is at least 1 item
    if (cart.length > 0) {
        cartSummary.style.display = 'block';
    }
}
