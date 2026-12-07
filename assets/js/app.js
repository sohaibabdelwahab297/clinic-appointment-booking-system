

// =========================================================
// 1. INITIAL DATA STORE (LocalStorage-backed simple arrays)
// =========================================================
const defaultData = {
  specialties: [
    "Cardiology",
    "Dermatology",
    "Pediatrics",
    "Orthopedics",
    "Dentistry",
    "Neurology",
    "Ophthalmology",
    "ENT (Ear, Nose & Throat)",
    "Internal Medicine",
    "Gynecology & Obstetrics"
  ],
  doctors: [
    {
      id: 1,
      name: "Dr. Tarek Mansour",
      specialty: "Cardiology",
      experience: 14,
      workingDays: "Sun, Tue, Thu",
      slots: ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM"],
      email: "tarek@clinic.com",
      password: "123"
    },
    {
      id: 2,
      name: "Dr. Nourhan Adel",
      specialty: "Dermatology",
      experience: 9,
      workingDays: "Mon, Wed, Thu",
      slots: ["02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"],
      email: "nourhan@clinic.com",
      password: "123"
    },
    {
      id: 3,
      name: "Dr. Karim Youssef",
      specialty: "Pediatrics",
      experience: 11,
      workingDays: "Sat, Mon, Wed",
      slots: ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"],
      email: "karim@clinic.com",
      password: "123"
    },
    {
      id: 4,
      name: "Dr. Salma Hany",
      specialty: "Dentistry",
      experience: 7,
      workingDays: "Sun, Tue, Wed",
      slots: ["04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"],
      email: "salma@clinic.com",
      password: "123"
    },
    {
      id: 5,
      name: "Dr. Mahmoud El-Sayed",
      specialty: "Orthopedics",
      experience: 16,
      workingDays: "Sat, Tue, Thu",
      slots: ["01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"],
      email: "mahmoud@clinic.com",
      password: "123"
    },
    {
      id: 6,
      name: "Dr. Hoda Abdelrahman",
      specialty: "Neurology",
      experience: 13,
      workingDays: "Sun, Mon, Wed",
      slots: ["11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM"],
      email: "hoda@clinic.com",
      password: "123"
    },
    {
      id: 7,
      name: "Dr. Yasser Ibrahim",
      specialty: "Ophthalmology",
      experience: 10,
      workingDays: "Sat, Mon, Thu",
      slots: ["05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"],
      email: "yasser@clinic.com",
      password: "123"
    },
    {
      id: 8,
      name: "Dr. Mariam Nabil",
      specialty: "ENT (Ear, Nose & Throat)",
      experience: 8,
      workingDays: "Sun, Tue, Thu",
      slots: ["03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"],
      email: "mariam@clinic.com",
      password: "123"
    },
    {
      id: 9,
      name: "Dr. Amr Farouk",
      specialty: "Internal Medicine",
      experience: 15,
      workingDays: "Sat, Sun, Tue, Wed",
      slots: ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM"],
      email: "amr@clinic.com",
      password: "123"
    },
    {
      id: 10,
      name: "Dr. Dina Mostafa",
      specialty: "Gynecology & Obstetrics",
      experience: 12,
      workingDays: "Mon, Wed, Thu",
      slots: ["12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM"],
      email: "dina@clinic.com",
      password: "123"
    },
    {
      id: 11,
      name: "Dr. Mostafa Kamal",
      specialty: "Cardiology",
      experience: 9,
      workingDays: "Sat, Mon, Wed",
      slots: ["05:00 PM", "06:00 PM", "07:00 PM"],
      email: "mostafa@clinic.com",
      password: "123"
    },
    {
      id: 12,
      name: "Dr. Rana Zaki",
      specialty: "Dermatology",
      experience: 6,
      workingDays: "Sun, Tue, Thu",
      slots: ["11:00 AM", "12:00 PM", "01:00 PM"],
      email: "rana@clinic.com",
      password: "123"
    }
  ],
  patients: [
    {
      id: 1,
      name: "Ahmed Ali",
      email: "ahmed@mail.com",
      phone: "01011112222",
      password: "123"
    },
    {
      id: 2,
      name: "Mona Ibrahim",
      email: "mona@mail.com",
      phone: "01122223333",
      password: "123"
    }
  ],
  admins: [
    {
      id: 1,
      name: "System Admin",
      email: "admin@clinic.com",
      phone: "01000000000",
      password: "123"
    }
  ],
  appointments: [
    {
      id: 101,
      patientId: 1,
      doctorId: 1,
      date: "2026-12-10",
      slot: "10:00 AM",
      status: "Confirmed"
    },
    {
      id: 102,
      patientId: 1,
      doctorId: 2,
      date: "2026-11-15",
      slot: "03:00 PM",
      status: "Completed"
    },
    {
      id: 103,
      patientId: 2,
      doctorId: 1,
      date: "2026-12-10",
      slot: "11:00 AM",
      status: "Pending"
    }
  ],
  notifications: [
    {
      id: 1,
      patientId: 1,
      message: "Your appointment with Dr. Tarek Mansour on 2026-12-10 at 10:00 AM is Confirmed."
    }
  ]
};

let db = JSON.parse(localStorage.getItem("clinic_db_v3")) || defaultData;
let currentUser = JSON.parse(localStorage.getItem("clinic_user_v3")) || null;

function saveDB() {
  localStorage.setItem("clinic_db_v3", JSON.stringify(db));
}

// Messages raised just before a page change are shown on the next page.
function flash(msg) {
  try { sessionStorage.setItem("clinic_flash", msg); } catch (e) {}
}

function consumeFlash() {
  let msg = null;
  try {
    msg = sessionStorage.getItem("clinic_flash");
    sessionStorage.removeItem("clinic_flash");
  } catch (e) {}
  if (msg) showToast(msg);
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 3500);
}

// =========================================================
// 2. NAVIGATION & PAGE ROUTING
// =========================================================
// ---------------------------------------------------------
// 2b. SHARED HELPERS (working days, ids, styled confirmation)
// ---------------------------------------------------------
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function toISODate(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day;
}

function weekdayName(dateStr) {
  if (!dateStr) return "";
  const p = dateStr.split("-").map(Number);
  return WEEKDAYS[new Date(p[0], p[1] - 1, p[2]).getDay()];
}

// A doctor is only bookable on the days listed in workingDays.
function doctorWorksOn(doc, dateStr) {
  if (!doc || !dateStr) return false;
  return (doc.workingDays || "").split(",").map(s => s.trim()).indexOf(weekdayName(dateStr)) !== -1;
}

function weekdayLongName(dateStr) {
  if (!dateStr) return "";
  const p = dateStr.split("-").map(Number);
  return WEEKDAY_LONG[new Date(p[0], p[1] - 1, p[2]).getDay()];
}

function nextWorkingDate(doc, fromDate) {
  for (let i = 0; i < 14; i++) {
    const d = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate() + i);
    const iso = toISODate(d);
    if (doctorWorksOn(doc, iso)) return iso;
  }
  return toISODate(fromDate);
}

function nextAppointmentId() {
  let max = 100;
  db.appointments.forEach(a => { const n = Number(a.id); if (n > max) max = n; });
  return max + 1;
}

// Older builds stamped appointments with Date.now(); renumber those once so
// every reference is part of the same 101, 102, 103... sequence.
function normaliseAppointmentIds() {
  if (!db.appointments.some(a => Number(a.id) > 9999)) return;
  db.appointments.forEach((a, i) => { a.id = 101 + i; });
  localStorage.setItem("clinic_db_v3", JSON.stringify(db));
}

let confirmHandler = null;

// In-page replacement for window.confirm().
function askConfirm(message, onConfirm, opts) {
  opts = opts || {};
  const modal = document.getElementById("confirmModal");
  if (!modal) {
    if (typeof onConfirm === "function") onConfirm();
    return;
  }
  document.getElementById("confirmTitle").textContent = opts.title || "Please confirm";
  document.getElementById("confirmMessage").textContent = message;
  document.getElementById("confirmOkBtn").textContent = opts.okLabel || "Confirm";
  confirmHandler = onConfirm;
  modal.classList.add("open");
}

function runConfirm() {
  const fn = confirmHandler;
  confirmHandler = null;
  closeModal("confirmModal");
  if (typeof fn === "function") fn();
}

function renderNavbar() {
  const nav = document.getElementById("navLinks");
  if (!nav) return;
  let html = `
    <a class="nav-btn" href="doctors.html">Find a Doctor</a>
  `;

  if (!currentUser) {
    html += `
      <a class="nav-btn" href="index.html">Sign In</a>
      <a class="btn btn-primary btn-sm" href="register.html">Register</a>
    `;
  } else {
    if (currentUser.role === "patient") {
      html += `<a class="nav-btn" href="patient-dashboard.html">Patient</a>`;
    } else if (currentUser.role === "doctor") {
      html += `<a class="nav-btn" href="doctor-dashboard.html">Doctor</a>`;
    } else if (currentUser.role === "admin") {
      html += `<a class="nav-btn" href="admin-dashboard.html">Administrator</a>`;
    }
    html += `<button class="btn btn-outline btn-sm" onclick="logout()">Logout (${currentUser.name})</button>`;
  }

  nav.innerHTML = html;
}

// One HTML file per screen; showPage() navigates to it.
const PAGES = {
  login: "index.html",
  register: "register.html",
  doctors: "doctors.html",
  "patient-dashboard": "patient-dashboard.html",
  "doctor-dashboard": "doctor-dashboard.html",
  "admin-dashboard": "admin-dashboard.html"
};

function showPage(pageId) {
  const file = PAGES[pageId];
  if (!file) return;
  window.location.href = file;
}

// Dashboard pages are private: bounce signed-out visitors to the login page.
function requireRole(role) {
  if (!currentUser || currentUser.role !== role) {
    flash("Please sign in to continue.");
    window.location.href = PAGES.login;
    return false;
  }
  return true;
}

// Each page runs only the render pass it needs.
function initPage() {
  const page = document.body.dataset.page;
  normaliseAppointmentIds();
  renderNavbar();

  // Private pages hand over to the sign-in page before anything renders.
  if (page === "patient-dashboard" && !requireRole("patient")) return;
  if (page === "doctor-dashboard" && !requireRole("doctor")) return;
  if (page === "admin-dashboard" && !requireRole("admin")) return;

  if (page === "doctors") {
    populateSpecialtyDropdowns();
    renderDoctorsList();
  }
  if (page === "patient-dashboard") renderPatientDashboard();
  if (page === "doctor-dashboard") renderDoctorDashboard();
  if (page === "admin-dashboard") renderAdminDashboard();

  consumeFlash();
}

function switchSubTab(prefix, tabName, btn) {
  const parent = btn.closest(".page");
  parent.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  parent.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.getElementById(prefix + "-" + tabName).classList.add("active");
}

// =========================================================
// 3. AUTHENTICATION (FR 1, 2, 14, 18)
// =========================================================
function quickFill(role) {
  document.getElementById("loginRole").value = role;
  if (role === "patient") {
    document.getElementById("loginIdentifier").value = "ahmed@mail.com";
    document.getElementById("loginPassword").value = "123";
  } else if (role === "doctor") {
    document.getElementById("loginIdentifier").value = "tarek@clinic.com";
    document.getElementById("loginPassword").value = "123";
  } else {
    document.getElementById("loginIdentifier").value = "admin@clinic.com";
    document.getElementById("loginPassword").value = "123";
  }
}

function handleLogin(e) {
  e.preventDefault();
  const role = document.getElementById("loginRole").value;
  const iden = document.getElementById("loginIdentifier").value.trim().toLowerCase();
  const pass = document.getElementById("loginPassword").value;

  let list = role === "patient" ? db.patients : role === "doctor" ? db.doctors : db.admins;
  const found = list.find(u =>
    (u.email.toLowerCase() === iden || (u.phone && u.phone === iden)) && u.password === pass
  );

  if (!found) {
      showToast("Invalid credentials. Please check your email or phone and password.");
    return;
  }

  currentUser = { ...found, role };
  localStorage.setItem("clinic_user_v3", JSON.stringify(currentUser));
  renderNavbar();
  flash("Welcome back, " + found.name + "!");

  if (role === "patient") showPage("patient-dashboard");
  else if (role === "doctor") showPage("doctor-dashboard");
  else showPage("admin-dashboard");
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const password = document.getElementById("regPassword").value;

  if (db.patients.some(p => p.email.toLowerCase() === email.toLowerCase() || p.phone === phone)) {
      showToast("Email or phone number is already registered.");
    return;
  }

  const newPatient = {
    id: Date.now(),
    name,
    email,
    phone,
    password
  };
  db.patients.push(newPatient);
  saveDB();

  currentUser = { ...newPatient, role: "patient" };
  localStorage.setItem("clinic_user_v3", JSON.stringify(currentUser));
  renderNavbar();
  flash("Account created successfully!");
  showPage("patient-dashboard");
}

function logout() {
  currentUser = null;
  localStorage.removeItem("clinic_user_v3");
  renderNavbar();
  flash("Logged out successfully.");
  window.location.href = PAGES.login;
}

// =========================================================
// 4. DOCTORS DIRECTORY & BOOKING (FR 3, 4, 5, 6, 7, 8, 9, 25)
// =========================================================
function populateSpecialtyDropdowns() {
  const filterSel = document.getElementById("filterSpecialtySelect");
  const adminSel = document.getElementById("admDocSpec");

  if (filterSel) {
    const currentVal = filterSel.value;
    filterSel.innerHTML = `<option value="">All Specialties</option>` +
      db.specialties.map(s => `<option value="${s}">${s}</option>`).join("");
    filterSel.value = currentVal;
  }
  if (adminSel) {
    adminSel.innerHTML = db.specialties.map(s => `<option value="${s}">${s}</option>`).join("");
  }
}

function renderDoctorsList() {
  const searchInput = document.getElementById("searchDoctorInput");
  const specSelect = document.getElementById("filterSpecialtySelect");
  const grid = document.getElementById("doctorsGrid");
  if (!searchInput || !specSelect || !grid) return;

  const query = searchInput.value.toLowerCase();
  const spec = specSelect.value;

  const filtered = db.doctors.filter(d => {
    const matchQuery = d.name.toLowerCase().includes(query) || d.specialty.toLowerCase().includes(query);
    const matchSpec = !spec || d.specialty === spec;
    return matchQuery && matchSpec;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted);">No doctors match your search criteria.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(doc => `
    <div class="card">
      <span class="badge badge-Spec">${doc.specialty}</span>
      <h3 style="margin-top:0.5rem;">${doc.name}</h3>
      <p style="font-size:0.88rem; color:var(--muted);">Experience: <strong>${doc.experience} Years</strong></p>
      <p style="font-size:0.88rem; color:var(--muted); margin-bottom:0.75rem;">Days: ${doc.workingDays}</p>
      <div style="margin-bottom:1rem;">
        ${doc.slots.map(s => `<span class="slot-chip">${s}</span>`).join("")}
      </div>
      <button class="btn btn-primary" style="width:100%;" onclick="openBookingModal(${doc.id})">View Profile & Book</button>
    </div>
  `).join("");
}

function openBookingModal(docId) {
  const doc = db.doctors.find(d => d.id === docId);
  if (!doc) return;

  document.getElementById("bookDocId").value = doc.id;
  document.getElementById("modalDocName").textContent = doc.name;
  document.getElementById("modalDocDetails").innerHTML = `
    <p><strong>Specialty:</strong> ${doc.specialty}</p>
    <p><strong>Experience:</strong> ${doc.experience} Years</p>
    <p><strong>Working Days:</strong> ${doc.workingDays}</p>
  `;

  const today = toISODate(new Date());
  const dateInput = document.getElementById("bookDate");
  dateInput.min = today;
  dateInput.value = nextWorkingDate(doc, new Date());

  updateAvailableSlotsUI();
  document.getElementById("bookingModal").classList.add("open");
}

function updateAvailableSlotsUI() {
  const docId = Number(document.getElementById("bookDocId").value);
  const date = document.getElementById("bookDate").value;
  const doc = db.doctors.find(d => d.id === docId);
  const slotSelect = document.getElementById("bookSlot");
  const notice = document.getElementById("bookingNotice");
  const submitBtn = document.getElementById("bookingSubmit");
  if (!doc || !slotSelect) return;

  // Working days: a doctor is not bookable outside their clinic days
  if (!doctorWorksOn(doc, date)) {
    slotSelect.innerHTML = `<option value="">No clinic on ${weekdayName(date)}</option>`;
    slotSelect.disabled = true;
    if (submitBtn) submitBtn.disabled = true;
    if (notice) {
      notice.textContent = `${doc.name} does not hold a clinic on ${weekdayLongName(date)}. Working days: ${doc.workingDays}.`;
      notice.style.display = "block";
    }
    return;
  }

  slotSelect.disabled = false;
  if (submitBtn) submitBtn.disabled = false;
  if (notice) {
    notice.textContent = "";
    notice.style.display = "none";
  }

  // Check already booked slots for this doctor on this date (FR 6 & 8)
  const bookedSlots = db.appointments
    .filter(a => a.doctorId === docId && a.date === date && a.status !== "Cancelled")
    .map(a => a.slot);

  slotSelect.innerHTML = doc.slots.map(s => {
    const isTaken = bookedSlots.includes(s);
    return `<option value="${s}" ${isTaken ? "disabled" : ""}>${s} ${isTaken ? "(Booked)" : "(Available)"}</option>`;
  }).join("");
}

function handleBookAppointment(e) {
  e.preventDefault();
  if (!currentUser || currentUser.role !== "patient") {
    closeModal("bookingModal");
    flash("Please sign in as a Patient first to book an appointment.");
    showPage("login");
    return;
  }

  const doctorId = Number(document.getElementById("bookDocId").value);
  const date = document.getElementById("bookDate").value;
  const slot = document.getElementById("bookSlot").value;
  const doc = db.doctors.find(d => d.id === doctorId);
  if (!doc) return;

  // Working-day validation (the doctor must hold a clinic that day)
  if (!doctorWorksOn(doc, date)) {
    updateAvailableSlotsUI();
    showToast(`${doc.name} does not hold a clinic on ${weekdayLongName(date)}. Working days: ${doc.workingDays}.`);
    return;
  }

  // Double-booking validation check (FR 8)
  const conflict = db.appointments.some(a =>
    a.doctorId === doctorId && a.date === date && a.slot === slot && a.status !== "Cancelled"
  );
  if (conflict || !slot) {
    showToast("That time slot is already booked. Please choose another available slot.");
    return;
  }

  const newAppt = {
    id: nextAppointmentId(),
    patientId: currentUser.id,
    doctorId,
    date,
    slot,
    status: "Confirmed"
  };
  db.appointments.push(newAppt);

  // Add system notification (FR 25)
  db.notifications.unshift({
    id: Date.now() + 1,
    patientId: currentUser.id,
    message: `Booking Confirmed: ${doc.name} (${doc.specialty}) on ${date} at ${slot}.`
  });

  saveDB();
  closeModal("bookingModal");
  flash(`Appointment confirmed: ${doc.name} on ${date} at ${slot}.`);
  showPage("patient-dashboard");
}

// =========================================================
// 5. PATIENT DASHBOARD (FR 10, 11, 12, 13, 25)
// =========================================================
function renderPatientDashboard() {
  if (!currentUser || currentUser.role !== "patient") return;
  document.getElementById("patientWelcomeTitle").textContent = "Welcome, " + currentUser.name;

  // Fill profile form
  document.getElementById("editPatName").value = currentUser.name;
  document.getElementById("editPatEmail").value = currentUser.email;
  document.getElementById("editPatPhone").value = currentUser.phone;
  document.getElementById("editPatPassword").value = "";

  const myAppts = db.appointments.filter(a => a.patientId === currentUser.id);
  const upcoming = myAppts.filter(a => a.status === "Confirmed" || a.status === "Pending");
  const history = myAppts.filter(a => a.status === "Completed" || a.status === "Cancelled");

  const upBody = document.getElementById("patientUpcomingTable");
  upBody.innerHTML = upcoming.length ? upcoming.map(a => {
    const doc = db.doctors.find(d => d.id === a.doctorId) || { name: "Unknown", specialty: "-" };
    return `
      <tr>
        <td><strong>${doc.name}</strong></td>
        <td>${doc.specialty}</td>
        <td>${a.date}</td>
        <td>${a.slot}</td>
        <td><span class="badge badge-${a.status}">${a.status}</span></td>
        <td>
          <button class="btn btn-outline btn-sm" onclick="openRescheduleModal(${a.id})">Reschedule</button>
          <button class="btn btn-danger btn-sm" onclick="cancelAppointment(${a.id})">Cancel</button>
        </td>
      </tr>
    `;
  }).join("") : `<tr><td colspan="6" style="text-align:center; color:var(--muted);">No upcoming appointments.</td></tr>`;

  const histBody = document.getElementById("patientHistoryTable");
  histBody.innerHTML = history.length ? history.map(a => {
    const doc = db.doctors.find(d => d.id === a.doctorId) || { name: "Unknown", specialty: "-" };
    return `
      <tr>
        <td>${doc.name}</td>
        <td>${doc.specialty}</td>
        <td>${a.date}</td>
        <td>${a.slot}</td>
        <td><span class="badge badge-${a.status}">${a.status}</span></td>
      </tr>
    `;
  }).join("") : `<tr><td colspan="5" style="text-align:center; color:var(--muted);">No past appointments found.</td></tr>`;

  // Notifications
  const myNotifs = db.notifications.filter(n => n.patientId === currentUser.id);
  document.getElementById("notifCount").textContent = myNotifs.length;
  document.getElementById("patientNotifList").innerHTML = myNotifs.length
    ? myNotifs.map(n => `<div class="notif-item">${n.message}</div>`).join("")
    : `<p style="color:var(--muted);">No notifications yet.</p>`;
}

function cancelAppointment(apptId) {
  const appt = db.appointments.find(a => a.id === apptId);
  if (!appt) return;
  const doc = db.doctors.find(d => d.id === appt.doctorId);
  askConfirm(
    `Cancel your appointment with ${doc ? doc.name : "the doctor"} on ${appt.date} at ${appt.slot}?`,
    function () { doCancelAppointment(apptId); },
    { title: "Cancel appointment", okLabel: "Cancel appointment" }
  );
}

function doCancelAppointment(apptId) {
  const appt = db.appointments.find(a => a.id === apptId);
  if (!appt) return;
  appt.status = "Cancelled";

  const doc = db.doctors.find(d => d.id === appt.doctorId);
  db.notifications.unshift({
    id: Date.now(),
    patientId: currentUser.id,
    message: `Appointment Cancelled: Your visit with ${doc ? doc.name : "Doctor"} on ${appt.date} (${appt.slot}) was cancelled.`
  });

  saveDB();
  renderPatientDashboard();
  showToast("Appointment cancelled.");
}

function openRescheduleModal(apptId) {
  const appt = db.appointments.find(a => a.id === apptId);
  if (!appt) return;
  document.getElementById("reschedApptId").value = appt.id;
  document.getElementById("reschedDate").value = appt.date;
  updateRescheduleSlots();
  document.getElementById("rescheduleModal").classList.add("open");
}

function updateRescheduleSlots() {
  const apptId = Number(document.getElementById("reschedApptId").value);
  const appt = db.appointments.find(a => a.id === apptId);
  const doc = db.doctors.find(d => d.id === appt.doctorId);
  const date = document.getElementById("reschedDate").value;
  const slotSelect = document.getElementById("reschedSlot");
  const notice = document.getElementById("rescheduleNotice");
  const submitBtn = document.getElementById("rescheduleSubmit");
  if (!appt || !doc || !slotSelect) return;

  if (!doctorWorksOn(doc, date)) {
    slotSelect.innerHTML = `<option value="">No clinic on ${weekdayName(date)}</option>`;
    slotSelect.disabled = true;
    if (submitBtn) submitBtn.disabled = true;
    if (notice) {
      notice.textContent = `${doc.name} does not hold a clinic on ${weekdayLongName(date)}. Working days: ${doc.workingDays}.`;
      notice.style.display = "block";
    }
    return;
  }

  slotSelect.disabled = false;
  if (submitBtn) submitBtn.disabled = false;
  if (notice) {
    notice.textContent = "";
    notice.style.display = "none";
  }

  const booked = db.appointments
    .filter(a => a.doctorId === doc.id && a.date === date && a.id !== appt.id && a.status !== "Cancelled")
    .map(a => a.slot);

  slotSelect.innerHTML = doc.slots.map(s => {
    const taken = booked.includes(s);
    return `<option value="${s}" ${taken ? "disabled" : ""}>${s} ${taken ? "(Booked)" : ""}</option>`;
  }).join("");
}

function handleConfirmReschedule(e) {
  e.preventDefault();
  const apptId = Number(document.getElementById("reschedApptId").value);
  const newDate = document.getElementById("reschedDate").value;
  const newSlot = document.getElementById("reschedSlot").value;

  const appt = db.appointments.find(a => a.id === apptId);
  if (!appt) return;
  const doc = db.doctors.find(d => d.id === appt.doctorId);

  if (!doctorWorksOn(doc, newDate)) {
    updateRescheduleSlots();
    showToast(`${doc.name} does not hold a clinic on ${weekdayLongName(newDate)}. Working days: ${doc.workingDays}.`);
    return;
  }

  const clash = db.appointments.some(a =>
    a.id !== appt.id && a.doctorId === appt.doctorId &&
    a.date === newDate && a.slot === newSlot && a.status !== "Cancelled"
  );
  if (clash) {
    showToast("That time slot is already booked. Please choose another slot.");
    return;
  }

  appt.date = newDate;
  appt.slot = newSlot;
  appt.status = "Confirmed";

  db.notifications.unshift({
    id: Date.now(),
    patientId: currentUser.id,
    message: `Appointment Rescheduled: New time with ${doc.name} is ${newDate} at ${newSlot}.`
  });

  saveDB();
  closeModal("rescheduleModal");
  renderPatientDashboard();
  showToast("Appointment rescheduled successfully!");
}

function handleUpdatePatientProfile(e) {
  e.preventDefault();
  const pat = db.patients.find(p => p.id === currentUser.id);
  pat.name = document.getElementById("editPatName").value.trim();
  pat.email = document.getElementById("editPatEmail").value.trim();
  pat.phone = document.getElementById("editPatPhone").value.trim();

  // Password is optional: leaving the field blank keeps the current password.
  const newPassword = document.getElementById("editPatPassword").value;
  if (newPassword) pat.password = newPassword;

  currentUser = { ...pat, role: "patient" };
  localStorage.setItem("clinic_user_v3", JSON.stringify(currentUser));
  saveDB();
  renderNavbar();
  renderPatientDashboard();
  showToast("Profile updated successfully!");
}

// =========================================================
// 6. DOCTOR DASHBOARD (FR 15, 16, 17, 24)
// =========================================================
function renderDoctorDashboard() {
  if (!currentUser || currentUser.role !== "doctor") return;
  document.getElementById("doctorWelcomeTitle").textContent = currentUser.name + " - Daily Schedule";

  const filterDate = document.getElementById("doctorDateFilter").value;
  const myAppts = db.appointments.filter(a =>
    a.doctorId === currentUser.id && (!filterDate || a.date === filterDate)
  );

  const tbody = document.getElementById("doctorScheduleTable");
  tbody.innerHTML = myAppts.length ? myAppts.map(a => {
    const pat = db.patients.find(p => p.id === a.patientId) || { name: "Unknown", phone: "-", email: "-" };
    return `
      <tr>
        <td><strong>${a.date}</strong><br><span style="color:var(--muted);">${a.slot}</span></td>
        <td>${pat.name}</td>
        <td>${pat.phone}<br><span style="font-size:0.8rem; color:var(--muted);">${pat.email}</span></td>
        <td><span class="badge badge-${a.status}">${a.status}</span></td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="doctorUpdateStatus(${a.id}, 'Completed')">Completed</button>
          <button class="btn btn-danger btn-sm" onclick="doctorUpdateStatus(${a.id}, 'Cancelled')">Cancel</button>
        </td>
      </tr>
    `;
  }).join("") : `<tr><td colspan="5" style="text-align:center; color:var(--muted);">No appointments scheduled for this view.</td></tr>`;
}

function doctorUpdateStatus(apptId, status) {
  const appt = db.appointments.find(a => a.id === apptId);
  if (!appt) return;
  appt.status = status;
  saveDB();
  renderDoctorDashboard();
  showToast("Appointment marked as " + status);
}

// =========================================================
// 7. ADMIN DASHBOARD (FR 19, 20, 21, 22, 23, 24)
// =========================================================
function renderAdminDashboard() {
  if (!currentUser || currentUser.role !== "admin") return;
  populateSpecialtyDropdowns();

  // Doctors Table
  document.getElementById("adminDoctorsTable").innerHTML = db.doctors.map(d => `
    <tr>
      <td><strong>${d.name}</strong><br><span style="font-size:0.8rem; color:var(--muted);">${d.workingDays}</span></td>
      <td>${d.specialty}</td>
      <td style="font-size:0.8rem;">${d.slots.join(", ")}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="editAdminDoctor(${d.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteAdminDoctor(${d.id})">Delete</button>
      </td>
    </tr>
  `).join("");

  // Specialties Table
  document.getElementById("adminSpecsTable").innerHTML = db.specialties.map(s => `
    <tr>
      <td><strong>${s}</strong></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="editAdminSpecialty('${s}')">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteAdminSpecialty('${s}')">Delete</button>
      </td>
    </tr>
  `).join("");

  // Patients Table
  document.getElementById("adminPatientsTable").innerHTML = db.patients.map(p => `
    <tr>
      <td>#${p.id}</td>
      <td><strong>${p.name}</strong></td>
      <td>${p.email}</td>
      <td>${p.phone}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openAdminEditPatient(${p.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteAdminPatient(${p.id})">Delete</button>
      </td>
    </tr>
  `).join("");

  // All Appointments Table
  document.getElementById("adminAppointmentsTable").innerHTML = db.appointments.map(a => {
    const pat = db.patients.find(p => p.id === a.patientId) || { name: "Unknown" };
    const doc = db.doctors.find(d => d.id === a.doctorId) || { name: "Unknown" };
    return `
      <tr>
        <td>#${a.id}</td>
        <td>${pat.name}</td>
        <td>${doc.name}</td>
        <td>${a.date} (${a.slot})</td>
        <td><span class="badge badge-${a.status}">${a.status}</span></td>
        <td>
          <select style="width:auto; padding:0.25rem;" onchange="adminChangeApptStatus(${a.id}, this.value)">
            <option value="Pending" ${a.status==="Pending"?"selected":""}>Pending</option>
            <option value="Confirmed" ${a.status==="Confirmed"?"selected":""}>Confirmed</option>
            <option value="Completed" ${a.status==="Completed"?"selected":""}>Completed</option>
            <option value="Cancelled" ${a.status==="Cancelled"?"selected":""}>Cancelled</option>
          </select>
          <button class="btn btn-danger btn-sm" onclick="adminDeleteAppt(${a.id})">Delete</button>
        </td>
      </tr>
    `;
  }).join("");
}

// Admin Doctors CRUD (FR 19 & 23)
function handleAdminSaveDoctor(e) {
  e.preventDefault();
  const id = document.getElementById("admDocId").value;
  const name = document.getElementById("admDocName").value.trim();
  const specialty = document.getElementById("admDocSpec").value;
  const experience = Number(document.getElementById("admDocExp").value);
  const workingDays = document.getElementById("admDocDays").value.trim();
  const slots = document.getElementById("admDocSlots").value.split(",").map(s => s.trim()).filter(Boolean);
  const email = document.getElementById("admDocEmail").value.trim();
  const password = document.getElementById("admDocPass").value;

  if (id) {
    const doc = db.doctors.find(d => d.id === Number(id));
    Object.assign(doc, { name, specialty, experience, workingDays, slots, email, password });
    showToast("Doctor updated!");
  } else {
    db.doctors.push({ id: Date.now(), name, specialty, experience, workingDays, slots, email, password });
    showToast("New doctor added!");
  }

  saveDB();
  resetAdminDocForm();
  renderAdminDashboard();
}

function editAdminDoctor(id) {
  const doc = db.doctors.find(d => d.id === id);
  document.getElementById("docFormTitle").textContent = "Edit Doctor";
  document.getElementById("admDocId").value = doc.id;
  document.getElementById("admDocName").value = doc.name;
  document.getElementById("admDocSpec").value = doc.specialty;
  document.getElementById("admDocExp").value = doc.experience;
  document.getElementById("admDocDays").value = doc.workingDays;
  document.getElementById("admDocSlots").value = doc.slots.join(", ");
  document.getElementById("admDocEmail").value = doc.email;
  document.getElementById("admDocPass").value = doc.password;
}

function resetAdminDocForm() {
  document.getElementById("docFormTitle").textContent = "Add New Doctor";
  document.getElementById("admDocId").value = "";
  document.getElementById("admDocName").value = "";
  document.getElementById("admDocExp").value = "";
  document.getElementById("admDocDays").value = "";
  document.getElementById("admDocSlots").value = "";
  document.getElementById("admDocEmail").value = "";
  document.getElementById("admDocPass").value = "123";
}

function deleteAdminDoctor(id) {
  const doc = db.doctors.find(d => d.id === id);
  if (!doc) return;
  askConfirm(`Delete ${doc.name} from the clinic?`, function () {
    db.doctors = db.doctors.filter(d => d.id !== id);
    saveDB();
    renderAdminDashboard();
    showToast("Doctor deleted.");
  }, { title: "Delete doctor", okLabel: "Delete doctor" });
}

// Admin Specialties CRUD (FR 20)
function handleAdminSaveSpecialty(e) {
  e.preventDefault();
  const oldName = document.getElementById("admSpecOldName").value;
  const newName = document.getElementById("admSpecName").value.trim();

  if (oldName) {
    const idx = db.specialties.indexOf(oldName);
    if (idx !== -1) db.specialties[idx] = newName;
    db.doctors.forEach(d => { if (d.specialty === oldName) d.specialty = newName; });
    showToast("Specialty updated!");
  } else {
    if (!db.specialties.includes(newName)) db.specialties.push(newName);
    showToast("Specialty added!");
  }

  document.getElementById("admSpecOldName").value = "";
  document.getElementById("admSpecName").value = "";
  saveDB();
  renderAdminDashboard();
}

function editAdminSpecialty(name) {
  document.getElementById("admSpecOldName").value = name;
  document.getElementById("admSpecName").value = name;
}

function deleteAdminSpecialty(name) {
  askConfirm(`Delete the specialty "${name}"?`, function () {
    db.specialties = db.specialties.filter(s => s !== name);
    saveDB();
    renderAdminDashboard();
    showToast("Specialty deleted.");
  }, { title: "Delete specialty", okLabel: "Delete specialty" });
}

// Admin Patients CRUD (FR 21)
function openAdminEditPatient(id) {
  const p = db.patients.find(x => x.id === id);
  document.getElementById("admEditPatId").value = p.id;
  document.getElementById("admEditPatName").value = p.name;
  document.getElementById("admEditPatEmail").value = p.email;
  document.getElementById("admEditPatPhone").value = p.phone;
  document.getElementById("editPatientModal").classList.add("open");
}

function handleAdminUpdatePatient(e) {
  e.preventDefault();
  const id = Number(document.getElementById("admEditPatId").value);
  const p = db.patients.find(x => x.id === id);
  p.name = document.getElementById("admEditPatName").value.trim();
  p.email = document.getElementById("admEditPatEmail").value.trim();
  p.phone = document.getElementById("admEditPatPhone").value.trim();
  saveDB();
  closeModal("editPatientModal");
  renderAdminDashboard();
  showToast("Patient record updated.");
}

function deleteAdminPatient(id) {
  const p = db.patients.find(x => x.id === id);
  if (!p) return;
  askConfirm(`Delete the record for ${p.name}?`, function () {
    db.patients = db.patients.filter(x => x.id !== id);
    saveDB();
    renderAdminDashboard();
    showToast("Patient deleted.");
  }, { title: "Delete patient", okLabel: "Delete record" });
}

// Admin Appointments (FR 22 & 24)
function adminChangeApptStatus(id, status) {
  const appt = db.appointments.find(a => a.id === id);
  if (appt) appt.status = status;
  saveDB();
  renderAdminDashboard();
  showToast("Status updated to " + status);
}

function adminDeleteAppt(id) {
  askConfirm(`Delete appointment #${id}?`, function () {
    db.appointments = db.appointments.filter(a => a.id !== id);
    saveDB();
    renderAdminDashboard();
    showToast("Appointment deleted.");
  }, { title: "Delete appointment", okLabel: "Delete appointment" });
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

// Initialize App
document.addEventListener("DOMContentLoaded", initPage);
