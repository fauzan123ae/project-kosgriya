// import css
import './style.css'

// LOAD NAVBAR
fetch('/src/components/navbar.html')
  .then(res => res.text())
  .then(data => {
    document.getElementById('navbar').innerHTML = data;

    // aktifkan ulang icon lucide
    lucide.createIcons();
  });

window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");

  if (window.scrollY > 10) {
    nav.classList.add("shadow-md", "bg-white");
  } else {
    nav.classList.remove("shadow-md", "bg-white");
  }
});

// Footer
fetch('/src/components/footer.html')
  .then(res => res.text())
  .then(data => {
    const footer = document.getElementById('footer')
    if (footer) footer.innerHTML = data
  })