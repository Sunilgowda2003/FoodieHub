
/* =========================================
   FOODIEHUB - COMPLETE JAVASCRIPT
   Updated Version with Food Sorting
========================================= */


/* =========================================
   1. HELPER FUNCTIONS
========================================= */

function getElement(id) {
    return document.getElementById(id);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getLocalDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function setFormStatus(element, message, type) {
    if (!element) return;

    element.textContent = message;
    element.classList.remove("success", "error");

    if (type) {
        element.classList.add(type);
    }
}


/* =========================================
   TOAST NOTIFICATION SYSTEM
========================================= */

function showToast(message, type = "success") {

    let toast = document.getElementById("foodiehub-toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "foodiehub-toast";
        toast.className = "foodiehub-toast";

        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");

        document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.className = "foodiehub-toast " + type + " show";

    clearTimeout(toast.hideTimer);

    toast.hideTimer = setTimeout(function () {

        toast.classList.remove("show");

    }, 3000);

}


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = getElement("menu-toggle");
const navLinks = getElement("nav-links");

function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {

        if (
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {
            closeMenu();
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
            menuToggle.focus();
        }

    });

    window.addEventListener("resize", function () {

        if (window.innerWidth > 800) {
            closeMenu();
        }

    });

}


/* =========================================
   3. SHOPPING CART ELEMENTS
========================================= */

const cartButtons = document.querySelectorAll(".order-btn");

const cartItemsContainer = getElement("cart-items");
const cartCount = getElement("cart-count");
const totalItemsElement = getElement("total-items");
const cartTotalElement = getElement("cart-total");

const checkoutButton = getElement("checkout-btn");
const cartButton = getElement("cart-button");

let cart = [];


/* =========================================
   4. LOAD SAVED CART
========================================= */

try {

    const savedCart = JSON.parse(
        localStorage.getItem("foodiehub-cart") || "[]"
    );

    if (Array.isArray(savedCart)) {

        cart = savedCart.filter(function (item) {

            return (
                item &&
                typeof item.id === "string" &&
                typeof item.name === "string" &&
                Number.isFinite(item.price) &&
                item.price >= 0 &&
                Number.isInteger(item.quantity) &&
                item.quantity >= 1 &&
                item.quantity <= 99
            );

        });

    }

} catch (error) {

    console.error("Unable to load saved cart:", error);

    cart = [];

}


/* =========================================
   5. SAVE CART
========================================= */

function saveCart() {

    try {

        localStorage.setItem(
            "foodiehub-cart",
            JSON.stringify(cart)
        );

        return true;

    } catch (error) {

        console.error("Unable to save cart:", error);

        alert(
            "Your cart could not be saved in this browser. " +
            "Your current cart is still visible until you refresh."
        );

        return false;

    }

}


/* =========================================
   6. ADD PRODUCTS TO CART
========================================= */

cartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const id = button.dataset.id;
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        if (
            !id ||
            !name ||
            !Number.isFinite(price) ||
            price < 0
        ) {

            alert("Invalid product details.");

            return;

        }

        const existingItem = cart.find(function (item) {
            return item.id === id;
        });

        if (existingItem) {

            if (existingItem.quantity >= 99) {

                alert("Maximum quantity reached.");

                return;

            }

            existingItem.quantity++;

        } else {

            cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });

        }

        saveCart();
        renderCart();

        showToast(name + " added to your cart! 🛒");

    });

});


/* =========================================
   7. DISPLAY CART PRODUCTS
========================================= */

function renderCart() {

    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-cart";

        emptyMessage.textContent =
            "Your cart is empty. Add something delicious!";

        cartItemsContainer.appendChild(emptyMessage);

    }

    cart.forEach(function (item) {

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        // PRODUCT INFORMATION

        const productInfo = document.createElement("div");

        const productName = document.createElement("h3");
        productName.textContent = item.name;

        const productPrice = document.createElement("p");

        productPrice.textContent =
            "₹" + (item.price * item.quantity).toFixed(2);

        productInfo.append(
            productName,
            productPrice
        );

        // QUANTITY CONTROLS

        const quantityControls = document.createElement("div");
        quantityControls.className = "quantity-controls";

        // DECREASE BUTTON

        const decreaseButton = document.createElement("button");

        decreaseButton.type = "button";
        decreaseButton.textContent = "−";

        decreaseButton.setAttribute(
            "aria-label",
            "Decrease quantity of " + item.name
        );

        decreaseButton.addEventListener("click", function () {
            updateQuantity(item.id, -1);
        });

        // QUANTITY DISPLAY

        const quantity = document.createElement("span");

        quantity.textContent = item.quantity;

        quantity.setAttribute("aria-label", "Quantity");

        // INCREASE BUTTON

        const increaseButton = document.createElement("button");

        increaseButton.type = "button";
        increaseButton.textContent = "+";

        increaseButton.setAttribute(
            "aria-label",
            "Increase quantity of " + item.name
        );

        increaseButton.addEventListener("click", function () {
            updateQuantity(item.id, 1);
        });

        // REMOVE BUTTON

        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.className = "remove-item";
        removeButton.textContent = "Remove";

        removeButton.setAttribute(
            "aria-label",
            "Remove " + item.name + " from cart"
        );

        removeButton.addEventListener("click", function () {
            removeItem(item.id);
        });

        quantityControls.append(
            decreaseButton,
            quantity,
            increaseButton,
            removeButton
        );

        cartItem.append(
            productInfo,
            quantityControls
        );

        cartItemsContainer.appendChild(cartItem);

    });

    updateCartSummary();

}


/* =========================================
   8. UPDATE QUANTITY
========================================= */

function updateQuantity(id, change) {

    const item = cart.find(function (product) {
        return product.id === id;
    });

    if (!item) return;

    const newQuantity = item.quantity + change;

    if (newQuantity <= 0) {

        cart = cart.filter(function (product) {
            return product.id !== id;
        });

    } else if (newQuantity <= 99) {

        item.quantity = newQuantity;

    } else {

        alert("Maximum quantity reached.");

        return;

    }

    saveCart();
    renderCart();

}


/* =========================================
   9. REMOVE PRODUCT
========================================= */

function removeItem(id) {

    cart = cart.filter(function (item) {
        return item.id !== id;
    });

    saveCart();
    renderCart();

}


/* =========================================
   10. UPDATE CART SUMMARY
========================================= */

function updateCartSummary() {

    const totalItems = cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);

    const totalPrice = cart.reduce(function (total, item) {
        return total + item.price * item.quantity;
    }, 0);

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    if (totalItemsElement) {
        totalItemsElement.textContent = totalItems;
    }

    if (cartTotalElement) {
        cartTotalElement.textContent =
            "₹" + totalPrice.toFixed(2);
    }

}


/* =========================================
   11. CART BUTTON NAVIGATION
========================================= */

if (cartButton) {

    cartButton.addEventListener("click", function () {

        getElement("cart")?.scrollIntoView({
            behavior: "smooth"
        });

    });

}


/* =========================================
   12. CHECKOUT
========================================= */

if (checkoutButton) {

    checkoutButton.addEventListener("click", function () {

        if (cart.length === 0) {

            alert(
                "Your cart is empty! Please add some food first."
            );

            return;

        }

        const total = cart.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);

        alert(
            "Thank you for choosing FoodieHub! ❤️\n\n" +
            "Your order total is ₹" +
            total.toFixed(2) +
            "\n\nThis is a demo checkout. " +
            "No real order has been placed."
        );

    });

}


/* =========================================
   13. CONTACT FORM VALIDATION
========================================= */

const contactForm = getElement("contact-form");

if (contactForm) {

    const contactName = getElement("contact-name");
    const contactEmail = getElement("contact-email");
    const contactPhone = getElement("contact-phone");
    const contactMessage = getElement("contact-message");
    const formStatus = getElement("form-status");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = contactName.value.trim();
        const email = contactEmail.value.trim();
        const phone = contactPhone.value.trim();
        const message = contactMessage.value.trim();

        if (name.length < 3) {

            setFormStatus(
                formStatus,
                "Please enter a name with at least 3 characters.",
                "error"
            );

            contactName.focus();
            return;

        }

        if (!isValidEmail(email)) {

            setFormStatus(
                formStatus,
                "Please enter a valid email address.",
                "error"
            );

            contactEmail.focus();
            return;

        }

        if (!/^[0-9]{10}$/.test(phone)) {

            setFormStatus(
                formStatus,
                "Please enter a valid 10-digit phone number.",
                "error"
            );

            contactPhone.focus();
            return;

        }

        if (message.length < 10) {

            setFormStatus(
                formStatus,
                "Message must contain at least 10 characters.",
                "error"
            );

            contactMessage.focus();
            return;

        }

        setFormStatus(
            formStatus,
            "Thank you, " + name +
            "! Your message has been submitted successfully. " +
            "(Demo only — no email was sent.)",
            "success"
        );

        contactForm.reset();

    });

}


/* =========================================
   14. FOOD FILTERING, SEARCH AND SORTING
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");

const foodCards = Array.from(
    document.querySelectorAll(".food-card")
);

const foodSearch = getElement("food-search");
const foodSort = getElement("food-sort");

let selectedCategory = "all";

// Preserve original menu order.
const originalFoodOrder = new Map();

foodCards.forEach(function (card, index) {
    originalFoodOrder.set(card, index);
});


function filterFood() {

    const searchText = foodSearch
        ? foodSearch.value.toLowerCase().trim()
        : "";

    const sortValue = foodSort
        ? foodSort.value
        : "default";

    let visibleCount = 0;

    // Copy the original cards.
    let sortedCards = [...foodCards];

    // LOW TO HIGH SORTING
    if (sortValue === "low-high") {

        sortedCards.sort(function (a, b) {

            const priceA = Number(
                a.querySelector(".food-card-bottom strong")
                    ?.textContent.replace(/[^\d.]/g, "") || 0
            );

            const priceB = Number(
                b.querySelector(".food-card-bottom strong")
                    ?.textContent.replace(/[^\d.]/g, "") || 0
            );

            return priceA - priceB;

        });

    }

    // HIGH TO LOW SORTING
    else if (sortValue === "high-low") {

        sortedCards.sort(function (a, b) {

            const priceA = Number(
                a.querySelector(".food-card-bottom strong")
                    ?.textContent.replace(/[^\d.]/g, "") || 0
            );

            const priceB = Number(
                b.querySelector(".food-card-bottom strong")
                    ?.textContent.replace(/[^\d.]/g, "") || 0
            );

            return priceB - priceA;

        });

    }

    // DEFAULT SORTING
    else {

        sortedCards.sort(function (a, b) {

            return originalFoodOrder.get(a) -
                   originalFoodOrder.get(b);

        });

    }


    const menuContainer = document.querySelector(".menu-container");

    if (!menuContainer) return;

    // Reorder existing cards.
    sortedCards.forEach(function (card) {
        menuContainer.appendChild(card);
    });


    // CATEGORY AND SEARCH FILTERING
    foodCards.forEach(function (card) {

        const category = card.dataset.category || "";

        const foodName =
            card.querySelector("h3")?.textContent.toLowerCase() || "";

        const description =
            card.querySelector("p")?.textContent.toLowerCase() || "";

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const matchesSearch =
            foodName.includes(searchText) ||
            description.includes(searchText);

        const isVisible =
            matchesCategory && matchesSearch;

        card.classList.toggle("hidden", !isVisible);

        if (isVisible) {
            visibleCount++;
        }

    });


    // NO RESULTS MESSAGE
    let noResults = menuContainer.querySelector(".no-results");

    if (visibleCount === 0) {

        if (!noResults) {

            noResults = document.createElement("p");

            noResults.className = "no-results";

            noResults.textContent =
                "No food items found. Try another search!";

            menuContainer.appendChild(noResults);

        }

    } else if (noResults) {

        noResults.remove();

    }
    // UPDATE MENU ITEM COUNTER
const menuCount = getElement("menu-count");

if (menuCount) {
    menuCount.textContent = visibleCount;
}

}


/* =========================================
   15. CATEGORY BUTTON EVENTS
========================================= */

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedCategory = button.dataset.category || "all";

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        filterFood();

    });

});


/* =========================================
   16. LIVE SEARCH AND PRICE SORTING
========================================= */

if (foodSearch) {

    foodSearch.addEventListener("input", filterFood);

}

if (foodSort) {

    foodSort.addEventListener("change", filterFood);

}


/* =========================================
   17. TABLE RESERVATION
========================================= */

const reservationForm = getElement("reservation-form");

if (reservationForm) {

    const reservationName = getElement("reservation-name");
    const reservationEmail = getElement("reservation-email");
    const reservationPhone = getElement("reservation-phone");
    const reservationDate = getElement("reservation-date");
    const reservationTime = getElement("reservation-time");
    const reservationGuests = getElement("reservation-guests");
    const reservationStatus = getElement("reservation-status");

    reservationDate.min = getLocalDate();

    reservationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = reservationName.value.trim();
        const email = reservationEmail.value.trim();
        const phone = reservationPhone.value.trim();
        const date = reservationDate.value;
        const time = reservationTime.value;
        const guests = reservationGuests.value;

        const today = getLocalDate();

        if (name.length < 3) {

            setFormStatus(
                reservationStatus,
                "Please enter a name with at least 3 characters.",
                "error"
            );

            reservationName.focus();
            return;

        }

        if (!isValidEmail(email)) {

            setFormStatus(
                reservationStatus,
                "Please enter a valid email address.",
                "error"
            );

            reservationEmail.focus();
            return;

        }

        if (!/^[0-9]{10}$/.test(phone)) {

            setFormStatus(
                reservationStatus,
                "Please enter a valid 10-digit phone number.",
                "error"
            );

            reservationPhone.focus();
            return;

        }

        if (!date || date < today) {

            setFormStatus(
                reservationStatus,
                "Please select today or a future date.",
                "error"
            );

            reservationDate.focus();
            return;

        }

        if (!time) {

            setFormStatus(
                reservationStatus,
                "Please select a reservation time.",
                "error"
            );

            reservationTime.focus();
            return;

        }

        // Prevent past reservation times today.
        if (date === today) {

            const selectedDateTime = new Date(date + "T" + time);
            const currentDateTime = new Date();

            if (selectedDateTime <= currentDateTime) {

                setFormStatus(
                    reservationStatus,
                    "Please select a future reservation time.",
                    "error"
                );

                reservationTime.focus();
                return;

            }

        }

        if (!guests) {

            setFormStatus(
                reservationStatus,
                "Please select the number of guests.",
                "error"
            );

            reservationGuests.focus();
            return;

        }

        setFormStatus(
            reservationStatus,
            "Thank you, " + name +
            "! Your reservation request for " +
            guests + " guest(s) on " +
            date + " at " + time +
            " has been submitted successfully. " +
            "(Demo only — no booking was stored.)",
            "success"
        );

        reservationForm.reset();

        reservationDate.min = getLocalDate();

    });

}


/* =========================================
   18. BACK TO TOP
========================================= */

const backToTop = getElement("back-to-top");

if (backToTop) {

    function updateBackToTop() {

        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

    window.addEventListener("scroll", updateBackToTop);

    updateBackToTop();

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   19. DARK MODE
========================================= */

const themeToggle = getElement("theme-toggle");


function updateThemeButton() {

    if (!themeToggle) return;

    const isDarkMode = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDarkMode ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isDarkMode ? "Enable light mode" : "Enable dark mode"
    );

    themeToggle.setAttribute(
        "title",
        isDarkMode ? "Switch to light mode" : "Switch to dark mode"
    );

}


function loadSavedTheme() {

    try {

        const savedTheme = localStorage.getItem("foodiehub-theme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");
        }

    } catch (error) {

        console.error("Unable to load saved theme:", error);

    }

}


loadSavedTheme();
updateThemeButton();


if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDarkMode =
            document.body.classList.contains("dark-mode");

        try {

            localStorage.setItem(
                "foodiehub-theme",
                isDarkMode ? "dark" : "light"
            );

        } catch (error) {

            console.error("Unable to save theme:", error);

        }

        updateThemeButton();

    });

}


/* =========================================
   20. NEWSLETTER SUBSCRIPTION
========================================= */

const newsletterForm = getElement("newsletter-form");

if (newsletterForm) {

    const newsletterEmail = getElement("newsletter-email");
    const newsletterStatus = getElement("newsletter-status");

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = newsletterEmail.value.trim();

        if (!isValidEmail(email)) {

            setFormStatus(
                newsletterStatus,
                "Please enter a valid email address.",
                "error"
            );

            newsletterEmail.focus();
            return;

        }

        let subscribers = [];

        try {

            const savedSubscribers = localStorage.getItem(
                "foodiehub-subscribers"
            );

            const parsedSubscribers = savedSubscribers
                ? JSON.parse(savedSubscribers)
                : [];

            subscribers = Array.isArray(parsedSubscribers)
                ? parsedSubscribers.filter(function (subscriber) {
                    return typeof subscriber === "string";
                })
                : [];

        } catch (error) {

            console.error("Unable to read subscribers:", error);

            setFormStatus(
                newsletterStatus,
                "Unable to access saved subscriptions.",
                "error"
            );

            return;

        }

        const alreadySubscribed = subscribers.some(function (subscriber) {

            return subscriber.toLowerCase() === email.toLowerCase();

        });

        if (alreadySubscribed) {

            setFormStatus(
                newsletterStatus,
                "This email is already subscribed.",
                "error"
            );

            return;

        }

        subscribers.push(email);

        try {

            localStorage.setItem(
                "foodiehub-subscribers",
                JSON.stringify(subscribers)
            );

        } catch (error) {

            console.error("Unable to save subscription:", error);

            setFormStatus(
                newsletterStatus,
                "Unable to save your subscription in this browser.",
                "error"
            );

            return;

        }

        setFormStatus(
            newsletterStatus,
            "Thank you! You have subscribed successfully. " +
            "(Demo only — no email service is connected.)",
            "success"
        );

        newsletterForm.reset();

    });

}


/* =========================================
   21. DYNAMIC COPYRIGHT YEAR
========================================= */

const currentYear = getElement("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   22. INITIAL PAGE SETUP
========================================= */

renderCart();
filterFood();

console.log("Welcome to FoodieHub! 🍕");



/* =========================================
   FOOD CARD DYNAMIC STAR RATINGS
========================================= */

function updateFoodRatings() {

    const ratingCards = document.querySelectorAll(".food-rating");

    ratingCards.forEach(function (ratingCard) {

        const ratingValue = Number(
            ratingCard.querySelector(".rating-value")?.textContent || 0
        );

        const starsContainer = ratingCard.querySelector(".stars");

        if (!starsContainer) return;

        const fullStars = Math.floor(ratingValue);
        const hasHalfStar = ratingValue % 1 >= 0.5;

        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        starsContainer.textContent =
            "★".repeat(fullStars) +
            (hasHalfStar ? "⯪" : "") +
            "☆".repeat(emptyStars);

        starsContainer.setAttribute(
            "aria-label",
            `${ratingValue} out of 5 stars`
        );

    });

}

updateFoodRatings();
