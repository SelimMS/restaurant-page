"use strict";
(Array.isArray(self["webpackChunkrestaurant_page"]) ? self["webpackChunkrestaurant_page"] : (self["webpackChunkrestaurant_page"] = [])).push([["src-index-0"],{

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ createAboutPage)
/* harmony export */ });
function createAboutPage() {
  const page = document.createElement("section");
  const heading = document.createElement("h1");
  const story = document.createElement("p");

  heading.textContent = "About Us";
  story.textContent =
    "Selim's Restaurant is a neighborhood Asian Fusion gathering place, where East Asian flavors meet seasonal local ingredients and generous hospitality.";

  page.append(heading, story);
  return page;
}


/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./menu.js */ "./src/menu.js");
/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./about.js */ "./src/about.js");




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
  menu: _menu_js__WEBPACK_IMPORTED_MODULE_0__["default"],
  about: _about_js__WEBPACK_IMPORTED_MODULE_1__["default"],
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


/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ createMenuPage)
/* harmony export */ });
function createMenuPage() {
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


/***/ }

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(moduleId))
/******/ var __webpack_exports__ = (__webpack_exec__("./src/index.js"));
/******/ }
]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguYnVuZGxlLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7QUFBZTtBQUNmO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7Ozs7Ozs7Ozs7OztBQ1hzQjtBQUNpQjtBQUNFOztBQUV6QztBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLFFBQVEsZ0RBQWM7QUFDdEIsU0FBUyxpREFBZTtBQUN4Qjs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHOztBQUVIO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsQ0FBQzs7QUFFRDtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxDQUFDOztBQUVEOzs7Ozs7Ozs7Ozs7Ozs7QUM3RWU7QUFDZjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQSxLQUFLO0FBQ0w7O0FBRUEsd0JBQXdCLGFBQWE7QUFDckM7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQSxxQkFBcUIscURBQXFEO0FBQzFFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLCtEQUErRCxjQUFjO0FBQzdFLG9FQUFvRSxjQUFjO0FBQ2xGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxPQUFPO0FBQ1A7QUFDQTtBQUNBO0FBQ0EsT0FBTztBQUNQO0FBQ0E7QUFDQTtBQUNBLE9BQU87QUFDUDtBQUNBO0FBQ0EsS0FBSzs7QUFFTDtBQUNBO0FBQ0EsR0FBRzs7QUFFSDtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvYWJvdXQuanMiLCJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL2luZGV4LmpzIiwid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9tZW51LmpzIl0sInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGNyZWF0ZUFib3V0UGFnZSgpIHtcbiAgY29uc3QgcGFnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzZWN0aW9uXCIpO1xuICBjb25zdCBoZWFkaW5nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICBjb25zdCBzdG9yeSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuXG4gIGhlYWRpbmcudGV4dENvbnRlbnQgPSBcIkFib3V0IFVzXCI7XG4gIHN0b3J5LnRleHRDb250ZW50ID1cbiAgICBcIlNlbGltJ3MgUmVzdGF1cmFudCBpcyBhIG5laWdoYm9yaG9vZCBBc2lhbiBGdXNpb24gZ2F0aGVyaW5nIHBsYWNlLCB3aGVyZSBFYXN0IEFzaWFuIGZsYXZvcnMgbWVldCBzZWFzb25hbCBsb2NhbCBpbmdyZWRpZW50cyBhbmQgZ2VuZXJvdXMgaG9zcGl0YWxpdHkuXCI7XG5cbiAgcGFnZS5hcHBlbmQoaGVhZGluZywgc3RvcnkpO1xuICByZXR1cm4gcGFnZTtcbn1cbiIsImltcG9ydCBcIi4vc3R5bGVzLmNzc1wiO1xuaW1wb3J0IGNyZWF0ZU1lbnVQYWdlIGZyb20gXCIuL21lbnUuanNcIjtcbmltcG9ydCBjcmVhdGVBYm91dFBhZ2UgZnJvbSBcIi4vYWJvdXQuanNcIjtcblxuY29uc3QgY29udGVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiY29udGVudFwiKTtcbmNvbnN0IHRhYnMgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tyb2xlPVwidGFiXCJdJykpO1xuXG5mdW5jdGlvbiBjcmVhdGVIb21lUGFnZSgpIHtcbiAgY29uc3QgcGFnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzZWN0aW9uXCIpO1xuICBjb25zdCBoZWFkbGluZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcbiAgY29uc3QgaW50cm9kdWN0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gIGNvbnN0IGhvdXJzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgY29uc3QgbW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gIGNvbnN0IHR1ZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICBjb25zdCB3ZWQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgY29uc3QgdGh1ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gIGNvbnN0IGZyaSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICBjb25zdCBzYXQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgY29uc3Qgc3VuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG5cbiAgaGVhZGxpbmUudGV4dENvbnRlbnQgPSBcIlNlbGltJ3MgUmVzdGF1cmFudFwiO1xuICBpbnRyb2R1Y3Rpb24udGV4dENvbnRlbnQgPVxuICAgIFwiU2VsaW0ncyBSZXN0YXVyYW50IGlzIGFuIEFzaWFuIEZ1c2lvbiByZXN0YXVyYW50LCBibGVuZGluZyBib2xkIEFzaWFuIGZsYXZvcnMgd2l0aCBmcmVzaCBsb2NhbCBpbmdyZWRpZW50cy5cIjtcbiAgaG91cnMuYXBwZW5kKG1vbiwgdHVlLCB3ZWQsIHRodSwgZnJpLCBzYXQsIHN1bik7XG4gIGhvdXJzLnNldEF0dHJpYnV0ZShcImlkXCIsIFwiaG91cnNcIik7XG4gIGhvdXJzLnNldEF0dHJpYnV0ZShcImNsYXNzXCIsIFwiYm9yZGVyXCIpO1xuICBtb24udGV4dENvbnRlbnQgPSBcIk1PTjogMDc6MzAgLSAyMzowMFwiO1xuICB0dWUudGV4dENvbnRlbnQgPSBcIlRVRTogMDc6MzAgLSAyMzowMFwiO1xuICB3ZWQudGV4dENvbnRlbnQgPSBcIldFRDogMDc6MzAgLSAyMzowMFwiO1xuICB0aHUudGV4dENvbnRlbnQgPSBcIlRIVTogMDc6MzAgLSAyMzowMFwiO1xuICBmcmkudGV4dENvbnRlbnQgPSBcIkZSSTogMDc6MzAgLSAyMzowMFwiO1xuICBzYXQudGV4dENvbnRlbnQgPSBcIlNBVDogMDk6MDAgLSAyMzowMFwiO1xuICBzdW4udGV4dENvbnRlbnQgPSBcIlNVTjogMTE6MDAgLSAyMzowMFwiO1xuXG4gIHBhZ2UuYXBwZW5kKGhlYWRsaW5lLCBpbnRyb2R1Y3Rpb24sIGhvdXJzKTtcbiAgcmV0dXJuIHBhZ2U7XG59XG5cbmNvbnN0IHBhZ2VzID0ge1xuICBob21lOiBjcmVhdGVIb21lUGFnZSxcbiAgbWVudTogY3JlYXRlTWVudVBhZ2UsXG4gIGFib3V0OiBjcmVhdGVBYm91dFBhZ2UsXG59O1xuXG5mdW5jdGlvbiBzaG93UGFnZShwYWdlTmFtZSkge1xuICBjb25zdCBzZWxlY3RlZFRhYiA9IHRhYnMuZmluZCgodGFiKSA9PiB0YWIuaWQgPT09IHBhZ2VOYW1lKTtcbiAgaWYgKCFzZWxlY3RlZFRhYikgcmV0dXJuO1xuXG4gIHRhYnMuZm9yRWFjaCgodGFiKSA9PiB7XG4gICAgY29uc3QgaXNTZWxlY3RlZCA9IHRhYiA9PT0gc2VsZWN0ZWRUYWI7XG4gICAgdGFiLnNldEF0dHJpYnV0ZShcImFyaWEtc2VsZWN0ZWRcIiwgU3RyaW5nKGlzU2VsZWN0ZWQpKTtcbiAgICB0YWIudGFiSW5kZXggPSBpc1NlbGVjdGVkID8gMCA6IC0xO1xuICB9KTtcblxuICBjb250ZW50LnNldEF0dHJpYnV0ZShcImFyaWEtbGFiZWxsZWRieVwiLCBzZWxlY3RlZFRhYi5pZCk7XG4gIGNvbnRlbnQucmVwbGFjZUNoaWxkcmVuKHBhZ2VzW3BhZ2VOYW1lXSgpKTtcbn1cblxudGFicy5mb3JFYWNoKCh0YWIpID0+IHtcbiAgdGFiLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiBzaG93UGFnZSh0YWIuaWQpKTtcbn0pO1xuXG5kb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdbcm9sZT1cInRhYmxpc3RcIl0nKS5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCAoZXZlbnQpID0+IHtcbiAgY29uc3QgY3VycmVudEluZGV4ID0gdGFicy5maW5kSW5kZXgoKHRhYikgPT4gdGFiLmdldEF0dHJpYnV0ZShcImFyaWEtc2VsZWN0ZWRcIikgPT09IFwidHJ1ZVwiKTtcbiAgbGV0IG5leHRJbmRleDtcblxuICBpZiAoZXZlbnQua2V5ID09PSBcIkFycm93UmlnaHRcIikgbmV4dEluZGV4ID0gKGN1cnJlbnRJbmRleCArIDEpICUgdGFicy5sZW5ndGg7XG4gIGVsc2UgaWYgKGV2ZW50LmtleSA9PT0gXCJBcnJvd0xlZnRcIikgbmV4dEluZGV4ID0gKGN1cnJlbnRJbmRleCAtIDEgKyB0YWJzLmxlbmd0aCkgJSB0YWJzLmxlbmd0aDtcbiAgZWxzZSBpZiAoZXZlbnQua2V5ID09PSBcIkhvbWVcIikgbmV4dEluZGV4ID0gMDtcbiAgZWxzZSBpZiAoZXZlbnQua2V5ID09PSBcIkVuZFwiKSBuZXh0SW5kZXggPSB0YWJzLmxlbmd0aCAtIDE7XG4gIGVsc2UgcmV0dXJuO1xuXG4gIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gIHRhYnNbbmV4dEluZGV4XS5mb2N1cygpO1xuICBzaG93UGFnZSh0YWJzW25leHRJbmRleF0uaWQpO1xufSk7XG5cbnNob3dQYWdlKFwiaG9tZVwiKTtcbiIsImV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGNyZWF0ZU1lbnVQYWdlKCkge1xuICBjb25zdCBwYWdlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNlY3Rpb25cIik7XG4gIGNvbnN0IGhlYWRpbmcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDFcIik7XG4gIGNvbnN0IGRlc2NyaXB0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gIGNvbnN0IG1lbnUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBtZW51LnNldEF0dHJpYnV0ZShcImlkXCIsIFwibWVudS1ncmlkXCIpO1xuICBsZXQgZGVzY3JpcHRpb25JZCA9IDA7XG5cbiAgaGVhZGluZy50ZXh0Q29udGVudCA9IFwiT3VyIE1lbnVcIjtcbiAgZGVzY3JpcHRpb24udGV4dENvbnRlbnQgPVxuICAgIFwiQXNpYW4gRnVzaW9uIGZhdm9yaXRlcywgcHJlcGFyZWQgZnJlc2ggd2l0aCBzZWFzb25hbCBpbmdyZWRpZW50cy5cIjtcblxuICBjb25zdCBjYXRlZ29yaWVzID0gW1xuICAgIHtcbiAgICAgIG5hbWU6IFwiU3RhcnRlcnNcIixcbiAgICAgIGl0ZW1zOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiBcIk11c2hyb29tIGJhb1wiLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIlN0ZWFtZWQgYmFvIHdpdGggZ2xhemVkIG11c2hyb29tcywgcGlja2xlcywgYW5kIGNoaWxpIG1heW9cIixcbiAgICAgICAgICBwcmljZTogXCLCozEyXCIsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiBcIkNyaXNweSB2ZWdldGFibGUgZ3lvemFcIixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJQYW4tZnJpZWQgZHVtcGxpbmdzIHdpdGggY2FiYmFnZSwgbXVzaHJvb20sIGFuZCBwb256dVwiLFxuICAgICAgICAgIHByaWNlOiBcIsKjMTBcIixcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6IFwiVHVuYSB0YXRha2lcIixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJTZWFyZWQgdHVuYSB3aXRoIHBvbnp1LCBzZXNhbWUsIHNjYWxsaW9uLCBhbmQgcmFkaXNoXCIsXG4gICAgICAgICAgcHJpY2U6IFwiwqMxNFwiLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHtcbiAgICAgIG5hbWU6IFwiTWFpbnNcIixcbiAgICAgIGl0ZW1zOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiBcIk1pc28tZ2xhemVkIHNhbG1vblwiLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIlJvYXN0ZWQgc2FsbW9uIHdpdGggbWlzbyBnbGF6ZSwgamFzbWluZSByaWNlLCBhbmQgc2VzYW1lIGdyZWVuc1wiLFxuICAgICAgICAgIHByaWNlOiBcIsKjMjJcIixcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6IFwiS29yZWFuIGJlZWYgYm93bFwiLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkdvY2h1amFuZyBiZWVmLCByaWNlLCBraW1jaGksIGN1Y3VtYmVyLCBhbmQgYSBmcmllZCBlZ2dcIixcbiAgICAgICAgICBwcmljZTogXCLCozE4XCIsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiBcIkNvY29udXQgY3VycnkgcmFtZW5cIixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJDb2NvbnV0IGJyb3RoLCBub29kbGVzLCByb2FzdGVkIHRvZnUsIHBhayBjaG9pLCBhbmQgY2hpbGkgb2lsXCIsXG4gICAgICAgICAgcHJpY2U6IFwiwqMxN1wiLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHtcbiAgICAgIG5hbWU6IFwiRGVzZXJ0c1wiLFxuICAgICAgaXRlbXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6IFwiTWF0Y2hhIGNoZWVzZWNha2VcIixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJNYXRjaGEgY2hlZXNlY2FrZSB3aXRoIHdoaXRlIGNob2NvbGF0ZSBhbmQgc2VzYW1lIGNydW1ibGVcIixcbiAgICAgICAgICBwcmljZTogXCLCozlcIixcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6IFwiQmxhY2sgc2VzYW1lIG1vY2hpXCIsXG4gICAgICAgICAgZGVzY3JpcHRpb246IFwiU29mdCBtb2NoaSB3aXRoIHZhbmlsbGEgaWNlIGNyZWFtIGFuZCBob25leVwiLFxuICAgICAgICAgIHByaWNlOiBcIsKjOFwiLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbmFtZTogXCJNaXNvIGNhcmFtZWwgYnJvd25pZVwiLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIldhcm0gY2hvY29sYXRlIGJyb3duaWUgd2l0aCBtaXNvIGNhcmFtZWwgYW5kIGljZSBjcmVhbVwiLFxuICAgICAgICAgIHByaWNlOiBcIsKjOVwiLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHtcbiAgICAgIG5hbWU6IFwiRHJpbmtzXCIsXG4gICAgICBpdGVtczogW1xuICAgICAgICB7XG4gICAgICAgICAgbmFtZTogXCJZdXp1IHNwcml0elwiLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIll1enUsIHNwYXJrbGluZyB3YXRlciwgZWxkZXJmbG93ZXIsIGFuZCBmcmVzaCBsaW1lXCIsXG4gICAgICAgICAgcHJpY2U6IFwiwqM3XCIsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBuYW1lOiBcIlRoYWkgaWNlZCB0ZWFcIixcbiAgICAgICAgICBkZXNjcmlwdGlvbjogXCJTcGljZWQgYmxhY2sgdGVhIHdpdGggY29uZGVuc2VkIG1pbGsgb3ZlciBpY2VcIixcbiAgICAgICAgICBwcmljZTogXCLCozZcIixcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG5hbWU6IFwiQ3VjdW1iZXIgZ2luZ2VyIGNvb2xlclwiLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBcIkN1Y3VtYmVyLCBnaW5nZXIsIGxpbWUsIG1pbnQsIGFuZCBzb2RhXCIsXG4gICAgICAgICAgcHJpY2U6IFwiwqM3XCIsXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0sXG4gIF07XG5cbiAgY2F0ZWdvcmllcy5mb3JFYWNoKCh7IG5hbWUsIGl0ZW1zIH0pID0+IHtcbiAgICBjb25zdCBjYXRlZ29yeSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzZWN0aW9uXCIpO1xuICAgIGNvbnN0IGNhdGVnb3J5SGVhZGluZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMlwiKTtcbiAgICBjb25zdCBkaXNoZXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwidWxcIik7XG5cbiAgICBjYXRlZ29yeS5zZXRBdHRyaWJ1dGUoXCJjbGFzc1wiLCBcIm1lbnUtY2F0ZWdvcnlcIik7XG4gICAgY2F0ZWdvcnlIZWFkaW5nLnRleHRDb250ZW50ID0gbmFtZTtcbiAgICBkaXNoZXMuc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJkaXNoZXNcIik7XG5cbiAgICBpdGVtcy5mb3JFYWNoKCh7IG5hbWU6IGl0ZW1OYW1lLCBkZXNjcmlwdGlvbjogaXRlbURlc2NyaXB0aW9uLCBwcmljZSB9KSA9PiB7XG4gICAgICBjb25zdCBpdGVtID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgICAgY29uc3QgdG9nZ2xlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJ1dHRvblwiKTtcbiAgICAgIGNvbnN0IGl0ZW1IZWFkaW5nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG4gICAgICBjb25zdCB0aXRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICAgICAgY29uc3QgaXRlbURlc2NyaXB0aW9uRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICAgICAgY29uc3QgaXRlbVByaWNlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG5cbiAgICAgIGl0ZW0uc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJtZW51LWl0ZW0gYm9yZGVyXCIpO1xuICAgICAgdG9nZ2xlLnNldEF0dHJpYnV0ZShcImNsYXNzXCIsIFwibWVudS1pdGVtLXRvZ2dsZVwiKTtcbiAgICAgIHRvZ2dsZS5zZXRBdHRyaWJ1dGUoXCJ0eXBlXCIsIFwiYnV0dG9uXCIpO1xuICAgICAgdG9nZ2xlLnNldEF0dHJpYnV0ZShcImFyaWEtZXhwYW5kZWRcIiwgXCJmYWxzZVwiKTtcbiAgICAgIHRvZ2dsZS5zZXRBdHRyaWJ1dGUoXCJhcmlhLWNvbnRyb2xzXCIsIGBtZW51LWRlc2NyaXB0aW9uLSR7ZGVzY3JpcHRpb25JZH1gKTtcbiAgICAgIGl0ZW1EZXNjcmlwdGlvbkVsZW1lbnQuc2V0QXR0cmlidXRlKFwiaWRcIiwgYG1lbnUtZGVzY3JpcHRpb24tJHtkZXNjcmlwdGlvbklkfWApO1xuICAgICAgZGVzY3JpcHRpb25JZCArPSAxO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSBpdGVtTmFtZTtcbiAgICAgIHRpdGxlLnNldEF0dHJpYnV0ZShcImNsYXNzXCIsIFwibWVudS1uYW1lXCIpO1xuICAgICAgaXRlbURlc2NyaXB0aW9uRWxlbWVudC50ZXh0Q29udGVudCA9IGl0ZW1EZXNjcmlwdGlvbjtcbiAgICAgIGl0ZW1EZXNjcmlwdGlvbkVsZW1lbnQuc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJtZW51LWRlc2NyaXB0aW9uXCIpO1xuICAgICAgaXRlbVByaWNlLnRleHRDb250ZW50ID0gcHJpY2U7XG4gICAgICBpdGVtUHJpY2Uuc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJtZW51LXByaWNlXCIpO1xuXG4gICAgICBpdGVtSGVhZGluZy5zZXRBdHRyaWJ1dGUoXCJjbGFzc1wiLCBcIm1lbnUtaXRlbS1oZWFkaW5nXCIpO1xuICAgICAgaXRlbUhlYWRpbmcuYXBwZW5kKHRpdGxlLCBpdGVtUHJpY2UpO1xuICAgICAgdG9nZ2xlLmFwcGVuZChpdGVtSGVhZGluZywgaXRlbURlc2NyaXB0aW9uRWxlbWVudCk7XG4gICAgICBjb25zdCB1cGRhdGVFeHBhbmRlZFN0YXRlID0gKCkgPT4ge1xuICAgICAgICBjb25zdCBpc1Zpc2libGUgPVxuICAgICAgICAgIGl0ZW0uY2xhc3NMaXN0LmNvbnRhaW5zKFwiZXhwYW5kZWRcIikgfHxcbiAgICAgICAgICBpdGVtLmNsYXNzTGlzdC5jb250YWlucyhcImhvdmVyZWRcIik7XG4gICAgICAgIHRvZ2dsZS5zZXRBdHRyaWJ1dGUoXCJhcmlhLWV4cGFuZGVkXCIsIFN0cmluZyhpc1Zpc2libGUpKTtcbiAgICAgIH07XG5cbiAgICAgIHRvZ2dsZS5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICAgICAgICBpdGVtLmNsYXNzTGlzdC50b2dnbGUoXCJleHBhbmRlZFwiKTtcbiAgICAgICAgdXBkYXRlRXhwYW5kZWRTdGF0ZSgpO1xuICAgICAgfSk7XG4gICAgICBpdGVtLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWVudGVyXCIsICgpID0+IHtcbiAgICAgICAgaXRlbS5jbGFzc0xpc3QuYWRkKFwiaG92ZXJlZFwiKTtcbiAgICAgICAgdXBkYXRlRXhwYW5kZWRTdGF0ZSgpO1xuICAgICAgfSk7XG4gICAgICBpdGVtLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWxlYXZlXCIsICgpID0+IHtcbiAgICAgICAgaXRlbS5jbGFzc0xpc3QucmVtb3ZlKFwiaG92ZXJlZFwiKTtcbiAgICAgICAgdXBkYXRlRXhwYW5kZWRTdGF0ZSgpO1xuICAgICAgfSk7XG4gICAgICBpdGVtLmFwcGVuZCh0b2dnbGUpO1xuICAgICAgZGlzaGVzLmFwcGVuZENoaWxkKGl0ZW0pO1xuICAgIH0pO1xuXG4gICAgY2F0ZWdvcnkuYXBwZW5kKGNhdGVnb3J5SGVhZGluZywgZGlzaGVzKTtcbiAgICBtZW51LmFwcGVuZENoaWxkKGNhdGVnb3J5KTtcbiAgfSk7XG5cbiAgcGFnZS5hcHBlbmQoaGVhZGluZywgZGVzY3JpcHRpb24sIG1lbnUpO1xuICByZXR1cm4gcGFnZTtcbn1cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==