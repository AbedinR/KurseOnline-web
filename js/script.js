document.addEventListener("DOMContentLoaded", function () {
  var formularLogin = document.querySelector("form");

  if (formularLogin) {
    formularLogin.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Te dhenat u pranuan per testim lokal!");
    });
  }
});
