// ===== REGISTRO =====
function registerUser() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Completá todos los campos");
    return;
  }

  const user = { name, email, password };
  localStorage.setItem("spaUser", JSON.stringify(user));
  alert("Registro exitoso");
  window.location.href = "index.html";
}

// ===== LOGIN =====
function loginUser() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const user = JSON.parse(localStorage.getItem("spaUser"));

  if (!user || user.email !== email || user.password !== password) {
    alert("Email o contraseña incorrectos");
    return;
  }

  localStorage.setItem("spaLogged", "true");
  window.location.href = "home.html";
}

// ===== AUTH =====
function checkAuth() {
  if (localStorage.getItem("spaLogged") !== "true") {
    window.location.href = "index.html";
  }
}

// ===== PERFIL =====
function loadProfile() {
  const user = JSON.parse(localStorage.getItem("spaUser"));
  if (!user) return;

  document.getElementById("profileName").innerText = user.name;
  document.getElementById("profileEmail").innerText = user.email;
}

// ===== LOGOUT =====
function logout() {
  localStorage.removeItem("spaLogged");
  window.location.href = "index.html";
}

// ===== SERVICIOS =====
function openService(serviceName) {
  localStorage.setItem("selectedService", serviceName);
  window.location.href = "service.html";
}

function loadService() {
  const service = localStorage.getItem("selectedService");
  const title = document.getElementById("serviceTitle");
  const list = document.getElementById("serviceList");

  title.innerText = service;

  let options = [];

  if (service === "Masajes") {
    options = [
      { name: "Masaje relajante", price: 8500 },
      { name: "Masaje descontracturante", price: 9500 },
      { name: "Masaje con piedras calientes", price: 11000 }
    ];
  }

  if (service === "Tratamientos faciales") {
    options = [
      { name: "Limpieza facial profunda", price: 7800 },
      { name: "Hidratación facial", price: 8200 },
      { name: "Tratamiento anti-age", price: 10500 }
    ];
  }

  if (service === "Depilación") {
    options = [
      { name: "Piernas completas", price: 6500 },
      { name: "Axilas", price: 3200 },
      { name: "Cavado", price: 4800 }
    ];
  }

  if (service === "Manicuría") {
    options = [
      { name: "Manicuría básica", price: 4000 },
      { name: "Kapping gel", price: 6500 },
      { name: "Esmaltado semipermanente", price: 5200 }
    ];
  }

  list.innerHTML = "";

  options.forEach(opt => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${opt.name}</strong>
        <p>$${opt.price}</p>
      </div>
      <button onclick="addToCart('${opt.name}', ${opt.price})">Agregar</button>
    `;
    list.appendChild(li);
  });
}

// ===== CARRITO =====
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("spaCart")) || [];
  cart.push({ name, price });
  localStorage.setItem("spaCart", JSON.stringify(cart));
  alert("Servicio agregado al carrito");
}

function loadCart() {
  const cart = JSON.parse(localStorage.getItem("spaCart")) || [];
  const list = document.getElementById("cartList");
  const totalEl = document.getElementById("cartTotal");

  let total = 0;
  list.innerHTML = "";

  cart.forEach(item => {
    total += item.price;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name}</span>
      <strong>$${item.price}</strong>
    `;
    list.appendChild(li);
  });

  totalEl.innerText = "$" + total;
}

function clearCart() {
  localStorage.removeItem("spaCart");
  loadCart();
}