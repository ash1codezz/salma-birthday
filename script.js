// made while listening to bleood, don't judge the code

// Birthday countdown
const birthday = new Date(2027, 0, 16, 0, 0, 0).getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = birthday - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  if (distance < 0) {
    // #countdown was the whole section, RIP to that bug
    document.getElementById("countdownNumbers").innerHTML =
      "HAPPY BIRTHDAY, SALMA! ♡";
    return;
  }

  if (daysElement) daysElement.textContent = days;
  if (hoursElement) hoursElement.textContent = hours;
  if (minutesElement) minutesElement.textContent = minutes;
  if (secondsElement) secondsElement.textContent = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Scroll to the birthday letter
function openLetter() {
  document.getElementById("letter").scrollIntoView({
    behavior: "smooth"
  });
}
// turns out buttons need a click listener, who knew
document.getElementById("openNote").addEventListener("click", openLetter);

// Little reminders
const reminders = [
  "You are loved more than you know. ♡",
  "You never have to hide your feelings from me.",
  "I'm always grateful that life brought us together.",
  "And yes, your favorite chef is always here for you!",
  " Ana b7bk w bmoot feky awy ya soly, بحبك ♡",
  "You deserve every beautiful thing life has to offer."
];

let reminderIndex = 0;

function showReminder() {
  // #reminder doesn't exist smh, it's #surpriseText
  const reminderElement = document.getElementById("surpriseText");

  reminderElement.textContent = reminders[reminderIndex];

  reminderIndex = (reminderIndex + 1) % reminders.length;
}
document.getElementById("nextSurprise").addEventListener("click", showReminder);

// Reveal the secret message
function revealSecret() {
  // #secret-message was a typo and .show never existed lol
  const secret = document.getElementById("secretMessage");

  secret.classList.toggle("hidden");
}
document.getElementById("secretButton").addEventListener("click", revealSecret);
