// Renders the reviews list, including a simple star rating display.

function renderStars(rating) {
  // Builds a string like "★★★★☆" based on the numeric rating (out of 5)
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += i <= rating ? "★" : "☆";
  }
  return stars;
}

function renderReviews() {
  const container = document.getElementById("reviews-container");

  reviews.forEach(review => {
    const card = document.createElement("div");
    card.className = "review-card";

    card.innerHTML = `
      <div class="review-stars">${renderStars(review.rating)}</div>
      <p class="review-summary">${review.summary}</p>
    `;

    container.appendChild(card);
  });
}

renderReviews();
