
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

let user = JSON.parse(localStorage.getItem("user")) || {};
let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("first-name").value = user.firstName || "";
document.getElementById("company-name").value = user.companyName || "";
document.getElementById("street-address").value = user.street || "";
document.getElementById("apartment").value = user.apartment || "";
document.getElementById("city").value = user.city || "";
document.getElementById("phone-number").value = user.phone || "";
document.getElementById("email-address").value = user.email || "";

document.getElementById("billing-form").addEventListener("input", () => {
  let updatedUser = {
    firstName: document.getElementById("first-name").value,
    companyName: document.getElementById("company-name").value,
    street: document.getElementById("street-address").value,
    apartment: document.getElementById("apartment").value,
    city: document.getElementById("city").value,
    phone: document.getElementById("phone-number").value,
    email: document.getElementById("email-address").value,
  };

  if (document.getElementById("save-info").checked) {
    localStorage.setItem("user", JSON.stringify(updatedUser));
  }
});

document.addEventListener("DOMContentLoaded", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const cartSummary = document.getElementById("cart-summary");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartTotal = document.getElementById("cart-total");

  if (cart.length === 0) {
    cartSummary.innerHTML = "<p class='text-muted'>Your cart is empty</p>";
    return;
  }

  cartSummary.innerHTML = cart.map(item => `
    <div class="d-flex justify-content-between align-items-center mb-2">
      <span>${item.name} (x${item.quantity})</span>
      <span>$${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join("");

  let subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartTotal.textContent = `$${subtotal.toFixed(2)}`;
});

cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");
const couponRow = document.getElementById("coupon-discount-row");
const couponAmount = document.getElementById("coupon-discount-amount");

function generateCoupon(firstName) {
  let first4 = firstName.substring(0, 4).toUpperCase();
  let mid = "DEVIT";

  let today = new Date();
  let year = today.getFullYear();
  let month = today.getMonth() + 1;

  let fy = (month >= 4)
    ? year.toString().slice(2) + (year + 1).toString().slice(2)
    : (year - 1).toString().slice(2) + year.toString().slice(2);

  let monthAbbr = today.toLocaleString("default", { month: "short" }).toUpperCase();

  return `${first4}${mid}${fy}${monthAbbr}`;
}

document.querySelector("#coupon-input-group button").addEventListener("click", () => {
  let input = document.querySelector("#coupon-input-group input").value.trim().toUpperCase();
  let generated = generateCoupon(user.firstName || "USER");

  if (input === generated) {
    let subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    let discount = subtotal * 0.3;
    let total = subtotal - discount;

    couponRow.style.display = "flex";
    couponAmount.textContent = `-$${discount.toFixed(2)}`;
    cartTotal.textContent = `$${total.toFixed(2)}`;

    alert("Coupon applied successfully!");
  } else {
    alert("Invalid coupon code. Try again.");
  }
});


document.getElementById("place-order").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Order placed successfully!");
});
