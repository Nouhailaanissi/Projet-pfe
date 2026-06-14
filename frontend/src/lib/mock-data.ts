// Mock data — replace with Spring Boot API calls
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  distanceKm: number;
  experienceYears: number;
  available: string;
  avatarColor: string;
  email?: string;
  clinic?: string;
  registeredAt?: string;
  status?: "pending" | "approved" | "suspended";
}

export const doctors: Doctor[] = [
  { id: "d1", name: "Dr. Sarah Chen", specialty: "Cardiologist", rating: 4.9, reviews: 312, distanceKm: 1.2, experienceYears: 14, available: "Today, 3:30 PM", avatarColor: "#0056b3", email: "s.chen@bayheart.clinic", clinic: "Bay Heart Clinic", registeredAt: "2025-08-14", status: "approved" },
  { id: "d2", name: "Dr. Marcus Reid", specialty: "General Physician", rating: 4.7, reviews: 198, distanceKm: 2.4, experienceYears: 9, available: "Tomorrow, 9:00 AM", avatarColor: "#10b981", email: "m.reid@northbridge.med", clinic: "Northbridge Family Care", registeredAt: "2025-11-02", status: "approved" },
  { id: "d3", name: "Dr. Aisha Patel", specialty: "Pulmonologist", rating: 4.8, reviews: 256, distanceKm: 3.7, experienceYears: 11, available: "Today, 5:15 PM", avatarColor: "#0ea5e9", email: "a.patel@summitlung.io", clinic: "Summit Lung & Sleep", registeredAt: "2026-01-22", status: "pending" },
  { id: "d4", name: "Dr. Liam O'Connor", specialty: "Neurologist", rating: 4.6, reviews: 142, distanceKm: 4.1, experienceYears: 16, available: "Tomorrow, 11:30 AM", avatarColor: "#8b5cf6", email: "l.oconnor@neuralpath.clinic", clinic: "NeuralPath Neurology", registeredAt: "2025-06-09", status: "approved" },
  { id: "d5", name: "Dr. Hiroko Tanaka", specialty: "Pediatrician", rating: 4.9, reviews: 87, distanceKm: 5.2, experienceYears: 7, available: "—", avatarColor: "#f59e0b", email: "h.tanaka@littlestep.health", clinic: "LittleStep Pediatrics", registeredAt: "2026-05-21", status: "pending" },
  { id: "d6", name: "Dr. Karim Haddad", specialty: "Dermatologist", rating: 4.5, reviews: 64, distanceKm: 6.0, experienceYears: 12, available: "—", avatarColor: "#ef4444", email: "k.haddad@derma.plus", clinic: "Derma Plus", registeredAt: "2024-12-03", status: "suspended" },
];

export interface Appointment {
  id: string;
  patientName: string;
  time: string;
  reason: string;
  status: "confirmed" | "pending" | "completed" | "canceled";
  symptomsAI?: string;
  urgency?: "low" | "medium" | "high";
  doctorId?: string;
  doctorName?: string;
  clinic?: string;
  date?: string;
  patientId?: string;
}

export const appointments: Appointment[] = [
  { id: "a1", patientName: "Emma Thompson", time: "09:00 AM", reason: "Follow-up", status: "confirmed", doctorId: "d1", doctorName: "Dr. Sarah Chen", clinic: "Bay Heart Clinic", date: "2026-06-08" },
  { id: "a2", patientName: "James Wilson", time: "10:30 AM", reason: "Chest pain & shortness of breath", status: "pending", symptomsAI: "Patient reports intermittent chest tightness for 3 days, worse on exertion. Mild shortness of breath. No prior cardiac history. Recommends ECG and cardiac panel.", urgency: "high", doctorId: "d1", doctorName: "Dr. Sarah Chen", clinic: "Bay Heart Clinic", date: "2026-06-08" },
  { id: "a3", patientName: "Olivia Martinez", time: "11:15 AM", reason: "Annual checkup", status: "confirmed", doctorId: "d2", doctorName: "Dr. Marcus Reid", clinic: "Northbridge Family Care", date: "2026-06-08" },
  { id: "a4", patientName: "Noah Kim", time: "01:00 PM", reason: "Persistent cough", status: "pending", symptomsAI: "Dry cough for 10 days, mild fever (37.8°C), fatigue. No travel history. Suggests respiratory exam and possible chest X-ray.", urgency: "medium", doctorId: "d3", doctorName: "Dr. Aisha Patel", clinic: "Summit Lung & Sleep", date: "2026-06-09" },
  { id: "a5", patientName: "Sophia Brown", time: "02:30 PM", reason: "Migraine consultation", status: "completed", doctorId: "d4", doctorName: "Dr. Liam O'Connor", clinic: "NeuralPath Neurology", date: "2026-06-05" },
  { id: "a6", patientName: "Daniel Garcia", time: "08:45 AM", reason: "Skin rash consultation", status: "confirmed", doctorId: "d6", doctorName: "Dr. Karim Haddad", clinic: "Derma Plus", date: "2026-06-10" },
  { id: "a7", patientName: "Mia Rossi", time: "04:00 PM", reason: "Pediatric checkup", status: "confirmed", doctorId: "d5", doctorName: "Dr. Hiroko Tanaka", clinic: "LittleStep Pediatrics", date: "2026-06-11" },
];

export const stats = {
  totalPatients: 1284,
  todaysAppointments: 12,
  pendingConsultations: 4,
  satisfaction: 96,
};

// Extended patient records used by Doctor Dashboard + Patient detail page
export interface PatientRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: "Male" | "Female" | "Other";
  bloodType: string;
  lastVisit: string;
  condition: string;
  allergies: string[];
  chronicConditions: string[];
  medications: { name: string; dosage: string }[];
  notes: { date: string; author: string; text: string }[];
  history: { date: string; reason: string; doctor: string; status: "completed" | "confirmed" | "pending" }[];
}

export const patientsRecords: PatientRecord[] = [
  {
    id: "p1", name: "Emma Thompson", email: "emma@mail.com", phone: "+1 (415) 555-0102",
    dob: "1989-04-12", gender: "Female", bloodType: "O+",
    lastVisit: "May 09, 2026", condition: "Hypertension",
    allergies: ["Penicillin", "Pollen"],
    chronicConditions: ["Hypertension", "Mild asthma"],
    medications: [{ name: "Lisinopril", dosage: "10mg / day" }, { name: "Ventolin inhaler", dosage: "as needed" }],
    notes: [
      { date: "May 09, 2026", author: "Dr. Chen", text: "Blood pressure stable on current regimen. Continue Lisinopril, recheck in 3 months." },
      { date: "Feb 18, 2026", author: "Dr. Reid", text: "Reports occasional headaches in the evening. Likely tension-related." },
    ],
    history: [
      { date: "May 09, 2026", reason: "Hypertension follow-up", doctor: "Dr. Chen", status: "completed" },
      { date: "Feb 18, 2026", reason: "General consult", doctor: "Dr. Reid", status: "completed" },
      { date: "Nov 02, 2025", reason: "Annual checkup", doctor: "Dr. Reid", status: "completed" },
    ],
  },
  {
    id: "p2", name: "James Wilson", email: "james@mail.com", phone: "+1 (415) 555-0144",
    dob: "1972-11-03", gender: "Male", bloodType: "A-",
    lastVisit: "May 11, 2026", condition: "Chest pain (acute)",
    allergies: ["Sulfa drugs"],
    chronicConditions: ["High cholesterol"],
    medications: [{ name: "Atorvastatin", dosage: "20mg / night" }],
    notes: [
      { date: "May 11, 2026", author: "Dr. Chen", text: "Intermittent chest tightness for 3 days, worse on exertion. ECG ordered, cardiac panel pending." },
    ],
    history: [
      { date: "May 11, 2026", reason: "Chest pain & shortness of breath", doctor: "Dr. Chen", status: "pending" },
      { date: "Jan 14, 2026", reason: "Cholesterol review", doctor: "Dr. Reid", status: "completed" },
    ],
  },
  {
    id: "p3", name: "Olivia Martinez", email: "olivia@mail.com", phone: "+1 (415) 555-0167",
    dob: "1995-07-22", gender: "Female", bloodType: "B+",
    lastVisit: "Apr 28, 2026", condition: "Annual checkup",
    allergies: [],
    chronicConditions: [],
    medications: [],
    notes: [{ date: "Apr 28, 2026", author: "Dr. Reid", text: "Healthy. Routine labs ordered, all within normal range." }],
    history: [
      { date: "Apr 28, 2026", reason: "Annual checkup", doctor: "Dr. Reid", status: "completed" },
    ],
  },
  {
    id: "p4", name: "Noah Kim", email: "noah@mail.com", phone: "+1 (415) 555-0188",
    dob: "1983-02-09", gender: "Male", bloodType: "AB+",
    lastVisit: "May 12, 2026", condition: "Persistent cough",
    allergies: ["Dust mites"],
    chronicConditions: ["Seasonal allergies"],
    medications: [{ name: "Loratadine", dosage: "10mg / day" }],
    notes: [{ date: "May 12, 2026", author: "Dr. Patel", text: "Dry cough 10 days, mild fever. Chest X-ray scheduled." }],
    history: [
      { date: "May 12, 2026", reason: "Persistent cough", doctor: "Dr. Patel", status: "pending" },
      { date: "Mar 03, 2026", reason: "Allergy follow-up", doctor: "Dr. Patel", status: "completed" },
    ],
  },
  {
    id: "p5", name: "Sophia Brown", email: "sophia@mail.com", phone: "+1 (415) 555-0199",
    dob: "1991-09-14", gender: "Female", bloodType: "O-",
    lastVisit: "May 06, 2026", condition: "Migraine",
    allergies: ["Latex"],
    chronicConditions: ["Chronic migraine"],
    medications: [{ name: "Sumatriptan", dosage: "50mg as needed" }],
    notes: [{ date: "May 06, 2026", author: "Dr. O'Connor", text: "Migraine frequency decreased. Continue trigger journal." }],
    history: [
      { date: "May 06, 2026", reason: "Migraine consultation", doctor: "Dr. O'Connor", status: "completed" },
      { date: "Feb 11, 2026", reason: "Migraine consultation", doctor: "Dr. O'Connor", status: "completed" },
    ],
  },
];

// Notifications shown in the doctor dashboard bell dropdown
export interface NotificationItem {
  id: string;
  type: "booking" | "ai" | "message" | "system";
  title: string;
  description: string;
  time: string;
  unread: boolean;
}

export const initialNotifications: NotificationItem[] = [
  { id: "n1", type: "ai", title: "Urgent AI alert", description: "James Wilson — chest pain flagged high urgency.", time: "2m ago", unread: true },
  { id: "n2", type: "booking", title: "New booking", description: "Olivia Martinez booked an annual checkup.", time: "18m ago", unread: true },
  { id: "n3", type: "ai", title: "AI symptom brief ready", description: "Noah Kim — persistent cough summary available.", time: "1h ago", unread: true },
  { id: "n4", type: "booking", title: "Appointment confirmed", description: "Emma Thompson — Today, 3:30 PM.", time: "3h ago", unread: false },
  { id: "n5", type: "message", title: "New message", description: "Sophia Brown sent a follow-up question.", time: "Yesterday", unread: false },
];
