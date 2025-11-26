let cart = [];
let allProducts = [];

function addToCart(id) {
    const products = Storage.get("products");
    const p = products.find(x => x.id === id);

    cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });

    renderCart();
}

function renderCart() {
    const cartTable = document.getElementById("cartTable");
    cartTable.innerHTML = "";

    cart.forEach((item, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.name}</td>
            <td>Rs.${money(item.price)}</td>
            <td>
                <button onclick="decQty(${i})">-</button>
                ${item.qty}
                <button onclick="incQty(${i})">+</button>
            </td>
            <td>Rs.${money(item.qty * item.price)}</td>
            <td><button onclick="removeItem(${i})">Delete</button></td>
        `;
        cartTable.appendChild(tr);
    });

    updateTotal();
}

function incQty(i) { cart[i].qty++; renderCart(); }
function decQty(i) { if(cart[i].qty > 1) cart[i].qty--; renderCart(); }
function removeItem(i) { cart.splice(i, 1); renderCart(); }

function updateTotal() {
    let total = cart.reduce((s, x) => s + x.qty * x.price, 0);
    let discount = parseFloat(document.getElementById("discount").value) || 0;

    let final = total - (total * discount / 100);

    document.getElementById("totalBox").innerText = "Rs. " + money(final);
}

function completeOrder() {
    if(cart.length === 0) return alert("Cart is empty!");

    const orders = Storage.get("orders");
    const customerSelect = document.getElementById("customerSelect");
    const selectedCustomerId = customerSelect.value;
    const customers = Storage.get("customers");
    const selectedCustomer = customers.find(c => c.id === selectedCustomerId);
    const customerName = selectedCustomer ? selectedCustomer.name : "Walk-in";

    orders.push({
        id: generateId(),
        items: cart,
        total: document.getElementById("totalBox").innerText,
        customerId: selectedCustomerId,
        customerName: customerName,
        date: new Date().toLocaleString()
    });

    Storage.set("orders", orders);

    alert("Order saved!");
    cart = [];
    renderCart();
}



window.addEventListener('DOMContentLoaded', function() {
    const products = Storage.get('products');
    allProducts = products;
    const productGrid = document.getElementById('productGrid');
    const categoryFilter = document.getElementById('categoryFilter');
    
    // Populate category filter
    if(categoryFilter) {
        const categories = [...new Set(products.map(p => p.category))];
        categories.forEach(cat => {
            const opt = document.createElement('option');
            opt.value = cat;
            opt.textContent = cat;
            categoryFilter.appendChild(opt);
        });
        
        categoryFilter.addEventListener('change', filterProductsByCategory);
    }
    
  
    displayProducts(products, productGrid);
    
    const customerSelect = document.getElementById('customerSelect');
    if(customerSelect) {
        const customers = Storage.get('customers');
        customers.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c.id;
            opt.innerText = c.name + ' (' + c.phone + ')';
            customerSelect.appendChild(opt);
        });
    }
    
    const saveOrderBtn = document.getElementById('saveOrder');
    if(saveOrderBtn) saveOrderBtn.onclick = completeOrder;
    
    const clearCartBtn = document.getElementById('clearCart');
    if(clearCartBtn) clearCartBtn.onclick = () => { cart = []; renderCart(); };
    
    const discountInput = document.getElementById('discount');
    if(discountInput) discountInput.onchange = updateTotal;
});

function displayProducts(products, productGrid) {
    if(!productGrid) return;
    
    productGrid.innerHTML = '';
    
    if(products.length === 0) {
        productGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 20px; color: #999;">No products found</div>';
        return;
    }
    
    products.forEach(p => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <strong>${p.name}</strong><br>
            <small style="color: #666;">${p.category}</small><br>
            <strong style="color: #0b7a4d; font-size: 16px;">Rs. ${money(p.price)}</strong>
            <button onclick="addToCart('${p.id}')">Add to Cart</button>
        `;
        productGrid.appendChild(div);
    });
}

function filterProductsByCategory(e) {
    const category = e.target.value;
    const productGrid = document.getElementById('productGrid');
    
    let filtered = allProducts;
    if(category) {
        filtered = allProducts.filter(p => p.category === category);
    }
    
    displayProducts(filtered, productGrid);
}
