const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const cartCount = document.querySelector(".cart-count");
const cartLink = document.querySelector(".cart-link");
const cartMessage = document.querySelector(".cart-message");
let itemCount = 0;
let messageTimeout;

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu",
    );
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      navigation.classList.remove("is-open");
    });
  });
}

document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
  button.addEventListener("click", () => {
    itemCount += 1;
    cartCount.textContent = String(itemCount);
    cartLink.setAttribute(
      "aria-label",
      `Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`,
    );
    cartMessage.textContent = `Added to your bag · ${itemCount} ${
      itemCount === 1 ? "item" : "items"
    }`;
    cartMessage.classList.add("is-visible");

    window.clearTimeout(messageTimeout);
    messageTimeout = window.setTimeout(() => {
      cartMessage.classList.remove("is-visible");
    }, 2400);
  });
});
