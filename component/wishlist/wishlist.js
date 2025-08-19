
fetch("/component/reusecomponent/navbar/navbar.html")
  .then(res => res.text())
  .then(html => {
    const host = document.getElementById("navbar");
    host.innerHTML = html;

    // run AFTER injection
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


const container = document.getElementById('wishlist-body');

let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function renderWishlist() {
  container.innerHTML = ''; 
  let row;

  if (wishlist.length === 0) {
    container.innerHTML = `<p class="text-center mt-5">Your wishlist is empty.</p>`;
    return;
  }

  wishlist.forEach((product, index) => {
    // Create a new row every 4 items
    if (index % 4 === 0) {
      row = document.createElement('div');
      row.className = "row mb-3";
      container.appendChild(row);
    }

    const col = document.createElement('div');
    col.className = "col-md-3 col-sm-6 mb-4";
    col.innerHTML = `
      <div class="card h-100">
        <img src="${product.img}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: contain;">

        <div class="text-center mb-3 w-100 bg-dark text-white fw-bold">
          <button class="btn text-white add-to-cart-btn w-100" data-id="${product.id}">
            Add to Cart
          </button>
        </div>

        <div class="card-body d-flex flex-column justify-content-between">
          <h6 class="card-title">${product.name}</h6>
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-bold text-danger">$${product.price}</span>
            <button class="btn btn-sm btn-outline-danger remove-btn" data-id="${product.id}">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    row.appendChild(col);
  });
}
renderWishlist();
let allProducts = [];

async function loadProducts() {
  try {
    const response = await fetch('../../../data.json');
    if (!response.ok) throw new Error('Failed to fetch products');

    allProducts = await response.json();

    // After fetching, render Just For You
    renderJustForYou();
  } catch (error) {
    console.error('Error loading products:', error);
  }
}


loadProducts();
const productContainer = document.getElementById('justforyoubody');

function renderJustForYou() {
  productContainer.innerHTML = ''; 
  let row;

 
  const justForYouProducts = allProducts.filter(product =>
    !wishlist.some(w => w.id == product.id)
  );

  if (justForYouProducts.length === 0) {
    productContainer.innerHTML = `<p class="text-center mt-5">No products to show.</p>`;
    return;
  }

  justForYouProducts.forEach((product, index) => {
    
    if (index % 4 === 0) {
      row = document.createElement('div');
      row.className = "row mb-3";
      productContainer.appendChild(row);
    }

    const col = document.createElement('div');
    col.className = "col-md-3 col-sm-6 mb-4";
    col.innerHTML = `
      <div class="card h-100">
        <img src="${product.img}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: contain;">

        <div class="text-center mb-3 w-100 bg-dark text-white fw-bold">
          <button class="btn text-white add-to-cart-btn w-100" data-id="${product.id}">
            Add to Cart
          </button>
        </div>

        <div class="card-body d-flex flex-column justify-content-between">
          <h6 class="card-title">${product.name}</h6>
          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-bold text-danger">$${product.price}</span>
            <button class="btn btn-sm btn-outline-danger add-to-wishlist-btn" data-id="${product.id}">
              <i class="bi bi-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
    row.appendChild(col);
  });
}

//   const addToCartBtn = event.target.closest('.add-to-cart-btn');
//   const addToWishlistBtn = event.target.closest('.add-to-wishlist-btn');

//   if (addToCartBtn) {
//     const id = addToCartBtn.dataset.id;
//     const product = allProducts.find(p => p.id == id);
//     let cart = JSON.parse(localStorage.getItem('cart')) || [];

//     if (!cart.some(item => item.id == id)) {
//       cart.push(product);
//       localStorage.setItem('cart', JSON.stringify(cart));
//       alert('Added to Cart!');
//     } else {
//       alert('Already in Cart!');
//     }
//   }

//   if (addToWishlistBtn) {
//     const id = addToWishlistBtn.dataset.id;
//     const product = allProducts.find(p => p.id == id);

//     if (!wishlist.some(item => item.id == id)) {
//       wishlist.push(product);
//       localStorage.setItem('wishlist', JSON.stringify(wishlist));
//       renderWishlist();       // update wishlist
//       renderJustForYou();     // update Just For You
//     } else {
//       alert('Already in Wishlist!');
//     }
//   }
// });

renderJustForYou();
document.addEventListener('click', (event) => {
  const addToCartBtn = event.target.closest('.add-to-cart-btn');
  const addToWishlistBtn = event.target.closest('.add-to-wishlist-btn');
  const removeBtn = event.target.closest('.remove-btn');

  // Add to Cart
  if (addToCartBtn) {
    const id = addToCartBtn.dataset.id;
    const product = allProducts.find(p => p.id == id);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (!cart.some(item => item.id == id)) {
      cart.push(product);
      localStorage.setItem('cart', JSON.stringify(cart));
      alert('Added to Cart!');
    } else {
      alert('Already in Cart!');
    }
  }

  // Add to Wishlist
  if (addToWishlistBtn) {
    const id = addToWishlistBtn.dataset.id;
    const product = allProducts.find(p => p.id == id);

    if (!wishlist.some(item => item.id == id)) {
      wishlist.push(product);
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      renderWishlist();       // update wishlist
      renderJustForYou();     // update Just For You
    } else {
      alert('Already in Wishlist!');
    }
  }

  if (removeBtn) {
    const id = removeBtn.dataset.id;
    wishlist = wishlist.filter(item => item.id != id);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderWishlist();
  }
});
