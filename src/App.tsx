import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CredentialsStrip from '@/components/CredentialsStrip';
import AboutDoctor from '@/components/AboutDoctor';
import ConsultationAreas from '@/components/ConsultationAreas';
import Approach from '@/components/Approach';
import ClinicExperience from '@/components/ClinicExperience';
import AppointmentBooking from '@/components/AppointmentBooking';
import GoogleProfile from '@/components/GoogleProfile';
import Faq from '@/components/Faq';
import Timings from '@/components/Timings';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MobileBottomCta from '@/components/MobileBottomCta';

function App() {
  return (
    <div className="min-h-screen bg-warm-white">
      <Header />
      <main>
        <Hero />
        <CredentialsStrip />
        <AboutDoctor />
        <ConsultationAreas />
        <Approach />
        <ClinicExperience />
        <AppointmentBooking />
        <GoogleProfile />
        <Faq />
        <Timings />
        <Contact />
      </main>
      <Footer />
      <MobileBottomCta />
    </div>
  );
}

export default App;
