// components/VitalsCards.jsx
export default function VitalsCards({ latest }) {
  return (
    <div className="vitals">
      <div className="vital-card blue">
        <p>Respiratory Rate</p>
        <h2>{latest.respiratory_rate.value} bpm</h2>
      </div>

      <div className="vital-card pink">
        <p>Temperature</p>
        <h2>{latest.temperature.value}°F</h2>
      </div>

      <div className="vital-card red">
        <p>Heart Rate</p>
        <h2>{latest.heart_rate.value} bpm</h2>
      </div>
    </div>
  );
}
