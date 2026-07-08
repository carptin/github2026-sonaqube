let cart = 0;

function addToCart(product){

    cart++;

    document.getElementById("cart-count").innerText = cart;

    alert(product + " added to cart!");
}