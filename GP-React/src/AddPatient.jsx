import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addPatient, getPatients } from './dataService';
import './styles.css';

export default function AddPatient() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    id: '', name: '', age: '', dataset: 'TUSB', length: '', status: 'Normal'
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const existingPatients = getPatients();
    
    if (!formData.id.trim()) newErrors.id = "Patient ID is required.";
    else if (existingPatients.some(p => p.id === formData.id)) newErrors.id = "This ID already exists.";
    
    if (!formData.name.trim()) newErrors.name = "Patient Name is required.";
    if (!formData.age || isNaN(formData.age) || formData.age <= 0) newErrors.age = "Enter a valid positive age.";
    if (!formData.length || isNaN(formData.length) || formData.length <= 0) newErrors.length = "Enter a valid recording length in seconds.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      addPatient(formData);
      navigate('/dashboard');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); 
  };

  return (
    <div className="form-page">
      <div className="form-box">
        <h2>Add Patient Scan</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <input type="text" name="id" placeholder="Patient ID (e.g., P-103)" 
              className={`input-field ${errors.id ? 'input-error' : ''}`} onChange={handleChange} />
            {errors.id && <span className="error-text">{errors.id}</span>}
          </div>
          <div className="input-group">
            <input type="text" name="name" placeholder="Patient Full Name" 
              className={`input-field ${errors.name ? 'input-error' : ''}`} onChange={handleChange} />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          <div className="input-group">
            <input type="number" name="age" placeholder="Patient Age" 
              className={`input-field ${errors.age ? 'input-error' : ''}`} onChange={handleChange} />
            {errors.age && <span className="error-text">{errors.age}</span>}
          </div>
          <div className="input-group">
            <input type="number" name="length" placeholder="EEG Recording Length (Seconds)" 
              className={`input-field ${errors.length ? 'input-error' : ''}`} onChange={handleChange} />
            {errors.length && <span className="error-text">{errors.length}</span>}
          </div>
          <div className="input-group">
            <label className="input-label">Select Dataset</label>
            <select name="dataset" className="input-field" value={formData.dataset} onChange={handleChange}>
              <option value="TUSB">TUSB Dataset</option>
              <option value="CHB-MIT">CHB-MIT Dataset</option>
            </select>
          </div>
          <div className="input-group">
            <label className="input-label">Detection Status</label>
            <select name="status" className="input-field" value={formData.status} onChange={handleChange}>
              <option value="Normal">Normal</option>
              <option value="Seizure">Seizure Detected</option>
            </select>
          </div>
          <div className="action-buttons mt-1">
            <button type="submit" className="primary-btn">Save Record</button>
            <button type="button" onClick={() => navigate('/dashboard')} className="secondary-btn">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}