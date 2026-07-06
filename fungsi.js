lucide.createIcons();

AOS.init({
  duration: 1000,
  once: true
});

// 1. Logika Efek Scroll pada Navbar
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// 2. Logika Mobile Menu
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-links a');

mobileMenu.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// 3. Kirim Data Form ke WhatsApp
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const nama = document.getElementById('namaInput').value;
  const wa = document.getElementById('waInput').value;
  const detail = document.getElementById('detailInput').value;

  const nomorAdmin = "6287777566496"; 
  const pesan = `Halo Bantuin.id! Saya ingin booking layanan cleaning.%0A%0A*Nama:* ${nama}%0A*No WA:* ${wa}%0A*Detail Pesanan:* ${detail}%0A%0AMohon info jadwal yang tersedia. Terima kasih!`;

  // PERBAIKAN: Penulisan URL WhatsApp agar tidak terduplikasi nomornya
  window.open(`https://wa.me/${nomorAdmin}?text=${pesan}`, '_blank');
  
  bookingForm.reset();
});