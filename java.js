

// SHOPPING CART
let cart = [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    displayCart();
}

// DISPLAY CART ITEMS
function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    cart.forEach(function(item, index) {

        total += item.price;

        cartItems.innerHTML += `
            <p>
                ${item.name} - ${item.price} ETB
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;
    });

    totalElement.innerHTML = "Total: " + total + " ETB";
}

// REMOVE ITEM
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}

// PLACE ORDER
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = 0;

    cart.forEach(function(item) {
        total += item.price;
    });

    alert(
        "Your demo order has been prepared. Total: "
        + total + " ETB. Contact the shop to complete it."
    );

    cart = [];

    displayCart();
}

// CONTACT FORM
document.getElementById("contact-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting Ruby Roast!");

    this.reset();
});
