const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("portfolio-theme") === "dark") document.body.classList.add("dark");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("portfolio-theme", document.body.classList.contains("dark") ? "dark" : "light");
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    const category = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category);
    });
  });
});

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  document.getElementById("formNote").textContent =
    "Thank you! The form was validated successfully. This is a front-end demo, so your message was not sent.";
  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
const topButton = document.getElementById("topButton");
window.addEventListener("scroll", () => topButton.classList.toggle("show", window.scrollY > 450));
topButton.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));


// Reveal sections and cards smoothly as they enter the screen.
const revealTargets = document.querySelectorAll(
  ".section .container > *, .about-grid > *, .skills-grid > *, .timeline article, .projects-grid > *, .achievement-grid > *, .contact-grid > *"
);
revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  if (element.matches(".project-card, .info-card, .achievement")) {
    element.classList.add("reveal-scale");
  }
  // Small stagger for grouped items.
  if (element.parentElement && element.parentElement.children.length <= 4) {
    element.style.transitionDelay = `${(index % 3) * 90}ms`;
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("in-view"));
}


// Open project cards to show the actual example photos and details.
const projectExamples = {
  breadboard: {
    title: "Logic Gate Breadboard Circuit",
    description: "Actual photos of the physical breadboard circuit, including the ICs, jumper wires, input switches, power module, and LED output.",
    images: [
      ["assets/logic-breadboard-main.webp", "Breadboard logic circuit with input switches and LED output"],
      ["assets/logic-breadboard-detail.webp", "Close-up of the ICs and jumper-wire connections"],
      ["assets/logic-breadboard-build.webp", "Completed breadboard arrangement"],
      ["assets/logic-workspace.webp", "Laboratory workspace during circuit assembly"]
    ]
  },
  simulation: {
    title: "Digital Logic Gate Simulation",
    description: "Screenshots of the digital logic gate exercises and the Tinkercad circuit simulation.",
    images: [
      ["assets/logic-gates-simulation.webp", "OR, AND, NOT, NOR, NAND, and XOR gate simulation examples"],
      ["assets/tinkercad-simulation.webp", "Tinkercad breadboard logic circuit simulation"]
    ]
  },
  calculator: {
    title: "Sequential 4-bit Calculator",
    description: "This project focuses on sequential circuit design using D flip-flops and digital logic. Project-specific photos have not been added yet.",
    images: []
  }
};
const projectDialog = document.getElementById("projectDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogDescription = document.getElementById("dialogDescription");
const dialogGallery = document.getElementById("dialogGallery");
function openProjectPreview(card) {
  const project = projectExamples[card.dataset.project];
  if (!project) return;
  dialogTitle.textContent = project.title;
  dialogDescription.textContent = project.description;
  dialogGallery.replaceChildren();
  if (project.images.length) {
    project.images.forEach(([src, alt]) => {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      image.src = src;
      image.alt = alt;
      image.loading = "lazy";
      const caption = document.createElement("figcaption");
      caption.textContent = alt;
      figure.append(image, caption);
      dialogGallery.append(figure);
    });
  } else {
    const note = document.createElement("p");
    note.className = "gallery-empty";
    note.textContent = "No example photos are available for this project yet.";
    dialogGallery.append(note);
  }
  projectDialog.showModal();
}
document.querySelectorAll(".project-open").forEach(card => {
  card.addEventListener("click", () => openProjectPreview(card));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectPreview(card);
    }
  });
});
document.getElementById("dialogClose").addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", event => {
  if (event.target === projectDialog) projectDialog.close();
});
