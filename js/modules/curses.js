export default function initCursesFetch() {
  async function fetchCurses(url) {
    const cursesResponse = await fetch(url);
    const cursesJSON = await cursesResponse.json();

    Object.entries(cursesJSON.categories).forEach(([categories, curses]) => {
      createCurses(categories, curses);
    });
  }

  function createCurses(categories, curse) {
    // create div
    const divContener = document.querySelector(".curses");
    const createDiv = document.createElement("div");
    createDiv.classList.add(categories.toLowerCase());
    divContener.appendChild(createDiv);

    //create h1 end contidion for color
    const createH1 = document.createElement("h1");
    createH1.classList.add("font-2-t");
    createH1.innerText = categories;
    createDiv.appendChild(createH1);

    if (categories === "Front-End") {
      createH1.classList.add("lgy");
    } else if (categories === "Design") {
      createH1.classList.add("lgpd");
    } else {
      createH1.classList.add("lgpl");
    }

    // create ul
    const createUl = document.createElement("ul");
    createUl.classList.add("list-course");
    createDiv.appendChild(createUl);

    curse.forEach((curse) => {});
  }

  fetchCurses("./data/curses.json");
}
