// Menu data — each item is one object in this array.
// To add/edit a drink, just add/edit an object here. Nothing else needs to change.
// Categories match CCB's real menu structure (confirmed via their DoorDash listing).
// Item names/prices are realistic placeholders — swap with CCB's real menu once you have it.

const menu = [
  {
    category: "Espresso",
    items: [
      { name: "French Toast Latte", price: 6.25, description: "Espresso, white chocolate, vanilla, maple, cinnamon" },
      { name: "Classic Mocha", price: 5.50, description: "Espresso, chocolate, steamed milk" },
      { name: "Caramel Macchiato", price: 5.75, description: "Espresso, vanilla, caramel drizzle, steamed milk" },
      { name: "Drip Coffee", price: 3.25, description: "Fresh brewed, hot and simple" }
    ]
  },
  {
    category: "Blended Coffee",
    items: [
      { name: "Mocha Freeze", price: 6.50, description: "Blended espresso, chocolate, ice" },
      { name: "Caramel Freeze", price: 6.50, description: "Blended espresso, caramel, ice" }
    ]
  },
  {
    category: "Tea",
    items: [
      { name: "Chai Tea Latte", price: 5.25, description: "Spiced chai, steamed milk" },
      { name: "Matcha Latte", price: 5.50, description: "Ceremonial-grade matcha, steamed milk" }
    ]
  },
  {
    category: "Energy Drinks",
    items: [
      { name: "Rebel Energy Refresher", price: 5.75, description: "Fruity energy drink mix, lightly carbonated" }
    ]
  },
  {
    category: "Smoothies",
    items: [
      { name: "Strawberry Banana Smoothie", price: 6.00, description: "Real fruit, no shortcuts" },
      { name: "Mango Smoothie", price: 6.00, description: "Real fruit, bright and refreshing" }
    ]
  },
  {
    category: "Food",
    items: [
      { name: "Breakfast Sandwich", price: 6.50, description: "Egg, cheese, choice of meat on an English muffin" },
      { name: "Bagel with Cream Cheese", price: 4.50, description: "Toasted, served with cream cheese" }
    ]
  },
  {
    category: "Treats",
    items: [
      { name: "Blueberry Muffin", price: 3.75, description: "Soft-baked, served warm on request" },
      { name: "Chocolate Chip Cookie", price: 3.25, description: "Large, soft-baked" }
    ]
  },
  {
    category: "Other",
    items: [
      { name: "Cold Brew", price: 4.50, description: "Slow-steeped, smooth and bold" }
    ]
  }
];
