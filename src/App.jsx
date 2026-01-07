import { Routes, Route } from "react-router";
import MainLayout from "./layouts/MainLayout";
import ProtectedLayout from "./layouts/ProtectedLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import Event from "./pages/Event";
import UpdateEventForm from "./components/UpdateEventForm";
import UserList from "./components/UserList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<UserList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ProtectedLayout />}>
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<Event />} />
          <Route path="/events/:id" element={<UpdateEventForm />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
