
import './App.css';
import Login from './components/Login';
import Signup from './components/Signup';
import Chatbot from './components/Chatbot';
import Homepage from './components/Home/Homepage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import About from './components/About/About';
import LayOut from './LayOut';
import TandC from './components/TandC';
import Users from './components/Users';
import Contact from './components/Contact/Contact';
import SavedMessagesPage from './components/Saved';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route to Home wrapped in LayOut */}
        <Route path="/" element={<LayOut />}>
          <Route index element={<Homepage />} />
          <Route path="users" element={<Users />} />
          <Route path="signup" element={<Signup />} />
          <Route path="login" element={<Login />} />
          <Route path="about" element={<About />} />
          <Route path="TandC" element={<TandC />} />
          <Route path="contact" element={<Contact />} />
          <Route path="saved" element={<SavedMessagesPage />} />
        </Route>

        {/* Chatbot route that is outside of the layout */}
        <Route path="/chatbot" element={<Chatbot />} />
      </Routes>
    </Router>
  );
}

export default App;
