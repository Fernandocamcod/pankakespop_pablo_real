// ==================== CATÁLOGO DE PRODUCTOS (con imágenes locales) ====================
const products = [
    { id: 1, name: "Panqueque Clásico", description: "Con miel de abeja y mantequilla", price: 1.50, image: "img/img1.jpeg", category: "clasico" },
    { id: 2, name: "Panqueque con Chocolate", description: "Nutella y chispas de chocolate", price: 2.00, image: "img/img2.jpeg", category: "especial" },
    { id: 3, name: "Panqueque Frutos Rojos", description: "Fresas, arándanos y crema", price: 2.50, image: "img/img3.jpeg", category: "especial" },
    { id: 4, name: "Panqueque Triple", description: "3 panqueques + miel + mantequilla", price: 3.50, image: "img/img4.jpeg", category: "combos" },
    { id: 5, name: "Pack Ahorro (x4)", description: "4 panqueques clásicos", price: 5.00, image: "img/img5.jpeg", category: "combos" },
    { id: 6, name: "Panqueque con Queso", description: "Relleno de queso crema", price: 2.20, image: "img/img6.jpeg", category: "especial" },
    { id: 7, name: "Panqueque de Coco", description: "Coco rallado y crema de leche", price: 2.30, image: "img/img7.jpeg", category: "especial" },
    { id: 8, name: "Panqueque Banana Split", description: "Rodajas de banana, dulce de leche y crema", price: 2.80, image: "img/img8.jpeg", category: "especial" },
    { id: 9, name: "Panqueque M&M's", description: "Chispas de colores y topping de chocolate", price: 2.50, image: "img/img9.jpeg", category: "especial" },
    { id: 10, name: "Pack Familiar (x6)", description: "6 panqueques clásicos a elección", price: 7.50, image: "img/img10.jpeg", category: "combos" }
];

// ==================== CONFIGURACIÓN EMAILJS ====================
const EMAILJS_PUBLIC_KEY = "IDLuAwqkCwf3xZ3Ui";
const EMAILJS_SERVICE_ID = "service_24jda0n";
const EMAILJS_TEMPLATE_ID = "template_0uauq78";

emailjs.init(EMAILJS_PUBLIC_KEY);

// ==================== CARRITO ====================
let cart = [];

function loadCartFromStorage() {
    const stored = localStorage.getItem('panquequesPopCart');
    cart = stored ? JSON.parse(stored) : [];
    updateCartDisplay();
    updateCartCount();
}

function saveCartToStorage() {
    localStorage.setItem('panquequesPopCart', JSON.stringify(cart));
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }
    saveCartToStorage();
    updateCartDisplay();
    updateCartCount();
    showTemporaryMessage(`✅ ${product.name} agregado al carrito`, '#productos');
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountSpan = document.getElementById('cartCount');
    if (cartCountSpan) cartCountSpan.textContent = count;
}

function updateCartDisplay() {
    const cartContainer = document.getElementById('cartItemsList');
    const totalSpan = document.getElementById('totalAmount');
    const orderSummaryDiv = document.getElementById('orderSummaryContent');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p style="text-align: center; color: #aad0ff;">Tu carrito está vacío. ¡Agrega productos!</p>';
        if (totalSpan) totalSpan.textContent = '0.00';
        if (orderSummaryDiv) orderSummaryDiv.innerHTML = '<p>No hay productos en el carrito</p>';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Precio unitario: $${item.price.toFixed(2)}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span style="min-width: 40px; text-align: center;">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="cart-item-price">
                    Subtotal: $${subtotal.toFixed(2)}
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    });
    
    cartContainer.innerHTML = html;
    if (totalSpan) totalSpan.textContent = total.toFixed(2);
    
    if (orderSummaryDiv) {
        let summaryHtml = '';
        cart.forEach(item => {
            summaryHtml += `<p>${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}</p>`;
        });
        summaryHtml += `<strong>Total: $${total.toFixed(2)}</strong>`;
        orderSummaryDiv.innerHTML = summaryHtml;
    }
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            saveCartToStorage();
            updateCartDisplay();
            updateCartCount();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartDisplay();
    updateCartCount();
}

function clearCart() {
    cart = [];
    saveCartToStorage();
    updateCartDisplay();
    updateCartCount();
    showTemporaryMessage('🛒 Carrito vaciado', '#carrito');
}

// ==================== RENDERIZAR PRODUCTOS CON IMÁGENES ====================
function renderProducts() {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    let html = '';
    products.forEach(product => {
        html += `
            <div class="product-card">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <h3>${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)} <small>c/u</small></div>
                <button class="btn-add" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Agregar
                </button>
            </div>
        `;
    });
    container.innerHTML = html;
}

// ==================== PEDIDOS CON EMAILJS Y WHATSAPP ====================
let orders = [];

function loadOrdersFromStorage() {
    const stored = localStorage.getItem('panquequesPopOrders');
    if (stored) orders = JSON.parse(stored);
}

function saveOrderToStorage(order) {
    orders.push(order);
    localStorage.setItem('panquequesPopOrders', JSON.stringify(orders));
}

async function submitOrder() {
    if (cart.length === 0) {
        showFeedback('⚠️ No hay productos en el carrito. Agrega productos antes de continuar.', '#orderFeedback', 'error');
        return;
    }
    
    const name = document.getElementById('clientName')?.value.trim();
    const email = document.getElementById('clientEmail')?.value.trim();
    const phone = document.getElementById('clientPhone')?.value.trim();
    const course = document.getElementById('clientCourse')?.value.trim() || 'No especificado';
    const deliveryDate = document.getElementById('deliveryDate')?.value || 'No especificada';
    const notes = document.getElementById('orderNotes')?.value.trim() || 'Sin observaciones';
    const paymentMethod = document.getElementById('paymentMethod')?.value || 'Efectivo';
    
    if (!name || !email || !phone) {
        showFeedback('⚠️ Completa todos los campos obligatorios (nombre, correo y teléfono).', '#orderFeedback', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let productsList = "";
    cart.forEach(item => {
        productsList += `${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    const orderDetails = `🧾 NUEVO PEDIDO - PANQUEQUES POP 🥞\nCliente: ${name}\nEmail: ${email}\nTeléfono: ${phone}\nCurso: ${course}\nFecha entrega: ${deliveryDate}\nMétodo de pago: ${paymentMethod}\n\n📦 PRODUCTOS:\n${productsList}\nTOTAL: $${total.toFixed(2)}\n\nObservaciones: ${notes}`;
    
    try {
        const templateParams = {
            to_name: "Equipo Panqueques Pop",
            from_name: name,
            from_email: email,
            phone: phone,
            order_details: orderDetails,
            total: `$${total.toFixed(2)}`,
            message: notes,
        };
        
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
        
        const newOrder = {
            id: Date.now(),
            date: new Date().toLocaleString(),
            client: { name, email, phone, course },
            products: [...cart],
            total,
            deliveryDate,
            notes,
            paymentMethod,
            status: 'pendiente'
        };
        saveOrderToStorage(newOrder);
        clearCart();
        
        // Limpiar formulario
        document.getElementById('clientName').value = '';
        document.getElementById('clientEmail').value = '';
        document.getElementById('clientPhone').value = '';
        document.getElementById('clientCourse').value = '';
        document.getElementById('deliveryDate').value = '';
        document.getElementById('orderNotes').value = '';
        
        showFeedback(`✅ ¡Pedido confirmado, ${name}!<br>📧 Se envió un correo a ${email} y al negocio.<br>💰 Total: $${total.toFixed(2)}<br>📞 Nos contactaremos al ${phone}.`, '#orderFeedback', 'success');
        
        // Botón WhatsApp con número correcto
        const whatsappMessage = `Hola, soy ${name}%0A*Pedido Panqueques Pop*%0A${encodeURIComponent(productsList)}Total: $${total.toFixed(2)}%0AEntrega: ${deliveryDate}%0AObservaciones: ${notes}`;
        const whatsappURL = `https://wa.me/593983345277?text=${whatsappMessage}`;
        const whatsappBtn = `<a href="${whatsappURL}" target="_blank" class="btn" style="background:#25D366; margin-top:1rem;"><i class="fab fa-whatsapp"></i> Enviar pedido por WhatsApp</a>`;
        document.getElementById('whatsappButtonContainer').innerHTML = whatsappBtn;
        
    } catch (error) {
        console.error("Error al enviar correo:", error);
        showFeedback(`❌ Error al enviar el correo. Usa el botón de WhatsApp para enviar tu pedido manualmente.`, '#orderFeedback', 'error');
        
        const whatsappMessage = `Hola, soy ${name}%0A*Pedido Panqueques Pop*%0A${encodeURIComponent(productsList)}Total: $${total.toFixed(2)}%0AEntrega: ${deliveryDate}%0AObservaciones: ${notes}`;
        const whatsappURL = `https://wa.me/593983345277?text=${whatsappMessage}`;
        const whatsappBtn = `<a href="${whatsappURL}" target="_blank" class="btn" style="background:#25D366; margin-top:1rem;"><i class="fab fa-whatsapp"></i> Enviar pedido por WhatsApp (copia de respaldo)</a>`;
        document.getElementById('whatsappButtonContainer').innerHTML = whatsappBtn;
        
        // Guardar pedido aunque falle el correo
        const newOrder = {
            id: Date.now(),
            date: new Date().toLocaleString(),
            client: { name, email, phone, course },
            products: [...cart],
            total,
            deliveryDate,
            notes,
            paymentMethod,
            status: 'pendiente (correo fallido)'
        };
        saveOrderToStorage(newOrder);
        clearCart();
        
        document.getElementById('clientName').value = '';
        document.getElementById('clientEmail').value = '';
        document.getElementById('clientPhone').value = '';
        document.getElementById('clientCourse').value = '';
        document.getElementById('deliveryDate').value = '';
        document.getElementById('orderNotes').value = '';
    }
}

function showFeedback(message, containerId, type = 'success') {
    const container = document.querySelector(containerId);
    if (!container) return;
    const bgColor = type === 'success' ? '#0a2a3a' : '#2a1a2a';
    const textColor = type === 'success' ? '#00e0ff' : '#ff8888';
    container.innerHTML = `<div class="feedback-msg" style="background: ${bgColor}; color: ${textColor};">${message}</div>`;
    setTimeout(() => {
        if (container.innerHTML.includes(message)) container.innerHTML = '';
    }, 8000);
}

function showTemporaryMessage(message, scrollToId) {
    const msgDiv = document.createElement('div');
    msgDiv.style.cssText = 'position: fixed; bottom: 20px; right: 20px; background: #00aaff; color: #03061a; padding: 12px 20px; border-radius: 40px; z-index: 1000; font-weight: 500; box-shadow: 0 0 15px #00e0ff;';
    msgDiv.innerHTML = message;
    document.body.appendChild(msgDiv);
    setTimeout(() => msgDiv.remove(), 2500);
}

// ==================== NAVEGACIÓN SMOOTH ====================
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElem = document.getElementById(targetId);
            if (targetElem) targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

function setActiveLinkOnScroll() {
    const sections = ['inicio', 'productos', 'carrito', 'pedido', 'contacto'];
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 120;
        for (let s of sections) {
            const section = document.getElementById(s);
            if (section) {
                const offsetTop = section.offsetTop;
                const offsetBottom = offsetTop + section.offsetHeight;
                if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
                    current = s;
                    break;
                }
            }
        }
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) link.classList.add('active');
        });
    });
    window.dispatchEvent(new Event('scroll'));
}

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    renderProducts();
    setupSmoothScrolling();
    setActiveLinkOnScroll();
    loadOrdersFromStorage();
    
    const clearBtn = document.getElementById('clearCartBtn');
    if (clearBtn) clearBtn.addEventListener('click', clearCart);
    
    const submitBtn = document.getElementById('submitOrder');
    if (submitBtn) submitBtn.addEventListener('click', submitOrder);
});