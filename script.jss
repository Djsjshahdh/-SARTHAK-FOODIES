let total = 0;

function addToCart(name,price){

let cart = document.getElementById("cartItems");

let li = document.createElement("li");

li.innerText = name + " - ₹" + price;

cart.appendChild(li);

total = total + price;

document.getElementById("total").innerText = total;

}

function orderNow(){

if(total == 0){

alert("Your cart is empty");

}

else{

alert("Order placed successfully!");

}

}