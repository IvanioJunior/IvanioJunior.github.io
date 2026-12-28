export default function initCursesFetch(url) {
  async function fetchCurses(url) {
    try {
      const cursesResponse = await fetch(url);

      if (!cursesResponse.ok) {
        throw new Error("Error loading courses.");
      }
      const cursesJSON = await cursesResponse.json();
      console.log(cursesJSON);
      Object.entries(cursesJSON.categories).forEach(([categories, curses]) => {
        createCurses(categories, curses);
      });
      console.log(
        "Cursos renderizados:",
        document.querySelector(".curses-dynamic .curses").innerHTML,
      );
      document.body.classList.add("courses-loaded");
    } catch (error) {
      console.error("Error:", error);
    }
  }

  function createCurses(categories, curse) {
    // create div
    const divContener = document.querySelector(".curses-dynamic .curses");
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

    curse.forEach((curse) => {
      createCards(curse, createUl);
    });
  }

  function createCards(curse, ul) {
    const createLiCard = document.createElement("li");
    createLiCard.classList.add("course");

    // completion check

    if (curse.status === "in-progress") {
      createLiCard.classList.add("in-progress");
    }

    let container = createLiCard;

    if (curse.certificate !== false) {
      const link = document.createElement("a");
      link.href = curse.certificate;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      createLiCard.appendChild(link);
      container = link;
    }

    // subtitle
    const createDivCards = document.createElement("div");
    createDivCards.classList.add("curse-title");

    const createSubTitle = document.createElement("h2");
    createSubTitle.innerText = curse.subtitle;
    createSubTitle.classList.add("font-2-tpb", curse.color);

    createDivCards.appendChild(createSubTitle);
    container.appendChild(createDivCards);

    // main content

    // h3
    const createH3Crads = document.createElement("h3");
    createH3Crads.innerText = curse.title;
    createH3Crads.classList.add("font-2-ts", "color-0");

    container.appendChild(createH3Crads);

    // div orientaçao
    const createDivCard2 = document.createElement("div");
    createDivCard2.classList.add("curse-guide");

    container.appendChild(createDivCard2);

    const createSpanPlatform = document.createElement("span");
    createSpanPlatform.innerText = curse.platform;
    createSpanPlatform.classList.add("font-2-p", "color-6");

    const createSpanDeco = document.createElement("span");
    createSpanDeco.classList.add(curse.decoration);

    const createSpanDuration = document.createElement("span");
    createSpanDuration.innerText = `${curse.duration} Horas`;
    createSpanDuration.classList.add("font-2-p", "color-6");

    // add spans
    createDivCard2.appendChild(createSpanPlatform);
    createDivCard2.appendChild(createSpanDeco);
    createDivCard2.appendChild(createSpanDuration);

    // add li or ul
    ul.appendChild(createLiCard);
  }

  fetchCurses(url);
}
