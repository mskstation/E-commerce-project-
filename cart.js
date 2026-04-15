document.addEventListener("DOMContentLoaded", function () {

    let cartBox = document.getElementById("cartItems");

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function displayCart() {
        cartBox.innerHTML = "<h2>My Cart</h2>";

        cart.forEach((item, index) => {
            cartBox.innerHTML += `
                <div style="border:1px solid black; margin:10px; padding:10px;">
                    <img src="${item.img}" width="100">
                    <p>${item.name}</p>
                    <p>${item.price}</p>
                    <button onclick="removeItem(${index})">Remove ❌</button>
                </div>
            `;
        });
    }

      function showCart() {
        cartBox.innerHTML = "<h2>My Cart</h2>";

        cart.forEach((item, index) => {
            cartBox.innerHTML += `
                <div style="border:1px solid black; margin:10px; padding:10px;">
                    <img src="${item.img}" width="100">
                    <p>${item.name}</p>
                    <p>${item.price}</p>
                    <button onclick="removeItem(${index})">Remove ❌</button>
                </div>
            `;
        });
    }

    window.removeItem = function (index) {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    };

    displayCart();

});