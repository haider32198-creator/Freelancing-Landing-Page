function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("active");
  }
  
  function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  }
  
  const form = document.querySelector("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks for contacting me! I’ll get back to you soon.");
    form.reset();
  });
  