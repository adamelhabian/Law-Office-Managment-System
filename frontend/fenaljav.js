/* ===== 1. DATA (comes from the PHP backend, stored in the cloud database) ===== */
var API = "../backend/index.php";
var data = { clients: [], lawyers: [], cases: [], appointments: [] };

// Sends one request to the backend. Returns null (and shows the error) if it fails.
async function api(resource, method, id, body) {
  var url = API + "?resource=" + resource + (id ? "&id=" + id : "");
  var options = { method: method || "GET", cache: "no-store" };
  if (body) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }
  try {
    var response = await fetch(url, options);
    var result = await response.json();
    if (!response.ok) {
      showMessage(result.error || "Something went wrong.", "#DC3545");
      return null;
    }
    return result;
  } catch (error) {
    showMessage("Cannot reach the server.", "#DC3545");
    return null;
  }
}
// Loads all four lists from the database
async function loadData() {
  var names = ["clients", "lawyers", "cases", "appointments"];
  var results = await Promise.all(names.map(function (name) { return api(name); }));
  for (var i = 0; i < names.length; i++) {
    if (results[i] !== null) data[names[i]] = results[i];
  }
}

/* ===== 2. DESCRIPTION OF EACH PAGE =====
   One list of fields per page, so the same functions work for all four. */
var pages = {
  clients: { title: "Clients", one: "Client", search: ["name"], fields: [
    { key: "name", label: "Name", type: "text", required: true },
    { key: "phone", label: "Phone", type: "text", required: true },
    { key: "email", label: "Email", type: "email" },
    { key: "address", label: "Address", type: "text" }
  ] },
  cases: { title: "Cases", one: "Case", search: ["title"], fields: [
    { key: "title", label: "Case Title", type: "text", required: true },
    { key: "client_id", label: "Client", type: "select", list: "clients", required: true },
    { key: "lawyer_id", label: "Lawyer", type: "select", list: "lawyers", required: true },
    { key: "case_date", label: "Case Date", type: "date" },
    { key: "status", label: "Status", type: "select", options: ["Pending", "In Progress", "Closed"], required: true },
    { key: "description", label: "Description", type: "textarea", hidden: true }
  ] },
  lawyers: { title: "Lawyers", one: "Lawyer", search: ["id", "name"], fields: [
    { key: "name", label: "Name", type: "text", required: true },
    { key: "phone", label: "Phone", type: "text", required: true },
    { key: "email", label: "Email", type: "email" },
    { key: "specialization", label: "Specialization", type: "text", required: true }
  ] },
  appointments: { title: "Appointments", one: "Appointment", search: ["id", "client_id", "lawyer_id"], fields: [
    { key: "client_id", label: "Client", type: "select", list: "clients", required: true },
    { key: "lawyer_id", label: "Lawyer", type: "select", list: "lawyers", required: true },
    { key: "case_id", label: "Case", type: "select", list: "cases" },
    { key: "appointment_date", label: "Date", type: "date", required: true },
    { key: "appointment_time", label: "Time", type: "time", required: true },
    { key: "status", label: "Status", type: "select", options: ["Scheduled", "Completed", "Cancelled"], required: true }
  ] }
};
var badgeColors = { "Pending": "yellow", "In Progress": "blue", "Closed": "green", "Scheduled": "blue", "Completed": "green", "Cancelled": "red" };
var currentPage = "dashboard";
var editId = 0; // 0 means we are adding a new record

/* ===== 3. SMALL HELPERS ===== */
function get(id) {
  return document.getElementById(id);
}
// Returns the record with this id, or null if it does not exist
function find(listName, id) {
  for (var i = 0; i < data[listName].length; i++) {
    if (data[listName][i].id === id) return data[listName][i];
  }
  return null;
}
// Turns a saved value into the text we show (ids become names)
function textOf(key, value) {
  var item = null;
  if (key === "client_id") item = find("clients", value);
  else if (key === "lawyer_id") item = find("lawyers", value);
  else if (key === "case_id") item = find("cases", value);
  else if (value === null || value === undefined || value === "") return "-";
  else if (key === "appointment_time") return value.slice(0, 5); // 10:00:00 -> 10:00
  else return String(value);
  if (item === null) return "-";
  return item.name || item.title; // clients and lawyers have a name, cases have a title
}
// Creates an HTML element with text inside it and adds it to a parent
function addElement(parent, tag, text) {
  var element = document.createElement(tag);
  element.textContent = text; // textContent is safe: typed HTML is not run
  parent.appendChild(element);
  return element;
}
function addButton(parent, text, color, action) {
  var button = addElement(parent, "button", text);
  button.className = "btn btn-small " + color;
  button.onclick = action;
}
function addRow(body, item, keys) {
  var row = addElement(body, "tr", "");
  for (var i = 0; i < keys.length; i++) {
    var cell = addElement(row, "td", "");
    var span = addElement(cell, "span", textOf(keys[i], item[keys[i]]));
    if (keys[i] === "status") span.className = "badge " + badgeColors[item.status];
  }
  return row;
}
function showMessage(text, color) {
  var box = get("message");
  box.textContent = text;
  box.style.background = color;
  box.style.display = "block";
  setTimeout(function () { box.style.display = "none"; }, 3000);
}

/* ===== 4. PAGES ===== */
async function showPage(name) {
  get("link-" + currentPage).className = "";
  currentPage = name;
  get("link-" + name).className = "active";
  get("dashboard").style.display = name === "dashboard" ? "block" : "none";
  get("listPage").style.display = name === "dashboard" ? "none" : "block";
  if (name === "dashboard") {
    get("pageTitle").textContent = "Dashboard";
    await showDashboard();
  } else {
    get("pageTitle").textContent = pages[name].title;
    get("addButton").textContent = "+ Add " + pages[name].one;
    get("search").value = "";
    get("search").placeholder = "Search " + name + "...";
    get("statusFilter").value = "";
    get("statusFilter").style.display = name === "cases" ? "block" : "none";
    get("tableHead").innerHTML = "";
    get("tableBody").innerHTML = "";
    await loadData();
    if (currentPage === name) showTable(); // the user may have changed page while loading
  }
}
function showRecent(list, bodyId, keys) {
  var body = get(bodyId);
  body.innerHTML = "";
  for (var i = 0; i < list.length; i++) {
    addRow(body, list[i], keys);
  }
}
async function showDashboard() {
  var stats = await api("dashboard");
  if (stats === null) return;
  get("totalClients").textContent = stats.total_clients;
  get("totalLawyers").textContent = stats.total_lawyers;
  get("totalCases").textContent = stats.total_cases;
  get("pendingCases").textContent = stats.pending_cases;
  get("progressCases").textContent = stats.progress_cases;
  get("closedCases").textContent = stats.closed_cases;
  // the backend already sends the client and lawyer names
  showRecent(stats.recent_cases, "recentCases", ["id", "title", "client_name", "status"]);
  showRecent(stats.recent_appointments, "recentAppointments", ["id", "client_name", "lawyer_name", "appointment_date", "appointment_time", "status"]);
}

/* ===== 5. TABLE, SEARCH AND FILTER ===== */
function isMatch(item) {
  var word = get("search").value.trim().toLowerCase();
  var status = get("statusFilter").value;
  if (status !== "" && item.status !== status) return false;
  if (word === "") return true;
  var keys = pages[currentPage].search;
  for (var i = 0; i < keys.length; i++) {
    var text = textOf(keys[i], item[keys[i]]).toLowerCase();
    if (keys[i] === "id" && text === word) return true;     // id must be exact
    if (keys[i] !== "id" && text.includes(word)) return true; // names can be partial
  }
  return false;
}
function showTable() {
  var fields = pages[currentPage].fields;
  var head = get("tableHead");
  var body = get("tableBody");
  head.innerHTML = "";
  body.innerHTML = "";

  // table header
  var keys = ["id"];
  addElement(head, "th", "ID");
  for (var i = 0; i < fields.length; i++) {
    if (fields[i].hidden) continue;
    keys.push(fields[i].key);
    addElement(head, "th", fields[i].label);
  }
  addElement(head, "th", "Actions");

  // table rows
  var list = data[currentPage];
  for (var j = 0; j < list.length; j++) {
    if (!isMatch(list[j])) continue;
    var cell = addElement(addRow(body, list[j], keys), "td", "");
    addActions(cell, list[j].id);
  }
  if (body.innerHTML === "") addElement(addElement(body, "tr", ""), "td", "No records found.").colSpan = 10;
}
// A separate function, so each button remembers its own id
function addActions(cell, id) {
  addButton(cell, "View", "btn-light", function () { view(id); });
  addButton(cell, "Edit", "", function () { openForm(id); });
  addButton(cell, "Delete", "btn-danger", function () { remove(id); });
}

/* ===== 6. POPUP AND FORM ===== */
function openPopup(title, canSave) {
  get("popupTitle").textContent = title;
  get("popupBody").innerHTML = "";
  get("saveButton").style.display = canSave ? "block" : "none";
  get("popup").style.display = "flex";
}
function closePopup() {
  get("popup").style.display = "none";
}
// Adds one label + input + error message to the popup
function addInput(prefix, field, value) {
  var row = addElement(get("popupBody"), "div", "");
  row.className = "form-row";
  var label = addElement(row, "label", field.label + (field.required ? " *" : ""));
  label.htmlFor = prefix + field.key;

  var tag = "input";
  if (field.type === "select" || field.type === "textarea") tag = field.type;
  var input = addElement(row, tag, "");
  input.id = prefix + field.key;
  if (tag === "input") input.type = field.type;

  if (field.options) {
    for (var i = 0; i < field.options.length; i++) {
      input.add(new Option(field.options[i], field.options[i]));
    }
  }
  if (field.list) {
    input.add(new Option("-- Select --", ""));
    var list = data[field.list];
    for (var j = 0; j < list.length; j++) {
      var text = list[j].name || list[j].title + " (" + textOf("client_id", list[j].client_id) + ")";
      input.add(new Option(text, list[j].id));
    }
  }
  if (value !== undefined && value !== null) {
    input.value = field.type === "time" ? value.slice(0, 5) : value;
  }
  addElement(row, "div", "").id = input.id + "_error";
  get(input.id + "_error").className = "error-text";
}
function openForm(id) {
  var item = {};
  if (id !== 0) {
    item = find(currentPage, id);
    if (item === null) return showMessage("Record not found.", "#DC3545");
  }
  editId = id;
  openPopup((id === 0 ? "Add " : "Edit ") + pages[currentPage].one, true);
  var fields = pages[currentPage].fields;
  for (var i = 0; i < fields.length; i++) {
    addInput("f_", fields[i], item[fields[i].key]);
  }
  // A new client must have a case, so show the case fields too
  if (currentPage === "clients" && id === 0) {
    addElement(get("popupBody"), "h3", "First Case");
    var caseFields = pages.cases.fields;
    for (var j = 0; j < caseFields.length; j++) {
      if (caseFields[j].key !== "client_id") addInput("c_", caseFields[j]);
    }
  }
}

/* ===== 7. VALIDATE AND SAVE ===== */
// Reads the inputs and checks them. Returns null if something is wrong.
function readForm(prefix, fields) {
  var item = {};
  var isValid = true;
  for (var i = 0; i < fields.length; i++) {
    var input = get(prefix + fields[i].key);
    if (input === null) continue; // this field is not in the form
    var value = input.value.trim();
    var error = "";
    if (fields[i].required && value === "") error = fields[i].label + " is required.";
    else if (fields[i].type === "email" && value !== "" && !value.includes("@")) error = "Enter a valid email.";
    get(input.id + "_error").textContent = error;
    if (error !== "") isValid = false;
    if (fields[i].list) value = value === "" ? null : Number(value); // ids are numbers
    item[fields[i].key] = value;
  }
  return isValid ? item : null;
}
async function save() {
  var item = readForm("f_", pages[currentPage].fields);
  var needsCase = currentPage === "clients" && editId === 0;
  var firstCase = needsCase ? readForm("c_", pages.cases.fields) : null;
  if (item === null || (needsCase && firstCase === null)) return;

  // the chosen case must belong to the chosen client
  if (currentPage === "appointments" && item.case_id !== null && find("cases", item.case_id).client_id !== item.client_id) {
    get("f_case_id_error").textContent = "This case belongs to another client.";
    return;
  }
  if (needsCase) item.first_case = firstCase; // saved together with the client

  get("saveButton").disabled = true; // stops a double click from saving twice
  var result = editId === 0
    ? await api(currentPage, "POST", 0, item)
    : await api(currentPage, "PUT", editId, item);
  get("saveButton").disabled = false;
  if (result === null) return; // keep the form open so the user can fix it

  closePopup();
  await loadData();
  showTable();
  showMessage("Saved successfully.", "#198754");
}

/* ===== 8. VIEW AND DELETE ===== */
function view(id) {
  var item = find(currentPage, id);
  if (item === null) return showMessage("Record not found.", "#DC3545");
  openPopup(pages[currentPage].one + " Details", false);
  var body = get("popupBody");
  var fields = pages[currentPage].fields;
  for (var i = 0; i < fields.length; i++) {
    addElement(body, "p", fields[i].label + ": " + textOf(fields[i].key, item[fields[i].key]));
  }
  if (currentPage === "cases") {
    var client = find("clients", item.client_id);
    addElement(body, "p", "Client Phone: " + client.phone);
    addElement(body, "p", "Client Email: " + textOf("email", client.email));
  }
  if (currentPage === "clients") {
    addElement(body, "h3", "Cases");
    for (var j = 0; j < data.cases.length; j++) {
      var c = data.cases[j];
      if (c.client_id === id) addElement(body, "p", c.title + " - " + c.status);
    }
  }
  if (currentPage === "lawyers") {
    addElement(body, "h3", "Appointments");
    for (var k = 0; k < data.appointments.length; k++) {
      var a = data.appointments[k];
      if (a.lawyer_id === id) addElement(body, "p", a.appointment_date + " " + textOf("appointment_time", a.appointment_time) + " - " + textOf("client_id", a.client_id) + " - " + a.status);
    }
  }
}
async function remove(id) {
  if (!confirm("Are you sure you want to delete this record?")) return;
  // the database refuses to delete a record that is still used
  var result = await api(currentPage, "DELETE", id);
  if (result === null) return;
  await loadData();
  showTable();
  showMessage("Deleted successfully.", "#198754");
}

/* ===== 9. LOGIN AND THEME ===== */
// Demo login only: a check in the browser is NOT real security
function login() {
  if (get("username").value.trim() !== "admin" || get("password").value !== "1234") {
    get("loginError").textContent = "Incorrect username or password.";
    return;
  }
  get("loginError").textContent = "";
  get("password").value = "";
  localStorage.setItem("loggedIn", "yes");
  document.body.className = "";
  showPage("dashboard");
}
function logout() {
  localStorage.removeItem("loggedIn");
  document.body.className = "logged-out";
}
function changeTheme(name) {
  document.documentElement.setAttribute("data-theme", name);
  localStorage.setItem("theme", name);
  get("theme").value = name;
}

/* ===== 10. START ===== */
changeTheme(localStorage.getItem("theme") || "navy");
if (localStorage.getItem("loggedIn") === "yes") {
  document.body.className = "";
  showPage("dashboard");
}