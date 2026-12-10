/* ==========================================================
   LAW OFFICE SYSTEM - script.js
   1. Data (saved in the browser with localStorage)
   2. Helpers  3. Layout + themes  4. Dashboard
   5. Clients  6. Cases
   ========================================================== */

/* ---------- 0. STORAGE ---------- */
const memory = {};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return memory[k] || null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { memory[k] = v; } }
};

/* ---------- 1. DATA ---------- */
// Same fields as the database tables (Clients, Cases).
function loadData() {
  const saved = store.get("lawOfficeData");
  if (saved) return { lawyers: [], appointments: [], nextLawyerId: 1, nextApptId: 1, ...JSON.parse(saved) };  // old saved data gets the new lists
  const now = new Date().toISOString();
  return {
    nextClientId: 4, nextCaseId: 5, nextLawyerId: 4, nextApptId: 4,
    clients: [
      { id: 1, name: "Ahmed Hassan", phone: "01012345678", email: "ahmed@example.com", address: "Mansoura, Dakahlia", created_at: now },
      { id: 2, name: "Mona Ibrahim", phone: "01198765432", email: "", address: "Cairo", created_at: now },
      { id: 3, name: "Khaled Mostafa", phone: "01255501234", email: "khaled@example.com", address: "", created_at: now }
    ],
    cases: [
      { id: 1, title: "Property Ownership Dispute", description: "Dispute over a family-owned apartment.", status: "In Progress", case_date: "2026-10-12", client_id: 1, created_at: now },
      { id: 2, title: "Employment Contract Review", description: "", status: "Pending", case_date: "2026-11-02", client_id: 2, created_at: now },
      { id: 3, title: "Commercial Lease Agreement", description: "Renewal terms for a shop lease.", status: "Closed", case_date: "2026-08-20", client_id: 1, created_at: now },
      { id: 4, title: "Inheritance Division", description: "", status: "Pending", case_date: "", client_id: 3, created_at: now }
    ],
    lawyers: [
      { id: 1, name: "Sara Adel", phone: "01001112233", email: "sara@lawoffice.com", specialization: "Family Law", created_at: now },
      { id: 2, name: "Omar Nabil", phone: "01122334455", email: "omar@lawoffice.com", specialization: "Criminal Law", created_at: now },
      { id: 3, name: "Laila Samir", phone: "01233445566", email: "", specialization: "Commercial Law", created_at: now }
    ],
    appointments: [
      { id: 1, client_id: 1, lawyer_id: 1, case_id: 1, appt_date: "2026-12-15", appt_time: "10:00", status: "Scheduled", created_at: now },
      { id: 2, client_id: 2, lawyer_id: 2, case_id: 0, appt_date: "2026-12-18", appt_time: "12:30", status: "Scheduled", created_at: now },
      { id: 3, client_id: 1, lawyer_id: 3, case_id: 3, appt_date: "2026-11-25", appt_time: "09:30", status: "Completed", created_at: now }
    ]
  };
}
let db = loadData();
function saveData() { store.set("lawOfficeData", JSON.stringify(db)); }

/* ---------- 2. HELPERS ---------- */
// Makes text safe before putting it inside HTML
function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function getClient(id) { return db.clients.find(c => c.id === Number(id)); }
function clientName(id) { const c = getClient(id); return c ? c.name : "Unknown"; }

// Colored status badge
function badge(status) {
  const cls = { "Pending": "badge-pending", "In Progress": "badge-progress", "Closed": "badge-closed", "Scheduled": "badge-progress", "Completed": "badge-closed", "Cancelled": "badge-cancelled" }[status];
  return `<span class="badge ${cls}">${esc(status)}</span>`;
}

// Success / error message at the top-right
function showMessage(text, type) {
  const box = document.getElementById("message");
  box.textContent = text;
  box.className = "message " + type;
  box.style.display = "block";
  setTimeout(() => box.style.display = "none", 3000);
}

// Popup window
function openModal(html) { document.getElementById("modalBox").innerHTML = html; document.getElementById("modal").classList.add("open"); }
function closeModal() { document.getElementById("modal").classList.remove("open"); }


// Confirmation popup (used before deleting)
let pendingAction = null;
function askConfirm(text, action) {
  pendingAction = action;
  openModal(`<h3>Please confirm</h3><p>${text}</p>
    <div class="modal-actions">
      <button class="btn btn-light" onclick="closeModal()">Cancel</button>
      <button class="btn btn-danger" onclick="runConfirmed()">Delete</button>
    </div>`);
}
function runConfirmed() { closeModal(); if (pendingAction) pendingAction(); pendingAction = null; }

/* ---------- 3. LAYOUT + THEMES ---------- */
function buildLayout() {
  document.getElementById("sidebar").innerHTML =
    `<h2>Law Office</h2><a href="#dashboard">Dashboard</a><a href="#clients">Clients</a><a href="#cases">Cases</a><a href="#lawyers">Lawyers</a><a href="#appointments">Appointments</a>`;
  const theme = store.get("theme") || "navy";
  document.documentElement.dataset.theme = theme;
  document.getElementById("themeSelect").value = theme;
}
function changeTheme(name) {
  document.documentElement.dataset.theme = name;
  store.set("theme", name);
}

/* ---------- 4. DASHBOARD ---------- */
function renderDashboard() {
  const count = status => db.cases.filter(c => c.status === status).length;
  document.getElementById("totalClients").textContent = db.clients.length;
  document.getElementById("totalCases").textContent = db.cases.length;
  document.getElementById("totalLawyers").textContent = db.lawyers.length;
  document.getElementById("pendingCases").textContent = count("Pending");
  document.getElementById("progressCases").textContent = count("In Progress");
  document.getElementById("closedCases").textContent = count("Closed");

  // newest 5 cases (highest id = newest)
  const recent = [...db.cases].sort((a, b) => b.id - a.id).slice(0, 5);
  document.getElementById("recentBody").innerHTML = recent.length
    ? recent.map(c => `<tr><td>${c.id}</td><td>${esc(c.title)}</td><td>${esc(clientName(c.client_id))}</td><td>${badge(c.status)}</td></tr>`).join("")
    : `<tr><td colspan="4" class="empty">No cases yet.</td></tr>`;

  // newest 5 appointments (highest id = newest)
  const recentAppts = [...db.appointments].sort((a, b) => b.id - a.id).slice(0, 5);
  document.getElementById("recentApptBody").innerHTML = recentAppts.length
    ? recentAppts.map(a => `<tr><td>${a.id}</td><td>${esc(clientName(a.client_id))}</td><td>${esc(lawyerName(a.lawyer_id))}</td><td>${a.appt_date}</td><td>${a.appt_time}</td><td>${badge(a.status)}</td></tr>`).join("")
    : `<tr><td colspan="6" class="empty">No appointments yet.</td></tr>`;
}

/* ---------- 5. CLIENTS ---------- */
function renderClients() {
  const word = document.getElementById("searchClients").value.toLowerCase();
  const list = db.clients.filter(c => c.name.toLowerCase().includes(word));
  document.getElementById("clientsBody").innerHTML = list.length
    ? list.map(c => `<tr>
        <td>${c.id}</td><td>${esc(c.name)}</td><td>${esc(c.phone)}</td><td>${esc(c.email) || "-"}</td><td>${esc(c.address) || "-"}</td>
        <td>
          <button class="btn btn-small btn-light" onclick="viewClient(${c.id})">View</button>
          <button class="btn btn-small" onclick="openClientForm(${c.id})">Edit</button>
          <button class="btn btn-small btn-danger" onclick="deleteClient(${c.id})">Delete</button>
        </td></tr>`).join("")
    : `<tr><td colspan="6" class="empty">No clients found.</td></tr>`;
}

// One form for both Add and Edit (id is empty when adding)
function openClientForm(id) {
  if (id && !getClient(id)) { showMessage("Client not found.", "error"); return; }
  const c = id ? getClient(id) : { name: "", phone: "", email: "", address: "" };
  openModal(`
    <h3>${id ? "Edit Client" : "Add Client"}</h3>
    <div class="form-row"><label for="fName">Name *</label><input id="fName" maxlength="150" value="${esc(c.name)}"><div class="error-text" id="eName"></div></div>
    <div class="form-row"><label for="fPhone">Phone *</label><input id="fPhone" maxlength="30" value="${esc(c.phone)}"><div class="error-text" id="ePhone"></div></div>
    <div class="form-row"><label for="fEmail">Email</label><input id="fEmail" maxlength="150" value="${esc(c.email)}"><div class="error-text" id="eEmail"></div></div>
    <div class="form-row"><label for="fAddress">Address</label><textarea id="fAddress" rows="2">${esc(c.address)}</textarea></div>
    ${id ? "" : `
    <h3 style="margin:20px 0 12px; padding-top:14px; border-top:1px solid var(--border)">Assign a Case to this Client *</h3>
    <div class="form-row"><label for="fCaseTitle">Case Title *</label><input id="fCaseTitle" maxlength="200"><div class="error-text" id="eCaseTitle"></div></div>
    <div class="form-row"><label for="fCaseDesc">Description</label><textarea id="fCaseDesc" rows="2"></textarea></div>
    <div class="form-row"><label for="fCaseStatus">Status</label><select id="fCaseStatus"><option>Pending</option><option>In Progress</option><option>Closed</option></select></div>
    <div class="form-row"><label for="fCaseDate">Case Date</label><input type="date" id="fCaseDate"></div>`}
    <div class="modal-actions">
      <button class="btn btn-light" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="saveClient(${id || 0})">Save Client</button>
    </div>`);
}

function saveClient(id) {
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const email = document.getElementById("fEmail").value.trim();
  const address = document.getElementById("fAddress").value.trim();

  // simple validation
  document.getElementById("eName").textContent = name ? "" : "Name is required.";
  document.getElementById("ePhone").textContent = phone ? "" : "Phone is required.";
  const badEmail = email && !email.includes("@");
  document.getElementById("eEmail").textContent = badEmail ? "Enter a valid email." : "";
  // a new client must come with a case
  let caseTitle = "";
  if (!id) {
    caseTitle = document.getElementById("fCaseTitle").value.trim();
    document.getElementById("eCaseTitle").textContent = caseTitle ? "" : "Case title is required.";
  }
  if (!name || !phone || badEmail || (!id && !caseTitle)) return;

  if (id) {
    Object.assign(getClient(id), { name, phone, email, address });
  } else {
    const newId = db.nextClientId++;
    db.clients.push({ id: newId, name, phone, email, address, created_at: new Date().toISOString() });

    // every new client gets a case (required)
    db.cases.push({
      id: db.nextCaseId++, title: caseTitle,
      description: document.getElementById("fCaseDesc").value.trim(),
      status: document.getElementById("fCaseStatus").value,
      case_date: document.getElementById("fCaseDate").value,
      client_id: newId, created_at: new Date().toISOString()
    });
    saveData(); closeModal(); renderClients();
    showMessage("Client and case added.", "success");
    return;
  }
  saveData(); closeModal(); renderClients();
  showMessage("Client updated.", "success");
}

function viewClient(id) {
  const c = getClient(id);
  if (!c) { showMessage("Client not found.", "error"); return; }
  const cases = db.cases.filter(x => x.client_id === id);
  openModal(`
    <h3>Client Details</h3>
    <div class="info">
      <p><b>Name:</b> ${esc(c.name)}</p><p><b>Phone:</b> ${esc(c.phone)}</p>
      <p><b>Email:</b> ${esc(c.email) || "-"}</p><p><b>Address:</b> ${esc(c.address) || "-"}</p>
    </div>
    <h3 style="margin-top:16px">Cases (${cases.length})</h3>
    <table>${cases.length ? cases.map(x => `<tr><td>${esc(x.title)}</td><td>${badge(x.status)}</td></tr>`).join("") : `<tr><td class="empty">This client has no cases.</td></tr>`}</table>
    <div class="modal-actions"><button class="btn" onclick="closeModal()">Close</button></div>`);
}

function deleteClient(id) {
  // Same rule as ON DELETE RESTRICT in the database
  if (db.cases.some(c => c.client_id === id)) {
    showMessage("Cannot delete: this client has existing cases.", "error");
    return;
  }
  if (db.appointments.some(a => a.client_id === id)) {
    showMessage("Cannot delete: this client has existing appointments.", "error");
    return;
  }
  askConfirm("Are you sure you want to delete this client?", () => {
    db.clients = db.clients.filter(c => c.id !== id);
    saveData(); renderClients();
    showMessage("Client deleted.", "success");
  });
}

/* ---------- 6. CASES ---------- */
function renderCases() {
  const word = document.getElementById("searchCases").value.toLowerCase();
  const status = document.getElementById("statusFilter").value;
  const list = db.cases.filter(c => c.title.toLowerCase().includes(word) && (!status || c.status === status));
  document.getElementById("casesBody").innerHTML = list.length
    ? list.map(c => `<tr>
        <td>${c.id}</td><td><a href="#case-${c.id}">${esc(c.title)}</a></td><td>${esc(clientName(c.client_id))}</td><td>${c.case_date || "-"}</td><td>${badge(c.status)}</td>
        <td>
          <button class="btn btn-small btn-light" onclick="viewCase(${c.id})">View</button>
          <button class="btn btn-small" onclick="openCaseForm(${c.id})">Edit</button>
          <button class="btn btn-small btn-danger" onclick="deleteCase(${c.id})">Delete</button>
        </td></tr>`).join("")
    : `<tr><td colspan="6" class="empty">No cases found.</td></tr>`;
}

function openCaseForm(id) {
  if (id && !db.cases.find(x => x.id === id)) { showMessage("Case not found.", "error"); return; }
  if (db.clients.length === 0) { showMessage("Add a client first, then create a case.", "error"); return; }
  const c = id ? db.cases.find(x => x.id === id) : { title: "", description: "", status: "Pending", case_date: "", client_id: "" };
  const statusOptions = ["Pending", "In Progress", "Closed"].map(s => `<option ${c.status === s ? "selected" : ""}>${s}</option>`).join("");
  const clientOptions = db.clients.map(cl => `<option value="${cl.id}" ${cl.id === c.client_id ? "selected" : ""}>${esc(cl.name)}</option>`).join("");
  openModal(`
    <h3>${id ? "Edit Case" : "Add Case"}</h3>
    <div class="form-row"><label for="fTitle">Case Title *</label><input id="fTitle" maxlength="200" value="${esc(c.title)}"><div class="error-text" id="eTitle"></div></div>
    <div class="form-row"><label for="fDesc">Description</label><textarea id="fDesc" rows="3">${esc(c.description)}</textarea></div>
    <div class="form-row"><label for="fStatus">Status *</label><select id="fStatus">${statusOptions}</select></div>
    <div class="form-row"><label for="fDate">Case Date</label><input type="date" id="fDate" value="${c.case_date}"></div>
    <div class="form-row"><label for="fClient">Client *</label>
      <select id="fClient"><option value="">-- Select a client --</option>${clientOptions}</select>
      <div class="error-text" id="eClient"></div></div>
    <div class="modal-actions">
      <button class="btn btn-light" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="saveCase(${id || 0})">Save Case</button>
    </div>`);
}

function saveCase(id) {
  const title = document.getElementById("fTitle").value.trim();
  const description = document.getElementById("fDesc").value.trim();
  const status = document.getElementById("fStatus").value;
  const case_date = document.getElementById("fDate").value;
  const client_id = Number(document.getElementById("fClient").value);

  document.getElementById("eTitle").textContent = title ? "" : "Case title is required.";
  document.getElementById("eClient").textContent = getClient(client_id) ? "" : "Please select a client.";
  if (!title || !getClient(client_id)) return;

  if (id) {
    Object.assign(db.cases.find(x => x.id === id), { title, description, status, case_date, client_id });
  } else {
    db.cases.push({ id: db.nextCaseId++, title, description, status, case_date, client_id, created_at: new Date().toISOString() });
  }
  saveData(); closeModal(); renderCases();
  showMessage(id ? "Case updated." : "Case added.", "success");
}

function viewCase(id) {
  const c = db.cases.find(x => x.id === id);
  if (!c) { showMessage("Case not found.", "error"); return; }
  const cl = getClient(c.client_id);
  openModal(`
    <h3>Case Details</h3>
    <div class="info">
      <p><b>Title:</b> ${esc(c.title)}</p><p><b>Status:</b> ${badge(c.status)}</p>
      <p><b>Case Date:</b> ${c.case_date || "-"}</p><p><b>Description:</b> ${esc(c.description) || "-"}</p>
      <p><b>Client:</b> ${esc(cl.name)}</p><p><b>Client Phone:</b> ${esc(cl.phone)}</p>
      <p><b>Client Email:</b> ${esc(cl.email) || "-"}</p>
    </div>
    <div class="modal-actions"><button class="btn" onclick="closeModal()">Close</button></div>`);
}

function deleteCase(id) {
  askConfirm("Are you sure you want to delete this case?", () => {
    db.cases = db.cases.filter(c => c.id !== id);
    saveData(); renderCases();
    showMessage("Case deleted.", "success");
  });
}

/* ---------- 7. CASE DETAILS PAGE (#case-ID) ---------- */
function renderCaseDetails(id) {
  const c = db.cases.find(x => x.id === id);
  const box = document.getElementById("caseDetails");
  if (!c) { box.innerHTML = `<p class="empty">Case not found.</p>`; return; }
  box.innerHTML = `<p><b>Title:</b> ${esc(c.title)}</p><p><b>Status:</b> ${badge(c.status)}</p>
    <p><b>Case Date:</b> ${c.case_date || "-"}</p><p><b>Description:</b> ${esc(c.description) || "-"}</p>
    <p><b>Client:</b> ${esc(clientName(c.client_id))}</p>`;
}

/* ---------- 8. LAWYERS ---------- */
function getLawyer(id) { return db.lawyers.find(l => l.id === Number(id)); }
function lawyerName(id) { const l = getLawyer(id); return l ? l.name : "Unknown"; }
function setError(id, text) { document.getElementById(id).textContent = text; }

function renderLawyers() {
  const word = document.getElementById("searchLawyers").value.trim().toLowerCase();
  const list = db.lawyers.filter(l => l.name.toLowerCase().includes(word) || String(l.id) === word);
  document.getElementById("lawyersBody").innerHTML = list.length
    ? list.map(l => `<tr>
        <td>${l.id}</td><td>${esc(l.name)}</td><td>${esc(l.phone)}</td><td>${esc(l.email) || "-"}</td><td>${esc(l.specialization)}</td>
        <td>
          <button class="btn btn-small btn-light" onclick="viewLawyer(${l.id})">View</button>
          <button class="btn btn-small" onclick="openLawyerForm(${l.id})">Edit</button>
          <button class="btn btn-small btn-danger" onclick="deleteLawyer(${l.id})">Delete</button>
        </td></tr>`).join("")
    : `<tr><td colspan="6" class="empty">No lawyers found.</td></tr>`;
}

// One form for both Add and Edit (id is empty when adding)
function openLawyerForm(id) {
  if (id && !getLawyer(id)) { showMessage("Lawyer not found.", "error"); return; }
  const l = id ? getLawyer(id) : { name: "", phone: "", email: "", specialization: "" };
  openModal(`
    <h3>${id ? "Edit Lawyer" : "Add Lawyer"}</h3>
    <div class="form-row"><label for="fLName">Name *</label><input id="fLName" maxlength="150" value="${esc(l.name)}"><div class="error-text" id="eLName"></div></div>
    <div class="form-row"><label for="fLPhone">Phone *</label><input id="fLPhone" maxlength="30" value="${esc(l.phone)}"><div class="error-text" id="eLPhone"></div></div>
    <div class="form-row"><label for="fLEmail">Email</label><input id="fLEmail" maxlength="150" value="${esc(l.email)}"><div class="error-text" id="eLEmail"></div></div>
    <div class="form-row"><label for="fLSpec">Specialization *</label><input id="fLSpec" maxlength="100" value="${esc(l.specialization)}"><div class="error-text" id="eLSpec"></div></div>
    <div class="modal-actions">
      <button class="btn btn-light" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="saveLawyer(${id || 0})">Save Lawyer</button>
    </div>`);
}

function saveLawyer(id) {
  const name = document.getElementById("fLName").value.trim();
  const phone = document.getElementById("fLPhone").value.trim();
  const email = document.getElementById("fLEmail").value.trim();
  const specialization = document.getElementById("fLSpec").value.trim();

  const badEmail = email && !email.includes("@");
  setError("eLName", name ? "" : "Name is required.");
  setError("eLPhone", phone ? "" : "Phone is required.");
  setError("eLEmail", badEmail ? "Enter a valid email." : "");
  setError("eLSpec", specialization ? "" : "Specialization is required.");
  if (!name || !phone || badEmail || !specialization) return;

  if (id) Object.assign(getLawyer(id), { name, phone, email, specialization });
  else db.lawyers.push({ id: db.nextLawyerId++, name, phone, email, specialization, created_at: new Date().toISOString() });
  saveData(); closeModal(); renderLawyers();
  showMessage(id ? "Lawyer updated." : "Lawyer added.", "success");
}

function viewLawyer(id) {
  const l = getLawyer(id);
  if (!l) { showMessage("Lawyer not found.", "error"); return; }
  const list = db.appointments.filter(a => a.lawyer_id === id);
  openModal(`
    <h3>Lawyer Details</h3>
    <div class="info">
      <p><b>Name:</b> ${esc(l.name)}</p><p><b>Phone:</b> ${esc(l.phone)}</p>
      <p><b>Email:</b> ${esc(l.email) || "-"}</p><p><b>Specialization:</b> ${esc(l.specialization)}</p>
    </div>
    <h3 style="margin-top:16px">Appointments (${list.length})</h3>
    <table>${list.length ? list.map(a => `<tr><td>${a.appt_date} ${a.appt_time}</td><td>${esc(clientName(a.client_id))}</td><td>${badge(a.status)}</td></tr>`).join("") : `<tr><td class="empty">This lawyer has no appointments.</td></tr>`}</table>
    <div class="modal-actions"><button class="btn" onclick="closeModal()">Close</button></div>`);
}

function deleteLawyer(id) {
  // A lawyer with appointments cannot be deleted (same rule as clients with cases)
  if (db.appointments.some(a => a.lawyer_id === id)) {
    showMessage("Cannot delete: this lawyer has existing appointments.", "error");
    return;
  }
  askConfirm("Are you sure you want to delete this lawyer?", () => {
    db.lawyers = db.lawyers.filter(l => l.id !== id);
    saveData(); renderLawyers();
    showMessage("Lawyer deleted.", "success");
  });
}

/* ---------- 9. APPOINTMENTS ---------- */
function getCase(id) { return db.cases.find(c => c.id === Number(id)); }
function caseTitle(id) { const c = getCase(id); return c ? c.title : "-"; }
function findAppointment(id) { return db.appointments.find(a => a.id === id); }
// <option> list for a dropdown
function options(list, selected, label) {
  return list.map(x => `<option value="${x.id}" ${x.id === selected ? "selected" : ""}>${esc(label(x))}</option>`).join("");
}

function renderAppointments() {
  const word = document.getElementById("searchAppointments").value.trim().toLowerCase();
  const list = db.appointments.filter(a => clientName(a.client_id).toLowerCase().includes(word)
    || lawyerName(a.lawyer_id).toLowerCase().includes(word) || String(a.id) === word);
  document.getElementById("appointmentsBody").innerHTML = list.length
    ? list.map(a => `<tr>
        <td>${a.id}</td><td>${esc(clientName(a.client_id))}</td><td>${esc(lawyerName(a.lawyer_id))}</td><td>${esc(caseTitle(a.case_id))}</td>
        <td>${a.appt_date}</td><td>${a.appt_time}</td><td>${badge(a.status)}</td>
        <td>
          <button class="btn btn-small btn-light" onclick="viewAppointment(${a.id})">View</button>
          <button class="btn btn-small" onclick="openAppointmentForm(${a.id})">Edit</button>
          <button class="btn btn-small btn-danger" onclick="deleteAppointment(${a.id})">Delete</button>
        </td></tr>`).join("")
    : `<tr><td colspan="8" class="empty">No appointments found.</td></tr>`;
}

function openAppointmentForm(id) {
  if (db.clients.length === 0 || db.lawyers.length === 0) { showMessage("Add a client and a lawyer first.", "error"); return; }
  if (id && !findAppointment(id)) { showMessage("Appointment not found.", "error"); return; }
  const a = id ? findAppointment(id) : { client_id: 0, lawyer_id: 0, case_id: 0, appt_date: "", appt_time: "", status: "Scheduled" };
  const statusOptions = ["Scheduled", "Completed", "Cancelled"].map(s => `<option ${a.status === s ? "selected" : ""}>${s}</option>`).join("");
  openModal(`
    <h3>${id ? "Edit Appointment" : "Add Appointment"}</h3>
    <div class="form-row"><label for="fAClient">Client *</label>
      <select id="fAClient"><option value="">-- Select a client --</option>${options(db.clients, a.client_id, c => c.name)}</select>
      <div class="error-text" id="eAClient"></div></div>
    <div class="form-row"><label for="fALawyer">Lawyer *</label>
      <select id="fALawyer"><option value="">-- Select a lawyer --</option>${options(db.lawyers, a.lawyer_id, l => l.name)}</select>
      <div class="error-text" id="eALawyer"></div></div>
    <div class="form-row"><label for="fACase">Case (optional)</label>
      <select id="fACase"><option value="">-- No case --</option>${options(db.cases, a.case_id, c => c.title + " (" + clientName(c.client_id) + ")")}</select>
      <div class="error-text" id="eACase"></div></div>
    <div class="form-row"><label for="fADate">Date *</label><input type="date" id="fADate" value="${a.appt_date}"><div class="error-text" id="eADate"></div></div>
    <div class="form-row"><label for="fATime">Time *</label><input type="time" id="fATime" value="${a.appt_time}"><div class="error-text" id="eATime"></div></div>
    <div class="form-row"><label for="fAStatus">Status *</label><select id="fAStatus">${statusOptions}</select></div>
    <div class="modal-actions">
      <button class="btn btn-light" onclick="closeModal()">Cancel</button>
      <button class="btn" onclick="saveAppointment(${id || 0})">Save Appointment</button>
    </div>`);
}

function saveAppointment(id) {
  const val = x => document.getElementById(x).value;
  const client_id = Number(val("fAClient")), lawyer_id = Number(val("fALawyer")), case_id = Number(val("fACase"));
  const appt_date = val("fADate"), appt_time = val("fATime"), status = val("fAStatus");

  // the optional case must belong to the selected client
  const wrongCase = case_id && getCase(case_id).client_id !== client_id;
  setError("eAClient", getClient(client_id) ? "" : "Please select a client.");
  setError("eALawyer", getLawyer(lawyer_id) ? "" : "Please select a lawyer.");
  setError("eACase", wrongCase ? "This case belongs to another client." : "");
  setError("eADate", appt_date ? "" : "Date is required.");
  setError("eATime", appt_time ? "" : "Time is required.");
  if (!getClient(client_id) || !getLawyer(lawyer_id) || wrongCase || !appt_date || !appt_time) return;

  const data = { client_id, lawyer_id, case_id, appt_date, appt_time, status };
  if (id) Object.assign(findAppointment(id), data);
  else db.appointments.push({ id: db.nextApptId++, ...data, created_at: new Date().toISOString() });
  saveData(); closeModal(); renderAppointments();
  showMessage(id ? "Appointment updated." : "Appointment added.", "success");
}

function viewAppointment(id) {
  const a = findAppointment(id);
  if (!a) { showMessage("Appointment not found.", "error"); return; }
  openModal(`
    <h3>Appointment Details</h3>
    <div class="info">
      <p><b>Client:</b> ${esc(clientName(a.client_id))}</p><p><b>Lawyer:</b> ${esc(lawyerName(a.lawyer_id))}</p>
      <p><b>Case:</b> ${esc(caseTitle(a.case_id))}</p><p><b>Date:</b> ${a.appt_date}</p>
      <p><b>Time:</b> ${a.appt_time}</p><p><b>Status:</b> ${badge(a.status)}</p>
    </div>
    <div class="modal-actions"><button class="btn" onclick="closeModal()">Close</button></div>`);
}

function deleteAppointment(id) {
  askConfirm("Are you sure you want to delete this appointment?", () => {
    db.appointments = db.appointments.filter(a => a.id !== id);
    saveData(); renderAppointments();
    showMessage("Appointment deleted.", "success");
  });
}

/* ---------- START ---------- */
const titles = { dashboard: "Dashboard", clients: "Clients", cases: "Cases", case: "Case Details", lawyers: "Lawyers", appointments: "Appointments" };

function showView() {
  let view = location.hash.replace("#", "");
  let caseId = 0;
  if (view.startsWith("case-")) { caseId = Number(view.slice(5)); view = "case"; }
  if (!titles[view]) view = "dashboard";
  document.querySelectorAll(".view").forEach(v => v.style.display = (v.id === "view-" + view) ? "block" : "none");
  document.querySelectorAll(".sidebar a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + (view === "case" ? "cases" : view)));
  document.getElementById("pageTitle").textContent = titles[view];
  closeModal();
  if (view === "dashboard") renderDashboard();
  if (view === "clients") renderClients();
  if (view === "cases") renderCases();
  if (view === "case") renderCaseDetails(caseId);
  if (view === "lawyers") renderLawyers();
  if (view === "appointments") renderAppointments();
}
/* ---------- LOGIN ---------- */
// Demo only: the check happens in the browser, so it is NOT real security.
function isLoggedIn() { return store.get("loggedIn") === "yes"; }

function applyLogin() {
  document.body.classList.toggle("logged-out", !isLoggedIn());
  if (isLoggedIn()) showView();
}

function login() {
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value;
  const error = document.getElementById("loginError");
  if (!user || !pass) { error.textContent = "Enter your username and password."; return; }
  if (user !== "admin" || pass !== "1234") { error.textContent = "Incorrect username or password."; return; }
  error.textContent = "";
  document.getElementById("loginPass").value = "";
  store.set("loggedIn", "yes");
  applyLogin();
  showMessage("Welcome back.", "success");
}

function logout() {
  store.set("loggedIn", "no");
  applyLogin();
}

buildLayout();
window.addEventListener("hashchange", showView);
applyLogin();
