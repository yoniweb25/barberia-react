import React, { useState } from 'react'
import './schedule.css'

export const Schedule = () => {
  const [selectedTurno, setSelectedTurno] = useState(null);
  const [blockedTurnos,setBlockedTurnos] = useState([]);

  const scheduleData = [
  {
    day: "Lunes",
    turnos: ["09:00 - 10:00", "10:00 - 11:00", "16:00 - 17:00"]
  },
  {
    day: "Martes",
    turnos: ["09:00 - 10:00", "15:00 - 16:00"]
  },
  {
    day: "Miércoles",
    turnos: ["10:00 - 11:00", "17:00 - 18:00"]
  }
];

  return (
   <div className="schedule">
      <h2 className="schedule-title">Horarios disponibles</h2>

      {scheduleData.map((item) => (
        <div key={item.day} className="schedule-day">
          <h3>{item.day}</h3>

          <div className="schedule-turnos">
            {item.turnos.map((turno, idx) => (
              <button
                key={idx}
                className={`turno-btn ${
                  selectedTurno === `${item.day} ${turno}`
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setSelectedTurno(`${item.day} ${turno}`)
                }
              >
                {turno}
              </button>
            ))}
          </div>
        </div>
      ))}

      {selectedTurno && (
        <p className="turno-seleccionado">
          Turno seleccionado: <strong>{selectedTurno}</strong>
        </p>
      )}
    </div>
    
  )
}
