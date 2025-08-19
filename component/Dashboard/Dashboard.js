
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
let products = []; 

fetch('../../data.json')
  .then(res => res.json())
  .then(data => { 
    products = data; 
    const productGrid = document.getElementById('productGrid');

    data.forEach(product => {
      productGrid.innerHTML += `
        <div class="col-md-3 col-sm-6">
          <div class="card product-card">
            <div class="image-container">
              <img src="${product.img}" class="card-img-top" alt="${product.name}">
              <div class="icon-buttons">
                <button class="btn btn-light rounded-circle p-2 wishlist-btn" data-product-id="${product.id}">
                  <i class="bi bi-heart"></i>
                </button>
                <button class="btn btn-light rounded-circle p-2 view-btn">
                  <i class="bi bi-eye"></i>
                </button>
              </div>
              <div class="add-to-cart-bar">
                <button class="btn btn-dark w-100 add-to-cart-btn" data-product-id="${product.id}">Add To Cart</button>
              </div>
            </div>
            <div class="card-body">
              <h6 class="card-title">${product.name}</h6>
              <div class="d-flex align-items-center">
                <span class="text-danger fw-bold fs-5">$${product.price}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    });
  })
  .catch(err => console.error('Error loading products:', err));

  
document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener('click', function (event) {


    if (event.target.closest('.add-to-cart-btn')) {
      console.log("🛒 Add to Cart button clicked!");

      const btn = event.target.closest('.add-to-cart-btn');
      const id = btn.getAttribute('data-product-id');
      const productItem = products.find(p => p.id == id);

      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      if (!cart.some(item => item.id == id)) {
        cart.push(productItem);
        localStorage.setItem('cart', JSON.stringify(cart));
       ;
      } else {
        alert('Already in Cart!');
      }
    }

     
    if (event.target.closest('.wishlist-btn')) {
      console.log("Wishlist button clicked!");

      const btn = event.target.closest('.wishlist-btn');
      const id = btn.getAttribute('data-product-id');
      const productItem = products.find(p => p.id == id);

      let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
      const index = wishlist.findIndex(p => p.id == id);

      if (index > -1) {
        wishlist.splice(index, 1);
        btn.classList.remove('active');
      } else {
        wishlist.push(productItem);
        btn.classList.add('active');
      }

      localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }

  });
});



