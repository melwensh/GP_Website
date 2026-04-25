import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPatientById, updatePatient } from './dataService';
import './styles.css';

export default function EditPatient() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    id: '', name: '', age: '', dataset: '', length: '', status: ''
  });

  useEffect(() => {
    const patient = getPatientById(id);
    if (patient) setFormData(patient);
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePatient(formData);
    navigate('/dashboard');
  };

  return (
    <div className="form-page">
      <div className="form-box">
        <h2>Edit Patient: {formData.id}</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Patient Name</label>
            <input type="text" value={formData.name} className="input-field" required
              onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="input-group">
             <label className="input-label">Age</label>
            <input type="number" value={formData.age} className="input-field" required
              onChange={e => setFormData({...formData, age: e.target.value})} />
          </div>
          <div className="input-group">
            <label className="input-label">Recording Length (s)</label>
            <input type="number" value={formData.length} className="input-field" required
              onChange={e => setFormData({...formData, length: e.target.value})} />
          </div>
          <div className="input-group">
            <label className="input-label">Detection Status</label>
            <select value={formData.status} className="input-field" onChange={e => setFormData({...formData, status: e.target.value})}>
              <option value="Normal">Normal</option>
              <option value="Seizure">Seizure</option>
            </select>
          </div>
          <div className="action-buttons mt-1">
            <button type="submit" className="primary-btn">Update Data</button>
            <button type="button" onClick={() => navigate('/dashboard')} className="secondary-btn">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}