let orders =
JSON.parse(
localStorage.getItem("orders")
) || [];

let container =
document.getElementById("orders");

orders.forEach(order=>{

    container.innerHTML += `
    <div>

        <h3>${order.customer}</h3>

        <p>${order.phone}</p>

        <p>${order.address}</p>

        <p>Total: ₹${order.total}</p>

        <p>${order.date}</p>

        <hr>

    </div>
    `;
});