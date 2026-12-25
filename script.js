
// Birthday countdown
const birthday = new Date("January 16, 2027 00:00:00").getTime();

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
    document.getElementById("countdown").innerHTML =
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

// Little reminders
const reminders = [
  "You are loved more than you know. ♡",
  "You never have to hide your feelings from me.",
  "I'm always grateful that life brought us together.",
  "And yes, your favorite chef is always here for you!",
  "You deserve every beautiful thing life has to offer."
];

let reminderIndex = 0;

function showReminder() {
  const reminderElement = document.getElementById("reminder");

  reminderElement.textContent = reminders[reminderIndex];

  reminderIndex = (reminderIndex + 1) % reminders.length;
}

// Reveal the secret message
function revealSecret() {
  const secret = document.getElementById("secret-message");

  secret.classList.toggle("show");
}
