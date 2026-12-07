const passwordButton = document.querySelector("[data-toggle-password]");
const passwordInput = document.getElementById("password");

if (passwordButton && passwordInput) {
  passwordButton.addEventListener("click", () => {
    const hidden = passwordInput.type === "password";
    passwordInput.type = hidden ? "text" : "password";
    passwordButton.textContent = hidden ? "Hide" : "Show";
    passwordButton.setAttribute(
      "aria-label",
      hidden ? "Hide password" : "Show password"
    );
  });
}
