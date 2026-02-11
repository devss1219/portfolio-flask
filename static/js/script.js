/* static/js/script.js */

// === MAIN ENTRY ===
document.addEventListener("DOMContentLoaded", () => {
  setupMenu();
  setupTypewriter();
  setupScrollSpy();
  setupStarRating(); // Form ke stars ko interactive banata hai
  
  // Optional: Agar projects JSON se load karne hain toh ise uncomment karein
  // loadProjects(); 
});

// === 1. NAVBAR / HAMBURGER MENU ===
function setupMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".navbar a");

  if (!menuToggle || !navbar) return;

  // Toggle Menu
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navbar.classList.toggle("active");
  });

  // Close menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navbar.classList.remove("active");
    });
  });
}

// === 2. TYPEWRITER EFFECT ===
function setupTypewriter() {
  const typedTextSpan = document.getElementById("typewriter");
  if (!typedTextSpan) return;

  // Aap yahan words change kar sakte hain
  const textArray = [
    "Full Stack Developer",
    "MERN Stack Expert",
    "Python Developer",
    "AI Enthusiast"
  ];

  const typingSpeed = 100;
  const erasingSpeed = 60;
  const newTextDelay = 2000; // Text rukne ka time
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      textArrayIndex = (textArrayIndex + 1) % textArray.length;
      setTimeout(type, 500);
    }
  }

  // Start typing
  setTimeout(type, 1000);
}

// === 3. SCROLLSPY (Active Link Highlighter) ===
function setupScrollSpy() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".navbar a");

  window.onscroll = () => {
    sections.forEach((sec) => {
      let top = window.scrollY;
      let offset = sec.offsetTop - 150; // Thoda offset taaki header cover na kare
      let height = sec.offsetHeight;
      let id = sec.getAttribute("id");

      if (top >= offset && top < offset + height) {
        navLinks.forEach((links) => {
          links.classList.remove("active");
          let target = document.querySelector('header nav a[href*=' + id + ']');
          if(target) target.classList.add("active");
        });
      }
    });
    
    // Sticky Header Logic (Optional)
    const header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
  };
}

// === 4. STAR RATING LOGIC (Review Form) ===
function setupStarRating() {
  const stars = document.querySelectorAll(".rating-stars .star");
  const ratingInput = document.getElementById("ratingInput");

  if (stars.length > 0) {
    stars.forEach((star) => {
      star.addEventListener("click", function () {
        const value = this.getAttribute("data-value");
        
        // 1. Hidden input update karein (Backend ke liye)
        if(ratingInput) ratingInput.value = value;

        // 2. Visual Update (Gold Color)
        stars.forEach((s) => {
          if (s.getAttribute("data-value") <= value) {
            s.style.color = "gold";      // Gold color
            s.classList.add("active");   // Active class
          } else {
            s.style.color = "#ccc";      // Grey color
            s.classList.remove("active");
          }
        });
      });
    });
  }
}

// === HELPER: Safe HTML (Agar future mein JS se HTML inject karein) ===
function escapeHtml(unsafe) {
  if (unsafe === null || unsafe === undefined) return "";
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}