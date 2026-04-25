import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPatients, deletePatient, getActiveDoctorSession } from './dataService';
import './styles.css';

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();

  // Load data and protect the route
  useEffect(() => {
    const session = getActiveDoctorSession();
    if (!session) {
      navigate('/login');
      return;
    }
    setPatients(getPatients());
  }, [navigate]);

  // Handle patient deletion with confirmation
  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to permanently delete data for ${name} (${id})?`)) {
      deletePatient(id);
      setPatients(getPatients()); // Refresh the table after deletion
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Doctor Dashboard</h1>
          <p className="subtitle">Manage patient EEG scans and detection results</p>
        </div>
        {/* The Profile button is now in the Navbar, leaving only the Add Patient action here */}
        <button onClick={() => navigate('/add-patient')} className="primary-btn small-btn">
          + Add Patient
        </button>
      </div>
      
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Dataset</th>
              <th>Length</th>
              <th>Detection Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr>
                <td colSpan="7" style={{textAlign: 'center', padding: '3rem', color: '#64748b'}}>
                  No patient data found. Click "+ Add Patient" to start.
                </td>
              </tr>
            ) : (
              patients.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.id}</strong></td>
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td><span className="badge-dataset">{p.dataset}</span></td>
                  <td>{p.length}s</td>
                  <td>
                    <span className={p.status === 'Seizure' ? 'alert-text' : 'normal-text'}>
                      {p.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons" style={{ gap: '0.5rem' }}>
                      <button onClick={() => navigate(`/edit-patient/${p.id}`)} className="secondary-btn small-btn">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(p.id, p.name)} className="danger-btn small-btn">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}