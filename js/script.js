// init slide * U *

const slide = document.querySelector(".slide");
const wrapper = document.querySelector(".wrapper-slide");

function onStrat(event) {
  event.preventDefault();
  wrapper.addEventListener("mousemove", onMove);
}

function onMove(event) {}

function onEnd(event) {
  wrapper.removeEventListener("mousemove", onMove);
}

function addSlideEvents() {
  wrapper.addEventListener("mousedown", onStrat);
  wrapper.addEventListener("mouseup", onEnd);
}

addSlideEvents();
