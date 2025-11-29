// script.js - JavaScript untuk membuat halaman web interaktif

// Data produk untuk detail dinamis
const products = {
    1: {
        name: "Laptop ProMax 15\"",
        price: "Rp 15.000.000",
        description: "Laptop high-performance dengan layar 15 inci, prosesor terbaru, dan baterai tahan lama. Cocok untuk gaming dan produktivitas.",
        specs: ["Prosesor: Intel i7", "RAM: 16GB", "Storage: 512GB SSD", "Grafis: NVIDIA RTX 3060"]
    },
    2: {
        name: "Smartphone Z-Series",
        price: "Rp 8.500.000",
        description: "Smartphone flagship dengan kamera 108MP, layar AMOLED 6.7 inci, dan fast charging 65W.",
        specs: ["Kamera: 108MP", "RAM: 8GB", "Storage: 256GB", "Baterai: 5000mAh"]
    },
    3: {
        name: "Headphone Wireless X",
        price: "Rp 2.500.000",
        description: "Headphone nirkabel dengan noise cancellation aktif, bass powerful, dan baterai hingga 30 jam.",
        specs: ["ANC: Ya", "Baterai: 30 jam", "Koneksi: Bluetooth 5.0", "Berat: 250g"]
    },
    4: {
        name: "Smartwatch UltraFit",
        price: "Rp 4.000.000",
        description: "Smartwatch dengan fitur tracking kesehatan lengkap, layar AMOLED, dan desain sporty.",
        specs: ["Layar: 1.4 inci AMOLED", "Sensor: Heart Rate", "Baterai: 7 hari", "Tahan air: 50m"]
    },
    5: {
        name: "Kamera Mirrorless Alpha",
        price: "Rp 18.000.000",
        description: "Kamera mirrorless profesional dengan sensor full-frame, video 4K, dan autofokus cepat.",
        specs: ["Sensor: Full-frame 24MP", "Video: 4K 60fps", "ISO: 100-51200", "Berat: 650g"]
    },
    6: {
        name: "Tablet Pro 12.9",
        price: "Rp 12.000.000",
        description: "Tablet premium dengan layar Liquid Retina XDR, chip M2, dan Apple Pencil support.",
        specs: ["Layar: 12.9 inci", "Chip: M2", "RAM: 8GB", "Storage: 256GB"]
    },
    7: {
        name: "Earphone PX wireless",
        price: "Rp 1.500.000",
        description: "Earphone true wireless dengan suara hi-fi, ANC, dan case charging wireless.",
        specs: ["ANC: Ya", "Baterai: 6 jam", "Case: Wireless charging", "Berat: 5g per earbud"]
    },
    8: {
        name: "Xreal Air 2 pro",
        price: "Rp 5.000.000",
        description: "AR glasses dengan display micro-OLED, koneksi smartphone, dan fitur augmented reality.",
        specs: ["Display: Micro-OLED", "Resolusi: 1920x1080", "FOV: 46 derajat", "Berat: 86g"]
    },
    9: {
        name: "Nintendo switch 2",
        price: "Rp 9.000.000",
        description: "Konsol hybrid terbaru dengan layar 7 inci, kontroler detachable, dan grafis enhanced.",
        specs: ["Layar: 7 inci OLED", "CPU: Custom NVIDIA", "RAM: 8GB", "Storage: 128GB"]
    }
};

// Fungsi untuk animasi fade-in saat scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Amati semua elemen dengan class fade-in (pastikan ditambahkan di HTML)
document.querySelectorAll('.fade-in').forEach(card => {
    observer.observe(card);
});

// Event listener untuk tombol detail produk (mengubah konten dinamis dengan modal)
document.querySelectorAll('.detail-btn').forEach(button => {
            button.addEventListener('click', function() {
                        const productId = this.getAttribute('data-id');
                        const product = products[productId];

                        if (product) {
                            // Buat modal dinamis jika belum ada
                            let modal = document.getElementById('productModal');
                            if (!modal) {
                                modal = document.createElement('div');
                                modal.className = 'modal fade';
                                modal.id = 'productModal';
                                modal.setAttribute('tabindex', '-1');
                                modal.innerHTML = `
                    <div class="modal-dialog modal-lg">
                        <div class="modal-content" style="background: rgba(0, 0, 0, 0.9); color: #e0e0e0; border: 1px solid rgba(255, 255, 255, 0.1);">
                            <div class="modal-header">
                                <h5 class="modal-title" id="productModalLabel">Product Details</h5>
                                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body" id="modalBody">
                                <!-- Content will be dynamically inserted here -->
                            </div>
                        </div>
                    </div>
                `;
                                document.body.appendChild(modal);
                            }

                            // Isi modal dengan data produk
                            document.getElementById('productModalLabel').textContent = product.name;
                            document.getElementById('modalBody').innerHTML = `
                <div class="text-center mb-3">
                    <img src="${this.previousElementSibling.previousElementSibling.src}" alt="${product.name}" style="max-width: 200px; border-radius: 10px;">
                </div>
                <p><strong>Harga:</strong> ${product.price}</p>
                <p><strong>Deskripsi:</strong> ${product.description}</p>
                <h5>Spesifikasi:</h5>
                <ul class="list-unstyled">
                    ${product.specs.map(spec => `<li>• ${spec}</li>`).join('')}
                </ul>
            `;
            
            // Tampilkan modal dengan animasi
            const bsModal = new bootstrap.Modal(modal);
            bsModal.show();
        }
    });
});

// Fungsi pencarian produk (mengubah konten dinamis berdasarkan input)
document.querySelector('form.d-flex').addEventListener('submit', function(e) {
    e.preventDefault();
    const query = document.querySelector('input[type="search"]').value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(query)) {
            card.style.display = 'block';
            // Tambahkan animasi fade-in saat muncul
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 10);
        } else {
            card.style.display = 'none';
        }
    });
});

// Animasi navbar saat scroll (mengubah style dinamis)
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.boxShadow = '0 0 30px rgba(255, 0, 128, 0.5)';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
        navbar.style.boxShadow = '0 0 20px rgba(255, 0, 128, 0.3)';
    }
});

// Animasi typing effect untuk header (animasi teks)
const headerText = document.querySelector('header h1');
if (headerText) {
    const text = headerText.textContent;
    headerText.textContent = '';
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            headerText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    // Jalankan setelah halaman load
    window.addEventListener('load', () => {
        setTimeout(typeWriter, 500);
    });
}

// Animasi hover tambahan untuk product cards (mengubah konten dengan efek)
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02) rotate(1deg)';
        this.querySelector('.detail-btn').style.animation = 'pulse 1s infinite';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
        this.querySelector('.detail-btn').style.animation = '';
    });
});

document.head.appendChild(style);

// Fungsi untuk menu dropdown interaktif (tambahan efek)
document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', function() {
        const menu = this.nextElementSibling;
        if (menu.style.display === 'block') {
            menu.style.display = 'none';
        } else {
            menu.style.display = 'block';
            menu.style.animation = 'slideDown 0.3s ease';
        }
    });
});

// CSS untuk slideDown animation
const dropdownStyle = document.createElement('style');
dropdownStyle.textContent = `
    @keyframes slideDown {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(dropdownStyle);