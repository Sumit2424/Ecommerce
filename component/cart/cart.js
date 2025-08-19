
fetch("/component/reusecomponent/navbar/navbar.html")
  .then(res => res.text())
  .then(html => {
    const host = document.getElementById("navbar");
    host.innerHTML = html;

    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      host.querySelector(".wishlist")?.classList.remove("d-none");
      host.querySelector(".cart")?.classList.remove("d-none");
    }
  });

fetch("/component/reusecomponent/navbar/footer.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("footer").innerHTML = data;
  });

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartBody = document.getElementById("cart-body"); 
const cartTotal = document.getElementById('cart-total');

function rendercart() {
    cartBody.innerHTML = ""; 
    let total = 0;

    if(cart.length === 0) {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td colspan="5" class="text-center">No items in cart</td>`;
        cartBody.appendChild(tr);
        cartTotal.textContent = `Total: $0`;
        return;
    }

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

    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}
cart.forEach(item => {
    if (!item.quantity || item.quantity < 1) {
        item.quantity = 1;
    }
});

localStorage.setItem("cart", JSON.stringify(cart));
cartBody.addEventListener("input", (e) => {
    if (e.target.classList.contains("quantity-input")) {
        const index = e.target.dataset.index;
        let value = parseInt(e.target.value);
        if (isNaN(value) || value < 1) value = 1;
        e.target.value = value;

        cart[index].quantity = value;
        localStorage.setItem("cart", JSON.stringify(cart));

        const row = e.target.closest("tr");
        row.querySelector(".subtotal").textContent = (cart[index].price * value).toFixed(2);

        let total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
        cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    }
});

cartBody.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-btn")) {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        rendercart();
    }
});

// Initial render
rendercart();
