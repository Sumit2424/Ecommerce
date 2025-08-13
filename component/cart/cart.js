fetch("/component/reusecomponent/navbar/navbar.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("navbar").innerHTML = data;
    });



fetch("/component/reusecomponent/navbar/footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    });


let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartBody = document.getElementById("cartBody");
const cartTotal = document.getElementById('cart-total');

function rendercart(){
    cartBody.innerHTML = ""; 
    let total = 0;

    cart.forEach((product, index) => {
        const subtotal = product.price * product.quantity;
        total += subtotal;

        const tr = document.createElement("tr");
         tr.innerHTML = `
            <td class="d-flex align-items-center">
                <img src="${product.img}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: contain; margin-right: 10px;">
                <span>${product.name}</span>
            </td>
            <td>$${product.price}</td>
            <td>
                <input type="number" min="1" value="${product.quantity}" class="form-control quantity-input" data-index="${index}" style="width: 70px;">
            </td>
            <td>$<span class="subtotal">${subtotal}</span></td>
            <td>
                <button class="btn btn-sm btn-danger remove-btn" data-index="${index}">&times;</button>
            </td>
        `;
        cartBody.appendChild(tr);
    });

    cartTotal.innerHTML = `Total: $${total.toFixed(2)}`;
}

rendercart();