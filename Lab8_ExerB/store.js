// =========================================
// 1. SHOPPING CART ARRAY
// =========================================

const cart = [];


// =========================================
// 2. GET HTML ELEMENTS
// =========================================

const cartCount = document.getElementById("cartCount");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");

const toastMessage = document.getElementById("toastMessage");

const toastElement = document.getElementById("cartToast");

const cartToast = new bootstrap.Toast(toastElement);


// =========================================
// 3. UPDATE CART DISPLAY
// =========================================

function updateCart() {

    // Update cart badge
    cartCount.textContent = cart.length;

    // Clear existing items
    cartItems.innerHTML = "";

    // Check whether cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <li class="list-group-item text-muted">
                Your cart is empty.
            </li>
        `;

    } else {

        // Display all products
        cart.forEach(function(item) {

            const li = document.createElement("li");

            li.className =
                "list-group-item d-flex justify-content-between align-items-center";

            const itemName = document.createElement("span");

            itemName.textContent = item.name;

            const itemPrice = document.createElement("strong");

            itemPrice.textContent =
                "RM " + item.price.toFixed(2);

            li.appendChild(itemName);

            li.appendChild(itemPrice);

            cartItems.appendChild(li);

        });

    }

    // Calculate total price
    const total = cart.reduce(function(sum, item) {

        return sum + item.price;

    }, 0);

    cartTotal.textContent =
        "RM " + total.toFixed(2);

}


// =========================================
// 4. ADD TO CART FUNCTION
// =========================================

const addButtons =
    document.querySelectorAll(".add-to-cart");


addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get product information
        const productName = button.dataset.name;

        const productPrice =
            Number(button.dataset.price);

        // Create product object
        const product = {

            name: productName,

            price: productPrice

        };

        // Add product to cart
        cart.push(product);

        // Update cart
        updateCart();

        // Show toast message
        toastMessage.textContent =
            productName + " added to your cart!";

        cartToast.show();

    });

});


// =========================================
// 5. CONTACT FORM VALIDATION
// =========================================

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    event.stopPropagation();

    // Check form validity
    if (contactForm.checkValidity()) {

        // Display success message
        document
            .getElementById("formSuccess")
            .classList.remove("d-none");

        // Reset form
        contactForm.reset();

        contactForm.classList.remove("was-validated");

    } else {

        // Display validation messages
        contactForm.classList.add("was-validated");

        document
            .getElementById("formSuccess")
            .classList.add("d-none");

    }

});


// =========================================
// 6. AUTOMATIC FOOTER YEAR
// =========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =========================================
// 7. MOBILE NAVIGATION
// =========================================

const navLinks =
    document.querySelectorAll("#menu .nav-link");


navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const menu = document.getElementById("menu");

        if (menu.classList.contains("show")) {

            bootstrap.Collapse
                .getOrCreateInstance(menu)
                .hide();

        }

    });

});