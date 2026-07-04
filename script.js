const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const filterButtons = document.querySelectorAll(".topic-filters button");
const topicCards = document.querySelectorAll(".topic-card");

navToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    topicCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.topic === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
