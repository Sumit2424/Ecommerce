document.addEventListener("DOMContentLoaded", () => {
  let user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    document.querySelector(".wishlist").classList.remove("d-none");
    document.querySelector(".cart").classList.remove("d-none");
  }
});