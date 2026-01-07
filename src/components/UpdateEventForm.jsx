import axios from "axios";
import { useParams } from "react-router";
import { useEffect, useState } from "react";

function UpdateEventForm({ selectedEvent, setSelectedEvent, setEvents }) {
  const token = localStorage.getItem("token");
  const [values, setValues] = useState({
    title: "",
    description: "",
    location: "",
  });
  setSelectedEvent({
    title: "",
    description: "",
    location: "",
  });

  const id = useParams;

  useEffect(() => {
    axios
      .get(`http://localhost:3001/api/events/${id}`)
      .then((res) => setSelectedEvent(res.data))
      .catch(console.error);
  }, []);

  function handleOnchange(event) {
    setSelectedEvent({ ...event, name: event.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    axios
      .put(`http://localhost:3001/api/events/${id}`, selectedEvent, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      })
      .then((res) => console.log(res.data))

      .catch(console.error);
  }

  return (
    <div className="flex justify-end items-end">
      <form
        className="p-4 grid gap-2 w-100 justify-center items-center"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="title"
          className="border border-gray-500 px-2 py-1"
          placeholder="Enter Title"
          value={selectedEvent.title}
          onChange={handleOnchange}
        />
        <input
          type="text"
          name="description"
          className="border border-gray-500 px-2 py-1"
          placeholder="Enter Description"
          value={selectedEvent.description}
          onChange={handleOnchange}
        />
        <input
          type="text"
          name="location"
          className="border border-gray-500 px-2 py-1"
          placeholder="Enter Location"
          value={selectedEvent.location}
          onChange={handleOnchange}
        />
        <input
          type="submit"
          value="Save Event"
          className="border border-gray-500 px-2 py-1 bg-slate-800 text-white"
        />
      </form>
    </div>
  );
}

export default UpdateEventForm;
