import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Election from "./components/Election";
import VoterRegistration from "./components/VoterRegistration";
import Results from "./components/Results";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import { FaVoteYea } from "react-icons/fa";
import { Menu, X, ThumbsUp } from "lucide-react";
import About from "./components/About";
import Candiadates from "./components/Candiadates";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";
import Chatbot from "./components/Chatboat";
import VotingMachine from "./components/VotingMachine ";
import Registration from "./components/Registration";
import VoterInfo from "./components/VoterInfo";
import StateElection from "./components/Election/StateElection";
import PrimeElection from "./components/Election/PredincialeElection";
import CitycouncilElection from "./components/Election/CitycouncilElection";
import CompleteStateEleciton from "./components/Election/CompleteStateEleciton";
import CompleteCitycouncil from "./components/Election/CompleteCitycouncil.";
import SarahJhonson from "./components/Profile/SarahJhonson";
import MichealRobersts from "./components/Profile/MichealRobersts";
import EmilyChen from "./components/Profile/EmilyChen";
import JeniferMartinez from "./components/Profile/jeniferMartinez";
import DavidThompson from "./components/Profile/DavidThompson";
import AishaKhan from "./components/Profile/AishaKhan";
import AliceBroun from "./components/Profile/AliceBroun";
import JohnDavis from "./components/Profile/JohnDavis";
import MariaLopez from "./components/Profile/MariaLopez";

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
          <Route
            path="/*"
            element={
              <>
                <Navbar />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/elections" element={<Election />} />
                    <Route
                      path="/voter-registration"
                      element={<VoterRegistration />}
                    />
                    <Route path="/candidates" element={<Candiadates />} />
                    <Route path="/results" element={<Results />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/voting-machine" element={<VotingMachine />} />
                    <Route path="/registration" element={<Registration />} />
                    <Route path="/information" element={<VoterInfo />} />
                    <Route
                      path="/elections/state-election-2025"
                      element={<StateElection />}
                    />
                    <Route
                      path="/elections/presidential-2025"
                      element={<PrimeElection />}
                    />
                    <Route
                      path="/elections/city-council-2025"
                      element={<CitycouncilElection />}
                    />
                    <Route
                      path="results/senate-2024"
                      element={<CompleteStateEleciton />}
                    />
                    <Route
                      path="/results/municipal-2024"
                      element={<CompleteCitycouncil />}
                    />
                    <Route
                      path="/candidates/sarah-johnson"
                      element={<SarahJhonson />}
                    />
                    <Route
                      path="/candidates/michael-roberts"
                      element={<MichealRobersts />}
                    />
                    <Route
                      path="/candidates/emily-chen"
                      element={<EmilyChen />}
                    />
                    <Route
                      path="/candidates/jennifer-martinez"
                      element={<JeniferMartinez />}
                    />
                    <Route
                      path="/candidates/david-thompson"
                      element={<DavidThompson />}
                    />
                    <Route
                      path="/candidates/aisha-khan"
                      element={<AishaKhan />}
                    />
                    <Route
                      path="/candidates/alice-brown"
                      element={<AliceBroun />}
                    />
                    <Route
                      path="/candidates/john-davis"
                      element={<JohnDavis />}
                    />
                    <Route
                      path="/candidates/maria-lopez"
                      element={<MariaLopez />}
                    />
                  </Routes>
                </main>
                <Footer />
                <Chatbot /> {/* ✅ Chatbot here */}
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
