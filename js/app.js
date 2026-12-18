/* Simple boutique order logic */
const products = [
    {
        id: 1,
        name: "ਫੁੱਲਦਾਰ ਸਰੀ",
        price: 1200,
        img: "https://picsum.photos/seed/p1/400/300"
    },
    {
        id: 2,
        name: "ਕਪੜੇ ਦੀ ਸ਼ਰਟ",
        price: 850,
        img: "https://picsum.photos/seed/p2/400/300"
    },
    {
        id: 3,
        name: "ਲੈਡੀ ਹੈਂਡਬੈਗ",
        price: 2300,
        img: "https://picsum.photos/seed/p3/400/300"
    }
];

// ---------- Cart handling ----------
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(i => i.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }
    saveCart();
}

// ---------- UI rendering ----------
function renderProducts() {
    const container = document.getElementById('productList');
    container.innerHTML = '';
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-lg shadow p-4 flex flex-col';
        card.innerHTML = `
            <img src="${p.img}" alt="${p.name}" class="rounded mb-3 h-48 object-cover">
            <h3 class="text-lg font-semibold mb-2">${p.name}</h3>
            <p class="text-gray-700 mb-3">₹ ${p.price}</p>
            <button class="mt-auto bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
                    data-id="${p.id}">ਕਾਰਟ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ</button>
        `;
        container.appendChild(card);
    });

    // Attach click listeners
    container.querySelectorAll('button[data-id]').forEach(btn => {
        btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
    });
}

function renderCart() {
    const cartDiv = document.getElementById('cartItems');
    cartDiv.innerHTML = '';
    if (cart.length === 0) {
        cartDiv.innerHTML = '<p class="text-gray-600">ਕਾਰਟ ਖਾਲੀ ਹੈ।</p>';
        document.getElementById('cartTotal').textContent = '0';
        return;
    }
    let total = 0;
    cart.forEach(item => {
        const line = document.createElement('div');
        line.className = 'flex justify-between items-center';
        line.innerHTML = `
            <span>${item.name} (x${item.qty})</span>
            <span>₹ ${item.price * item.qty}</span>
        `;
        cartDiv.appendChild(line);
        total += item.price * item.qty;
    });
    document.getElementById('cartTotal').textContent = total;
}

// ---------- Modal handling ----------
const cartModal = document.getElementById('cartModal');
const orderModal = document.getElementById('orderModal');

document.getElementById('cartBtn').addEventListener('click', () => {
    renderCart();
    cartModal.classList.remove('hidden');
});

document.getElementById('closeCart').addEventListener('click', () => {
    cartModal.classList.add('hidden');
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
    cartModal.classList.add('hidden');
    orderModal.classList.remove('hidden');
});

document.getElementById('closeOrder').addEventListener('click', () => {
    orderModal.classList.add('hidden');
});

// ---------- Order submission ----------
document.getElementById('orderForm').addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const order = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        items: cart,
        total: document.getElementById('cartTotal').textContent,
        date: new Date().toISOString()
    };
    // Simulate sending to server – just show an alert and clear cart
    alert(`ਧੰਨਵਾਦ, ${order.name}! ਤੁਹਾਡਾ ਆਰਡਰ ਮਿਲ ਗਿਆ ਹੈ।\nਕੁੱਲ: ₹ ${order.total}`);
    cart = [];
    saveCart();
    orderModal.classList.add('hidden');
    e.target.reset();
});

// ---------- Init ----------
renderProducts();
updateCartCount();