// seasons
const seasonButtons = document.querySelectorAll(".season-button");
const seasonNote = document.getElementById("seasonNote");
const seasonEffects = document.getElementById("seasonEffects");

const seasonMessages = {
  autumn: "A little autumn magic is in the air ♡",
  winter: "A thousand little snowflakes, just for you ❄",
  summer: "A little sunshine in our little world ☀",
  rainy: "Some memories feel like a rainy afternoon 🌧"
};

const seasonParticles = {
  autumn: ["🍂", "🍁", "✿"],
  winter: ["❄", "❅", "✧"],
  summer: ["✦", "✧", "☀"],
  rainy: ["rain"]
};

let currentSeason = "autumn";
let particleTimer = null;

function createSeasonParticle() {

  if (!seasonEffects) return;

  const particle = document.createElement("span");
  particle.classList.add("season-particle");

  const options = seasonParticles[currentSeason];

  const selected = options[
    Math.floor(Math.random() * options.length)
  ];

  if (currentSeason === "rainy") {
    particle.classList.add("rainy-particle");
  } else {
    particle.textContent = selected;
    particle.classList.add(currentSeason + "-particle");
  }

  particle.style.left = Math.random() * 100 + "vw";

  const duration = currentSeason === "rainy"
    ? 1.5 + Math.random() * 1.5
    : 5 + Math.random() * 5;

  particle.style.animationDuration = duration + "s";

  if (currentSeason === "summer") {
    particle.style.color =
      Math.random() > 0.5 ? "#efa94f" : "#f5c66d";
  }

  particle.style.fontSize =
    (14 + Math.random() * 17) + "px";

  seasonEffects.appendChild(particle);

  particle.addEventListener("animationend", () => {
    particle.remove();
  });
}

function startSeasonAnimations() {

  clearInterval(particleTimer);

  if (seasonEffects) {
    seasonEffects.innerHTML = "";
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const speed = currentSeason === "rainy" ? 180 :
    currentSeason === "autumn" ? 650 :
      currentSeason === "winter" ? 500 : 750;

  particleTimer = setInterval(createSeasonParticle, speed);
}

function changeSeason(season) {

  if (!seasonMessages[season]) return;

  currentSeason = season;

  document.body.dataset.theme = season;

  seasonButtons.forEach(button => {

    const selected = button.dataset.theme === season;

    button.classList.toggle("active", selected);

    button.setAttribute("aria-pressed", String(selected));
  });

  if (seasonNote) {
    seasonNote.textContent = seasonMessages[season];
  }

  startSeasonAnimations();
}

seasonButtons.forEach(button => {

  button.addEventListener("click", () => {
    changeSeason(button.dataset.theme);
  });

});
// Start with autumn
changeSeason("autumn");
const exploreButton = document.getElementById("exploreButton");

if (exploreButton) {

  exploreButton.addEventListener("click", () => {

    const memories = document.getElementById("memories");

    if (memories) {
      memories.scrollIntoView({
        behavior: "smooth"
      });
    }

  });
}

//  SCROLL REVEAL ANIMATIONS
if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  document.querySelectorAll(
    ".intro, .memories, .journey, .pov-section, .letter-section"
  ).forEach((section) => {

    section.style.opacity = "0";
    section.style.transform = "translateY(25px)";

    section.style.transition =
      "opacity 0.8s ease, transform 0.8s ease";

    observer.observe(section);

  });

}
//  CLICKABLE SCRAPBOOK PHOTOS
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");

if (lightbox && lightboxImage && lightboxCaption && closeLightbox) {

  document.querySelectorAll(".photo-card").forEach((card) => {

    card.addEventListener("click", () => {

      const photo = card.querySelector(".memory-image");
      const caption = card.querySelector(".photo-caption p");

      if (!photo) return;

      lightboxImage.src = photo.src;
      lightboxImage.alt = photo.alt;

      lightboxCaption.textContent =
        caption ? caption.textContent : "";

      lightbox.classList.add("active");

      lightbox.setAttribute("aria-hidden", "false");

      document.body.style.overflow = "hidden";

      closeLightbox.focus();

    });

  });

  function closePhotoViewer() {

    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";

    document.body.style.overflow = "";

  }

  closeLightbox.addEventListener("click", closePhotoViewer);

  lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
      closePhotoViewer();
    }

  });

  document.addEventListener("keydown", (event) => {

    if (
      event.key === "Escape" &&
      lightbox.classList.contains("active")
    ) {
      closePhotoViewer();
    }

  });

}
//  SPECIAL DATE COUNTDOWN
// 10 January 2027 at midnight, Indian Standard Time

const specialDate = new Date(
  "2027-01-10T00:00:00+05:30"
).getTime();

function updateSpecialCountdown() {

  const countdownView = document.getElementById("countdownView");
  const anniversaryCard = document.getElementById("anniversaryCard");

  // Stop safely if the HTML elements are missing
  if (!countdownView || !anniversaryCard) return;

  const now = Date.now();

  const difference = specialDate - now;

  // When the special date arrives
  if (difference <= 0) {

    countdownView.style.display = "none";

    anniversaryCard.classList.add("show");

    return;
  }

  // Before the special date
  countdownView.style.display = "block";

  anniversaryCard.classList.remove("show");

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  if (daysElement) {
    daysElement.textContent = String(days).padStart(2, "0");
  }

  if (hoursElement) {
    hoursElement.textContent = String(hours).padStart(2, "0");
  }

  if (minutesElement) {
    minutesElement.textContent = String(minutes).padStart(2, "0");
  }

  if (secondsElement) {
    secondsElement.textContent = String(seconds).padStart(2, "0");
  }

}
// Run immediately and update every second
updateSpecialCountdown();

setInterval(updateSpecialCountdown, 1000);
console.log("Welcome to Our Little World ♡");
// LETTER FOR AEVERY FEELING
const openMoodSelector = document.getElementById("openMoodSelector");
const letterOverlay = document.getElementById("letterOverlay");
const closeLetter = document.getElementById("closeLetter");

const moodScreen = document.getElementById("moodScreen");
const letterScreen = document.getElementById("letterScreen");

const letterHeading = document.getElementById("letterHeading");
const letterMessage = document.getElementById("letterMessage");
const letterSignature = document.getElementById("letterSignature");

const revealPS = document.getElementById("revealPS");
const psMessage = document.getElementById("psMessage");

const chooseAnotherMood = document.getElementById("chooseAnotherMood");
const closeLetterBottom = document.getElementById("closeLetterBottom");
/* ALL FIVE LETTERS */
const moodLetters = {

  sad: {
    heading: "For the days that feel heavy...",
    greeting: "Dear Gugu,",
    paragraphs: [
      "Sunn, everything gonna be ok !!! ,Take deep breathe dont u try to overthink ",
      "talk to haseeb make sure u let it out ",
      "if something borthering u alot cry cry.... let it out in 1 hour dont let it or think abt it overly after that",
      "search for solution if u dont get it's okay no problem try it tommorow dont u loose hope ",
      "listen to music and sleep when u wakeup u will definietly get the solution..."
    ],
    signature: "Your Anu♡",
    ps: "P.S. You don't have to be okay every second. I'm cheering for you, always. ♡"
  },

  happy: {
    heading: "For that beautiful smile...",
    greeting: "Dear Gugu,",
    paragraphs: [
      "Congratulations, for achieving heheehh smile girl smile ala navuthuney unduuu i wish god gives u all days same as today",
      "enjoy the day , treat urself reyy manchiga tinnu have fun",
      "Keep that happiness alive, girl. You deserve so many more days like this."
    ],
    signature: "Your Anu♡",
    ps: "P.S. I hope I get to witness a million more smiles like this. ♡"
  },

  fear: {
    heading: "For the moments you're afraid...",
    greeting: "Dear Gugu,",
    paragraphs: [
      "I know ur so brave u can and could everything re...but if ur feeling in that way in case ",
      "I know sometimes the future feels uncertain. There might be things you're worried about, decisions you're afraid to make or situations you wish you could control.",
      "But listen, you don't need to have everything figured out today. You are allowed to take small steps. You are allowed to be unsure. Being scared doesn't mean you're not brave.",
      "JUST DO IT REEEE"

    ],
    signature: "Your biggest supporter ♡",
    ps: "P.S. I believe in you more than you know. ♡"
  },

  anger: {
    heading: "For when everything gets annoying...",
    greeting: "SUN RII,",
    paragraphs: [
      "first of all... CALM DOWN! 😂",
      "I don't know who or what annoyed you today, but I hope you give yourself a little time before letting all that frustration take over.",
      "If something hurt you, your feelings deserve to be heard.",
      "Take a break, drink some water, listen to your favourite song or just stay away from everything for a little while.",
      "And please remember, one bad moment doesn't have to ruin your entire day.",
      "dont take decisions while ur angry,discuss with him or anyone u want to talk to let it out bass..."
    ],
    signature: "Your annoying human ♡",
    ps: "P.S. u look cute in anger , see ur face in mirror😂"
  },

  missing: {
    heading: "If only I were there...",
    greeting: "Kya ri",
    paragraphs: [
      "I am Just a Call Away.... Do Call",
      "HOW CAN U OPEN ASAL CHAL CHAL CLOSE KAR HHEHHE"
    ],
    signature: "Your ANU♡",
    ps: "P.S. If hugs could travel through screens, you'd have received a thousand by now. ♡"
  }
};
/* OPEN MOOD SELECTION */
if (openMoodSelector) {
  openMoodSelector.addEventListener("click", function () {
    letterOverlay.classList.add("active");
    moodScreen.style.display = "block";
    letterScreen.classList.remove("show");
    document.body.style.overflow = "hidden";
  });
}
/* SELECT A MOOD AND OPEN ITS LETTER */
document.querySelectorAll(".mood-card").forEach(function (card) {
  card.addEventListener("click", function () {
    const selectedMood = card.dataset.mood;
    const letter = moodLetters[selectedMood];
    if (!letter) return;
    letterHeading.textContent = letter.heading;

    // Build the letter paragraphs.
    letterMessage.innerHTML = "";
    const greeting = document.createElement("p");
    greeting.className = "letter-greeting";
    greeting.textContent = letter.greeting;

    letterMessage.appendChild(greeting);
    letter.paragraphs.forEach(function (paragraph) {
      const p = document.createElement("p");
      p.textContent = paragraph;
      letterMessage.appendChild(p);
    });
    const ending = document.createElement("p");
    ending.className = "letter-ending";
    ending.textContent = "With lots of love,";
    letterMessage.appendChild(ending);
    letterSignature.textContent = letter.signature;
    // Reset the secret P.S.
    psMessage.textContent = letter.ps;
    psMessage.classList.remove("show");
    revealPS.textContent = "♡";
    // Switch from mood selection to letter.
    moodScreen.style.display = "none";
    letterScreen.classList.remove("show");
    void letterScreen.offsetWidth;
    letterScreen.classList.add("show");
    // Start the letter at the top.
    letterOverlay.scrollTop = 0;
    const letterWindow = document.querySelector(".letter-window");
    if (letterWindow) {
      letterWindow.scrollTop = 0;
    }
  });
});
/* REVEAL SECRET P.S. */
if (revealPS) {
  revealPS.addEventListener("click", function () {
    psMessage.classList.toggle("show");
    revealPS.textContent =
      psMessage.classList.contains("show") ? "♥" : "♡";
  });
}
/* CHOOSE ANOTHER MOOD */
if (chooseAnotherMood) {
  chooseAnotherMood.addEventListener("click", function () {
    letterScreen.classList.remove("show");
    moodScreen.style.display = "block";
    const letterWindow = document.querySelector(".letter-window");
    if (letterWindow) {
      letterWindow.scrollTop = 0;
    }
  });
}
/* CLOSE THE LETTER EXPERIENCE */
function closeLetterExperience() {
  letterOverlay.classList.remove("active");
  document.body.style.overflow = "";
  setTimeout(function () {
    moodScreen.style.display = "block";
    letterScreen.classList.remove("show");
    psMessage.classList.remove("show");
  }, 400);
}
if (closeLetter) {
  closeLetter.addEventListener("click", closeLetterExperience);
}
if (closeLetterBottom) {
  closeLetterBottom.addEventListener("click", closeLetterExperience);
}
/* CLOSE WHEN CLICKING OUTSIDE THE LETTER */
if (letterOverlay) {
  letterOverlay.addEventListener("click", function (event) {
    if (event.target === letterOverlay) {
      closeLetterExperience();
    }
  });
}
/* CLOSE USING ESCAPE KEY */
document.addEventListener("keydown", function (event) {
  if (
    event.key === "Escape" &&
    letterOverlay &&
    letterOverlay.classList.contains("active")
  ) {
    closeLetterExperience();
  }
});
