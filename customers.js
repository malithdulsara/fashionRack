const customerTable = document.getElementById('customerTable');
const custId = document.getElementById('customerId');
const custName = document.getElementById('custName');
const custPhone = document.getElementById('custPhone');
const custEmail = document.getElementById('custEmail');

function renderCustomers(){
    const customers = Storage.get("customers");
    customerTable.innerHTML = "";

    customers.forEach(c => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${c.name}</td>
            <td>${c.phone}</td>
            <td>${c.email}</td>
            <td>
                <button onclick="editCustomer('${c.id}')">Edit</button>
                <button onclick="deleteCustomer('${c.id}')">Delete</button>
            </td>`;
        customerTable.appendChild(tr);
    });
}

function saveCustomer(){
    const name = custName.value.trim();
    const phone = custPhone.value.trim();
    const email = custEmail.value.trim();

    if(!name || !phone || !email){
        alert("Please fill all fields!");
        return;
    }

    let customers = Storage.get("customers");

    if(custId.value){
        const i = customers.findIndex(x => x.id === custId.value);
        customers[i].name = name;
        customers[i].phone = phone;
        customers[i].email = email;
    } else {
        customers.push({ 
            id: generateId(), 
            name, 
            phone, 
            email 
        });
    }

    Storage.set("customers", customers);
    clearCustomerForm();
    renderCustomers();
}

function editCustomer(id){
    const customers = Storage.get("customers");
    const c = customers.find(x => x.id === id);

    custId.value = c.id;
    custName.value = c.name;
    custPhone.value = c.phone;
    custEmail.value = c.email;
}

function deleteCustomer(id){
    if(!confirm("Delete this customer?")) return;

    let customers = Storage.get("customers");
    customers = customers.filter(x => x.id !== id);

    Storage.set("customers", customers);
    renderCustomers();
}

function clearCustomerForm(){
    custId.value = "";
    custName.value = "";
    custPhone.value = "";
    custEmail.value = "";
}

const saveCustomerBtn = document.getElementById('saveCustomer');
const clearCustomerBtn = document.getElementById('clearCustomer');
if(saveCustomerBtn) saveCustomerBtn.onclick = saveCustomer;
if(clearCustomerBtn) clearCustomerBtn.onclick = clearCustomerForm;

renderCustomers();
