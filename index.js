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

fetch("/component/login/login.html")
  .then(res => res.text())
  .then(data => {
    document.querySelector(".mainbody").innerHTML = data;

    const script = document.createElement("script");
    script.src = "component/login/login.js";
    document.body.appendChild(script);
  });
