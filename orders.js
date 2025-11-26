const ordersTable = document.getElementById('ordersTable');

function renderOrders(){
    const orders = Storage.get('orders');
    ordersTable.innerHTML = '';

    orders.forEach((o, idx) => {
        const tr = document.createElement('tr');
        const customerName = o.customerName || (o.customerId ? getCustomerName(o.customerId) : 'Walk-in');
        tr.innerHTML = `
            <td>${idx + 1}</td>
            <td>${o.date}</td>
            <td>${customerName}</td>
            <td>${o.total}</td>
            <td>
                <button onclick="viewOrder(${idx})">View</button>
                <button onclick="removeOrder(${idx})" style="background: #f44336; color: white;">Delete</button>
            </td>
        `;
        ordersTable.appendChild(tr);
    });
}

function getCustomerName(customerId) {
    const customers = Storage.get('customers');
    const customer = customers.find(c => c.id === customerId);
    return customer ? customer.name : 'Unknown';
}

function viewOrder(idx){
    const orders = Storage.get('orders');
    const order = orders[idx];
    
    let details = 'Order #' + (idx + 1) + '\n\n';
    details += 'Date: ' + order.date + '\n';
    details += 'Customer: ' + (order.customerName || 'Walk-in') + '\n';
    details += 'Total: ' + order.total + '\n\n';
    details += 'Items:\n';
    
    order.items.forEach(item => {
        details += item.name + ' x' + item.qty + ' = Rs.' + (item.qty * item.price).toFixed(2) + '\n';
    });
    
    alert(details);
}

function removeOrder(idx){
    if(!confirm('Are you sure you want to delete Order #' + (idx + 1) + '?\n\nThis action cannot be undone!')) {
        return;
    }

    let orders = Storage.get('orders');
    orders.splice(idx, 1);
    Storage.set('orders', orders);
    
    alert('Order deleted successfully!');
    renderOrders();
}

renderOrders();
