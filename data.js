
// ============================================================
// SHARED DATA STORE — DigiHealth Platform
// All data is persisted in localStorage
// ============================================================

const DATA_KEYS = {
  HOSPITALS: "dh_hospitals",
  DOCTORS:   "dh_doctors",
  PATIENTS:  "dh_patients",
  RECORDS:   "dh_records",
  APPOINTMENTS: "dh_appointments",
  QUEUE:     "dh_queue",
};

// ── Helpers ──────────────────────────────────────────────────
function load(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch { return []; }
}
function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ── Getters ──────────────────────────────────────────────────
function getHospitals()    { return load(DATA_KEYS.HOSPITALS); }
function getDoctors()      { return load(DATA_KEYS.DOCTORS); }
function getPatients()     { return load(DATA_KEYS.PATIENTS); }
function getRecords()      { return load(DATA_KEYS.RECORDS); }
function getAppointments() { return load(DATA_KEYS.APPOINTMENTS); }
function getQueue()        { return load(DATA_KEYS.QUEUE); }

// ── Setters ──────────────────────────────────────────────────
function saveHospitals(d)    { save(DATA_KEYS.HOSPITALS, d); }
function saveDoctors(d)      { save(DATA_KEYS.DOCTORS, d); }
function savePatients(d)     { save(DATA_KEYS.PATIENTS, d); }
function saveRecords(d)      { save(DATA_KEYS.RECORDS, d); }
function saveAppointments(d) { save(DATA_KEYS.APPOINTMENTS, d); }
function saveQueue(d)        { save(DATA_KEYS.QUEUE, d); }

// ── Session ──────────────────────────────────────────────────
function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem("currentUser")); }
  catch { return null; }
}
function setCurrentUser(u) { localStorage.setItem("currentUser", JSON.stringify(u)); }
function clearCurrentUser() { localStorage.removeItem("currentUser"); }

// ── Route Guard ──────────────────────────────────────────────
function requireLogin(expectedRole) {
  const u = getCurrentUser();
  if (!u) { window.location.href = "index.html"; return null; }
  if (expectedRole && u.role !== expectedRole) { window.location.href = "index.html"; return null; }
  return u;
}

// ── Seed Demo Data (runs once) ───────────────────────────────
function seedDemoData() {
  if (localStorage.getItem("dh_seeded")) return;

  const h1Id = "H001", h2Id = "H002";
  const d1Id = "D001", d2Id = "D002", d3Id = "D003";
  const p1Id = "P001", p2Id = "P002";

  saveHospitals([
    { id: h1Id, name: "City General Hospital", phone: "9000000001",
      address: "12, MG Road, Bangalore", specialties: ["Cardiology","Neurology","Orthopedics"] },
    { id: h2Id, name: "Apollo Wellness Center", phone: "9000000002",
      address: "45, Park Street, Mumbai", specialties: ["Pediatrics","Dermatology","ENT"] },
  ]);

  saveDoctors([
    { id: d1Id, name: "Dr. Priya Sharma", phone: "9100000001",
      specialization: "Cardiology", hospitalId: h1Id, hospitalName: "City General Hospital",
      timeSlots: ["09:00 AM","10:00 AM","11:00 AM","02:00 PM","03:00 PM"] },
    { id: d2Id, name: "Dr. Arjun Mehta", phone: "9100000002",
      specialization: "Neurology", hospitalId: h1Id, hospitalName: "City General Hospital",
      timeSlots: ["10:00 AM","12:00 PM","04:00 PM"] },
    { id: d3Id, name: "Dr. Sneha Patel", phone: "9100000003",
      specialization: "Pediatrics", hospitalId: h2Id, hospitalName: "Apollo Wellness Center",
      timeSlots: ["09:30 AM","11:30 AM","02:30 PM","05:00 PM"] },
  ]);

  savePatients([
    { id: p1Id, name: "Rahul Verma",   phone: "9200000001", age: 34, bloodGroup: "O+" },
    { id: p2Id, name: "Ananya Singh",  phone: "9200000002", age: 28, bloodGroup: "A+" },
  ]);

  saveRecords([
    { id: "R001", patientId: p1Id, title: "Blood Test Report", type: "Lab Report",
      date: "2024-12-10", fileUrl: "", extractedText: "Hemoglobin: 13.5 g/dL. WBC: 8500/μL. Platelets: 220000/μL. Blood sugar: 95 mg/dL. Cholesterol: 180 mg/dL. All values within normal range.", summary: "" },
    { id: "R002", patientId: p1Id, title: "Chest X-Ray", type: "Imaging",
      date: "2025-01-15", fileUrl: "", extractedText: "Chest X-Ray shows mild cardiomegaly. Lung fields are clear. No pleural effusion detected. Follow-up in 3 months recommended.", summary: "" },
    { id: "R003", patientId: p2Id, title: "Fever Diagnosis", type: "Prescription",
      date: "2025-02-20", fileUrl: "", extractedText: "Patient presents with viral fever (102°F), sore throat and body ache. Prescribed: Paracetamol 500mg TID, Cetirizine 10mg OD, adequate rest and hydration for 5 days.", summary: "" },
  ]);

  saveAppointments([
    { id: "A001", patientId: p1Id, patientName: "Rahul Verma", doctorId: d1Id,
      doctorName: "Dr. Priya Sharma", hospitalId: h1Id, hospitalName: "City General Hospital",
      timeSlot: "10:00 AM", date: "2025-03-25", status: "confirmed", attachedRecords: ["R001","R002"] },
  ]);

  saveQueue([
    { appointmentId: "A001", patientId: p1Id, patientName: "Rahul Verma",
      doctorId: d1Id, position: 1, status: "waiting", estimatedWait: 10 },
  ]);

  localStorage.setItem("dh_seeded", "true");
}

seedDemoData();
