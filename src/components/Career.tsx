import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical Intern</h4>
                <h5>BSPHCL, Patna</h5>
              </div>
              <h3>Dec 2025 – Jan 2026</h3>
            </div>
            <p>
              Assisting in power system operations, monitoring, and technical
              data analysis.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Industrial Intern</h4>
                <h5>SCADA Bhawan, Patna</h5>
              </div>
              <h3>Jun 2025 – Jul 2025</h3>
            </div>
            <p>
              Studied SCADA systems and industrial automation processes.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Network Security Intern</h4>
                <h5>Cisco</h5>
              </div>
              <h3>Jan 2025 – Feb 2025</h3>
            </div>
            <p>
              Gained understanding of networking fundamentals and core security
              concepts.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Science Intern</h4>
                <h5>RCPL, Kanpur</h5>
              </div>
              <h3>Jan 2024 – Mar 2024</h3>
            </div>
            <p>
              Performed data analysis, visualization, and basic machine learning
              modeling.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
