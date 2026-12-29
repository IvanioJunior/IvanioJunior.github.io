export default function initCursesFetch(url) {
  async function fetchCurses(url) {
    try {
      const cursesResponse = await fetch(url);

      if (!cursesResponse.ok) {
        throw new Error('Error loading courses.');
      }
      const cursesJSON = await cursesResponse.json();

      Object.entries(cursesJSON.categories).forEach(([categories, curses]) => {
        createCurses(categories, curses);
      });

      document.body.classList.add('courses-loaded');
    } catch (error) {
      console.error('Error:', error);
    }
  }
  function createElement(element, className, parent) {
    const newElement = document.createElement(element);
    if (className != undefined) {
      newElement.classList.add(...className.split(' '));
    }
    if (parent != undefined) {
      parent.appendChild(newElement);
    }
    return newElement;
  }

  function createCurses(categories, curse) {
    // create div
    const divContener = document.querySelector('.curses-dynamic .curses');
    const createDiv = createElement(
      'div',
      categories.toLowerCase(),
      divContener,
    );

    //create h1 end contidion for color
    const createH1 = createElement('h1', 'font-2-t', createDiv);
    createH1.innerText = categories;

    if (categories === 'Front-End') {
      createH1.classList.add('lgy');
    } else if (categories === 'Design') {
      createH1.classList.add('lgpd');
    } else {
      createH1.classList.add('lgpl');
    }

    // create ul
    const createUl = createElement('ul', 'list-course', createDiv);

    curse.forEach((curse) => {
      createCards(curse, createUl);
    });
  }

  function createCards(curse, ul) {
    // create cards
    const createLiCard = createElement('li', 'course');

    // completion check
    if (curse.status === 'in-progress') {
      createLiCard.classList.add('in-progress');
    }

    // certificate checkerz 
    let container = createLiCard;
    if (curse.certificate !== false) {
      const link = createElement('a', undefined, createLiCard)
      // const link = document.createElement('a');
      link.href = curse.certificate;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      // createLiCard.appendChild(link);
      container = link;
    }

    // subtitle
    const createDivCards = createElement('div', 'curse-title', container)
    const createSubTitle = createElement('h2', `font-2-tpb ${curse.color}`, createDivCards)
    createSubTitle.innerText = curse.subtitle;


    // main content

    // h3
    const createH3Crads = createElement('h3', `font-2-ts color-0`, container)
    createH3Crads.innerText = curse.title;


    // div orientation
    const createDivCard2 = createElement('div', 'curse-guide', container)

    const createSpanPlatform = createElement('span', `font-2-p color-6`, createDivCard2)
    createSpanPlatform.innerText = curse.platform;

    const createSpanDeco = createElement('span', curse.decoration, createDivCard2)

    const createSpanDuration = createElement('span', `font-2-p color-6`, createDivCard2)
    createSpanDuration.innerText = `${curse.duration} Horas`;

    // add li or ul
    ul.appendChild(createLiCard);
  }

  fetchCurses(url);
}
