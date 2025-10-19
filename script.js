/**
 * KANTIN KEMBANGAN - Main JavaScript
 * Kumpulan fungsi interaktif untuk meningkatkan UX website
 */

/**
 * NAVIGASI MOBILE
 * Fungsi: Menampilkan menu di perangkat mobile dengan animasi toggle
 * Visual: Tombol hamburger berputar saat diklik, menu muncul dari atas
 */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navLinks.classList.toggle('open');
    
    // Animasi rotasi icon hamburger menjadi X saat menu terbuka
    if (navLinks.classList.contains('open')) {
        navToggle.style.transform = 'rotate(90deg)';
        navToggle.innerHTML = '✕'; // Icon tutup
    } else {
        navToggle.style.transform = 'rotate(0deg)';
        navToggle.innerHTML = '&#9776;'; // Icon hamburger
    }
});

/**
 * PENUTUPAN MENU MOBILE OTOMATIS
 * Fungsi: Menutup menu mobile saat link diklik, saat klik di luar menu, atau saat window diresize
 * Visual: Menu navigasi mobile akan tertutup dan icon kembali ke bentuk hamburger
 */

// Menutup menu saat link diklik (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.style.transform = 'rotate(0deg)';
        navToggle.innerHTML = '&#9776;';
    });
});

// Menutup menu saat klik di luar menu (mobile)
document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.style.transform = 'rotate(0deg)';
        navToggle.innerHTML = '&#9776;';
    }
});

// Menutup menu saat window diresize ke desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 800) {
        navLinks.classList.remove('open');
        navToggle.style.transform = 'rotate(0deg)';
        navToggle.innerHTML = '&#9776;';
    }
});

/**
 * INTERAKSI UI UTAMA
 * Kode berikut berisi semua efek visual dan animasi untuk seluruh website
 * Memastikan pengalaman yang menarik dan responsif untuk pengguna
 */
document.addEventListener('DOMContentLoaded', function() {
    // Elemen dasar untuk navigasi interaktif
    const navItems = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');
    
    /**
     * INDIKATOR NAVIGASI
     * Fungsi: Membuat atribut untuk styling navigasi dan mengelola interaksi menu
     * Visual: Menyiapkan item navbar untuk efek hover dan interaksi
     */
    navItems.forEach((item, index) => {
        // Atribut data untuk styling lanjutan
        item.setAttribute('data-nav-item', item.getAttribute('href').substring(1));
        
        // NOTE: Orange dot indicator removed
        /*
         * FITUR YANG DIHAPUS: Orange Dot Indicator
         * 
         * Kode di bawah ini sebelumnya membuat dot oranye kecil yang muncul di tengah
         * item navbar saat hover. Efek ini telah dihapus sesuai permintaan.
         * 
         * Cara kerjanya:
         * 1. Membuat elemen div dengan class 'nav-indicator'
         * 2. Menetapkan styling untuk membuat dot oranye
         * 3. Menambahkan dot ke dalam item navbar
         * 4. Dot awalnya tidak terlihat (scale 0, opacity 0)
         * 5. Saat hover, dot menjadi terlihat (scale 1, opacity 1)
         *
         * Untuk mengaktifkan kembali fitur ini:
         * - Hapus komentar pada kode di bawah
         * - Aktifkan kembali kode indicator di event mouseenter/mouseleave
         */
        
        // const indicator = document.createElement('div');
        // indicator.className = 'nav-indicator';
        // indicator.style.cssText = `
        //     position: absolute;
        //     top: 50%;
        //     left: 50%;
        //     width: 6px;
        //     height: 6px;
        //     background: #ff6b35;
        //     border-radius: 50%;
        //     transform: translate(-50%, -50%) scale(0);
        //     transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        //     opacity: 0;
        // `;
        
        item.style.position = 'relative';
        // item.appendChild(indicator);
        
        /**
         * EFEK HOVER PADA NAVIGASI
         * Fungsi: Membuat efek visual saat kursor berada di atas item navbar
         * Visual: 1. Efek riak (ripple) lingkaran yang menyebar dari tengah item
         *         2. Efek magnetik - item menu lain bergeser sedikit menjauh
         */
        item.addEventListener('mouseenter', function(e) {
            // NOTE: Orange dot indicator code removed
            /* 
             * FITUR YANG DIHAPUS: Orange Dot Indicator Display
             *
             * Kode berikut telah dihapus:
             * const indicator = this.querySelector('.nav-indicator');
             * indicator.style.transform = 'translate(-50%, -50%) scale(1)';
             * indicator.style.opacity = '1';
             */
            
            // Efek ripple (riak lingkaran) saat hover
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                background: rgba(255, 107, 53, 0.2);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: navRipple 0.6s ease-out;
                pointer-events: none;
                z-index: -1;
            `;
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
            
            // Efek magnetik - item menu lain bergeser sedikit
            navItems.forEach((otherItem, otherIndex) => {
                if (otherIndex !== index) {
                    const distance = Math.abs(otherIndex - index);
                    const offset = distance === 1 ? 3 : 1;
                    const direction = otherIndex < index ? -offset : offset;
                    otherItem.style.transform = `translateX(${direction}px)`;
                    otherItem.style.opacity = '0.7';
                }
            });
        });
        
        /**
         * RESET HOVER PADA NAVIGASI
         * Fungsi: Mengembalikan tampilan semua item navbar ke normal saat kursor tidak lagi di atasnya
         * Visual: Semua item menu kembali ke posisi normal dengan opacity penuh
         */
        item.addEventListener('mouseleave', function() {
            // NOTE: Orange dot indicator code removed
            /*
             * FITUR YANG DIHAPUS: Orange Dot Indicator Hide
             *
             * Kode berikut telah dihapus:
             * const indicator = this.querySelector('.nav-indicator');
             * indicator.style.transform = 'translate(-50%, -50%) scale(0)';
             * indicator.style.opacity = '0';
             */
            
            // Mengembalikan semua item menu ke posisi normal
            navItems.forEach(otherItem => {
                otherItem.style.transform = 'translateX(0)';
                otherItem.style.opacity = '1';
            });
        });
        
        /**
         * EFEK KLIK PADA NAVIGASI & SMOOTH SCROLL
         * Fungsi: Membuat efek visual saat item navbar diklik dan scroll halus ke section terkait
         * Visual: 1. Efek ledakan (burst) dari tengah item yang diklik
         *         2. Item yang diklik menjadi aktif dengan warna gradien oranye
         *         3. Scroll halus ke section yang dituju dengan animasi entrance
         */
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Menghapus status aktif dari semua item menu
                navItems.forEach(navItem => navItem.classList.remove('nav-active'));
                // Menambahkan status aktif ke item yang diklik
                this.classList.add('nav-active');
                
                // Efek ledakan (burst) saat klik
                const burst = document.createElement('div');
                burst.style.cssText = `
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 20px;
                    height: 20px;
                    background: radial-gradient(circle, #ff6b35, transparent);
                    border-radius: 50%;
                    transform: translate(-50%, -50%) scale(0);
                    animation: navBurst 0.5s ease-out;
                    pointer-events: none;
                    z-index: -1;
                `;
                this.appendChild(burst);
                setTimeout(() => burst.remove(), 500);
                
                // Scroll halus ke section target
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Animasi entrance untuk section target
                targetSection.style.animation = 'sectionEntrance 0.8s ease-out';
                setTimeout(() => {
                    targetSection.style.animation = '';
                }, 800);
            }
        });
    });
    
    /**
     * HIGHLIGHT NAVIGASI BERDASARKAN SECTION YANG TERLIHAT
     * Fungsi: Menandai item navigasi secara otomatis berdasarkan section yang sedang dilihat
     * Visual: 1. Item menu menjadi aktif (orange gradient) saat section terkait terlihat
     *         2. Efek pulse pada item menu yang aktif
     *         3. Font weight berubah dari 600 menjadi 800 untuk item yang aktif
     */
    const observerOptions = {
        threshold: 0.3,                    // Section dianggap terlihat saat 30% visible
        rootMargin: '-20% 0px -20% 0px'    // Margin tambahan untuk pengamatan
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const sectionId = entry.target.getAttribute('id');
            const correspondingNavItem = document.querySelector(`a[href="#${sectionId}"]`);
            
            if (entry.isIntersecting && correspondingNavItem) {
                // Menghapus status aktif dari semua item navigasi
                navItems.forEach(item => {
                    item.classList.remove('nav-active');
                    item.style.fontWeight = '600';
                });
                
                // Menambahkan status aktif ke item navigasi untuk section yang terlihat
                correspondingNavItem.classList.add('nav-active');
                correspondingNavItem.style.fontWeight = '800';
                
                // Membuat efek pulse pada item navigasi yang aktif
                const pulse = document.createElement('div');
                pulse.style.cssText = `
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 40px;
                    height: 40px;
                    background: rgba(255, 107, 53, 0.1);
                    border: 2px solid rgba(255, 107, 53, 0.3);
                    border-radius: 50%;
                    transform: translate(-50%, -50%) scale(0);
                    animation: navPulse 1s ease-out;
                    pointer-events: none;
                    z-index: -1;
                `;
                correspondingNavItem.appendChild(pulse);
                setTimeout(() => pulse.remove(), 1000);
            }
        });
    }, observerOptions);
    
    // Mengamati semua section untuk highlight otomatis
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    /**
     * INTERAKSI VISUAL PADA SECTION
     * Fungsi: Menambahkan elemen visual dan efek interaktif pada setiap section
     * Visual: 1. Partikel mengambang dengan warna oranye di background setiap section
     *         2. Efek scale dan brightness saat hover pada section
     */
    sections.forEach((section, index) => {
        // Mengambil ID section untuk referensi
        const sectionId = section.getAttribute('id');
        
        // Membuat elemen background dengan partikel mengambang
        if (!section.querySelector('.floating-bg-elements')) {
            const floatingContainer = document.createElement('div');
            floatingContainer.className = 'floating-bg-elements';
            floatingContainer.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                overflow: hidden;
                z-index: 0;
            `;
            
            // Menambahkan partikel mengambang untuk setiap section
            for (let i = 0; i < 8; i++) {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: absolute;
                    width: ${Math.random() * 6 + 2}px;
                    height: ${Math.random() * 6 + 2}px;
                    background: rgba(255, 107, 53, ${Math.random() * 0.3 + 0.1});
                    border-radius: 50%;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    animation: sectionFloat ${Math.random() * 10 + 15}s ease-in-out infinite;
                    animation-delay: ${Math.random() * 5}s;
                `;
                floatingContainer.appendChild(particle);
            }
            
            section.style.position = 'relative';
            section.appendChild(floatingContainer);
        }
        
        // Efek hover pada section
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.001)';
            this.style.filter = 'brightness(1.02)';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.filter = 'brightness(1)';
        });
    });
    
    /**
     * ANIMASI CSS DINAMIS
     * Fungsi: Menambahkan berbagai animasi CSS ke dokumen untuk digunakan oleh elemen interaktif
     * Visual: Mendefinisikan animasi ripple, burst, pulse, entrance, dan float untuk UI
     */
    const style = document.createElement('style');
    style.textContent = `
        /* Animasi riak lingkaran saat hover pada item navigasi */
        @keyframes navRipple {
            to {
                width: 50px;
                height: 50px;
                opacity: 0;
            }
        }
        
        /* Animasi ledakan saat klik pada item navigasi */
        @keyframes navBurst {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            50% {
                transform: translate(-50%, -50%) scale(2);
                opacity: 0.8;
            }
            100% {
                transform: translate(-50%, -50%) scale(4);
                opacity: 0;
            }
        }
        
        /* Animasi pulse untuk item navigasi yang aktif */
        @keyframes navPulse {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            50% {
                transform: translate(-50%, -50%) scale(1.2);
                opacity: 0.6;
            }
            100% {
                transform: translate(-50%, -50%) scale(2);
                opacity: 0;
            }
        }
        
        /* Animasi entrance saat scroll ke section baru */
        @keyframes sectionEntrance {
            0% {
                opacity: 0.8;
                transform: translateY(20px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* Animasi floating untuk partikel background */
        @keyframes sectionFloat {
            0%, 100% {
                transform: translate(0, 0) rotate(0deg);
                opacity: 0.3;
            }
            25% {
                transform: translate(20px, -20px) rotate(90deg);
                opacity: 0.8;
            }
            50% {
                transform: translate(-10px, -40px) rotate(180deg);
                opacity: 0.6;
            }
            75% {
                transform: translate(-30px, -10px) rotate(270deg);
                opacity: 0.4;
            }
        }
        
        /* Styling untuk item navigasi yang aktif */
        .nav-active {
            background: linear-gradient(45deg, #ff6b35, #f7931e) !important;
            color: white !important;
            transform: scale(1.05) !important;
            box-shadow: 0 8px 25px rgba(255, 107, 53, 0.4) !important;
        }
        
        .nav-active::after {
            width: 100% !important;
            background: rgba(255, 255, 255, 0.3) !important;
        }
        
        /* Transisi smooth untuk item navigasi */
        .nav-links a {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        /* Transisi smooth untuk section */
        .section {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);

    /**
     * ANIMASI LOADING HALAMAN
     * Fungsi: Menampilkan overlay loading saat halaman dimuat
     * Visual: Spinner loading yang menghilang setelah halaman selesai dimuat
     */
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = '<div class="loading-spinner"></div>';
    document.body.appendChild(loadingOverlay);
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => loadingOverlay.remove(), 500);
        }, 1000);
    });

    /**
     * EFEK SCROLL NAVBAR
     * Fungsi: Mengubah tampilan navbar saat halaman di-scroll
     * Visual: Navbar menjadi lebih compact dan mendapat background ketika halaman di-scroll
     * Optimasi: Menggunakan throttling untuk performa yang lebih baik
     */
    let navbarTicking = false;
    const navbar = document.querySelector('.navbar');
    
    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        navbarTicking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!navbarTicking) {
            requestAnimationFrame(updateNavbar);
            navbarTicking = true;
        }
    }, { passive: true });

    /**
     * INTERAKSI KARTU MENU
     * Fungsi: Menambahkan efek hover dan klik pada kartu menu
     * Visual: 1. Kartu terangkat dan sedikit miring saat hover
     *         2. Efek skala mengecil saat diklik, lalu kembali terangkat
     */
    const menuCards = document.querySelectorAll('.menu-card');
    menuCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.03) rotateY(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
        });

        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) scale(1.03)';
            }, 150);
        });
    });

    /**
     * INTERAKSI KARTU FITUR
     * Fungsi: Menambahkan animasi munculnya kartu fitur secara bertahap dan efek interaksi
     * Visual: 1. Kartu muncul dari bawah secara berurutan (stagger animation)
     *         2. Kartu yang diklik ditandai sebagai aktif
     *         3. Efek skala mengecil saat diklik, lalu kembali normal
     */
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;                // Delay bertahap
        card.style.animation = 'fadeInUp 0.6s ease-out forwards';     // Animasi muncul dari bawah
        
        card.addEventListener('click', function() {
            featureCards.forEach(c => c.classList.remove('active'));   // Hapus status aktif dari semua kartu
            this.classList.add('active');                             // Tandai kartu ini sebagai aktif
            
            this.style.transform = 'scale(0.95)';                     // Efek tekan
            setTimeout(() => {
                this.style.transform = '';                           // Kembali normal
            }, 150);
        });
    });

    /**
     * INTERAKSI TOMBOL LOKASI
     * Fungsi: Menambahkan efek hover pada tombol lokasi
     * Visual: 1. Tombol terangkat dan membesar sedikit saat hover
     *         2. Shadow lebih kuat saat hover, lebih halus saat normal
     */
    const btnLokasi = document.getElementById('btnLokasi');
    if (btnLokasi) {
        btnLokasi.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
        });
        
        btnLokasi.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
        });
    }

    /**
     * EFEK PARALLAX HERO
     * Fungsi: Membuat efek parallax pada background hero section saat scroll
     * Visual: Background hero bergerak dengan kecepatan berbeda saat halaman di-scroll
     * Optimasi: Menggunakan throttling untuk performa yang lebih baik
     */
    let parallaxTicking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translate3d(0, ${scrolled * 0.3}px, 0)`;  // Efek parallax
        }
        parallaxTicking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!parallaxTicking) {
            requestAnimationFrame(updateParallax);
            parallaxTicking = true;
        }
    }, { passive: true });

    /**
     * EFEK INTERAKTIF SECTION "WHY CHOOSE US"
     * Fungsi: Membuat efek interaktif mengikuti kursor pada section "Why Choose Us"
     * Visual: 1. Section bereaksi terhadap posisi kursor
     *         2. Kartu fitur memiliki partikel mengambang
     *         3. Kartu fitur mengikuti kursor dengan efek 3D
     *         4. Efek ripple saat kartu diklik
     */
    const whyChooseSection = document.getElementById('why-choose');
    if (whyChooseSection) {
        // Tracking posisi kursor untuk seluruh section
        whyChooseSection.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            // Menyimpan posisi kursor sebagai CSS variable untuk digunakan di CSS
            this.style.setProperty('--mouse-x', x + '%');
            this.style.setProperty('--mouse-y', y + '%');
        });

        // Interaksi lanjutan untuk kartu fitur
        featureCards.forEach(card => {
            // Menambahkan partikel mengambang pada kartu
            for (let i = 0; i < 5; i++) {
                const particle = document.createElement('div');
                particle.className = 'floating-particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 2 + 's';
                card.appendChild(particle);
            }

            // Efek mengikuti kursor dengan tilt 3D
            card.addEventListener('mousemove', function(e) {
                // Menghitung posisi relatif kursor di kartu
                const rect = this.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                
                this.style.setProperty('--mouse-x', x + '%');
                this.style.setProperty('--mouse-y', y + '%');

                // Menghitung offset berdasarkan jarak dari tengah kartu
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const mouseX = e.clientX - rect.left;
                const mouseY = e.clientY - rect.top;
                
                const deltaX = (mouseX - centerX) * 0.1;
                const deltaY = (mouseY - centerY) * 0.1;
                
                // Efek tilt 3D mengikuti kursor
                this.style.transform = `translateY(-15px) scale(1.03) translate(${deltaX}px, ${deltaY}px)`;
            });

            // Reset posisi kartu saat kursor meninggalkan kartu
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1) translate(0, 0)';
            });

            // Efek ripple saat kartu diklik
            card.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                // Membuat elemen ripple pada posisi klik
                const ripple = document.createElement('div');
                ripple.className = 'ripple';
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                
                this.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);

                // Menandai kartu ini sebagai aktif
                featureCards.forEach(c => c.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
});  // Akhir dari DOMContentLoaded event listener

