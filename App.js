import React, { useState } from "react";
import "./App.css";

function App() {
  const events = [
    {
      title: "Tech Expo 2025",
      date: "10 Dec",
      venue: "Main Auditorium",
      desc: "A grand showcase of modern technology innovations."
    },
    {
      title: "AI Workshop",
      date: "15 Dec",
      venue: "Lab 312",
      desc: "Hands-on workshop on Artificial Intelligence and ML concepts."
    },
    {
      title: "Freshers Meetup",
      date: "20 Dec",
      venue: "Seminar Hall",
      desc: "A friendly meetup for the new batch to interact and network."
    }
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const openModal = (event) => {
    setSelectedEvent(event);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedEvent(null);
  };

  return (
    <div className="page">
      <h1 className="heading">🔥 Upcoming Events</h1>

      <div className="event-list">
        {events.map((e, i) => (
          <div className="event-card" key={i} onClick={() => openModal(e)}>
            <h3>{e.title}</h3>
            <p>{e.date}</p>
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>{selectedEvent.title}</h2>
            <p><b>📅 Date:</b> {selectedEvent.date}</p>
            <p><b>📍 Venue:</b> {selectedEvent.venue}</p>
            <p><b>📘 Description:</b> {selectedEvent.desc}</p>
            <button className="close-btn" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
