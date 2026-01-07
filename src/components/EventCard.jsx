import { Link } from "react-router";

function EventCard({ event, onDeleteEvent, onSelection, selectedEvent }) {
  const isSelected = selectedEvent?.id === event.id;

  return (
    <div
      className={
        isSelected
          ? "p-2 grid gap-2 bg-slate-600 rounded"
          : "p-2 grid gap-2 bg-slate-800 rounded"
      }
    >
      <p>Title: {event.title}</p>
      <p>Location: {event.location}</p>
      <p>Date: {new Date(event.date).toDateString()}</p>
      <Link to={`/events/${event.id}`}>View More</Link>
      <button className="bg-amber-800" onClick={() => onDeleteEvent(event.id)}>
        Delete
      </button>
      <button className="bg-amber-800" onClick={() => onSelection(event)}>
        {isSelected ? "Edit" : "Update"}
      </button>
    </div>
  );
}

export default EventCard;
