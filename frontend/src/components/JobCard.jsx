
import React from 'react';
import { Link } from 'react-router-dom';
export default function JobCard({ job }) {
  return (
    <article className="job-card h-100">
      <div className="d-flex justify-content-between align-items-start">
        <div className={`company-logo logo-${job.color}`}>
          {job.logo}
        </div>
        <button
          className="icon-button"
          aria-label="Save job"
          onClick={(e) => {
            e.currentTarget.classList.toggle('saved');
          }}
        >
          <i className="bi bi-bookmark" />
        </button>

      </div>

      <div className="mt-3">

        <span className="job-category">
          {job.category}
        </span>

        <h5 className="job-title mt-2">
          <Link to={`/jobs/${job.id}`}>
            {job.title}
          </Link>
        </h5>

        <p className="company-name">
          {job.company}
        </p>

      </div>

      <div className="job-meta">

        <span>
          <i className="bi bi-geo-alt" />
          {job.location}
        </span>

        <span>
          <i className="bi bi-clock" />
          {job.type}
        </span>

      </div>
      <div className="job-card-bottom">
        <div>
          <strong>{job.salary}</strong>
          <small>/ month</small>
        </div>
        <Link
          className="text-link"
          to={`/jobs/${job.id}`}
        >
          Details
          <i className="bi bi-arrow-up-right" />
        </Link>

      </div>

    </article>
  );
}
