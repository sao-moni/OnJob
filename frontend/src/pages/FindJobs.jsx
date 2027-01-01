import React from 'react';
import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import JobCard from '../components/JobCard';
import { jobs } from '../Data';

export default function FindJobs() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const filtered = useMemo(() => jobs.filter(j => (category === 'All' || j.category === category) && (type === 'All' || j.type === type) && `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(query.toLowerCase())), [query, category, type]);
  return <>
    <PageHeader title="Find your next opportunity." description="Explore roles from companies that are ready for your talent." />
    <section className="section-space"><div className="container"><div className="filter-panel row g-3 align-items-end mb-4">
      <div className="col-lg-5">
        <label className="form-label">Search jobs</label>
        <div className="input-icon"><i className="bi bi-search" />
        <input className="form-control" value={query} onChange={e => setQuery(e.target.value)} placeholder="Job title, company or keyword" /></div>
    </div>
      <div className="col-md-6 col-lg-3"><label className="form-label">Category</label><select className="form-select" value={category} onChange={e => setCategory(e.target.value)}><option>All</option>{[...new Set(jobs.map(j => j.category))].map(x => <option key={x}>{x}</option>)}</select></div>
      <div className="col-md-6 col-lg-2"><label className="form-label">Job type</label><select className="form-select" value={type} onChange={e => setType(e.target.value)}><option>All</option><option>Full-time</option><option>Remote</option></select></div>
      <div className="col-lg-2"><button className="btn btn-gradient w-100" onClick={() => { setQuery(''); setCategory('All'); setType('All'); }}>Reset filters</button></div>
    </div>
    <div className="d-flex justify-content-between align-items-center mb-3"><div><h4 className="mb-1">Latest jobs</h4><span className="muted-copy small">{filtered.length} opportunities found</span></div><span className="small muted-copy">Updated recently</span></div>
    {filtered.length ? <div className="row g-3">{filtered.map(job => <div className="col-md-6 col-lg-4" key={job.id}><JobCard job={job} /></div>)}</div> : <div className="empty-state"><i className="bi bi-search" /><h5>No jobs found</h5><p>Try changing your search or filters.</p></div>}
    </div></section>
  </>;
}