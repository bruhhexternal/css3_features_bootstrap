function addToCart(name, price){

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    let item =
    cart.find(x => x.name == name);

    if(item)
        item.qty++;
    else
        cart.push({
            name:name,
            price:price,
            qty:1
        });

    localStorage.setItem("cart",
    JSON.stringify(cart));

    alert(name + " Added To Cart");
}


function displayCart(){

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    let data = "";

    let total = 0;

    cart.forEach(item => {

        let itemTotal =
        item.price * item.qty;

        total += itemTotal;

        data += `
        <tr>

            <td>${item.name}</td>

            <td>₹${item.price}</td>

            <td>${item.qty}</td>

            <td>₹${itemTotal}</td>

        </tr>
        `;
    });

    document.getElementById("cartItems")
    .innerHTML = data;

    document.getElementById("grandTotal")
    .innerHTML =
    "Grand Total : ₹" + total;
}


if(document.getElementById("cartItems"))
    displayCart();