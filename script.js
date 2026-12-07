/* JUXAR — simple JavaScript interactions */
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function() {
        mainNav.classList.toggle("show-menu");
    });
}

/* Demonstration shopping bag */
let bagItems = [];
const addButtons = document.querySelectorAll(".add-button");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartMessage = document.getElementById("cart-message");

function updateBag() {
    if (cartCount) {
        cartCount.textContent = bagItems.length;
    }
    if (cartTotal) {
        cartTotal.textContent = bagItems.length;
    }
    if (cartMessage) {
        if (bagItems.length === 0) {
            cartMessage.textContent = "Your bag is empty.";
        } else {
            cartMessage.textContent = "In your bag: " + bagItems.join(", ");
        }
    }
}

for (let i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function() {
        const itemName = addButtons[i].getAttribute("data-name");
        bagItems.push(itemName);
        updateBag();
        addButtons[i].textContent = "ADDED";
    });
}

/* Product category filters */
const filterButtons = document.querySelectorAll(".filter-button");
const productItems = document.querySelectorAll(".product-item");

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function() {
        const chosen = filterButtons[i].getAttribute("data-filter");
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active-filter");
        }
        filterButtons[i].classList.add("active-filter");
        for (let k = 0; k < productItems.length; k++) {
            const category = productItems[k].getAttribute("data-category");
            if (chosen === "all" || chosen === category) {
                productItems[k].classList.remove("hidden");
            } else {
                productItems[k].classList.add("hidden");
            }
        }
    });
}

/* Product name search */
const productSearch = document.getElementById("product-search");
if (productSearch) {
    productSearch.addEventListener("keyup", function() {
        const searchText = productSearch.value.toLowerCase();
        for (let i = 0; i < productItems.length; i++) {
            const productName = productItems[i].textContent.toLowerCase();
            if (productName.indexOf(searchText) !== -1) {
                productItems[i].classList.remove("hidden");
            } else {
                productItems[i].classList.add("hidden");
            }
        }
    });
}
