const INITIAL_DATA = [
  { id: "P-101", name: "Ahmed Ali", age: 45, dataset: "TUSB", status: "Normal", length: 1200 },
  { id: "P-102", name: "Sara Hassan", age: 32, dataset: "TUSB", status: "Seizure", length: 3400 }
];

// ==========================================
// PATIENT MANAGEMENT FUNCTIONS
// ==========================================

export const getPatients = () => {
  const data = localStorage.getItem('eeg_patients');
  if (!data) {
    localStorage.setItem('eeg_patients', JSON.stringify(INITIAL_DATA));
    return INITIAL_DATA;
  }
  return JSON.parse(data);
};

export const getPatientById = (id) => {
  const patients = getPatients();
  return patients.find(p => p.id === id);
};

export const addPatient = (patient) => {
  const patients = getPatients();
  patients.push(patient);
  localStorage.setItem('eeg_patients', JSON.stringify(patients));
};

export const updatePatient = (updatedPatient) => {
  const patients = getPatients();
  const index = patients.findIndex(p => p.id === updatedPatient.id);
  if (index !== -1) {
    patients[index] = updatedPatient;
    localStorage.setItem('eeg_patients', JSON.stringify(patients));
  }
};

export const deletePatient = (id) => {
  let patients = getPatients();
  patients = patients.filter(p => p.id !== id);
  localStorage.setItem('eeg_patients', JSON.stringify(patients));
};

// ==========================================
// DOCTOR AUTH & PROFILE FUNCTIONS
// ==========================================

export const registerDoctor = (name, email, password, phone, specialty, hospital) => {
  const doctors = JSON.parse(localStorage.getItem('eeg_doctors')) || [];
  
  // Check if the email is already used
  if (doctors.some(doc => doc.email === email)) {
    return { success: false, message: "This email is already registered." };
  }
  
  // Save the new doctor with ALL fields
  doctors.push({ name, email, password, phone, specialty, hospital });
  localStorage.setItem('eeg_doctors', JSON.stringify(doctors));
  return { success: true };
};

export const loginDoctor = (email, password) => {
  const doctors = JSON.parse(localStorage.getItem('eeg_doctors')) || [];
  
  // Find a doctor that matches BOTH email and password
  const doctor = doctors.find(doc => doc.email === email && doc.password === password);
  
  if (doctor) {
    // Save their active session
    localStorage.setItem('active_doctor', JSON.stringify({ name: doctor.name, email: doctor.email }));
    return { success: true, doctor };
  }
  
  return { success: false, message: "Invalid email or password." };
};

export const logoutDoctor = () => {
  localStorage.removeItem('active_doctor');
};

export const getActiveDoctorSession = () => {
  return JSON.parse(localStorage.getItem('active_doctor'));
};

export const getDoctorProfile = (email) => {
  const doctors = JSON.parse(localStorage.getItem('eeg_doctors')) || [];
  return doctors.find(doc => doc.email === email);
};

export const updateDoctorProfile = (originalEmail, updatedData) => {
  let doctors = JSON.parse(localStorage.getItem('eeg_doctors')) || [];
  const index = doctors.findIndex(doc => doc.email === originalEmail);
  
  if (index !== -1) {
    // Check if they are trying to change their email to one that already exists
    if (originalEmail !== updatedData.email && doctors.some(d => d.email === updatedData.email)) {
      return { success: false, message: "This email is already in use by another account." };
    }
    
    // Merge the old data (like password) with the new updated data
    doctors[index] = { ...doctors[index], ...updatedData };
    localStorage.setItem('eeg_doctors', JSON.stringify(doctors));
    
    // Update their active session in case they changed their name or email
    localStorage.setItem('active_doctor', JSON.stringify({ name: updatedData.name, email: updatedData.email }));
    return { success: true };
  }
  return { success: false, message: "Doctor account not found." };
};