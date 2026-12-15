// FOOD DATA

const foods = [

    {
        id: 1,
        name: "Chicken Burger",
        category: "Burger",
        price: 1200,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
        description: "Delicious crispy chicken burger"
    },

    {
        id: 2,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 2500,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
        description: "Fresh cheese and special sauce"
    },

    {
        id: 3,
        name: "Chicken Biriyani",
        category: "Biriyani",
        price: 1800,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500",
        description: "Traditional chicken biriyani"
    },

    {
        id: 4,
        name: "French Fries",
        category: "Burger",
        price: 650,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
        description: "Crispy golden french fries"
    },

    {
        id: 5,
        name: "Chicken Pizza",
        category: "Pizza",
        price: 2800,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500",
        description: "Special chicken pizza"
    },

    {
        id: 6,
        name: "Mango Juice",
        category: "Drinks",
        price: 450,
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500",
        description: "Fresh mango juice"
    },

    {
        id: 7,
        name: "Beef Burger",
        category: "Burger",
        price: 1500,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500",
        description: "Juicy beef burger"
    },

    {
        id: 8,
        name: "Special Biriyani",
        category: "Biriyani",
        price: 2200,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500",
        description: "Special restaurant biriyani"
    }

];


// CART

let cart = [];


// DISPLAY FOOD

function displayFoods(items) {

    const foodGrid = document.getElementById("foodGrid");

    foodGrid.innerHTML = "";

    if (items.length === 0) {
        foodGrid.innerHTML = "<p>No food items found.</p>";
        return;
    }

    items.forEach(food => {

        foodGrid.innerHTML += `

            <div class="food-card">

                <img src="${food.image}" alt="${food.name}">

                <div class="food-details">

                    <h3>${food.name}</h3>

                    <p>${food.description}</p>

                    <div class="food-bottom">

                        <span class="food-price">
                            Rs. ${food.price.toLocaleString()}
                        </span>

                        <button class="add-btn"
                        onclick="addToCart(${food.id})">

                            <i class="fas fa-plus"></i> Add

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// FILTER FOOD

function filterFood(category) {

    document.querySelectorAll(".filter-buttons button")
        .forEach(btn => btn.classList.remove("active"));

    const buttons = document.querySelectorAll(".filter-buttons button");

    buttons.forEach(btn => {
        if (btn.textContent.trim().toLowerCase() === category.toLowerCase()
            || (category === "All" && btn.textContent.trim() === "All")) {
            btn.classList.add("active");
        }
    });

    const filtered = category === "All"
        ? foods
        : foods.filter(food => food.category === category);

    displayFoods(filtered);

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });

}


// ADD TO CART

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();

}


// UPDATE CART

function updateCart() {

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    document.getElementById("cartCount").textContent = count;

}


// SHOW CART

function showCart() {

    const modal = document.getElementById("cartModal");

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty!</p>";

    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `

            <div class="cart-row">

                <div>
                    <h4>${item.name}</h4>
                    <p>Rs. ${item.price.toLocaleString()}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <button onclick="removeItem(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>

            </div>

        `;

    });

    document.getElementById("cartTotal").textContent =
        total.toLocaleString();

    modal.style.display = "flex";

}


// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    updateCart();

    showCart();

}


// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

    showCart();

}


// CLOSE CART

function closeCart() {

    document.getElementById("cartModal").style.display = "none";

}


// CHECKOUT

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let message = "Hello! I want to place this food order:\n\n";

    let total = 0;

    cart.forEach(item => {

        message += `${item.name} x ${item.quantity} = Rs. ${item.price * item.quantity}\n`;

        total += item.price * item.quantity;

    });

    message += `\nTotal: Rs. ${total}`;

    alert(message + "\n\nDemo order created successfully!");

    cart = [];

    updateCart();

    closeCart();

}


// SEARCH

function toggleSearch() {

    document.getElementById("searchBox").classList.toggle("show");

}


function searchFood() {

    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const results = foods.filter(food =>
        food.name.toLowerCase().includes(search) ||
        food.category.toLowerCase().includes(search)
    );

    displayFoods(results);

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });

}


// MOBILE MENU

function toggleMenu() {

    document.getElementById("navLinks")
        .classList.toggle("show");

}


// INITIALIZE

displayFoods(foods);