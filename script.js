function toggleCart(){

    document
    .getElementById("cart-sidebar")
    .classList.toggle("active");

}
// Cart Array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add To Cart Function
function addToCart(name, price){ 

  //alert("Add To Cart Clicked");
  

    const existingItem = cart.find(
        item => item.name === name
    );

    if(existingItem){
        existingItem.quantity++;
    } else {
        cart.push({
            name,
            price,
            quantity: 1
        });
    }

    updateCart();
    saveCart();
}
// increase function 
function increaseQuantity(index){
    cart[index].quantity++;
    updateCart();
    saveCart();
}
 // decrease function 
function decreaseQuantity(index){

    if(cart[index].quantity > 1){
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    updateCart();
    saveCart();
}

function removeItem(index){

    cart.splice(index, 1);

    updateCart();
    saveCart();
}

function clearCart(){

    if(confirm("Are you sure you want to clear the cart?"))

    cart = [];

    updateCart();
    saveCart();
}

function checkout(){

    if(cart.length === 0){
        alert("🛒 Your cart is empty!");
        return;
    }
     document
    .getElementById("order-form")
    .style.display = "block";
} 
let total = cart.reduce(
    (sum, item) => sum + (item.price * item.quantity),
    0
);

let confirmOrder = confirm(
    `Your total is ₹${total}\n\nProceed to place order?`
);

if(confirmOrder){

    alert("🎉 Order Placed Successfully!");

    cart = [];

    updateCart();
    saveCart();
}



// Update Cart
function updateCart(){

    console.log(cart);

    let cartItems =
    document.getElementById("cart-items");

    let totalPrice =
    document.getElementById("total-price");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

    total += item.price * item.quantity;

    cartItems.innerHTML += `
    <li>
        ${item.name} - ₹${item.price}
        <button onclick="decreaseQuantity(${index})">-</button>

            <span>${item.quantity}</span>

            <button onclick="increaseQuantity(${index})">+</button>

            = ₹${item.price * item.quantity}
        </li>
        `;
    });

    totalPrice.textContent = total;

let count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
);

document.getElementById("cart-count").textContent = count;
}


// Existing Code
function showMessage(){
    alert("Thank you for choosing Tasty Bites! 🍕");
}

     const form = document.getElementById("contactForm");

    if(form){

       form.addEventListener("submit", function(e){

        e.preventDefault();

        alert("Message Sent Successfully! ✅");

        this.reset();

    });

}
window.addEventListener("click", function(e){

    const cartSidebar = document.getElementById("cart-sidebar");

    const icon = document.querySelector(".cart-icon");

    if(
        !cartSidebar.contains(e.target) &&
        !icon.contains(e.target)
    ){
        cartSidebar.classList.remove("active");
    }

});

updateCart();
displayReviews("Pizza");
displayReviews("Burger");
displayReviews("Pasta");
displayReviews("Noodles");
displayReviews("Chocolate Cake");
displayReviews("Cold Coffee");
displayReviews("Japenese Noodles");
displayReviews("Vanila IceCream");
displayReviews("Samosa");

// Review System

function addReview(foodName){

    let reviewId =
    "review-" + foodName.replace(/\s/g, "");

    let ratingId =
    "rating-" + foodName.replace(/\s/g, "");

    let reviewsId =
    "reviews-" + foodName.replace(/\s/g, "");

    let reviewInput =
    document.getElementById(reviewId);

    let rating =
    document.getElementById(ratingId);

    let reviewsList =
    document.getElementById(reviewsId);

    if(!reviewInput || !rating || !reviewsList){
        alert("Review elements not found!");
        return;
    }

    let reviewText = reviewInput.value.trim();

    if(reviewText === ""){
        alert("Please write a review!");
        return;
    }

    let reviews =
    JSON.parse(
        localStorage.getItem("reviews-" + foodName)
    ) || [];

    reviews.push({
        rating: rating.value,
        review: reviewText
    });

    localStorage.setItem(
        "reviews-" + foodName,
        JSON.stringify(reviews)
    );

    reviewInput.value = "";

    displayReviews(foodName);
}


function displayReviews(foodName){

    let reviewsId =
    "reviews-" + foodName.replace(/\s/g, "");

    let reviewsList =
    document.getElementById(reviewsId);

    if(!reviewsList) return;

    let reviews =
    JSON.parse(
        localStorage.getItem("reviews-" + foodName)
    ) || [];

    reviewsList.innerHTML = "";

    reviews.forEach(item => {

        reviewsList.innerHTML += `
            <li>
                ⭐ ${item.rating}/5 - ${item.review}
            </li>
        `;

    });
}

// search function
function searchFood(){

    let input =
    document.getElementById("search-food")
    .value
    .toLowerCase();

    let cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {

        let foodName =
        card.querySelector("h3")
        .textContent
        .toLowerCase();

        if(foodName.includes(input)){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
} 

// filter function

function filterFood(category){

    let cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {

        if(
            category === "all" ||
            card.dataset.category === category
        ){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}
// placeorder function

function placeOrder(){

    let name =
    document.getElementById("customer-name").value;

    let phone =
    document.getElementById("customer-phone").value;

    let address =
    document.getElementById("customer-address").value;

    let payment =
    document.querySelector(
        'input[name="payment"]:checked'
    );

    if(name === "" || phone === "" || address === ""){
        alert("⚠ Please fill all delivery details!");
        return;
    }

    if(!payment){
        alert("⚠ Please select a payment method!");
        return;
    }

    let total = cart.reduce(
        (sum, item) => sum + (item.price * item.quantity),
        0
    );

    let confirmOrder = confirm(
        `Order Total: ₹${total}\n\nPayment: ${payment.value}\n\nPlace Order?`
    );

    if(confirmOrder){

        alert(
            `🎉 Order Placed Successfully!\n\n` +
            `Name: ${name}\n` +
            `Payment: ${payment.value}`
        );

       
function startOrderTracking(){

    document
    .getElementById("tracking-section")
    .style.display = "block";

    document
    .getElementById("step1")
    .classList.add("active");

    setTimeout(() => {

        document
        .getElementById("step2")
        .classList.add("active");

    }, 5000);

    setTimeout(() => {

        document
        .getElementById("step3")
        .classList.add("active");

    }, 10000);

    setTimeout(() => {

        document
        .getElementById("step4")
        .classList.add("active");

        alert("🎉 Order Delivered Successfully!");

    }, 15000);
}
cart = [];

        updateCart();
        saveCart();

        document.getElementById("order-form").style.display = "none";

        document.getElementById("customer-name").value = "";
        document.getElementById("customer-phone").value = "";
        document.getElementById("customer-address").value = "";
    }
}