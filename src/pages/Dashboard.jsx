import { useEffect, useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import PatientsList from "../components/PatientsList";
import DiagnosisChart from "../components/DiagnosisChart";
import VitalsCards from "../components/VitalsCards";
import PatientProfile from "../components/PatientProfile";
import "../styles/dashboard.css";

const getPatients = async () => {
  const encoded = btoa("coalition:skills-test");

  const res = await fetch(
    "https://fedskillstest.coalitiontechnologies.workers.dev",
    {
      headers: {
        Authorization: `Basic ${encoded}`,
      },
    }
  );

  if (!res.ok) throw new Error("API failed");

  return res.json();
};

export default function Dashboard() {
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    getPatients().then((data) => {
      const jessica = data.find((p) => p.name === "Jessica Taylor");
      setPatient(jessica);
    });
  }, []);

  if (!patient) return <div>Loading...</div>;

  return (
    <div className="page-wrapper">
    <Header />
    <div className="layout">
      {/* <Sidebar /> */}

      <div className="patients-panel">
        <PatientsList selected={patient} />
      </div>

      <div className="main-panel">
        <DiagnosisChart data={patient.diagnosis_history} />
        <VitalsCards latest={patient.diagnosis_history.at(-1)} />
      </div>

      <div className="profile-panel">
        <PatientProfile patient={patient} />
      </div>
    </div>
    </div>
  );
}
