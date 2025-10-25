let cart = [];

window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  setTimeout(() => {
    preloader.classList.add('hide');
    setTimeout(() => preloader.remove(), 800);
  }, 1000);
});

const progressBar = document.querySelector('.progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const height = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollTop / height) * 100 + '%';
});

const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

const burger = document.getElementById('burgerMenu');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  nav.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    nav.classList.remove('active');
  });
});


const typewriter = document.getElementById('typewriter');
const text = typewriter.textContent;
typewriter.textContent = '';
let i = 0;

function typeEffect() {
  if (i < text.length) {
    typewriter.textContent += text[i];
    i++;
    setTimeout(typeEffect, 100);
  }
}
setTimeout(typeEffect, 1500);


const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 100);
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .review, .contacts, .catalog-container').forEach(el => {
  observer.observe(el);
});

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 10;
    const rotateX = ((centerY - y) / centerY) * 10;
    
    card.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(-10px) scale(1.03)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateY(0) scale(1)';
  });
});



const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');

cartBtn.addEventListener('click', () => {
  cartModal.classList.add('active');
});

closeCart.addEventListener('click', closeCartModal);
cartOverlay.addEventListener('click', closeCartModal);

function closeCartModal() {
  cartModal.classList.remove('active');
}


document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    
    btn.classList.add('ripple');
    setTimeout(() => btn.classList.remove('ripple'), 600);
    
    const card = e.target.closest('.card');
    const name = card.querySelector('h3').textContent;
    const priceText = card.querySelector('p').textContent;
    const price = parseFloat(priceText.replace(/[^\d.]/g, ''));

    cart.push({ name, price });
    updateCart();
    
    
    btn.textContent = 'Добавлено!';
    btn.classList.add('added');
    
    
    cartCount.parentElement.classList.add('cart-count-animate');
    
    setTimeout(() => {
      btn.textContent = 'В корзину';
      btn.classList.remove('added');
      cartCount.parentElement.classList.remove('cart-count-animate');
    }, 1500);
  });
});

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;
  
  cart.forEach((item, i) => {
    total += item.price;
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${item.name} - ${item.price.toFixed(2)}</span>
      <button onclick="removeItem(${i})">Удалить</button>
    `;
    cartItems.appendChild(li);
  });
  
  cartTotal.textContent = `Итого: ${total.toFixed(2)}`;
  cartCount.textContent = cart.length;
}

window.removeItem = function(i) {
  cart.splice(i, 1);
  updateCart();
};


const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutOverlay = document.getElementById('checkoutOverlay');
const closeCheckout = document.getElementById('closeCheckout');
const cancelCheckout = document.getElementById('cancelCheckout');

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Корзина пуста!');
    return;
  }
  cartModal.classList.remove('active');
  checkoutModal.classList.add('active');
});

closeCheckout.addEventListener('click', () => {
  checkoutModal.classList.remove('active');
});

cancelCheckout.addEventListener('click', () => {
  checkoutModal.classList.remove('active');
});

checkoutOverlay.addEventListener('click', () => {
  checkoutModal.classList.remove('active');
});

document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Заказ успешно оформлен! Спасибо за покупку!');
  cart = [];
  updateCart();
  checkoutModal.classList.remove('active');
});


document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  
  const inputs = e.target.querySelectorAll('input[required], textarea[required]');
  let valid = true;
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.classList.add('shake');
      valid = false;
      setTimeout(() => input.classList.remove('shake'), 500);
    }
  });
  
  if (valid) {
    alert('Сообщение отправлено! Мы скоро с вами свяжемся.');
    e.target.reset();
  }
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});