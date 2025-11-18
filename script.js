// Scroll reveal animation
const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal-visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

// Fake submit handler for contact form
function handleSubmit(e) {
  e.preventDefault();
  const status = document.getElementById("form-status");
  status.textContent = "Demande envoyée. Un chargé d'achat revient vers vous sous 24h ouvrées.";
  e.target.reset();
}

// Testimonials carousel (B2B avis fournisseurs / clients pros)
const testimonials = [
  {
    quote: "On gérait nos achats carton en interne. On pensait être déjà au bon prix. SimpliBuy nous a trouvé -11% en 48h, livré sans retard. Honnêtement, on a arrêté de perdre du temps au téléphone.",
    meta: "LogiFlex Supply • Responsable logistique, plateforme e-commerce Hauts-de-France"
  },
  {
    quote: "Notre fournisseur habituel de pièces usinées ne suivait plus les délais. SimpliBuy nous a trouvé une alternative qualifiée en 72h. Zéro arrêt machine. Sans ça on bloquait la prod.",
    meta: "MetalForge • Directeur d'atelier mécanique (Oise)"
  },
  {
    quote: "On n'a pas d'acheteur à temps plein. SimpliBuy joue ce rôle sans poster une annonce, sans charges sociales, et on garde la main sur les validations.",
    meta: "Groupe CHR FreshLine • Gérant multi-sites restauration rapide (IDF)"
  }
];

let testiIndex = 0;
function renderTestimonial() {
  const viewport = document.getElementById("testi-viewport");
  if (!viewport) return;
  viewport.innerHTML = "";
  const data = testimonials[testiIndex];
  const slide = document.createElement("div");
  slide.className = "testi-slide active";
  slide.innerHTML = `
    <div class="testi-quote">“${data.quote}”</div>
    <div class="testi-meta"><strong>${data.meta.split("•")[0].trim()}</strong> • ${data.meta.split("•").slice(1).join("•").trim()}</div>
  `;
  viewport.appendChild(slide);

  testiIndex = (testiIndex + 1) % testimonials.length;
}
renderTestimonial();
setInterval(renderTestimonial, 5000);

// ==============================
// V6 – Utils
// ==============================
const SB_KEYS = {
  users: "sb_users",
  currentUserId: "sb_currentUserId",
  cart: "sb_cart",
  messages: "sb_messages",
  orderStatus: "sb_order_status"
};

function sbLoad(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function sbSave(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function sbGetCurrentUser() {
  const id = localStorage.getItem(SB_KEYS.currentUserId);
  if (!id) return null;
  const users = sbLoad(SB_KEYS.users, []);
  return users.find(u => u.id === id) || null;
}

// ==============================
// V6 – Global init
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const currentUser = sbGetCurrentUser();
  // Update nav auth link
  const navAuth = document.getElementById("nav-auth-link");
  if (navAuth) {
    if (currentUser) {
      navAuth.textContent = currentUser.company || "Mon compte";
      navAuth.href = "auth.html";
    } else {
      navAuth.textContent = "Connexion";
      navAuth.href = "auth.html";
    }
  }

  initAuthPage();
  initHeroSearchAndFilters();
  initSuppliersPage();
  initMessagingPage();
  initOrderPage();
});

// ==============================
// V6 – Auth page
// ==============================
function initAuthPage() {
  const signupForm = document.getElementById("sb-signup-form");
  const loginForm = document.getElementById("sb-login-form");
  const signupStatus = document.getElementById("signup-status");
  const loginStatus = document.getElementById("login-status");
  const sessionBox = document.getElementById("auth-session-box");
  const sessionBody = document.getElementById("auth-session-body");
  const logoutBtn = document.getElementById("sb-logout-btn");

  const currentUser = sbGetCurrentUser();
  if (sessionBox && sessionBody) {
    if (currentUser) {
      sessionBox.style.display = "flex";
      sessionBody.innerHTML = `
        <div><strong>Entreprise :</strong> ${currentUser.company}</div>
        <div><strong>Profil :</strong> ${currentUser.role === "buyer" ? "Acheteur / PME cliente" : "Fournisseur"}</div>
        <div><strong>Email :</strong> ${currentUser.email}</div>
      `;
    } else {
      sessionBox.style.display = "none";
    }
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem(SB_KEYS.currentUserId);
      window.location.reload();
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!signupStatus) return;
      signupStatus.textContent = "";

      const form = new FormData(signupForm);
      const company = String(form.get("company") || "").trim();
      const siren = String(form.get("siren") || "").trim();
      const email = String(form.get("email") || "").trim().toLowerCase();
      const phone = String(form.get("phone") || "").trim();
      const role = String(form.get("role") || "");
      const password = String(form.get("password") || "");

      if (!company || !siren || !email || !role || !password) {
        signupStatus.textContent = "Merci de remplir tous les champs obligatoires.";
        signupStatus.style.color = "#b91c1c";
        return;
      }

      const users = sbLoad(SB_KEYS.users, []);
      if (users.some(u => u.email === email)) {
        signupStatus.textContent = "Un compte existe déjà avec cet email.";
        signupStatus.style.color = "#b91c1c";
        return;
      }

      const user = {
        id: "U_" + Date.now(),
        company,
        siren,
        email,
        phone,
        role,
        password
      };
      users.push(user);
      sbSave(SB_KEYS.users, users);
      localStorage.setItem(SB_KEYS.currentUserId, user.id);

      signupStatus.textContent = "Compte créé. Vous êtes maintenant connecté.";
      signupStatus.style.color = "#166534";
      signupForm.reset();

      setTimeout(() => {
        window.location.href = "fournisseurs.html";
      }, 900);
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!loginStatus) return;
      loginStatus.textContent = "";

      const form = new FormData(loginForm);
      const email = String(form.get("email") || "").trim().toLowerCase();
      const password = String(form.get("password") || "");

      const users = sbLoad(SB_KEYS.users, []);
      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        loginStatus.textContent = "Email ou mot de passe incorrect.";
        loginStatus.style.color = "#b91c1c";
        return;
      }

      localStorage.setItem(SB_KEYS.currentUserId, user.id);
      loginStatus.textContent = "Connexion réussie. Redirection…";
      loginStatus.style.color = "#166534";

      setTimeout(() => {
        window.location.href = "fournisseurs.html";
      }, 900);
    });
  }
}

// ==============================
// V6 – Hero search + suppliers filters
// ==============================
function initHeroSearchAndFilters() {
  const heroInput = document.getElementById("hero-search-input");
  const heroBtn = document.getElementById("hero-search-submit");
  if (heroInput && heroBtn) {
    const goToSearch = () => {
      const q = heroInput.value.trim();
      const url = q ? "fournisseurs.html?q=" + encodeURIComponent(q) : "fournisseurs.html";
      window.location.href = url;
    };
    heroBtn.addEventListener("click", (e) => {
      e.preventDefault();
      goToSearch();
    });
    heroInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        goToSearch();
      }
    });
  }

  const keywordInput = document.getElementById("filter-keyword");
  const sectorSelect = document.getElementById("filter-sector");
  const zoneSelect = document.getElementById("filter-zone");
  const supplierCards = Array.from(document.querySelectorAll(".supplier-card"));

  if (supplierCards.length && (keywordInput || sectorSelect || zoneSelect)) {
    const urlParams = new URLSearchParams(window.location.search);
    const qFromUrl = urlParams.get("q");
    if (qFromUrl && keywordInput) {
      keywordInput.value = qFromUrl;
    }

    const applyFilters = () => {
      const kw = (keywordInput?.value || "").toLowerCase();
      const sector = sectorSelect?.value || "";
      const zone = zoneSelect?.value || "";

      supplierCards.forEach(card => {
        const dataSector = (card.getAttribute("data-sector") || "").toLowerCase();
        const dataZone = (card.getAttribute("data-zone") || "").toLowerCase();
        const dataTags = (card.getAttribute("data-tags") || "").toLowerCase();
        const name = (card.querySelector(".supplier-name")?.textContent || "").toLowerCase();
        const cat = (card.querySelector(".supplier-cat")?.textContent || "").toLowerCase();
        const detail = (card.querySelector(".supplier-detail")?.textContent || "").toLowerCase();

        let match = true;

        if (kw) {
          const haystack = [name, cat, detail, dataTags].join(" ");
          match = haystack.includes(kw);
        }

        if (match && sector) {
          match = dataSector === sector.toLowerCase();
        }

        if (match && zone) {
          match = dataZone.includes(zone.toLowerCase());
        }

        card.style.display = match ? "" : "none";
      });
    };

    if (keywordInput) keywordInput.addEventListener("input", applyFilters);
    if (sectorSelect) sectorSelect.addEventListener("change", applyFilters);
    if (zoneSelect) zoneSelect.addEventListener("change", applyFilters);

    applyFilters();
  }
}

// ==============================
// V6 – Suppliers page: add to cart / create message seed
// ==============================
function initSuppliersPage() {
  const cards = Array.from(document.querySelectorAll(".supplier-card"));
  if (!cards.length) return;

  cards.forEach(card => {
    const btn = card.querySelector(".supplier-add-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const supplierId = card.getAttribute("data-supplier-id");
      if (!supplierId || !window.SB_DATA) return;
      const supplier = (window.SB_DATA.suppliers || []).find(s => s.id === supplierId);
      if (!supplier) return;

      const currentUser = sbGetCurrentUser();
      if (!currentUser) {
        alert("Créez d’abord un compte ou connectez-vous pour préparer une demande.");
        window.location.href = "auth.html";
        return;
      }

      const cart = sbLoad(SB_KEYS.cart, []);
      cart.push({
        id: "CARTLINE_" + Date.now(),
        supplierId: supplier.id,
        supplierName: supplier.name,
        description: "Demande globale pour " + supplier.sector + " (" + supplier.zone + ")",
        quantity: 1,
        unitPrice: 0,
        fromUserId: currentUser.id
      });
      sbSave(SB_KEYS.cart, cart);

      // Créer aussi un message seed
      const messages = sbLoad(SB_KEYS.messages, []);
      messages.push({
        id: "MSG_" + Date.now(),
        threadSupplierId: supplier.id,
        fromUserId: currentUser.id,
        direction: "me",
        content: "Bonjour, je souhaite centraliser mes besoins sur " + supplier.sector + " pour la zone " + supplier.zone + ". Pouvez-vous me faire une première proposition ?",
        createdAt: new Date().toISOString()
      });
      sbSave(SB_KEYS.messages, messages);

      alert("Votre demande a été ajoutée. Vous pouvez la consulter dans le bon de commande simulé.");
      window.location.href = "commande.html";
    });
  });
}

// ==============================
// V6 – Messaging page
// ==============================
function initMessagingPage() {
  const threadListEl = document.getElementById("sb-thread-list");
  const emptyEl = document.getElementById("sb-thread-empty");
  const boxEl = document.getElementById("sb-thread-box");
  const msgListEl = document.getElementById("sb-thread-messages");
  const msgForm = document.getElementById("sb-message-form");
  const msgInput = document.getElementById("sb-message-input");
  const supplierNameEl = document.getElementById("sb-thread-supplier-name");
  const supplierMetaEl = document.getElementById("sb-thread-supplier-meta");

  if (!threadListEl || !msgListEl) return;

  const currentUser = sbGetCurrentUser();
  const messages = sbLoad(SB_KEYS.messages, []);
  const suppliers = (window.SB_DATA && window.SB_DATA.suppliers) || [];

  // Construire la liste des threads
  const threadsBySupplier = {};
  messages.forEach(m => {
    if (!threadsBySupplier[m.threadSupplierId]) {
      threadsBySupplier[m.threadSupplierId] = [];
    }
    threadsBySupplier[m.threadSupplierId].push(m);
  });

  let activeSupplierId = null;

  function renderThreads() {
    threadListEl.innerHTML = "";
    const supplierIds = Object.keys(threadsBySupplier);
    if (!supplierIds.length) {
      threadListEl.innerHTML = "<div class=\"messaging-thread-item\">Aucun échange pour l’instant.</div>";
      return;
    }
    supplierIds.forEach(sid => {
      const sup = suppliers.find(s => s.id === sid);
      const list = threadsBySupplier[sid] || [];
      const last = list[list.length - 1];
      const item = document.createElement("button");
      item.type = "button";
      item.className = "messaging-thread-item" + (sid === activeSupplierId ? " active" : "");
      item.innerHTML = `
        <div class="messaging-thread-item-name">${sup ? sup.name : "Fournisseur " + sid}</div>
        <div class="messaging-thread-item-meta">
          ${last ? "Dernier message : " + new Date(last.createdAt).toLocaleDateString("fr-FR") : "Aucun message"}
        </div>
      `;
      item.addEventListener("click", () => {
        activeSupplierId = sid;
        renderThreads();
        openThread(sid);
      });
      threadListEl.appendChild(item);
    });
  }

  function openThread(supplierId) {
    const list = threadsBySupplier[supplierId] || [];
    const sup = suppliers.find(s => s.id === supplierId);

    if (emptyEl && boxEl) {
      emptyEl.style.display = "none";
      boxEl.style.display = "flex";
      boxEl.style.flexDirection = "column";
    }

    if (supplierNameEl) supplierNameEl.textContent = sup ? sup.name : "Fournisseur " + supplierId;
    if (supplierMetaEl && sup) supplierMetaEl.textContent = sup.sector + " • " + sup.zone;

    msgListEl.innerHTML = "";
    list.forEach(m => {
      const wrap = document.createElement("div");
      wrap.className = "messaging-bubble " + (m.direction === "me" ? "me" : "them");
      wrap.innerHTML = `
        <div>${m.content}</div>
        <div class="messaging-bubble-meta">${new Date(m.createdAt).toLocaleString("fr-FR")}</div>
      `;
      msgListEl.appendChild(wrap);
    });

    msgListEl.scrollTop = msgListEl.scrollHeight;
  }

  if (msgForm && msgInput) {
    msgForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const content = msgInput.value.trim();
      if (!content || !activeSupplierId) return;

      const allMessages = sbLoad(SB_KEYS.messages, []);
      const currentUser = sbGetCurrentUser();
      const msg = {
        id: "MSG_" + Date.now(),
        threadSupplierId: activeSupplierId,
        fromUserId: currentUser ? currentUser.id : null,
        direction: "me",
        content,
        createdAt: new Date().toISOString()
      };
      allMessages.push(msg);
      sbSave(SB_KEYS.messages, allMessages);

      if (!threadsBySupplier[activeSupplierId]) {
        threadsBySupplier[activeSupplierId] = [];
      }
      threadsBySupplier[activeSupplierId].push(msg);
      msgInput.value = "";
      openThread(activeSupplierId);
      renderThreads();
    });
  }

  renderThreads();
  const supplierIds = Object.keys(threadsBySupplier);
  if (supplierIds.length) {
    activeSupplierId = supplierIds[0];
    openThread(activeSupplierId);
  }
}

// ==============================
// V6 – Order page
// ==============================
function initOrderPage() {
  const boxEl = document.getElementById("sb-order-box");
  const emptyEl = document.getElementById("sb-order-empty");
  if (!boxEl || !emptyEl) return;

  const cart = sbLoad(SB_KEYS.cart, []);
  const currentUser = sbGetCurrentUser();
  if (!cart.length || !currentUser) {
    boxEl.style.display = "none";
    emptyEl.style.display = "block";
    return;
  }

  const suppliers = (window.SB_DATA && window.SB_DATA.suppliers) || [];
  const supplierId = cart[0].supplierId;
  const supplier = suppliers.find(s => s.id === supplierId);

  const companyEl = document.getElementById("sb-order-company");
  const numberEl = document.getElementById("sb-order-number");
  const statusEl = document.getElementById("sb-order-status");
  const supNameEl = document.getElementById("sb-order-supplier-name");
  const supSectorEl = document.getElementById("sb-order-supplier-sector");
  const supZoneEl = document.getElementById("sb-order-supplier-zone");
  const linesTbody = document.getElementById("sb-order-lines");
  const totalHtEl = document.getElementById("sb-order-total-ht");
  const totalVatEl = document.getElementById("sb-order-total-vat");
  const totalTtcEl = document.getElementById("sb-order-total-ttc");
  const printBtn = document.getElementById("sb-order-print");
  const advanceBtn = document.getElementById("sb-order-advance");

  emptyEl.style.display = "none";
  boxEl.style.display = "block";

  const orderNumber = "SIMP-" + new Date().getFullYear() + "-" + String(cart[0].id).slice(-4);
  const status = localStorage.getItem(SB_KEYS.orderStatus) || "Reçue";

  if (companyEl) companyEl.textContent = currentUser.company + " • SIREN " + currentUser.siren;
  if (numberEl) numberEl.textContent = "N° " + orderNumber;
  if (statusEl) statusEl.textContent = "Statut : " + status;
  if (supNameEl) supNameEl.textContent = supplier ? supplier.name : "Fournisseur " + supplierId;
  if (supSectorEl && supplier) supSectorEl.textContent = supplier.sector;
  if (supZoneEl && supplier) supZoneEl.textContent = supplier.zone;

  let totalHt = 0;
  linesTbody.innerHTML = "";
  cart.forEach(line => {
    const tr = document.createElement("tr");
    const unitPrice = line.unitPrice || 0;
    const qty = line.quantity || 1;
    const lineTotal = unitPrice * qty;
    totalHt += lineTotal;
    tr.innerHTML = `
      <td>${line.description}</td>
      <td>${qty}</td>
      <td>${unitPrice.toFixed(2)} €</td>
      <td>${lineTotal.toFixed(2)} €</td>
    `;
    linesTbody.appendChild(tr);
  });

  const vat = totalHt * 0.20;
  const ttc = totalHt + vat;
  if (totalHtEl) totalHtEl.textContent = totalHt.toFixed(2) + " €";
  if (totalVatEl) totalVatEl.textContent = vat.toFixed(2) + " €";
  if (totalTtcEl) totalTtcEl.textContent = ttc.toFixed(2) + " €";

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  if (advanceBtn) {
    advanceBtn.addEventListener("click", () => {
      const sequence = ["Reçue", "En traitement", "Expédiée", "Livrée"];
      let idx = sequence.indexOf(localStorage.getItem(SB_KEYS.orderStatus) || "Reçue");
      idx = (idx + 1) % sequence.length;
      const newStatus = sequence[idx];
      localStorage.setItem(SB_KEYS.orderStatus, newStatus);
      if (statusEl) statusEl.textContent = "Statut : " + newStatus;
    });
  }
}
