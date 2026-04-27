import React, { useState } from "react";
import "./MainHomepage.css";
import WorkIcon from "@mui/icons-material/Work";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import LayersIcon from "@mui/icons-material/Layers";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import { useNavigate } from "react-router-dom";

const MainHomepage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeResolution, setActiveResolution] = useState("");
  const [alertCreated, setAlertCreated] = useState(false);

  // Safely get userInfo — fallback to defaults if not logged in
  let userInfo = {};
  try {
    userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
  } catch {
    userInfo = {};
  }
  const userName = userInfo.name || "Guest User";
  const userEmail = userInfo.email || "Not logged in";
  const userPhone = userInfo.phone || "Not provided";
  const userPicture = userInfo.picture || null;

  // Search handler
  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/jobs?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/jobs");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // Career resolution handler
  const resolutions = [
    "Getting a promotion",
    "Better Work Life Balance",
    "Getting a good appraisal",
    "Finding a new job",
    "Others",
  ];

  const handleCreateAlert = () => {
    setAlertCreated(true);
    setTimeout(() => setAlertCreated(false), 3000);
  };

  return (
    <div className="mainhome_wrapper">

      {/* ───── HERO SEARCH BANNER ───── */}
      <div className="hero_banner">
        <div className="hero_content">
          <h1 className="hero_title">
            Find Your <span className="hero_highlight">Dream Job</span>
          </h1>
          <p className="hero_sub">
            Search across 1.2M+ jobs at top companies on Digital Hiring Platform
          </p>
          <div className="search_bar">
            <SearchIcon className="search_icon" />
            <input
              className="search_input"
              type="text"
              placeholder="Search by Skills, Designation, Company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className="search_btn" onClick={handleSearch}>
              Search Jobs
            </button>
          </div>
          {/* Quick category links */}
          <div className="quick_links">
            <span className="ql_label">Trending:</span>
            {["IT Jobs", "Sales", "Marketing", "Data Science", "HR"].map((cat) => (
              <button
                key={cat}
                className="ql_chip"
                onClick={() => navigate(`/jobs?category=${cat.replace(/ /g, "")}`)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ───── STATS BAR ───── */}
      <div className="stats_bar">
        {[
          { num: "1.2M+", label: "Active Jobs" },
          { num: "85K+", label: "Companies" },
          { num: "4.5M+", label: "Job Seekers" },
          { num: "98%", label: "Satisfaction" },
        ].map((s) => (
          <div className="stat_item" key={s.label}>
            <span className="stat_num">{s.num}</span>
            <span className="stat_label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ───── MAIN TWO-COLUMN LAYOUT ───── */}
      <div className="main_layout">

        {/* ══════ LEFT COLUMN (sidebar) ══════ */}
        <div className="sidebar">

          {/* Profile Card */}
          <div className="card profile_card">
            <div className="profile_avatar_wrap">
              {userPicture ? (
                <img className="profile_avatar" src={userPicture} alt="avatar" />
              ) : (
                <div className="profile_avatar_placeholder">
                  {userName.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="profile_info">
              <h3 className="profile_name">{userName}</h3>
              <p className="profile_email">{userEmail}</p>
              <p className="profile_phone">{userPhone}</p>
            </div>
            <div className="profile_completion">
              <div className="completion_bar_wrap">
                <div className="completion_bar" style={{ width: "40%" }} />
              </div>
              <p className="completion_text">Profile 40% complete</p>
              <p className="completion_hint">15 details you can still add</p>
            </div>
            <button
              className="btn_primary full_width"
              onClick={() => navigate("/profile")}
            >
              Update Details
            </button>
          </div>

          {/* Profile Performance */}
          <div className="card perf_card">
            <h3 className="card_title">Profile Performance</h3>
            <div className="perf_grid">
              <div className="perf_item">
                <span className="perf_num">0</span>
                <span className="perf_label">Search Appearances</span>
              </div>
              <div className="perf_item">
                <span className="perf_num">1</span>
                <span className="perf_label">Search Actions</span>
              </div>
            </div>
          </div>

          {/* App Download */}
          <div className="card app_card">
            <div className="app_text">
              <NotificationsActiveIcon style={{ color: "#457eff", fontSize: "28px" }} />
              <p>Get real-time job updates &amp; instant notifications only on the app!</p>
            </div>
            <img
              className="qr_img"
              src="https://static.naukimg.com/s/5/105/i/qrcode.png"
              alt="QR Code"
            />
          </div>

          {/* Services Promo */}
          <div className="card promo_card">
            <h3 className="card_title">Services You Might Like</h3>
            {[
              { title: "Be a Priority Applicant", desc: "Increase your chances of getting shortlisted and receiving recruiter calls." },
              { title: "Resume Writing Service", desc: "Get a professionally written resume that stands out from the crowd." },
            ].map((s) => (
              <div className="promo_item" key={s.title}>
                <h4 className="promo_title">{s.title}</h4>
                <p className="promo_desc">{s.desc}</p>
                <button
                  className="btn_link"
                  onClick={() => navigate("/services")}
                >
                  KNOW MORE →
                </button>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="card faq_card" onClick={() => navigate("/faq")} style={{ cursor: "pointer" }}>
            <h3 className="card_title">FAQ</h3>
            <p className="faq_desc">Click here for Frequently Asked Questions →</p>
          </div>
        </div>

        {/* ══════ RIGHT COLUMN (main content) ══════ */}
        <div className="main_content">

          {/* Career Resolution */}
          <div className="card resolution_card">
            <h3 className="card_title">What is your Career Resolution for 2026?</h3>
            <div className="resolution_chips">
              {resolutions.map((r) => (
                <button
                  key={r}
                  className={`resolution_chip ${activeResolution === r ? "active" : ""}`}
                  onClick={() => setActiveResolution(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            {activeResolution && (
              <p className="resolution_confirm">
                ✅ Great choice! Let's help you achieve: <strong>{activeResolution}</strong>
              </p>
            )}
          </div>

          {/* Recommended Jobs */}
          <div className="card jobs_card">
            <div className="card_header">
              <h2 className="card_title">10 Recommended Jobs</h2>
              <button className="btn_link" onClick={() => navigate("/jobs")}>View All →</button>
            </div>
            <hr className="card_divider" />

            {[
              {
                title: "Deputy Branch Manager",
                company: "Yes Bank",
                exp: "4 to 8 year(s) of experience",
                location: "Delhi / Pune / Bangalore / Hyderabad / Chennai",
                desc: "Ensure all counters are open and staff are ready to serve.",
                salary: "₹12–18 LPA",
                category: "Banking",
              },
              {
                title: "Senior React Developer",
                company: "TechCorp India",
                exp: "3 to 6 year(s) of experience",
                location: "Bangalore / Remote",
                desc: "Build scalable frontend applications using React and TypeScript.",
                salary: "₹22–35 LPA",
                category: "IT",
              },
              {
                title: "Digital Marketing Manager",
                company: "GrowthBrand",
                exp: "2 to 5 year(s) of experience",
                location: "Mumbai / Delhi",
                desc: "Lead SEO, SEM, and social media campaigns for major brands.",
                salary: "₹12–18 LPA",
                category: "Marketing",
              },
            ].map((job) => (
              <div className="job_item" key={job.title}>
                <div className="job_header">
                  <div>
                    <h4 className="job_title">{job.title}</h4>
                    <p className="job_company">{job.company}</p>
                  </div>
                  <span className="job_tag">{job.category}</span>
                </div>
                <div className="job_meta">
                  <span><WorkIcon className="meta_icon" /> {job.exp}</span>
                  <span><LocationOnIcon className="meta_icon" /> {job.location}</span>
                  <span><BookmarkIcon className="meta_icon" /> {job.desc}</span>
                  <span><LayersIcon className="meta_icon" /> {job.salary}</span>
                </div>
                <div className="job_actions">
                  <button
                    className="btn_primary"
                    onClick={() => navigate(`/jobs?category=${job.category}`)}
                  >
                    Apply Now
                  </button>
                  <button
                    className="btn_outline"
                    onClick={() => navigate(`/jobs?category=${job.category}`)}
                  >
                    Save Job
                  </button>
                </div>
                <hr className="card_divider" />
              </div>
            ))}

            <button className="btn_link center" onClick={() => navigate("/jobs")}>
              View All Recommended Jobs →
            </button>
          </div>

          {/* Job Alerts */}
          <div className="card alert_card">
            <div className="card_header">
              <h2 className="card_title">My Job Alerts</h2>
            </div>
            <hr className="card_divider" />
            {alertCreated ? (
              <p className="alert_success">✅ Job alert created! You'll receive updates soon.</p>
            ) : (
              <div className="alert_empty">
                <p className="alert_hint">Stay informed about the latest jobs for you.</p>
                <button className="btn_primary" onClick={handleCreateAlert}>
                  + Create a Custom Job Alert
                </button>
              </div>
            )}
          </div>

          {/* Application Summary + Saved Jobs */}
          <div className="two_col_cards">
            <div className="card summary_card">
              <h3 className="card_title">Application Summary</h3>
              <hr className="card_divider" />
              <p className="summary_sub">Daily Limit: 50 Applications</p>
              <div className="summary_stat">
                <span className="summary_num">0</span>
                <span className="summary_label">Applied Today</span>
              </div>
              <button className="btn_link" onClick={() => navigate("/jobs")}>
                Browse Jobs →
              </button>
            </div>
            <div className="card saved_card">
              <h3 className="card_title">Saved Jobs</h3>
              <hr className="card_divider" />
              <p className="summary_sub">You have 0 saved jobs</p>
              <div className="summary_stat">
                <span className="summary_num">0</span>
                <span className="summary_label">Saved</span>
              </div>
              <button className="btn_link" onClick={() => navigate("/jobs")}>
                Find Jobs to Save →
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="card messages_card">
            <div className="card_header">
              <h2 className="card_title">Messages from Recruiters</h2>
            </div>
            <hr className="card_divider" />
            <div className="empty_state">
              <p>No unread messages yet.</p>
              <p className="empty_hint">Messages from recruiters will appear here.</p>
            </div>
          </div>
        <div style={{ marginTop: "30px" }}>
  <h2>Boost Your Job Search 🚀</h2>

  <p>Upload your resume and get AI job suggestions instantly</p>

  <button onClick={() => navigate("/upload")}>
    Upload Resume
  </button>
</div>
          {/* Recruiter Connections */}
          <div className="card recruiter_card">
            <div className="card_header">
              <h2 className="card_title">Recruiter Connections</h2>
            </div>
            <hr className="card_divider" />
            <div className="recruiter_stats">
              <div className="perf_item">
                <span className="perf_num">0</span>
                <span className="perf_label">Credits Purchased</span>
              </div>
              <div className="perf_item">
                <span className="perf_num">0</span>
                <span className="perf_label">Credits Remaining</span>
              </div>
            </div>
            <p className="recruiter_hint">
              Buy recruiter connection credits to contact more recruiters hiring in your domain.
            </p>
            <button
              className="btn_primary"
              onClick={() => navigate("/services?tab=priority")}
            >
              Buy Credits
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MainHomepage;