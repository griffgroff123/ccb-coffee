// This script runs after the page loads and builds the menu HTML
// from the data in menu-data.js — that's why menu.html includes
// menu-data.js FIRST, then this file, in its <script> tags.

function renderMenu() {
  const container = document.getElementById("menu-container");

  // Loop over each category (Espresso, Smoothies, etc.)
  menu.forEach(categoryBlock => {
    const categoryHeading = document.createElement("h3");
    categoryHeading.textContent = categoryBlock.category;
    container.appendChild(categoryHeading);

    const list = document.createElement("div");
    list.className = "menu-list";

    // Loop over each item inside that category
    categoryBlock.items.forEach(item => {
      const card = document.createElement("div");
      card.className = "menu-item";

      card.innerHTML = `
        <div class="menu-item-top">
          <span class="menu-item-name">${item.name}</span>
          <span class="menu-item-price">$${item.price.toFixed(2)}</span>
        </div>
        <p class="menu-item-desc">${item.description}</p>
      `;

      list.appendChild(card);
    });

    container.appendChild(list);
  });
}

renderMenu();
