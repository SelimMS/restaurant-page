export default function createMenuPage() {
  const page = document.createElement("section");
  const heading = document.createElement("h1");
  const description = document.createElement("p");
  const menu = document.createElement("div");
  menu.setAttribute("id", "menu-grid");
  let descriptionId = 0;

  heading.textContent = "Our Menu";
  description.textContent =
    "Asian Fusion favorites, prepared fresh with seasonal ingredients.";

  const categories = [
    {
      name: "Starters",
      items: [
        {
          name: "Mushroom bao",
          description: "Steamed bao with glazed mushrooms, pickles, and chili mayo",
          price: "£12",
        },
        {
          name: "Crispy vegetable gyoza",
          description: "Pan-fried dumplings with cabbage, mushroom, and ponzu",
          price: "£10",
        },
        {
          name: "Tuna tataki",
          description: "Seared tuna with ponzu, sesame, scallion, and radish",
          price: "£14",
        },
      ],
    },
    {
      name: "Mains",
      items: [
        {
          name: "Miso-glazed salmon",
          description: "Roasted salmon with miso glaze, jasmine rice, and sesame greens",
          price: "£22",
        },
        {
          name: "Korean beef bowl",
          description: "Gochujang beef, rice, kimchi, cucumber, and a fried egg",
          price: "£18",
        },
        {
          name: "Coconut curry ramen",
          description: "Coconut broth, noodles, roasted tofu, pak choi, and chili oil",
          price: "£17",
        },
      ],
    },
    {
      name: "Deserts",
      items: [
        {
          name: "Matcha cheesecake",
          description: "Matcha cheesecake with white chocolate and sesame crumble",
          price: "£9",
        },
        {
          name: "Black sesame mochi",
          description: "Soft mochi with vanilla ice cream and honey",
          price: "£8",
        },
        {
          name: "Miso caramel brownie",
          description: "Warm chocolate brownie with miso caramel and ice cream",
          price: "£9",
        },
      ],
    },
    {
      name: "Drinks",
      items: [
        {
          name: "Yuzu spritz",
          description: "Yuzu, sparkling water, elderflower, and fresh lime",
          price: "£7",
        },
        {
          name: "Thai iced tea",
          description: "Spiced black tea with condensed milk over ice",
          price: "£6",
        },
        {
          name: "Cucumber ginger cooler",
          description: "Cucumber, ginger, lime, mint, and soda",
          price: "£7",
        },
      ],
    },
  ];

  categories.forEach(({ name, items }) => {
    const category = document.createElement("section");
    const categoryHeading = document.createElement("h2");
    const dishes = document.createElement("ul");

    category.setAttribute("class", "menu-category");
    categoryHeading.textContent = name;
    dishes.setAttribute("class", "dishes");

    items.forEach(({ name: itemName, description: itemDescription, price }) => {
      const item = document.createElement("li");
      const toggle = document.createElement("button");
      const itemHeading = document.createElement("span");
      const title = document.createElement("span");
      const itemDescriptionElement = document.createElement("p");
      const itemPrice = document.createElement("span");

      item.setAttribute("class", "menu-item border");
      toggle.setAttribute("class", "menu-item-toggle");
      toggle.setAttribute("type", "button");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", `menu-description-${descriptionId}`);
      itemDescriptionElement.setAttribute("id", `menu-description-${descriptionId}`);
      descriptionId += 1;
      title.textContent = itemName;
      title.setAttribute("class", "menu-name");
      itemDescriptionElement.textContent = itemDescription;
      itemDescriptionElement.setAttribute("class", "menu-description");
      itemPrice.textContent = price;
      itemPrice.setAttribute("class", "menu-price");

      itemHeading.setAttribute("class", "menu-item-heading");
      itemHeading.append(title, itemPrice);
      toggle.append(itemHeading, itemDescriptionElement);
      const updateExpandedState = () => {
        const isVisible =
          item.classList.contains("expanded") ||
          item.classList.contains("hovered");
        toggle.setAttribute("aria-expanded", String(isVisible));
      };

      toggle.addEventListener("click", () => {
        item.classList.toggle("expanded");
        updateExpandedState();
      });
      item.addEventListener("mouseenter", () => {
        item.classList.add("hovered");
        updateExpandedState();
      });
      item.addEventListener("mouseleave", () => {
        item.classList.remove("hovered");
        updateExpandedState();
      });
      item.append(toggle);
      dishes.appendChild(item);
    });

    category.append(categoryHeading, dishes);
    menu.appendChild(category);
  });

  page.append(heading, description, menu);
  return page;
}
