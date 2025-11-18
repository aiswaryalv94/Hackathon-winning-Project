import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./HomePage";
import Layout from "./Layout";
import Course from "./Course";
import Contact from "./Contact";
import UserLogin from "./UserLogin";
import UserRegistration from "./UserRegistration";
import AboutPage from "./About";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<Course />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<AboutPage />} />

          {/* You can add more routes like this */}
          {/* <Route path="/about" element={<AboutPage />} /> */}
        </Route>
        <Route path="/login" element={<UserLogin />} />
        <Route path="/register" element={<UserRegistration />} />
      </Routes>
    </>
  );
}

export default App;
