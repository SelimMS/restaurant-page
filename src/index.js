import "./styles.css";
import createMenuPage from "./menu.js";
import createAboutPage from "./about.js";

const content = document.getElementById("content");
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function createHomePage() {
  const page = document.createElement("section");
  const headline = document.createElement("h1");
  const introduction = document.createElement("p");
  const hours = document.createElement("div");
  const mon = document.createElement("p");
  const tue = document.createElement("p");
  const wed = document.createElement("p");
  const thu = document.createElement("p");
  const fri = document.createElement("p");
  const sat = document.createElement("p");
  const sun = document.createElement("p");

  headline.textContent = "Selim's Restaurant";
  introduction.textContent =
    "Selim's Restaurant is an Asian Fusion restaurant, blending bold Asian flavors with fresh local ingredients.";
  hours.append(mon, tue, wed, thu, fri, sat, sun);
  hours.setAttribute("id", "hours");
  hours.setAttribute("class", "border");
  mon.textContent = "MON: 07:30 - 23:00";
  tue.textContent = "TUE: 07:30 - 23:00";
  wed.textContent = "WED: 07:30 - 23:00";
  thu.textContent = "THU: 07:30 - 23:00";
  fri.textContent = "FRI: 07:30 - 23:00";
  sat.textContent = "SAT: 09:00 - 23:00";
  sun.textContent = "SUN: 11:00 - 23:00";

  page.append(headline, introduction, hours);
  return page;
}

const pages = {
  home: createHomePage,
  menu: createMenuPage,
  about: createAboutPage,
};

function showPage(pageName) {
  const selectedTab = tabs.find((tab) => tab.id === pageName);
  if (!selectedTab) return;

  tabs.forEach((tab) => {
    const isSelected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });

  content.setAttribute("aria-labelledby", selectedTab.id);
  content.replaceChildren(pages[pageName]());
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showPage(tab.id));
});

document.querySelector('[role="tablist"]').addEventListener("keydown", (event) => {
  const currentIndex = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
  let nextIndex;

  if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
  else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  else if (event.key === "Home") nextIndex = 0;
  else if (event.key === "End") nextIndex = tabs.length - 1;
  else return;

  event.preventDefault();
  tabs[nextIndex].focus();
  showPage(tabs[nextIndex].id);
});

showPage("home");
