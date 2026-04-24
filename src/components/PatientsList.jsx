// components/PatientsList.jsx
export default function PatientsList({ selected }) {
  return (
    <div>
      <h3>Patients</h3>

      <div className="patient-item active">
        <img src={selected.profile_picture} />
        <div>
          <p>{selected.name}</p>
          <small>
            {selected.gender}, {selected.age}
          </small>
        </div>
      </div>
    </div>
  );
}
