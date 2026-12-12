export default function initSlider() {
  // init slide * U *

  const slide = document.querySelector(".slide");
  const wrapper = document.querySelector(".wrapper-slide");
  const dist = { finalPosition: 0, stratX: 0, movement: 0 };
  const activeClasse = "active";

  // save slide
  let slideIndex = {};

  function slideIndexNav(index) {
    const lest = slideArray.length - 1;
    slideIndex = {
      prev: index ? index - 1 : undefined,
      active: index,
      next: index === lest ? undefined : index + 1,
    };
    return slideIndex;
  }

  function transition(active) {
    slide.style.transition = active ? "transform  .4s" : "";
  }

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
    transition(false);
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
    changeSlideOnEnde();
    transition(true);
  }

  function changeSlideOnEnde() {
    if (dist.movement > 120 && slideIndex.next !== undefined) {
      activeNextSlide();
    } else if (dist.movement < -120 && slideIndex.prev !== undefined) {
      activePrevSlide();
    } else {
      changeSlide(slideIndex.active);
    }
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

  let slideArray = [];
  function slidesConfig() {
    slideArray = [...slide.children].map((element) => {
      const position = slidePosition(element);
      return { element, position };
    });
  }

  function changeActiveClass() {
    slideArray.forEach((item) => item.element.classList.remove(activeClasse));
    slideArray[slideIndex.active].element.classList.add(activeClasse);
  }

  function changeSlide(index) {
    const activeSlide = slideArray[index];
    moveSlide(activeSlide.position);
    slideIndexNav(index);
    dist.finalPosition = activeSlide.position;
    changeActiveClass();
  }

  function activePrevSlide() {
    if (slideIndex.prev !== undefined) {
      return changeSlide(slideIndex.prev);
    }
  }

  function activeNextSlide() {
    if (slideIndex.next !== undefined) {
      return changeSlide(slideIndex.next);
    }
  }

  function onResize() {
    setTimeout(() => {
      slidesConfig();
      changeSlide(slideIndex.active);
    }, 1000);
  }

  window.addEventListener("resize", onResize);
  window.addEventListener("resize", onResize);

  // init
  slidesConfig();
  addSlideEvents();
  transition(true);
  changeSlide(0);
}
