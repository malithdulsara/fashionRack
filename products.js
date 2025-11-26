// Product CRUD
const productTable = document.getElementById("productTable");
const prodId = document.getElementById("productId");
const prodName = document.getElementById("prodName");
const prodCategory = document.getElementById("prodCategory");
const prodPrice = document.getElementById("prodPrice");
const saveProductBtn = document.getElementById("saveProduct");
const clearProductBtn = document.getElementById("clearProduct");

let products = Storage.get("products");

function renderProducts() {
  products = Storage.get("products");
  productTable.innerHTML = "";
  products.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${p.name}</td><td>${p.category}</td><td>Rs. ${money(
      p.price
    )}</td>
<td>
<button onclick="editProduct('${p.id}')">Edit</button>
<button onclick="removeProduct('${p.id}')">Delete</button>
</td>`;
    productTable.appendChild(tr);
  });
}

function saveProduct() {
  const name = prodName.value.trim();
  const category = prodCategory.value.trim();
  const price = parseFloat(prodPrice.value) || 0;
  if (!name || !category) {
    alert("Fill name and category");
    return;
  }

  let list = Storage.get("products");
  if (prodId.value) {
    // update
    const i = list.findIndex((x) => x.id === prodId.value);
    if (i > -1) {
      list[i].name = name;
      list[i].category = category;
      list[i].price = price;
    }
  } else {
    // add
    list.push({ id: generateId(), name, category, price });
  }
  Storage.set("products", list);
  clearForm();
  renderProducts();
}

function editProduct(id) {
  const p = findById(Storage.get("products"), id);
  prodId.value = p.id;
  prodName.value = p.name;
  prodCategory.value = p.category;
  prodPrice.value = p.price;
}

function removeProduct(id) {
  if (!confirm("Delete this product?")) return;
  let list = Storage.get("products");
  list = list.filter((x) => x.id !== id);
  Storage.set("products", list);
  renderProducts();
}

function clearForm() {
  prodId.value = "";
  prodName.value = "";
  prodCategory.value = "";
  prodPrice.value = "0";
}

if (saveProductBtn) saveProductBtn.onclick = saveProduct;
if (clearProductBtn) clearProductBtn.onclick = clearForm;

renderProducts();
