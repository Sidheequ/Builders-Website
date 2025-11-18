import Navbar from './components/Navbar/Navbar';
import './App.css';
import Home from './components/Home/Home';
import Company from './components/Company/Company';
import Projects from './components/Projects/Projects';
import UpcomingProjects from './components/UpcomingProjects/UpcomingProjects';
import {Routes, Route} from 'react-router-dom'
import Main from '../src/components/Home/main'
import NotFound from './components/Not found/NotFound';
function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/home" element={<Home />} />
        <Route path="/company" element={<Company />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/upcoming-projects" element={<UpcomingProjects />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
