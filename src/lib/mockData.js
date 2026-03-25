// Sample medicines (10 required)
export const MEDICINES = [
  { id: 1, name: 'Paracetamol', category: 'Pain Reliever', description: 'For fever and pain relief' },
  { id: 2, name: 'Ibuprofen', category: 'Anti-inflammatory', description: 'For inflammation and pain' },
  { id: 3, name: 'Amoxicillin', category: 'Antibiotic', description: 'Broad-spectrum antibiotic' },
  { id: 4, name: 'Metformin', category: 'Diabetes', description: 'Type 2 diabetes management' },
  { id: 5, name: 'Omeprazole', category: 'Gastrointestinal', description: 'Acid reflux treatment' },
  { id: 6, name: 'Salbutamol', category: 'Respiratory', description: 'Asthma relief inhaler' },
  { id: 7, name: 'Amlodipine', category: 'Cardiology', description: 'Blood pressure medication' },
  { id: 8, name: 'Losartan', category: 'Cardiology', description: 'Hypertension treatment' },
  { id: 9, name: 'Cetirizine', category: 'Antihistamine', description: 'Allergy relief' },
  { id: 10, name: 'Ciprofloxacin', category: 'Antibiotic', description: 'Fluoroquinolone antibiotic' },
];

// Sample pharmacies
export const PHARMACIES = [
  { id: 1, name: 'Green Cross Pharmacy - Kigali', region: 'Kigali', address: 'KG 123 St, Kigali' },
  { id: 2, name: 'Health Plus Pharmacy', region: 'Kigali', address: 'Kimihurura, Kigali' },
  { id: 3, name: 'MediCare Pharmacy - Huye', region: 'Southern', address: 'Huye City Center' },
  { id: 4, name: 'Pharmacy & Clinic - Butare', region: 'Southern', address: 'Butare District' },
  { id: 5, name: 'East Gate Pharmacy - Kigeme', region: 'Eastern', address: 'Kigeme Town' },
  { id: 6, name: 'City Pharmacy - Gitarama', region: 'Central', address: 'Gitarama Main Road' },
];

// Pharmacy inventory (medicines by pharmacy with stock and prices)
export const PHARMACY_INVENTORY = [
  // Pharmacy 1 - Green Cross
  { pharmacy_id: 1, medicine_id: 1, price: 2.50, stock: 150 }, // Paracetamol
  { pharmacy_id: 1, medicine_id: 2, price: 3.00, stock: 120 }, // Ibuprofen
  { pharmacy_id: 1, medicine_id: 3, price: 8.50, stock: 45 },  // Amoxicillin - Low stock
  { pharmacy_id: 1, medicine_id: 4, price: 12.00, stock: 80 }, // Metformin
  { pharmacy_id: 1, medicine_id: 5, price: 5.00, stock: 200 }, // Omeprazole
  { pharmacy_id: 1, medicine_id: 6, price: 15.00, stock: 30 }, // Salbutamol - Low stock
  { pharmacy_id: 1, medicine_id: 7, price: 9.00, stock: 75 },  // Amlodipine
  { pharmacy_id: 1, medicine_id: 8, price: 10.50, stock: 0 },  // Losartan - Out of stock
  { pharmacy_id: 1, medicine_id: 9, price: 4.00, stock: 180 }, // Cetirizine
  { pharmacy_id: 1, medicine_id: 10, price: 11.00, stock: 55 },// Ciprofloxacin

  // Pharmacy 2 - Health Plus
  { pharmacy_id: 2, medicine_id: 1, price: 2.75, stock: 200 },
  { pharmacy_id: 2, medicine_id: 2, price: 3.25, stock: 95 },  // Low stock
  { pharmacy_id: 2, medicine_id: 3, price: 8.25, stock: 70 },
  { pharmacy_id: 2, medicine_id: 4, price: 12.50, stock: 120 },
  { pharmacy_id: 2, medicine_id: 5, price: 5.50, stock: 160 },
  { pharmacy_id: 2, medicine_id: 6, price: 14.50, stock: 50 },
  { pharmacy_id: 2, medicine_id: 7, price: 9.50, stock: 88 },
  { pharmacy_id: 2, medicine_id: 8, price: 11.00, stock: 65 },
  { pharmacy_id: 2, medicine_id: 9, price: 3.75, stock: 250 },
  { pharmacy_id: 2, medicine_id: 10, price: 10.50, stock: 40 }, // Low stock

  // Pharmacy 3 - MediCare (Huye)
  { pharmacy_id: 3, medicine_id: 1, price: 2.80, stock: 110 },
  { pharmacy_id: 3, medicine_id: 2, price: 3.50, stock: 75 },  // Low stock
  { pharmacy_id: 3, medicine_id: 3, price: 8.75, stock: 35 },  // Low stock
  { pharmacy_id: 3, medicine_id: 4, price: 13.00, stock: 60 },
  { pharmacy_id: 3, medicine_id: 5, price: 5.75, stock: 140 },
  { pharmacy_id: 3, medicine_id: 6, price: 15.50, stock: 25 }, // Low stock
  { pharmacy_id: 3, medicine_id: 7, price: 10.00, stock: 45 }, // Low stock
  { pharmacy_id: 3, medicine_id: 8, price: 11.50, stock: 55 },
  { pharmacy_id: 3, medicine_id: 9, price: 4.25, stock: 190 },
  { pharmacy_id: 3, medicine_id: 10, price: 11.50, stock: 80 },

  // Pharmacy 4 - Pharmacy & Clinic (Butare)
  { pharmacy_id: 4, medicine_id: 1, price: 2.50, stock: 180 },
  { pharmacy_id: 4, medicine_id: 2, price: 3.00, stock: 130 },
  { pharmacy_id: 4, medicine_id: 3, price: 8.50, stock: 90 },
  { pharmacy_id: 4, medicine_id: 4, price: 12.00, stock: 100 },
  { pharmacy_id: 4, medicine_id: 5, price: 5.00, stock: 170 },
  { pharmacy_id: 4, medicine_id: 6, price: 15.00, stock: 8 }, // Low stock
  { pharmacy_id: 4, medicine_id: 7, price: 9.00, stock: 78 },
  { pharmacy_id: 4, medicine_id: 8, price: 10.50, stock: 0 }, // Out of stock
  { pharmacy_id: 4, medicine_id: 9, price: 4.00, stock: 200 },
  { pharmacy_id: 4, medicine_id: 10, price: 11.00, stock: 92 },

  // Pharmacy 5 - East Gate (Kigeme)
  { pharmacy_id: 5, medicine_id: 1, price: 3.00, stock: 85 },  // Low stock
  { pharmacy_id: 5, medicine_id: 2, price: 3.50, stock: 112 },
  { pharmacy_id: 5, medicine_id: 3, price: 9.00, stock: 50 },
  { pharmacy_id: 5, medicine_id: 4, price: 13.00, stock: 75 },
  { pharmacy_id: 5, medicine_id: 5, price: 5.75, stock: 135 },
  { pharmacy_id: 5, medicine_id: 6, price: 16.00, stock: 32 },
  { pharmacy_id: 5, medicine_id: 7, price: 10.50, stock: 60 },
  { pharmacy_id: 5, medicine_id: 8, price: 11.50, stock: 48 },
  { pharmacy_id: 5, medicine_id: 9, price: 4.50, stock: 165 },
  { pharmacy_id: 5, medicine_id: 10, price: 12.00, stock: 70 },

  // Pharmacy 6 - City Pharmacy (Gitarama)
  { pharmacy_id: 6, medicine_id: 1, price: 2.60, stock: 220 },
  { pharmacy_id: 6, medicine_id: 2, price: 3.10, stock: 140 },
  { pharmacy_id: 6, medicine_id: 3, price: 8.40, stock: 65 },
  { pharmacy_id: 6, medicine_id: 4, price: 11.50, stock: 110 },
  { pharmacy_id: 6, medicine_id: 5, price: 5.25, stock: 195 },
  { pharmacy_id: 6, medicine_id: 6, price: 14.75, stock: 5 }, // Low stock
  { pharmacy_id: 6, medicine_id: 7, price: 8.75, stock: 92 },
  { pharmacy_id: 6, medicine_id: 8, price: 10.25, stock: 78 },
  { pharmacy_id: 6, medicine_id: 9, price: 3.90, stock: 240 },
  { pharmacy_id: 6, medicine_id: 10, price: 10.75, stock: 105 },
];

// Rwanda regions
export const RWANDA_REGIONS = [
  { id: 'kigali', name: 'Kigali', pharmacies: [1, 2], medicines: [1, 2, 3, 4, 5, 6, 7, 9] },
  { id: 'southern', name: 'Southern', pharmacies: [3, 4], medicines: [1, 2, 3, 4, 5, 7, 8, 9, 10] },
  { id: 'eastern', name: 'Eastern', pharmacies: [5], medicines: [1, 3, 4, 5, 8, 9, 10] },
  { id: 'western', name: 'Western', pharmacies: [6], medicines: [1, 2, 4, 5, 7, 9, 10] },
  { id: 'northern', name: 'Northern', pharmacies: [], medicines: [1, 2, 4, 5, 9] },
  { id: 'central', name: 'Central', pharmacies: [6], medicines: [1, 2, 3, 4, 5, 7, 8, 9, 10] },
];

// Sample insurance transactions (10 required)
export const INSURANCE_TRANSACTIONS = [
  {
    id: 1,
    patient_id: 'PAT001',
    medicine_name: 'Paracetamol',
    pharmacy_name: 'Green Cross Pharmacy - Kigali',
    amount_covered: 2.50,
    date: '2024-03-20',
    status: 'Approved',
  },
  {
    id: 2,
    patient_id: 'PAT002',
    medicine_name: 'Amoxicillin',
    pharmacy_name: 'Health Plus Pharmacy',
    amount_covered: 8.25,
    date: '2024-03-20',
    status: 'Approved',
  },
  {
    id: 3,
    patient_id: 'PAT003',
    medicine_name: 'Metformin',
    pharmacy_name: 'MediCare Pharmacy - Huye',
    amount_covered: 12.00,
    date: '2024-03-19',
    status: 'Approved',
  },
  {
    id: 4,
    patient_id: 'PAT004',
    medicine_name: 'Ibuprofen',
    pharmacy_name: 'Pharmacy & Clinic - Butare',
    amount_covered: 3.00,
    date: '2024-03-19',
    status: 'Approved',
  },
  {
    id: 5,
    patient_id: 'PAT005',
    medicine_name: 'Omeprazole',
    pharmacy_name: 'East Gate Pharmacy - Kigeme',
    amount_covered: 5.75,
    date: '2024-03-18',
    status: 'Approved',
  },
  {
    id: 6,
    patient_id: 'PAT006',
    medicine_name: 'Cetirizine',
    pharmacy_name: 'City Pharmacy - Gitarama',
    amount_covered: 3.90,
    date: '2024-03-18',
    status: 'Approved',
  },
  {
    id: 7,
    patient_id: 'PAT007',
    medicine_name: 'Amlodipine',
    pharmacy_name: 'Green Cross Pharmacy - Kigali',
    amount_covered: 9.00,
    date: '2024-03-17',
    status: 'Approved',
  },
  {
    id: 8,
    patient_id: 'PAT008',
    medicine_name: 'Ciprofloxacin',
    pharmacy_name: 'Health Plus Pharmacy',
    amount_covered: 10.50,
    date: '2024-03-17',
    status: 'Approved',
  },
  {
    id: 9,
    patient_id: 'PAT009',
    medicine_name: 'Salbutamol',
    pharmacy_name: 'MediCare Pharmacy - Huye',
    amount_covered: 15.50,
    date: '2024-03-16',
    status: 'Approved',
  },
  {
    id: 10,
    patient_id: 'PAT010',
    medicine_name: 'Losartan',
    pharmacy_name: 'Pharmacy & Clinic - Butare',
    amount_covered: 10.50,
    date: '2024-03-16',
    status: 'Approved',
  },
];

// Mock usage trends for analytics (months: Jan-Dec)
export const MEDICINE_USAGE_TRENDS = {
  1: [150, 160, 170, 180, 185, 190, 195, 200, 210, 220, 225, 230], // Paracetamol
  2: [120, 125, 130, 135, 140, 145, 150, 155, 160, 165, 170, 175], // Ibuprofen
  3: [90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145],  // Amoxicillin
  4: [200, 210, 220, 230, 240, 250, 260, 270, 280, 290, 300, 310], // Metformin
  5: [110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165], // Omeprazole
  6: [80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135],    // Salbutamol
  7: [140, 145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195], // Amlodipine
  8: [130, 135, 140, 145, 150, 155, 160, 165, 170, 175, 180, 185], // Losartan
  9: [170, 175, 180, 185, 190, 195, 200, 205, 210, 215, 220, 225], // Cetirizine
  10: [100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155],// Ciprofloxacin
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Helper function to get medicine by ID
export const getMedicineById = (id) => MEDICINES.find(m => m.id === id);

// Helper function to get pharmacy by ID
export const getPharmacyById = (id) => PHARMACIES.find(p => p.id === id);

// Helper function to search medicines by name
export const searchMedicines = (query) => {
  if (!query) return MEDICINES;
  const lower = query.toLowerCase();
  return MEDICINES.filter(m => m.name.toLowerCase().includes(lower));
};

// Helper function to get available medicines
export const getAvailableMedicinesForPharmacy = (pharmacyId) => {
  const inventory = PHARMACY_INVENTORY.filter(inv => inv.pharmacy_id === pharmacyId && inv.stock > 0);
  return inventory.map(inv => ({
    ...getMedicineById(inv.medicine_id),
    price: inv.price,
    stock: inv.stock,
    status: inv.stock < 10 ? 'Low Stock' : 'In Stock',
  }));
};

// Helper function to get medicine price comparison across pharmacies
export const getPriceComparison = (medicineId) => {
  const inventory = PHARMACY_INVENTORY.filter(inv => inv.medicine_id === medicineId && inv.stock > 0);
  return inventory.map(inv => ({
    pharmacy_id: inv.pharmacy_id,
    pharmacy_name: getPharmacyById(inv.pharmacy_id)?.name,
    price: inv.price,
    stock: inv.stock,
    status: inv.stock < 10 ? 'Low Stock' : 'In Stock',
  }));
};

// Simulate prescription AI - return 2-3 random medicines when image is uploaded
export const simulatePrescriptionAI = () => {
  const count = Math.random() > 0.5 ? 2 : 3;
  const shuffled = [...MEDICINES].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// Get usage chart data for a medicine
export const getMedicineUsageData = (medicineId) => {
  const trends = MEDICINE_USAGE_TRENDS[medicineId] || [];
  return {
    labels: MONTHS,
    data: trends,
    medicine: getMedicineById(medicineId),
  };
};

// Get low stock items for a pharmacy
export const getLowStockItems = (pharmacyId) => {
  return PHARMACY_INVENTORY.filter(
    inv => inv.pharmacy_id === pharmacyId && inv.stock < 10 && inv.stock > 0
  ).map(inv => ({
    medicine_name: getMedicineById(inv.medicine_id)?.name,
    stock: inv.stock,
    price: inv.price,
  }));
};

// Get medicine usage by region
export const getMedicineUsageByRegion = (regionId) => {
  const region = RWANDA_REGIONS.find(r => r.id === regionId);
  if (!region) return [];
  return region.medicines.map(id => getMedicineById(id));
};
