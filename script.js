const darkModeBtn = document.getElementById("darkModeBtn");

/* DARK MODE */

darkModeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    darkModeBtn.innerHTML = "☀️";
  }

  else {
    darkModeBtn.innerHTML = "🌙";
  }
});


/* PROJECT SECTION ANIMATION */

const projectLink = document.querySelector('a[href="#projects"]');

const projectSection = document.querySelector('.projects');

projectLink.addEventListener("click", () => {

  projectSection.classList.remove("animate-project");

  void projectSection.offsetWidth;

  projectSection.classList.add("animate-project");

});

/* CONTACT SECTION ANIMATION */

const contactLink = document.querySelector('a[href="#contact"]');

const contactSection = document.querySelector('.contact');

contactLink.addEventListener("click", () => {

  contactSection.classList.remove("animate-contact");

  void contactSection.offsetWidth;

  contactSection.classList.add("animate-contact");

});

/* HOME SECTION ANIMATION */

const homeLink = document.querySelector('a[href="#home"]');

const homeSection = document.querySelector('.home');

homeLink.addEventListener("click", () => {

  homeSection.classList.remove("animate-home");

  void homeSection.offsetWidth;

  homeSection.classList.add("animate-home");

});