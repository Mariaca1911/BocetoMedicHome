import { useState } from "react";
import Header from "./components/Header";
import Landing from "./pages/Landing";
import Servicios from "./pages/Servicios";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contacto";
import Tienda from "./pages/Tienda";
import Citas from "./pages/Citas";
import LoginDoctor from "./pages/doctor/LoginDoctor";
import DashboardDoctor from "./pages/doctor/DashboardDoctor";
import LoginPaciente from "./pages/paciente/LoginPaciente";
import DashboardPaciente from "./pages/paciente/DashboardPaciente";

export default function App() {
  const [page, setPage] = useState("landing");
  const [doctorLoggedIn, setDoctorLoggedIn] = useState(false);
  const [pacienteLoggedIn, setPacienteLoggedIn] = useState(false);
  const navigate = (p) => { setPage(p); window.scrollTo(0, 0); };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#F7F9FC", color: "#0F1624", minHeight: "100vh" }}>
      {!doctorLoggedIn && !pacienteLoggedIn && <Header navigate={navigate} page={page} />}
      {!doctorLoggedIn && !pacienteLoggedIn && (
        <>
          {page === "landing"        && <Landing   navigate={navigate} />}
          {page === "servicios"      && <Servicios navigate={navigate} />}
          {page === "nosotros"       && <Nosotros  navigate={navigate} />}
          {page === "contacto"       && <Contacto  navigate={navigate} />}
          {page === "tienda"         && <Tienda    navigate={navigate} />}
          {page === "citas"          && <Citas     navigate={navigate} />}
          {page === "loginDoctor"    && <LoginDoctor   onLogin={() => setDoctorLoggedIn(true)}  navigate={navigate} />}
          {page === "loginPaciente"  && <LoginPaciente onLogin={() => setPacienteLoggedIn(true)} navigate={navigate} />}
        </>
      )}
      {doctorLoggedIn   && <DashboardDoctor  onLogout={() => { setDoctorLoggedIn(false);  navigate("landing"); }} />}
      {pacienteLoggedIn && <DashboardPaciente onLogout={() => { setPacienteLoggedIn(false); navigate("landing"); }} />}
    </div>
  );
}
