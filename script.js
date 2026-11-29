// Cart-Code From Codehal (2025) on Youtube
// Link: https://youtu.be/u_iQn0hvrac?si=gJigcSXTMjusCyXk
const cartIcon = document.querySelector("#cart-icon");
const cart = document.querySelector(".cart");
const cartClose = document.querySelector("#cart-close");

//Toggle cart section
cartIcon.addEventListener("click", () => cart.classList.add("active"));
cartClose.addEventListener("click", () => cart.classList.remove("active"));

//Add product card to cart whenever cartButton is clicked
const addCartButtons = document.querySelectorAll(".add-cart");
addCartButtons.forEach(button => {
    button.addEventListener("click", event => {
        const productCard = event.target.closest(".product-card");
        addToCart(productCard);
    });
});

const cartContent = document.querySelector(".cart-content");
const addToCart = productCard => {
    const productImgSrc = productCard.querySelector("img").src;
    const productName = productCard.querySelector(".product-name").textContent;
    const productType = productCard.querySelector(".product-type").textContent;
    const productPrice = productCard.querySelector(".price").textContent;

    //Check if cart item alreay exists in cart
    const cartItems = cartContent.querySelectorAll(".cart-product-name");
    for (let item of cartItems) {
        if (item.textContent === productName) {
            alert("This item is already in the cart.");
            return;
        }
    }

    //Display cart info which match product info in cart box
    const cartBox = document.createElement("div");
    cartBox.classList.add("cart-box");
    cartBox.innerHTML = `
        <img src="${productImgSrc}" alt="Cleanser" width="170px" height="170px">
        <div class="cart-detail">
            <p class="cart-product-name">${productName}</p>
            <p class="cart-product-type">${productType}</p>
            <p class="cart-price">${productPrice}</p>
            <div class="cart-qnty">
                <button id="decrement">-</button>
                <span class="number">1</span>
                <button id="increment">+</button>
            </div>
        </div>
        <i class="fa-solid fa-trash cart-remove"></i>
    `;
    cartContent.appendChild(cartBox);

    cartBox.querySelector(".cart-remove").addEventListener("click", () => {
        cartBox.remove();

        //Update cart count when cart item is removed
        updateCartCount(-1);

        //Update total price when cart item is removed
        updateTotalPrice();
    });

    //Update decrement or increment
    cartBox.querySelector(".cart-qnty").addEventListener("click", event => {
        const numberElement = cartBox.querySelector(".number");
        const decrementButton = cartBox.querySelector("#decrement");
        let quantity = numberElement.textContent;

        if (event.target.id === "decrement" && quantity > 1) {
            quantity--;
            //User can't decrease if qnty = 1
            if (quantity === 1) {
                decrementButton.style.color = "#ccc";
            }
        } else if (event.target.id === "increment") {
            quantity++;
            decrementButton.style.color = "black";
        }
        numberElement.textContent = quantity;
        updateTotalPrice();
    });
    updateCartCount(1);

    updateTotalPrice();
};

let hasAlerted = false;

const updateTotalPrice = () => {
    const subtotalPriceElement = document.querySelector(".subtotal-price");
    const deliveryPriceElement = document.querySelector(".delivery-price");
    const totalPriceElement = document.querySelector(".total-price");
    const cartBoxes = cartContent.querySelectorAll(".cart-box");

    let subtotal = 0;
    let delivery_fee = 1;
    let total = 0;

    cartBoxes.forEach(cartBox => {
        const priceElement = cartBox.querySelector(".cart-price");
        const quantityElement = cartBox.querySelector(".number");
        const price = priceElement.textContent.replace("$", "");
        const quantity = quantityElement.textContent;
        subtotal += price * quantity;
    });
    //Every price stays 0 when cart box is first open and when all cart items are removed
    if (subtotal ===  0) {
        deliveryPriceElement.textContent = "$0.00";
        totalPriceElement.textContent = "$0.00";
        hasAlerted = false;
    //Free delivery for order >= 30
    } else if (subtotal >= 30) {
        deliveryPriceElement.textContent = "$0.00";
        total = subtotal;
        if (!hasAlerted) {
            alert("Free delivery!");
            //Make sure alert message doesn't appear continuously
            hasAlerted = true;
        }
    } else if (subtotal < 30) {
        deliveryPriceElement.textContent = "$1.00";
        total = subtotal + delivery_fee;
        hasAlerted = false;
    } 
    subtotalPriceElement.textContent = `$${subtotal.toFixed(2)}`;
    totalPriceElement.textContent = `$${total.toFixed(2)}`;
};

let cartItemCount = 0;
const updateCartCount = change => {
    const cartItemCountBadge = document.querySelector(".cart-item-count");
    cartItemCount += change;
    if (cartItemCount > 0) {
        cartItemCountBadge.style.visibility = "visible";
        cartItemCountBadge.textContent = cartItemCount;
    } else {
        cartItemCountBadge.style.visibility = "hidden";
        cartItemCountBadge.textContent = "";
    }
}

const buyNowButton = document.querySelector(".btn-buy");
buyNowButton.addEventListener("click", () => {
    const cartBoxes = cartContent.querySelectorAll(".cart-box");
        if (cartBoxes.length === 0) {
            alert("Your cart is empty. Please add items to your cart first.");
            return;
        }
    cartBoxes.forEach(cartBox => cartBox.remove());

    cartItemCount = 0;
    updateCartCount(0);
    updateTotalPrice();
    alert("Thank you for your purchase!")
});

//Code From: Creative Networks(2022) on Youtube
//Source: https://youtu.be/mF_uwbH0xtQ?si=xNnizmtS1bL38emO
function search() {
    let filter = document.getElementById('search-bar').value.toLowerCase().replace(/\s+/g, '');

    let items = document.querySelectorAll('.product-card');

    for(let i = 0; i <= items.length; i++) {
        let a = items[i].querySelector('.product-name'); 
        let b = items[i].querySelector('.product-type');

        let value_a = (a.textContent || a.innerText).replace(/\s+/g, '');
        let value_b = (b.textContent || b.innerText).replace(/\s+/g, '');

        //Make both product name and type searchable
        if (value_a.toLowerCase().indexOf(filter) > -1 || value_b.toLowerCase().indexOf(filter) > -1) {
            items[i].style.display = "";
        } else {
            items[i].style.display = "none";
        }
    }
}
