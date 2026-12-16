
// ELITE LED SIGNAGE - JavaScript

document.addEventListener("DOMContentLoaded", function () {

  // Mobile navigation
const menuBtn = document.querySelector(".menu");
const navLinks = document.getElementById("nav");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
}

// Close menu after clicking a link
document.querySelectorAll("#nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});

  // Close menu after clicking a link
  document.querySelectorAll("#navLinks a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navLinks) {
        navLinks.classList.remove("active");
      }
    });
  });

  // WhatsApp enquiry form
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name")?.value.trim() || "";
      const phone = document.getElementById("phone")?.value.trim() || "";
      const service = document.getElementById("service")?.value || "";
      const message = document.getElementById("message")?.value.trim() || "";

      if (!name || !phone) {
        alert("Please enter your name and phone number.");
        return;
      }

      const text =
        "Hello ELITE LED SIGNAGE!\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Service: " + service + "\n" +
        "Message: " + message;

      const whatsappURL =
        "https://wa.me/918072557721?text=" +
        encodeURIComponent(text);

      window.open(whatsappURL, "_blank");
    });
  }

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Project gallery
  const gallery = document.getElementById("projectGallery");

  if (gallery) {
    const projects = [
      { name: "LED Sign Board", image: "images/project1.jpg" },
      { name: "Neon Board", image: "images/project2.jpg" },
      { name: "Acrylic Board", image: "images/project3.jpg" }
    ];

    projects.forEach(function (project) {
      const card = document.createElement("div");
      card.className = "project-card";

      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.name;

      const heading = document.createElement("h3");
      heading.textContent = project.name;

      card.appendChild(img);
      card.appendChild(heading);
      gallery.appendChild(card);
    });
  }

});

// Simple local demonstration admin login
const ADMIN_PASSWORD = "EliteChange123!";

function loginAdmin() {
  const password = document.getElementById("adminPassword").value;

  if (password === ADMIN_PASSWORD) {
    document.getElementById("adminTools").style.display = "block";
    alert("Admin login successful!");
  } else {
    alert("Incorrect password!");
  }
}

function logoutAdmin() {
  document.getElementById("adminTools").style.display = "none";
  document.getElementById("adminPassword").value = "";
}

function addPhoto() {
  const file = document.getElementById("photoFile").files[0];
  const name = document.getElementById("photoName").value;

  if (!file) {
    alert("Please select a photo.");
    return;
  }

  const imageURL = URL.createObjectURL(file);
  const img = document.createElement("img");

  img.src = imageURL;
  img.alt = name || "Project photo";
  img.style.width = "150px";
  img.style.margin = "10px";

  document.getElementById("adminPhotos").appendChild(img);
  alert("Photo added to this preview!");
}

