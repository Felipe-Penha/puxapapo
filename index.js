// 1. Select all card containers found in puxaPapo.html
const cardContainers = document.querySelectorAll(".card-container");

// 2. Loop through each container to attach the click event
cardContainers.forEach((container) => {
  container.addEventListener("click", () => {
    // 3. Find the .card element inside the clicked container
    const card = container.querySelector(".card");

    // 4. Toggle the .flip class defined in puxaPapoStyles.css
    card.classList.toggle("flip");
  });
});
