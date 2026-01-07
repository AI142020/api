import EventCard from "./EventCard";

function EventsList({ events, onDeleteEvent, onSelection, selectedEvent }) {
  return (
    <div className="grid grid-cols-3 p-4 gap-4">
      {events.map((event) => {
        return (
          <EventCard
            key={event.id}
            event={event}
            onDeleteEvent={onDeleteEvent}
            onSelection={onSelection}
            selectedEvent={selectedEvent}
          />
        );
      })}
    </div>
  );
}

export default EventsList;
