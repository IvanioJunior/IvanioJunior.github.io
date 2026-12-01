// init slide * U *

const slide = document.querySelector(".slide");
const wrapper = document.querySelector(".wrapper-slide");

function onStrat(event) {
  event.preventDefault();
  console.log("to vendo");
}

function addSlideEvents() {
  wrapper.addEventListener("mousedown", onStrat);
}

addSlideEvents();
