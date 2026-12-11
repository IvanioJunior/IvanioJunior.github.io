// init slide * U *

const slide = document.querySelector(".slide");
const wrapper = document.querySelector(".wrapper-slide");
const dist = { finalPosition: 0, stratX: 0, movement: 0 };

function moveSlide(distX) {
  dist.movePosition = distX;
  slide.style.transform = `translate3d(${distX}px, 0, 0)`;
}

function updatePosition(clientX) {
  dist.movement = (dist.stratX - clientX) * 1.5;
  return dist.finalPosition - dist.movement;
}

function onStrat(event) {
  let movetype;
  if (event.type === "mousedown") {
    event.preventDefault();
    dist.stratX = event.clientX;
    movetype = "mousemove";
  } else {
    dist.stratX = event.changedTouches[0].clientX;
    movetype = "touchmove";
  }
  wrapper.addEventListener(movetype, onMove);
}

function onMove(event) {
  const pointerPosition =
    event.type === "mousemove"
      ? event.clientX
      : event.changedTouches[0].clientX;
  const finalPosition = updatePosition(pointerPosition);
  moveSlide(finalPosition);
}

function onEnd(event) {
  const movetype = event.type === "mouseup" ? "mousemove" : "touchmove";
  wrapper.removeEventListener(movetype, onMove);
  dist.finalPosition = dist.movePosition;
}

function addSlideEvents() {
  wrapper.addEventListener("mousedown", onStrat);
  wrapper.addEventListener("touchstart", onStrat);
  wrapper.addEventListener("mouseup", onEnd);
  wrapper.addEventListener("touchend", onEnd);
}

// slides config

function slidePosition(slide) {
  const margin = (wrapper.offsetWidth - slide.offsetWidth) / 2;
  return -(slide.offsetLeft - margin);
}

function slidesConfig() {
  const slideArray = [...slide.children].map((element) => {
    const position = slidePosition(element);
    return { element, position };
  });
  return slideArray;
}
const slideArray = slidesConfig();

function slideIndexNav(index) {
  const lest = slideArray.length - 1;
  index = {
    prev: index ? index - 1 : undefined,
    active: index,
    next: index === lest ? undefined : index + 1,
  };
}

function changeSlide(index) {
  const activeSlide = slideArray[index];
  moveSlide(activeSlide.position);
  slideIndexNav(index);
  dist.finalPosition = activeSlide.position;
}

// init
addSlideEvents();
changeSlide(1);
