import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Election from './components/Election';
import VoterRegistration from './components/VoterRegistration';
import Results from './components/Results';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import { FaVoteYea } from "react-icons/fa";
import { Menu, X, ThumbsUp } from "lucide-react";
import About from './components/About';
import Candiadates from './components/Candiadates';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import Chatbot from './components/Chatboat';
import VotingMachine from './components/VotingMachine ';
import Registration from './components/Registration';
import VoterInfo from './components/VoterInfo';


// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './pages/Home';
// import About from './pages/About';
// import Elections from './pages/Elections';
// import VoterRegistration from './pages/VoterRegistration';
// import Candidates from './pages/Candidates';
// import Results from './pages/Results';
// import Contact from './pages/Contact';
// import AdminPanel from './pages/AdminPanel';

function App() {
  return (
     <Router>
      <div className="min-h-screen flex flex-col">
        <Routes>
          <Route path="/admin/*" element={<AdminPanel />} />
          <Route path="/*" element={
            <>
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home/>} />
                  <Route path="/about" element={<About />} />
                  <Route path="/elections" element={<Election/>} />
                  <Route path="/voter-registration" element={<VoterRegistration />} />
                  <Route path="/candidates" element={<Candiadates />} />
                  <Route path="/results" element={<Results />} />
                  <Route path="/contact" element={<Contact />} /> 
                   <Route path="/voting-machine" element={<VotingMachine/>} /> 
                   <Route path="/registration" element={<Registration/>} /> 
                   <Route path="/information" element={<VoterInfo/>} /> 
                </Routes>
              </main>
              <Footer />
              <Chatbot />   {/* ✅ Chatbot here */}
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;