import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const API_BASE_URL = 'https://job-finder-backend-ynvu.onrender.com/api/jobs';

  const fetchJobs = (url) => {
    fetch(url)
      .then(response => response.json())
      .then(data => setJobs(data))
      .catch(err => console.error("Falha ao buscar vagas:", err));
  };
  
  useEffect(() => {
    fetchJobs(API_BASE_URL);
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    const searchUrl = `${API_BASE_URL}?job=${searchTerm}`;
    fetchJobs(searchUrl);
  };

  return (
    <>
      <div id="top-container" className="container-fluid">
        <h1 id="main-title" className="text-center">Encontre o emprego dos seus sonhos</h1>
        <p id="main-subtitle" className="text-center">Somos o site com mais vagas de tecnologia no mercado, direcionadas a home office</p>
        <form id="search-form" className="row" onSubmit={handleSearch}>
          <div className="form-group col-md-10">
            <input 
              type="text" 
              className="form-control"
              placeholder="Digite a vaga que está buscando" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary">Procurar</button>
          </div>
        </form>
      </div>
      <main>
        <div id="jobs-container" className="container">
          <div className="row">
            <div className="col-md-12">
              <h2 id="job-list-title">Veja as nossas vagas em destaque</h2>
              <ul id="job-list" className="list-group">
                {jobs.map(job => (
                  <li key={job.id} className={`list-group-item ${job.new_job ? 'new-job' : ''}`}>
                    <div className="job-info-left">
                      <img src="/img/logo.png" alt={job.company} />
                      <div className="job-details">
                        <p className="company-name">{job.company}</p>
                        <h2>{job.title}</h2>
                        <p className="salary">R${job.salary}</p>
                      </div>
                    </div>
                    <div className="job-info-right">
                      {job.new_job ? <span className="new-job-label">Nova</span> : null}
                      
                      <Link to={`/view/${job.id}`} className="btn btn-primary">Ver vaga</Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;