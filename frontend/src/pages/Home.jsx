
import React from 'react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import JobCard from '../components/JobCard';
import { jobs, companies } from '../Data';
const categories = [
  ['bi-code-slash', 'Technology', '120+ open roles'],
  ['bi-palette', 'Design & Creative', '48+ open roles'],
  ['bi-megaphone', 'Marketing', '36+ open roles'],
  ['bi-graph-up-arrow', 'Business & Data', '52+ open roles'],
  ['bi-people', 'Human Resources', '21+ open roles'],
  ['bi-headset', 'Customer Support', '18+ open roles']
];
export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="container position-relative">
          <div className="row align-items-center gy-5">
            <div className="col-lg-7">
              <div className="hero-pill">
                <span className="pulse-dot" />
                YOUR NEXT CHAPTER STARTS HERE
              </div>
              <h1>
                Find work that
                <br />
                <span className="gradient-text">
                  moves you forward.
                </span>
              </h1>

              <p className="hero-copy">
                Discover meaningful opportunities, meet ambitious teams,
                and build a career you’re proud of.
              </p>
              <form
                className="hero-search"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = '/jobs';
                }}
              >
                <label>
                  <i className="bi bi-search" />
                  <input
                    aria-label="Job title"
                    placeholder="Job title, keyword or company"
                  />
                </label>

                <label>
                  <i className="bi bi-geo-alt" />
                  <input
                    aria-label="Location"
                    placeholder="City or remote"
                  />
                </label>

                <button className="btn btn-gradient">
                  Search Jobs
                  <i className="bi bi-arrow-right ms-2" />
                </button>

              </form>

              {/* Popular Searches */}

              <div className="popular-searches">
                <span>Popular:</span>

                <Link to="/jobs">Frontend Developer</Link>
                <Link to="/jobs">UI/UX Designer</Link>
                <Link to="/jobs">Marketing</Link>
              </div>

            </div>

            <div className="col-lg-5">
              <div className="hero-visual">

                <div className="visual-grid" />
                <div className="floating-stat stat-top">

                  <div className="stat-icon">
                    <i className="bi bi-briefcase" />
                  </div>

                  <div>
                    <strong>2,500+</strong>
                    <small>Open opportunities</small>
                  </div>

                </div>

                

                <div className="visual-center">

                  <div className="visual-ring ring-one" />
                  <div className="visual-ring ring-two" />

                  <div className="visual-core">
                    <i className="bi bi-rocket-takeoff" />
                  </div>

                </div>
                <div className="floating-stat stat-bottom">

                  <div className="avatar-stack">
                    <span>J</span>
                    <span>M</span>
                    <span>A</span>
                  </div>
                  <div>
                    <strong>5,000+</strong>
                    <small>Career journeys started</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="stats-strip">
        <div className="container">
          <div className="row g-3 text-center">
            {[
              ['2,500+', 'Active Jobs'],
              ['800+', 'Companies'],
              ['5,000+', 'Candidates'],
              ['95%', 'Positive Feedback']
            ].map(([number, label]) => (

              <div className="col-6 col-lg-3" key={label}>
                <strong>{number}</strong>
                <span>{label}</span>
              </div>

            ))}

          </div>
        </div>
      </section>


      <section className="section-space">

        <div className="container">

          <SectionTitle
            eyebrow="EXPLORE BY INTEREST"
            title="Find your place to shine"
            description="Explore roles across the industries shaping tomorrow."
            action={
              <Link to="/jobs" className="text-link">
                All categories
                <i className="bi bi-arrow-up-right" />
              </Link>
            }
          />

          <div className="row g-3 mt-2">
            {categories.map(([icon, name, count]) => (
              <div className="col-6 col-lg-4" key={name}>
                <Link to="/jobs" className="category-card">
                  <div className="category-icon">
                    <i className={`bi ${icon}`} />
                  </div>
                  <div>
                    <h6>{name}</h6>
                    <span>{count}</span>
                  </div>
                  <i className="bi bi-arrow-up-right ms-auto category-arrow" />

                </Link>
              </div>

            ))}
          </div>
        </div>
      </section>


      <section className="section-space section-tint">

        <div className="container">

          <SectionTitle
            eyebrow="HAND-PICKED FOR YOU"
            title="Featured opportunities"
            description="A few great places to make your next move."
            action={
              <Link to="/jobs" className="btn btn-outline-blue">
                Browse all jobs
                <i className="bi bi-arrow-right ms-1" />
              </Link>
            }
          />

          <div className="row g-3 mt-2">

            {jobs.slice(0, 3).map((job) => (

              <div className="col-md-6 col-lg-4" key={job.id}>
                <JobCard job={job} />
              </div>

            ))}

          </div>

        </div>

      </section>


      <section className="section-space">

        <div className="container">

          <SectionTitle
            eyebrow="GREAT TEAMS, BIG IDEAS"
            title="Companies to watch"
            description="Meet teams looking for their next great teammate."
            action={
              <Link to="/companies" className="text-link">
                View companies
                <i className="bi bi-arrow-up-right" />
              </Link>
            }
          />

          <div className="row g-3 mt-2">

            {companies.slice(0, 4).map((company) => (

              <div className="col-6 col-lg-3" key={company.name}>

                <div className="company-card">

                  <div className={`company-logo logo-${company.color}`}>
                    {company.logo}
                  </div>

                  <h6>{company.name}</h6>
                  <p>{company.field}</p>

                  <span>
                    {company.jobs} open positions
                  </span>
                </div>
              </div>
            ))}

          </div>
        </div>

      </section>
      <section className="cta-section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <div className="eyebrow">
                READY FOR WHAT'S NEXT?
              </div>
              <h2>
                Your next opportunity is closer than you think.
              </h2>

              <p>
                Make your next move with Workora.
              </p>
            </div>
            <Link to="/register" className="btn btn-gradient">
              Create free account
              <i className="bi bi-arrow-right ms-2" />
            </Link>

          </div>

        </div>

      </section>

    </>
  );
}
