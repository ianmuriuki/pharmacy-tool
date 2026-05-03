const PRESCRIPTIONS = {
  "RX-001": {
    code: "RX-001",
    patientName: "Jane Wanjiku",
    doctorName: "Dr. Ian Karua",
    specialty: "General Practitioner",
    date: "20 April 2026",
    diagnosis: "Upper Respiratory Tract Infection",
    medications: [
      { name: "Amoxicillin 500mg", dosage: "500mg", frequency: "3x daily", duration: "7 days", instructions: "Take with food" },
      { name: "Paracetamol 500mg", dosage: "500mg", frequency: "Every 8 hours", duration: "5 days", instructions: "Take when needed for fever or pain" },
      { name: "Loratadine 10mg", dosage: "10mg", frequency: "Once daily", duration: "7 days", instructions: "Take at bedtime" },
    ]
  },
  "RX-002": {
    code: "RX-002",
    patientName: "John Kamau",
    doctorName: "Dr. Sarah Mwangi",
    specialty: "Internal Medicine",
    date: "20 April 2026",
    diagnosis: "Hypertension Management",
    medications: [
      { name: "Amlodipine 5mg", dosage: "5mg", frequency: "Once daily", duration: "30 days", instructions: "Take in the morning" },
      { name: "Metformin 500mg", dosage: "500mg", frequency: "Twice daily", duration: "30 days", instructions: "Take with meals" },
    ]
  },
  "RX-003": {
    code: "RX-003",
    patientName: "Mary Odhiambo",
    doctorName: "Dr. Peter Njoroge",
    specialty: "Pediatrician",
    date: "20 April 2026",
    diagnosis: "Acute Gastroenteritis",
    medications: [
      { name: "ORS Sachets", dosage: "1 sachet", frequency: "After each loose stool", duration: "3 days", instructions: "Mix with 200ml clean water" },
      { name: "Zinc 20mg", dosage: "20mg", frequency: "Once daily", duration: "10 days", instructions: "Dissolve tablet in water or breastmilk" },
    ]
  }
};

const PHARMACIES = [
  { id: 1, name: "Nairobi Chemist — CBD", area: "Nairobi CBD", distance: "0.8 km", rating: "4.8" },
  { id: 2, name: "Goodlife Pharmacy — Westlands", area: "Westlands", distance: "2.1 km", rating: "4.6" },
  { id: 3, name: "Lifestore Pharmacy — Kilimani", area: "Kilimani", distance: "3.4 km", rating: "4.7" },
];

const DISPENSING_CODES = {
  "RX-001": "DISP-7X9K2",
  "RX-002": "DISP-4M3N8",
  "RX-003": "DISP-2P6R1"
};

// Reverse map: dispensing code → prescription
const DISPENSE_MAP = {};
Object.entries(DISPENSING_CODES).forEach(([rx, dc]) => {
  DISPENSE_MAP[dc] = PRESCRIPTIONS[rx];
});
