let products = [];
let autoId = 1;

let productForm = document.getElementById("product-form");
let productCode = document.getElementById("product-code");
let productName = document.getElementById("product-name");
let productPrice = document.getElementById("product-price");

productForm.addEventListener(`submit`, createProducts);

function createProducts(e) {
  e.preventDefault();
  let newProduct = {
    number: autoId++,
    id: productCode.value,
    name: productName.value.trim(),
    price: productPrice.value.toLocaleString("vi-VN"),
  };
  products.push(newProduct);
  productForm.reset();
  localStorage.setItem(`product`, JSON.stringify(products));
  renderProducts();
}

function renderProducts() {
  let list = products;
  addNewBodyTable.innerHTML = "";
  list.forEach(function (product) {
    let addNewValue = document.innerHTML("tr");
    addNewValue.innerHTML = `
        <td>${product.number}</td>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>
            <button onclick="editProduct(${product.id})">Sửa</button>
            <button onclick="deleteProduct(${product.id})">Xóa</button>
        </td>`;
    addNewBodyTable.appendChild(addNewValue);
  });
}
