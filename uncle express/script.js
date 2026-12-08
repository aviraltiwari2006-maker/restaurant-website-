

// UNCLE EXPRESS - MENU SEARCH AND FILTERS

const searchInput = document.getElementById("menuSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

// Function to display matching menu items
function updateMenu() {

    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    menuCards.forEach(card => {

        const dishName = card.textContent.toLowerCase();
        const category = card.getAttribute("data-category");

        const matchesSearch = dishName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";
}


// SEARCH FUNCTION
searchInput.addEventListener("input", updateMenu);


// CATEGORY FILTER FUNCTION
filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.getAttribute("data-category");

        updateMenu();

    });

});


// CART COUNTER
let cartCount = 0;

const cartButtons = document.querySelectorAll(".add-cart");
const cartCounter = document.getElementById("cartCount");

cartButtons.forEach(button => {

    button.addEventListener("click", function() {

        cartCount++;

        cartCounter.textContent = cartCount;

        this.textContent = "Added ✓";

        setTimeout(() => {
            this.textContent = "Add +";
        }, 1000);

    });

});
