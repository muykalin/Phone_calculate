const hour = document.querySelector(`.hh`);
const minute = document.querySelector(`.mn`);
const unit = document.querySelector(`.unit`);
const date = document.querySelector(`.date`);
function clock() {
  // updates every second 1000 milliseconds = 1 second.
  let today = new Date();
  let hh = today.getHours();
  let mn = today.getMinutes();
  hh = hh < 10 ? `0${hh}` : hh;
  mn = mn < 10 ? `0${mn}` : mn;
  if (hh < 12) {
    unit.textContent = `am`;
  } else {
    unit.textContent = `pm`;
  }
  hour.textContent = hh;
  minute.textContent = mn;
}
setInterval(() => {
  clock();
}, 1000);
function currentday() {
  let today = new Date();
  let dayIndex = today.getDay(); // get day index starting from 0 1=monday and 0=sunday
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  let ti = today.getDate();
  let monthIndex = today.getMonth();
  let currentYear = today.getFullYear();
  date.textContent = `${currentYear} ${months[monthIndex]}, ${days[dayIndex]}  ${ti}`;
}
currentday();

// Calculaters----------------------------------------------------------------
const display = document.getElementById(`input`);
const keys = document.querySelectorAll(`.keys > button`);
// let i = 0;
// const defial = (display.value = i);
keys.forEach((key) => {
  key.addEventListener(`click`, (e) => {
    if (e.target.textContent === `=`) {
      const result = eval(display.value);
      display.value = result;
    } else if (e.target.textContent === `C`) {
      display.value = "";
    } else {
      display.value += e.target.textContent;
    }
  });
});

// app show ----------------------------------------------------------------
const app = document.querySelector(`.app`);
const Calculator = document.querySelector(`#calculator`);
const foot = document.querySelector(`.foot > div`);
Calculator.style.animation = `app-out 0.1s forwards`;
const stopAnimation = () => {
  foot.style.animation = "none";
};
function show() {
  // Calculator.classList.add(`active`);
  Calculator.style.animation = `app-in 0.1s forwards`;
  stopAnimation();
}
app.onclick = show;
foot.onclick = () => {
  // Calculator.classList.remove(`active`);
  Calculator.style.animation = `app-out 0.1s forwards`;
};
