import { useState, useEffect } from "react";
import EventForm from "../components/EventForm";
import EventsList from "../components/EventsList";
import UpdateEventForm from "../components/UpdateEventForm";
import axios from "axios";

import { useParams } from "react-router";

function Events() {
  const [events, setEvents] = useState([]);

  const [selectedEvent, setSelectedEvent] = useState(null);

  const token = localStorage.getItem("token");
  const { id } = useParams();

  function handleSelectedEvent(event) {
    //setSelectedEvent(event);
    setSelectedEvent((cur) => (cur?.id === event?.id ? null : event));
  }

  function handleDeleteEvents(id) {
    axios
      .delete(`http://localhost:3001/api/events/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(setEvents((events) => events.filter((event) => event.id !== id)));
  }

  useEffect(() => {
    axios
      .get(`http://localhost:3001/api/events`)
      .then((res) => setEvents(res.data.results))
      .catch(console.error);
  }, []);

  return (
    <>
      <EventForm setEvents={setEvents} />
      <EventsList
        events={events}
        onDeleteEvent={handleDeleteEvents}
        onSelection={handleSelectedEvent}
        selectedEvent={selectedEvent}
      />
      {selectedEvent && (
        <UpdateEventForm
          selectedEvent={selectedEvent}
          setSelectedEvent={setSelectedEvent}
          setEvents={setEvents}
        />
      )}
    </>
  );
}

export default Events;
