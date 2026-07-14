    /* ---------- Dark Mode ---------- */
    const body = document.body;
    const toggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      body.classList.add('dark');
    }
    toggle.addEventListener('click', () => {
      body.classList.toggle('dark');
      localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
    });

    /* ---------- Mobile Nav ---------- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

    /* ---------- Scroll Reveal ---------- */
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));

    /* ---------- Contact Form ---------- */
async function handleSubmit(e) {
  e.preventDefault(); // Mencegah reload halaman standar

  const form = e.target;
  const button = form.querySelector('button[type="submit"]');
  const msgText = document.getElementById('form-msg');
  
  // Mengubah status tombol saat proses pengiriman
  const originalBtnText = button.innerHTML;
  button.disabled = true;
  button.innerHTML = "Sending...";

  // Mengumpulkan data dari form
  const formData = new FormData(form);
  const object = Object.fromEntries(formData);
  const json = JSON.stringify(object);

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: json
    });

    const result = await response.json();

    if (response.status === 200) {
      // Jika berhasil kirim ke email
      msgText.style.display = "block";
      msgText.style.color = "var(--teal, #0D9488)";
      msgText.innerHTML = "✅ Message sent! I'll get back to you soon.";
      form.reset(); // Mengosongkan form kembali
    } else {
      // Jika server Web3Forms merespon error
      msgText.style.display = "block";
      msgText.style.color = "red";
      msgText.innerHTML = "❌ " + result.message;
    }
  } catch (error) {
    // Jika ada kendala koneksi internet
    msgText.style.display = "block";
    msgText.style.color = "red";
    msgText.innerHTML = "❌ Something went wrong. Please check your connection.";
  } finally {
    // Mengembalikan status tombol ke semula
    button.disabled = false;
    button.innerHTML = originalBtnText;

    // Menghilangkan pesan sukses setelah 5 detik
    setTimeout(() => {
      msgText.style.display = "none";
    }, 5000);
  }
}
    
