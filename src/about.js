export default function createAboutPage() {
  const page = document.createElement("section");
  const heading = document.createElement("h1");
  const story = document.createElement("p");

  heading.textContent = "About Us";
  story.textContent =
    "Selim's Restaurant is a neighborhood Asian Fusion gathering place, where East Asian flavors meet seasonal local ingredients and generous hospitality.";

  page.append(heading, story);
  return page;
}
