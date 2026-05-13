import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Login from "./pages/login";
import Home from "./pages/Home";
import MentorForm from "./pages/Mentor/MentorForm";
import ModeratorDashboard from "./pages/Moderator/ModeratorDashboard";
import OfficerDashboard from "./pages/Officer/OfficerDashboard";
import ProjectInfo from "./pages/ProjectInfo";

function App() {
  return (
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/mentor" element={<MentorForm />} />
        <Route path="/moderator" element={<ModeratorDashboard />} />
        <Route path="/officer" element={<OfficerDashboard />} />
        <Route path="/project-info" element={<ProjectInfo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;