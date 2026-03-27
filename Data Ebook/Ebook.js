document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // HAMBURGER
    hamburger.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });

    // HANDLE SEMUA LINK (TERMASUK DROPDOWN)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const parent = link.parentElement;

            // ✅ kalau dropdown → toggle saja
            if (parent.classList.contains('dropdown')) {
                e.preventDefault();
                parent.classList.toggle('active');
                return;
            }

            // ✅ kalau link biasa → tutup navbar (mobile)
            if (window.innerWidth <= 768) {
                navbar.classList.remove('active');
            }
        });
    });

    // ✅ klik di luar dropdown → tutup dropdown
    document.addEventListener('click', (e) => {
        const dropdown = document.querySelector('.dropdown');

        if (dropdown && !dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });
});

const text = "Perpustakaan Digital Politeknik Sains Ziya Afsheen";
let index = 0;

function typingEffect() {
  if (index < text.length) {
    document.querySelector(".typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typingEffect, 50);
  }
}

typingEffect();


/* Animasi muncul saat scroll */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

document.querySelectorAll(".hero, .hero-content, .container").forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(20px)";
  el.style.transition = "1s";
  observer.observe(el);
});