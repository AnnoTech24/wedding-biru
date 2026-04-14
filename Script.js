// 1. Inisialisasi Audio dan Kontrol Undangan (Tetap)
const lagu = document.getElementById('lagu');
const tombolMusik = document.getElementById('tombolMusik');
const ikonMusik = tombolMusik.querySelector('i');
let musikMain = false;

function bukaUndangan() {
    document.getElementById('cover').classList.add('buka');

    setTimeout(() => {
        document.getElementById('konten').classList.add('show');
        document.getElementById('cover').style.display = 'none';

        lagu.play().then(() => {
            musikMain = true;
            tombolMusik.classList.add('putar');
        }).catch(() => {
            tombolMusik.classList.remove('putar');
            ikonMusik.classList.replace('fa-music', 'fa-volume-mute');
            musikMain = false;
        });

        // Trigger animasi untuk elemen yang sudah ada di viewport saat dibuka
        document.querySelectorAll('.animate').forEach(el => {
            let rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('show-animate');
            }
        });

    }, 800);
}

function aturMusik() {
    if (musikMain) {
        lagu.pause();
        ikonMusik.classList.replace('fa-music', 'fa-volume-mute');
        tombolMusik.classList.remove('putar');
    } else {
        lagu.play();
        ikonMusik.classList.replace('fa-volume-mute', 'fa-music');
        tombolMusik.classList.add('putar');
    }
    musikMain = !musikMain;
}

// 2. INTERSECTION OBSERVER UNTUK ANIMASI SCROLL (BARU)
const observerAnimasi = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Elemen masuk viewport -> Muncul
            entry.target.classList.add('show-animate');
        } else {
            // Elemen keluar viewport -> Hilang (Ini yang membuatnya berulang)
            entry.target.classList.remove('show-animate');
        }
    });
}, {
    threshold: 0.1, // Berjalan saat 10% elemen terlihat
    rootMargin: "0px 0px -50px 0px" // Trigger sedikit lebih cepat sebelum mentok bawah layar
});

// Daftarkan semua elemen yang memiliki class .animate
document.querySelectorAll('.animate').forEach(el => {
    observerAnimasi.observe(el);
});

// 3. Menu Navigasi Bawah Aktif Otomatis saat Scroll (Tetap dipertahankan)
const semuaSeksi = document.querySelectorAll('.seksi-pantau');
const menuBawah = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let idSeksiSaatIni = '';

    semuaSeksi.forEach(seksi => {
        const posisiAtas = seksi.offsetTop;
        if (pageYOffset >= (posisiAtas - window.innerHeight / 3)) {
            idSeksiSaatIni = seksi.getAttribute('id');
        }
    });

    menuBawah.forEach(menu => {
        menu.classList.remove('aktif');
        if (menu.getAttribute('href') === `#${idSeksiSaatIni}`) {
            menu.classList.add('aktif');
        }
    });
});

// 4. Copy to Clipboard API (Tetap)
function salinRekening() {
    navigator.clipboard.writeText('1234567890').then(() => {
        alert('Nomor rekening berhasil disalin!');
    }).catch(err => {
        console.error('Gagal menyalin:', err);
    });
}