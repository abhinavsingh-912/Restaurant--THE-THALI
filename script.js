// Complete Database of all items from Bawarchi Menu and Brewed Leaf Cafe Menu
const menuData = [
    // --- BREAKFAST & CONTINENTAL ---
    { category: "Breakfast & Continental", name: "Poha", price: 99 },
    { category: "Breakfast & Continental", name: "Choice Of Paratha", price: 149 },
    { category: "Breakfast & Continental", name: "Puri With Sabji", price: 179 },
    { category: "Breakfast & Continental", name: "Stuffed Kachori With Sabji", price: 199 },
    { category: "Breakfast & Continental", name: "Toasted Bread", price: 79 },
    { category: "Breakfast & Continental", name: "Corn Flakes With Milk", price: 79 },
    { category: "Breakfast & Continental", name: "Egg To Order", price: 129 },
    { category: "Breakfast & Continental", name: "Sandwiches (Veg/Cheese/Non-veg)", price: 139 },

    // --- SOUPS & SALADS ---
    { category: "Soups & Salads", name: "Choice Of Cream Soup", price: 129 },
    { category: "Soups & Salads", name: "Sweet Corn Soup", price: 129 },
    { category: "Soups & Salads", name: "Manchow Soup", price: 139 },
    { category: "Soups & Salads", name: "Hot N Sour Soup", price: 129 },
    { category: "Soups & Salads", name: "Clear Soup", price: 129 },
    { category: "Soups & Salads", name: "Green Salad", price: 49 },
    { category: "Soups & Salads", name: "Plain Curd", price: 79 },
    { category: "Soups & Salads", name: "Pineapple Raita", price: 89 },

    // --- APPETIZERS & STARTERS ---
    { category: "Appetizers & Starters", name: "Choice Of Pakoda", price: 169 },
    { category: "Appetizers & Starters", name: "Chicken Chilli", price: 259 },
    { category: "Appetizers & Starters", name: "Chicken Lolly Pop", price: 269 },
    { category: "Appetizers & Starters", name: "Paneer Chilli", price: 249 },
    { category: "Appetizers & Starters", name: "Veg Manchurian", price: 229 },
    { category: "Appetizers & Starters", name: "Peanut Masala", price: 99 },
    { category: "Appetizers & Starters", name: "Maggie", price: 79 },

    // --- TANDOOR (KOYELE KI ANGAR SE) ---
    { category: "Tandoor Specials", name: "Ajwaini Paneer Tikka", price: 289 },
    { category: "Tandoor Specials", name: "Tandoori Chicken (Half)", price: 299 },
    { category: "Tandoor Specials", name: "Murgh Malai Kebab", price: 349 },
    { category: "Tandoor Specials", name: "Chicken Seekh Kebab", price: 249 },

    // --- MAIN COURSE VEGETARIAN ---
    { category: "Main Course (Vegetarian)", name: "Vegetable Jalfreji", price: 249 },
    { category: "Main Course (Vegetarian)", name: "Paneer Makhani", price: 279 },
    { category: "Main Course (Vegetarian)", name: "Kadhai Paneer", price: 279 },
    { category: "Main Course (Vegetarian)", name: "Dal Makhani", price: 189 },
    { category: "Main Course (Vegetarian)", name: "Dal Tadka", price: 139 },

    // --- MAIN COURSE NON-VEGETARIAN ---
    { category: "Main Course (Non-Vegetarian)", name: "Butter Chicken", price: 329 },
    { category: "Main Course (Non-Vegetarian)", name: "Chicken Handi", price: 309 },
    { category: "Main Course (Non-Vegetarian)", name: "Champaran Special Mutton", price: 339 },
    { category: "Main Course (Non-Vegetarian)", name: "Mutton Roghan Josh", price: 329 },

    // --- CHINESE, RICE & BREADS ---
    { category: "Rice, Biryani & Breads", name: "Fried Rice", price: 199 },
    { category: "Rice, Biryani & Breads", name: "Hakka Noodles", price: 199 },
    { category: "Rice, Biryani & Breads", name: "Hyderabadi Biryani", price: 249 },
    { category: "Rice, Biryani & Breads", name: "Tandoori Roti", price: 15 },
    { category: "Rice, Biryani & Breads", name: "Tandoori Naan", price: 49 },

    // --- CAFE MENU: FAST FOOD & ITALIAN ---
    { category: "Pizzas, Burgers & Pasta", name: "Classic Margarita Pizza", price: 129 },
    { category: "Pizzas, Burgers & Pasta", name: "Tandoori Paneer Tikka Pizza", price: 179 },
    { category: "Pizzas, Burgers & Pasta", name: "Arabita Pasta", price: 149 },
    { category: "Pizzas, Burgers & Pasta", name: "Darjeeling Delight Dumplings", price: 129 },
    { category: "Pizzas, Burgers & Pasta", name: "Classic Bombay Sandwich", price: 139 },
    { category: "Pizzas, Burgers & Pasta", name: "Cheese Volcano Burger", price: 169 },

    // --- BEVERAGES & DESSERTS ---
    { category: "Beverages & Desserts", name: "Bombay Cutting Chai", price: 40 },
    { category: "Beverages & Desserts", name: "Cold Coffee With Ice Cream", price: 109 },
    { category: "Beverages & Desserts", name: "Classic Lemon Mint Mojito", price: 99 },
    { category: "Beverages & Desserts", name: "Hot Chocolate Brownie With Ice Cream", price: 139 },
    { category: "Beverages & Desserts", name: "Sizzling Brownie", price: 179 }
];

// Group items by category
const groupedMenu = menuData.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
}, {});

const menuContainer = document.getElementById('dynamic-menu');

// Generate HTML for Accordion dynamically
for (const [category, items] of Object.entries(groupedMenu)) {
    
    // 1. Create Accordion Button (Header)
    const headerBtn = document.createElement('button');
    headerBtn.className = 'accordion-header';
    headerBtn.innerHTML = `${category} <span class="icon">+</span>`;
    
    // 2. Create Content Wrapper (Hidden by default)
    const contentDiv = document.createElement('div');
    contentDiv.className = 'accordion-content';

    // 3. Create Grid inside Content Wrapper
    const gridDiv = document.createElement('div');
    gridDiv.className = 'menu-grid';

    // Populate Grid with Items
    items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'menu-item';
        itemDiv.innerHTML = `
            <h3>${item.name}</h3>
            <div class="price">₹${item.price}</div>
            <button class="add-to-cart" data-name="${item.name}" data-price="${item.price}">Add to Cart</button>
        `;
        gridDiv.appendChild(itemDiv);
    });

    contentDiv.appendChild(gridDiv);
    
    // Append Header and Content to main container
    menuContainer.appendChild(headerBtn);
    menuContainer.appendChild(contentDiv);

    // 4. Add Click Event for Hide/Show functionality
    headerBtn.addEventListener('click', function() {
        // Toggle active class for styling
        this.classList.toggle('active');
        
        // Smooth slide down/up logic
        if (contentDiv.style.maxHeight) {
            contentDiv.style.maxHeight = null; // Close it
        } else {
            contentDiv.style.maxHeight = contentDiv.scrollHeight + "px"; // Open it to its full height
        }
    });
}

// --- Shopping Cart Logic ---
let cart = [];
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const checkoutButton = document.getElementById('checkout-btn');

// Delegate click event for dynamically created Add to Cart buttons
menuContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart')) {
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        cart.push({ name, price });
        updateCartUI();
        
        // Button Feedback
        const originalText = e.target.innerText;
        e.target.innerText = "Added!";
        setTimeout(() => e.target.innerText = originalText, 1000);
    }
});

// Update Cart Display
function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name}</span>
            <span>₹${item.price.toFixed(2)} 
                <button onclick="removeFromCart(${index})" style="margin-left: 15px; color: #e76f51; background: none; border: none; cursor: pointer; font-weight:bold; font-size:1.1rem;">X</button>
            </span>
        `;
        cartItemsContainer.appendChild(li);
        total += item.price;
    });
    
    cartTotalElement.innerText = total.toFixed(2);
    cartCountElement.innerText = cart.length;
}

// Global function to remove items
window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartUI();
};

// Checkout Simulation
checkoutButton.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty! Add some delicious items first.');
        return;
    }
    
    const finalTotal = cartTotalElement.innerText;
    
    alert(`Redirecting to Payment Gateway...\n\nTotal Order: ₹${finalTotal}\n\n(Note: Connect backend API to process live payments.)`);
    
    cart = [];
    updateCartUI();
});