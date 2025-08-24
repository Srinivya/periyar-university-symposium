import RegistrationForm from "./components/RegistrationForm";
import "./styles/App.css";
import logo from "./assets/Periyar_University_logo.png";
import founder from "./assets/periyar.jpg";

function App() {
  return (
    <div className="app-container">
      {/* Top mottos */}
      <div className="top-bar">
        <span className="motto-left">அறிவால் விளையும் உலகு</span>
        <span className="motto-right">Wisdom Maketh the World</span>
      </div>

      {/* Header */}
      <header className="header">
        <div className="header-left">
          <img src={logo} alt="Periyar University Logo" className="logo" />
          <div className="college-text">
            <h1 className="university-name">பெரியார் பல்கலைக்கழகம்</h1>
            <h2 className="university-name">அரசு பல்கலைக்கழகம், சேலம்.</h2>
            <h1 className="university-name">PERIYAR UNIVERSITY</h1>
            <p className="university-info">
              Accredited by NAAC with 'A++' Grade - State University <br />
              NIRF Rank 56 - State Public University Rank 25 <br />
              Salem-636011, Tamil Nadu, India.
            </p>
          </div>
        </div>
        <div className="header-right">
          <img src={founder} alt="Founder" className="founder" />
        </div>
      </header>

      <h2 className="page-title">Symposium Registration</h2>

      <RegistrationForm />
    </div>
  );
}

export default App;
