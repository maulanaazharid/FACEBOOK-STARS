// WhatsApp Number
const whatsappNumber = "6282254983996";

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const orderModal = document.getElementById('orderModal');
const closeModal = document.querySelector('.modal-close');
const orderButtons = document.querySelectorAll('.btn-order');
const orderForm = document.getElementById('orderForm');
const faqItems = document.querySelectorAll('.faq-item');

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    const navMenu = document.querySelector('.nav-menu');
    const navContact = document.querySelector('.nav-contact');
    
    navMenu.classList.toggle('active');
    navContact.classList.toggle('active');
    
    if (navMenu.classList.contains('active')) {
        menuToggle.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// FAQ Accordion
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        item.classList.toggle('active');
    });
});

// Order Button Click
orderButtons.forEach(button => {
    button.addEventListener('click', () => {
        const paket = button.getAttribute('data-paket');
        const harga = button.getAttribute('data-harga');
        
        document.getElementById('modalPaket').textContent = paket;
        document.getElementById('modalHarga').textContent = `Rp ${parseInt(harga, 10).toLocaleString('id-ID')}`;
        
        orderModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close Modal
closeModal.addEventListener('click', () => {
    orderModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
        orderModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Form Submit
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nama = document.getElementById('nama').value;
    const wa = document.getElementById('wa').value;
    const streamer = document.getElementById('streamer').value;
    const pesan = document.getElementById('pesan').value;
    const paket = document.getElementById('modalPaket').textContent;
    const harga = document.getElementById('modalHarga').textContent;
    
    let message = `Halo StarShop.id, saya mau order Facebook Stars!\n\n`;
    message += `📋 *DATA ORDER*\n`;
    message += `• Nama: ${nama}\n`;
    message += `• WhatsApp: ${wa}\n`;
    message += `• Paket: ${paket}\n`;
    message += `• Harga: ${harga}\n`;
    message += `• Streamer: ${streamer}\n`;
    
    if (pesan.trim()) {
        message += `• Pesan: ${pesan}\n`;
    }
    
    message += `\nSilakan konfirmasi ketersediaan dan instruksi pembayaran.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    orderModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    orderForm.reset();
    
    showNotification('✅ Order berhasil! Anda akan diarahkan ke WhatsApp.');
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navMenu = document.querySelector('.nav-menu');
            const navContact = document.querySelector('.nav-contact');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navContact.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Notification function
function showNotification(message) {
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) existingNotif.remove();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: rgba(30, 41, 59, 0.95);
        backdrop-filter: blur(10px);
        border: 1px solid var(--success);
        border-radius: 10px;
        padding: 15px 20px;
        color: white;
        z-index: 1000;
        transform: translateX(400px);
        transition: transform 0.4s ease;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
    `;
    
    notification.querySelector('i').style.cssText = `
        color: var(--success);
        font-size: 1.2rem;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Animate stars on load & update year
document.addEventListener('DOMContentLoaded', () => {
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        star.style.animationDelay = `${index * 1}s`;
    });
    
    const yearSpan = document.querySelector('.current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});
