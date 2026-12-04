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
  event.preventDefault();
  dist.stratX = event.clientX;
  wrapper.addEventListener("mousemove", onMove);
}

function onMove(event) {
  const finalPosition = updatePosition(event.clientX);
  moveSlide(finalPosition);
}

function onEnd(event) {
  wrapper.removeEventListener("mousemove", onMove);
  dist.finalPosition = dist.movePosition;
}

function addSlideEvents() {
  wrapper.addEventListener("mousedown", onStrat);
  wrapper.addEventListener("mouseup", onEnd);
}

addSlideEvents();
