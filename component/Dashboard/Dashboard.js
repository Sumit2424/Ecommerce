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

fetch('../../../data.json')
  .then(res => res.json())
  .then(products => {
    const productGrid = document.getElementById('productGrid');

    products.forEach(product => {
                 productGrid.innerHTML += `
                    <div class="col-md-3 col-sm-6">
                      <div class="card product-card">
                        <div class="image-container">
                          <img src="${product.img}" class="card-img-top" alt="${product.name}">

                          <!-- Right-side icons -->
                          <div class="icon-buttons">
                            <button class="btn btn-light rounded-circle p-2"><i class="bi bi-heart"></i></button>
                            <button class="btn btn-light rounded-circle p-2"><i class="bi bi-eye"></i></button>
                          </div>

                          <!-- Static Add To Cart bar -->
                          <div class="add-to-cart-bar">
                            <button class="btn btn-dark w-100">Add To Cart</button>
                          </div>
                        </div>

                        <div class="card-body">
                          <h6 class="card-title">${product.name}</h6>
                          <div class="d-flex align-items-center">
                            <span class="text-danger fw-bold fs-5">$${product.price}</span>
                            <div class="ms-2 text-warning">
                              <i class="bi bi-star-fill"></i>
                              <i class="bi bi-star-fill"></i>
                              <i class="bi bi-star-fill"></i>
                              <i class="bi bi-star-fill"></i>
                              <i class="bi bi-star"></i>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  `;




    });
  })
  .catch(err => console.error('Error loading products:', err));
