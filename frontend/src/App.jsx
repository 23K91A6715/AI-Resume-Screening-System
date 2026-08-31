import { useState } from "react";
import "./App.css";

function App() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeResume = async () => {
    if (!resume || !jobDescription.trim()) {
      alert("Please upload your resume and enter a job description.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", resume);

      const uploadResponse = await fetch(
        "https://ai-resume-screening-system-tb09.onrender.com/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadResponse.json();

      const matchResponse = await fetch(
        "https://ai-resume-screening-system-tb09.onrender.com/match",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resume_text: uploadData.text,
            job_description: jobDescription,
          }),
        }
      );

      const matchData = await matchResponse.json();

      setResult({
        resumeScore: uploadData.analysis.resume_score,
        skills: uploadData.analysis.skills,
        matchPercentage: matchData.match_percentage,
        matchedSkills: matchData.matched_skills,
        missingSkills: matchData.missing_skills,
        suggestions: matchData.suggestions || [],
      });
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Make sure the backend is running.");
    }

    setLoading(false);
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">AI</div>
          <div>
            <h2>ResumeAI</h2>
            <span>Smart Resume Screening</span>
          </div>
        </div>

        <div className="nav-status">
          <span className="status-dot"></span>
          AI Engine Online
        </div>
      </nav>


      {/* HERO */}
      <section className="hero">

        <div className="hero-content">

          <div className="hero-badge">
            ✨ AI-Powered Resume Analysis
          </div>

          <h1>
            Build a Resume That
            <span> Gets Noticed.</span>
          </h1>

          <p>
            Analyze your resume, compare it with any job description,
            discover missing skills and get actionable AI-powered
            improvement suggestions.
          </p>

        </div>

      </section>


      {/* MAIN */}
      <main className="main-container">

        <section className="input-section">

          {/* RESUME CARD */}
          <div className="input-card">

            <div className="card-header">

              <div className="header-icon resume-icon">
                📄
              </div>

              <div>
                <h3>Upload Resume</h3>
                <p>Upload your resume in PDF format</p>
              </div>

            </div>

            <label className="drop-zone">

              <div className="upload-circle">
                ⬆
              </div>

              <h4>
                {resume
                  ? resume.name
                  : "Drop your resume here"}
              </h4>

              <p>
                {resume
                  ? "PDF selected successfully"
                  : "or click to browse from your computer"}
              </p>

              <span className="browse-btn">
                {resume ? "Change Resume" : "Choose PDF"}
              </span>

              <input
                type="file"
                accept=".pdf"
                onChange={(e) =>
                  setResume(e.target.files[0])
                }
              />

            </label>

            {resume && (
              <div className="file-success">
                <span>✓</span>
                Resume ready for analysis
              </div>
            )}

          </div>


          {/* JOB DESCRIPTION CARD */}
          <div className="input-card">

            <div className="card-header">

              <div className="header-icon job-icon">
                💼
              </div>

              <div>
                <h3>Job Description</h3>
                <p>Paste the job description you want to target</p>
              </div>

            </div>

            <textarea
              className="job-input"
              placeholder="Paste the complete job description here..."
              value={jobDescription}
              onChange={(e) =>
                setJobDescription(e.target.value)
              }
            />

            <div className="character-count">
              {jobDescription.length} characters
            </div>

          </div>

        </section>


        {/* ANALYZE BUTTON */}
        <button
          className="analyze-btn"
          onClick={analyzeResume}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Analyzing Resume...
            </>
          ) : (
            <>
              Analyze Resume
              <span>→</span>
            </>
          )}
        </button>


        {/* RESULTS */}
        {result && (

          <section className="results-section">

            <div className="results-heading">
              <div>
                <span className="section-label">
                  ANALYSIS COMPLETE
                </span>

                <h2>
                  Your Resume Analysis
                </h2>

                <p>
                  Here is how your resume performs against the
                  selected job description.
                </p>
              </div>
            </div>


            {/* SCORE CARDS */}
            <div className="score-grid">

              <div className="metric-card">

                <div className="metric-top">
                  <span>Resume Score</span>
                  <span className="metric-icon">📄</span>
                </div>

                <div className="metric-value">
                  {result.resumeScore}
                  <small>/100</small>
                </div>

                <div className="progress">
                  <div
                    style={{
                      width: `${result.resumeScore}%`,
                    }}
                  ></div>
                </div>

                <p>
                  Overall resume quality
                </p>

              </div>


              <div className="metric-card">

                <div className="metric-top">
                  <span>Job Match</span>
                  <span className="metric-icon">🎯</span>
                </div>

                <div className="metric-value">
                  {result.matchPercentage}
                  <small>%</small>
                </div>

                <div className="progress">
                  <div
                    style={{
                      width: `${result.matchPercentage}%`,
                    }}
                  ></div>
                </div>

                <p>
                  Compatibility with job requirements
                </p>

              </div>


              <div className="metric-card">

                <div className="metric-top">
                  <span>Skills Found</span>
                  <span className="metric-icon">⚡</span>
                </div>

                <div className="metric-value">
                  {result.skills.length}
                </div>

                <p className="metric-bottom">
                  Relevant technical skills detected
                </p>

              </div>

            </div>


            {/* SKILLS */}
            <div className="analysis-grid">

              <div className="analysis-card">

                <div className="analysis-title">
                  <div className="title-success">
                    ✓
                  </div>

                  <div>
                    <h3>Matched Skills</h3>
                    <p>
                      Skills already present in your resume
                    </p>
                  </div>
                </div>

                <div className="skill-list">

                  {result.matchedSkills.map(
                    (skill) => (
                      <span
                        className="skill-tag matched"
                        key={skill}
                      >
                        ✓ {skill}
                      </span>
                    )
                  )}

                </div>

              </div>


              <div className="analysis-card">

                <div className="analysis-title">
                  <div className="title-danger">
                    !
                  </div>

                  <div>
                    <h3>Missing Skills</h3>
                    <p>
                      Skills required by the job
                    </p>
                  </div>
                </div>

                <div className="skill-list">

                  {result.missingSkills.length > 0 ? (

                    result.missingSkills.map(
                      (skill) => (
                        <span
                          className="skill-tag missing"
                          key={skill}
                        >
                          + {skill}
                        </span>
                      )
                    )

                  ) : (

                    <div className="perfect-match">
                      🎉 Excellent! No missing skills.
                    </div>

                  )}

                </div>

              </div>

            </div>


            {/* SUGGESTIONS */}
            <div className="suggestions-card">

              <div className="suggestions-header">

                <div className="ai-suggestion-icon">
                  ✨
                </div>

                <div>
                  <h2>
                    AI Resume Improvement Suggestions
                  </h2>

                  <p>
                    Personalized recommendations to make
                    your resume stronger.
                  </p>
                </div>

              </div>


              <div className="suggestions-list">

                {result.suggestions.length > 0 ? (

                  result.suggestions.map(
                    (suggestion, index) => (

                      <div
                        className="suggestion-item"
                        key={index}
                      >

                        <div className="suggestion-number">
                          {index + 1}
                        </div>

                        <p>
                          {suggestion}
                        </p>

                      </div>

                    )
                  )

                ) : (

                  <p>
                    Your resume looks good. Keep it aligned
                    with the target job.
                  </p>

                )}

              </div>

            </div>

          </section>

        )}

      </main>


      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-brand">
          <strong>ResumeAI</strong>
          <span> • AI Resume Screening System</span>
        </div>

        <p>
          Built with React + Flask + AI 🤖
        </p>

      </footer>

    </div>
  );
}

export default App;