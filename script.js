document.addEventListener("DOMContentLoaded", function () {

    let products = document.querySelectorAll(".productdetails");

    products.forEach(product => {

        let btn = product.querySelector(".add");

        btn.addEventListener("click", (e) => {
            e.stopPropagation();

            let img = product.querySelector("img").src;
            let name = product.querySelector(".name").innerText;
            let price = product.querySelector(".price").innerText;

            let item = { img, name, price };

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            cart.push(item);

            localStorage.setItem("cart", JSON.stringify(cart));
            alert("Item Added to Cart 🛒");
        });

    });

});
let sortSelect = document.getElementById("sort");

sortSelect.addEventListener("change", () => {

    let products = Array.from(document.querySelectorAll(".productdetails"));

    products.sort((a, b) => {

        let priceA = parseFloat(a.querySelector(".price").innerText.replace("$", ""));
        let priceB = parseFloat(b.querySelector(".price").innerText.replace("$", ""));

        if (sortSelect.value === "low") {
            return priceA - priceB;
        } else if (sortSelect.value === "high") {
            return priceB - priceA;
        }

    });

    let container = document.querySelector(".products");

    container.innerHTML = "";

    products.forEach(item => {
        container.appendChild(item);
    });

});
let allProducts = document.querySelectorAll(".productdetails");

function filterProducts(category) {

    allProducts.forEach(product => {

        let type = product.getAttribute("data-category");

        if (category === "all" || type === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}
let wishlist = [];

function addToWishlist(product) {

    let img = product.querySelector("img").src;
    let name = product.querySelector(".name").innerText;
    let price = product.querySelector(".price").innerText;

    wishlist.push({ img, name, price });

    alert("Added to Wishlist ❤️");
}
function showWishlist() {

    let container = document.querySelector(".products");

    container.innerHTML = "";

    wishlist.forEach(item => {
        container.innerHTML += `
            <div class="productdetails">
                <img src="${item.img}">
                <p>${item.name}</p>
                <p>${item.price}</p>
            </div>
        `;
    });

}