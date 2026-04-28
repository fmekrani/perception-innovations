const toast = document.getElementById("toast");
const buyButtons = document.querySelectorAll<HTMLButtonElement>(".product .primary");
const newsletterForm = document.querySelector<HTMLFormElement>(".newsletter-form");

const showToast = (message: string) => {
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
};

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showToast("Added to cart");
  });
});

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Thanks for subscribing");
  newsletterForm.reset();
});
