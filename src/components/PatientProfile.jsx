// components/PatientProfile.jsx
export default function PatientProfile({ patient }) {
  return (
    <div className="profile">
      <img src={patient.profile_picture} className="avatar" />

      <h2>{patient.name}</h2>

      <div className="info">
        <p>
          <strong>DOB:</strong> {patient.date_of_birth}
        </p>
        <p>
          <strong>Gender:</strong> {patient.gender}
        </p>
        <p>
          <strong>Phone:</strong> {patient.phone_number}
        </p>
        <p>
          <strong>Emergency:</strong> {patient.emergency_contact}
        </p>
        <p>
          <strong>Insurance:</strong> {patient.insurance_type}
        </p>
      </div>
    </div>
  );
}
