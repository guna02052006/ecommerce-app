const products = [

     { id: 1, name: "Laptop", price: 50000 },

    { id: 2, name: "Mobile", price: 20000 },

    { id: 3, name: "Headphones", price: 3000 },

    { id: 4, name: "Smart Watch", price: 5000 },

    { id: 5, name: "Keyboard", price: 1500 },

    { id: 6, name: "Mouse", price: 800 },

    { id: 7, name: "Gaming Chair", price: 12000 },

    { id: 8, name: "Monitor", price: 10000 },

    { id: 9, name: "Speaker", price: 2500 },

    { id: 10, name: "Power Bank", price: 1800 },

    { id: 11, name: "Camera", price: 45000 },

    { id: 12, name: "Printer", price: 7000 },

    { id: 13, name: "Tablet", price: 15000 },

    { id: 14, name: "USB Drive", price: 700 },

    { id: 15, name: "Wireless Mouse", price: 1200 },

    { id: 15, name: "Router", price: 2200 }

];

const productList = document.getElementById("productList");

if(productList) {

    products.forEach(product => {

        const div = document.createElement("div");

        div.className = "product";

        div.innerHTML = `

            <h2>${product.name}</h2>

            <p>Price: ₹${product.price}</p>

            <button onclick="addToCart(${product.id})">

                Add To Cart

            </button>

        `;

        productList.appendChild(div);

    });

}

function addToCart(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(p => p.id === id);

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart");

}
const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

savedProducts.forEach((product, index) => {

    const div = document.createElement("div");

    div.className = "product";

    div.innerHTML = `

        <h2>${product.name}</h2>

        <p>Price: ₹${product.price}</p>

        <button onclick="addToCart(${100 + index})">

            Add To Cart

        </button>

    `;

    productList.appendChild(div);

});