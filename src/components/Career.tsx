import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Developer</h4>
                <h5>Self-Employed</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built and deployed freelance projects for real-world clients,
              gaining hands-on experience in scalable architecture. Notable
              project: PayDay – a full-stack investment tracking platform with
              wallet & payment integrations using React, Flask, and MongoDB.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Development Intern</h4>
                <h5>Live Stream Technologies – Coimbatore</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Gained practical experience in web development using Python and
              MySQL. Assisted in building dynamic websites and acquired
              foundational skills in database management and backend programming.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>ABT Business Solutions – Coimbatore</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Designing, developing, and deploying web-based IT solutions using
              React, Node.js, and MySQL. Integrating Azure & AWS cloud services
              to ensure scalability, security, and high availability across
              enterprise applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
