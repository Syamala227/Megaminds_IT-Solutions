const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.style.display =
    navMenu.style.display === "flex" ? "none" : "flex";
});

function openRegister() {
  document.getElementById("register").scrollIntoView({
    behavior: "smooth",
  });
}

document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Please fill all fields");
  } else {
    alert("Registration Successful!");
    this.reset();
  }
});
