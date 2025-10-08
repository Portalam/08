import React, { useState } from "react";
import "./App.css";

function App() {
  const [selectedPage, setSelectedPage] = useState("Home");
  const [showDoAndDonots, setShowDoAndDonots] = useState(false);

  const handleNavClick = (page) => {
    setSelectedPage(page);
    setShowDoAndDonots(false); // Reset when navigating
  };

  const handleGetStarted = () => {
    setShowDoAndDonots(true);
  };

  return (
    <div className="app-container">
      {/* 🌟 Top Header */}
      <header className="header">
        <div className="header-left">
          <img
            src="/images/primary.png"
            alt="College Logo"
            className="college-logo"
          />
          <h2>P.S.R Engineering College</h2>
        </div>

        <div className="header-center">
          <img src="/images/DST.png" alt="DST Logo" className="dst-logo" />
          <h3>DEPARTMENT OF SCIENCE & TECHNOLOGY</h3>
        </div>

        <div className="header-right">
          <h4>
            Livelihood Enhancement of Rural SC Community <br />
            People Engaged in Firecracker Factories
          </h4>
          <p>File No.: DST/SEED/SCSP/STI/2022/1040</p>
        </div>
      </header>

      {/* 🧭 Navigation Bar */}
      <nav className="navbar">
        <ul>
          {[
            "Home",
            "Sanction Order",
            "Workers Data",
            "Programs Conducted",
            "Materials",
            "PSR STI Hub",
            "Helpline",
            "DoAndDonots",
          ].map((item) => (
            <li
              key={item}
              className={selectedPage === item ? "active" : ""}
              onClick={() => handleNavClick(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>

      {/* 📄 Main Content */}
      <main className="content">
        {/* 🏠 HOME PAGE */}
        {selectedPage === "Home" && !showDoAndDonots && (
          <>
            <div className="text-section">
              <h3>Overview :</h3>
              <div>
                <p className="mt-3">
                  The project “Science Technology and Innovation (STI) Hub for
                  Livelihood Enhancement of Rural SC Communities Engaged in
                  Firecracker Factories near Sivakasi” is designed to address the
                  occupational hazards, health issues, and socio-economic
                  challenges faced by marginalized Scheduled Caste (SC)
                  communities employed in the firecracker industries of Sivakasi,
                  Tamil Nadu. Sivakasi is globally known for its firecracker
                  production, yet the workers—mostly from SC groups—are exposed
                  to dangerous chemicals, frequent fire accidents, poor hygiene,
                  malnutrition, and limited livelihood options. On average, they
                  earn only about ₹8,000 per month, with highly unstable working
                  conditions. The project establishes an STI Hub to serve as a
                  center for safety interventions, health monitoring, and
                  knowledge transfer. Workers are supported in improving their
                  occupational safety and life standards. By integrating science,
                  technology, and community engagement, the project seeks to
                  reduce accidents, enhance awareness of safety and hygiene, and
                  improve health outcomes.
                </p>
              </div>
              <button className="get-started" onClick={handleGetStarted}>
                GET STARTED
              </button>
            </div>

            <div className="image-section">
              <img src="/images/side-logo.png" alt="Sivakasi Map" />
            </div>
          </>
        )}

        {/* 📘 Do and Don’ts PDF (from GET STARTED) */}
        {selectedPage === "Home" && showDoAndDonots && (
          <div className="pdf-viewer">
            <h2 className="pdf-title">Do and Don’ts</h2>
            <iframe
              src="/pdfs/hp.pdf"
              title="Do and Don’ts PDF"
              width="100%"
              height="100%"
            ></iframe>
          </div>
        )}

        {/* 📄 Sanction Order */}
        {selectedPage === "Sanction Order" && (
          <div className="pdf-viewer">
            <iframe
              src="/pdfs/SanctionOrder1.pdf"
              title="Sanction Order PDF"
              width="100%"
              height="100%"
            ></iframe>
          </div>
        )}

        {/* 👷‍♂️ Workers Data (Excel) */}
        {selectedPage === "Workers Data" && (
          <div className="excel-viewer">
            <iframe
              src="https://view.officeapps.live.com/op/embed.aspx?src=https://yourdomain.com/excels/WorkersData.xlsx"
              title="Workers Data Excel"
              width="100%"
              height="100%"
            ></iframe>
          </div>
        )}

        { /* 📅 Programs Conducted Page */}
        {selectedPage === "Helpline" && (
          <div className="pdf-viewer">
            <iframe
              src="/pdfs/Helpline1.pdf"
              title="Helpline PDF"
              width="100%"
              height="100%"
            ></iframe>
          </div>
        )}

        {/* ⚠️ Do and Donots Page (From Navbar) */}
        {selectedPage === "DoAndDonots" && (
          <div className="pdf-viewer">
            <iframe
              src="/pdfs/DoAndDonots.pdf"
              title="Do and Donots PDF"
              width="100%"
              height="100%"
            ></iframe>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
