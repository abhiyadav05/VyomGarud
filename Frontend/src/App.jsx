import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Capabilities from './components/Capabilities';
import Highlights from './components/Highlights';
import Contact from './components/Contact';

function App() {
  const [contactFormData, setContactFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', contactFormData);
    setFormSubmitted(true);
    setContactFormData({ name: '', email: '', organization: '', message: '' });

    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  const handleExplore = () => {
    const capabilitiesSection = document.getElementById('capabilities');
    capabilitiesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewCapabilities = () => {
    const capabilitiesSection = document.getElementById('capabilities');
    capabilitiesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewSpecs = () => {
    const highlightsSection = document.getElementById('highlights');
    highlightsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Hero onExplore={handleExplore} onViewCapabilities={handleViewCapabilities} />
      <About />
      <Capabilities id="capabilities" />
      <Highlights id="highlights" />
      <Contact
        formData={contactFormData}
        setFormData={setContactFormData}
        onSubmit={handleContactSubmit}
        formSubmitted={formSubmitted}
        onViewSpecs={handleViewSpecs}
      />
    </div>
  );
}

export default App;
