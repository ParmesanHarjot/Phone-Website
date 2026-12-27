let cartCount = 0;

function addToCart ()  {
    cartCount++;
    document.getElementById("cart").innerHTML =
    "Cart: " + cartCount;
    alert("Product added to cart");
}