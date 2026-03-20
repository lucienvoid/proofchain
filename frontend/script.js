// ─── PROOFCHAIN SHARED SCRIPT ───────────────────────────────────────────────

// Hamburger menu
const nav = document.querySelector('nav');
const hamburger = document.querySelector('.nav-hamburger');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (nav.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
}

// Active nav link
(function () {
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });
})();

// Intersection Observer for scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'none';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)';
  observer.observe(el);
});

// Counter animation
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target.toLocaleString(); clearInterval(timer); }
    else { el.textContent = Math.floor(start).toLocaleString(); }
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// Cursor glow (desktop only)
if (window.matchMedia('(pointer: fine)').matches) {
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    width: 300px; height: 300px;
    background: radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
  `;
  document.body.appendChild(cursor);
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
}

// Typewriter effect
function typewriter(el, text, speed = 50) {
  el.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
}

document.querySelectorAll('[data-typewrite]').forEach(el => {
  const text = el.dataset.typewrite;
  el.textContent = '';
  setTimeout(() => typewriter(el, text), parseInt(el.dataset.typewriteDelay || 300));
});

// Progress bars
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelector('.progress-fill')?.style.setProperty('width', entry.target.dataset.progress + '%');
      progressObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('[data-progress]').forEach(el => {
  el.querySelector('.progress-fill')?.style.setProperty('width', '0%');
  progressObserver.observe(el);
});

// Smooth hover tilt for cards
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

const fileInput = document.getElementById("file-input");
const progressBox = document.querySelector(".upload-progress");

if (fileInput) {
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    if (!file) return;

    // show progress UI
    if (progressBox) progressBox.classList.add("show");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      
      console.log("UPLOAD RESPONSE:", data);

      // DISPLAY HASH
      const hashBox = document.querySelector(".hash-preview");
      if (hashBox) {
        hashBox.textContent = data.hash || "No hash returned";
      }

      alert("Stored on blockchain ✔");

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  });
}
const verifyInput = document.getElementById("verify-file");

if (verifyInput) {
  verifyInput.addEventListener("change", async () => {
    const file = verifyInput.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/verify", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      console.log("VERIFY RESPONSE:", data);

      const resultCard = document.querySelector(".result-card");

      if (resultCard) {
        resultCard.classList.add("show");

        if (data.status === "VERIFIED") {
          resultCard.classList.remove("fail");
          resultCard.classList.add("pass");
          resultCard.querySelector(".result-title").textContent = "Authentic";
        } else {
          resultCard.classList.remove("pass");
          resultCard.classList.add("fail");
          resultCard.querySelector(".result-title").textContent = "Tampered";
        }
      }

    } catch (err) {
      console.error(err);
      alert("Verification failed");
    }
  });
}
