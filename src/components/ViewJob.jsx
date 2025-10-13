import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function ViewJob() {
  const [job, setJob] = useState(null);
  const { id } = useParams();

  const API_URL = `https://job-finder-backend-ynvu.onrender.com/api/jobs/${id}`;

  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => setJob(data))
      .catch(err => console.error("Falha ao buscar vaga:", err));
  }, [id]);

  if (!job) {
    return <div>Carregando vaga...</div>;
  }

  return (
    <div id="job-view-container" className="container">
      <Link className="back-link main-color" to="/">Voltar</Link>
      <div className="row text-center">
        <div id="img-container" className="col-md-12">
          <img src="/img/logo.png" alt={job.company} />
        </div>
        <div className="col-md-12">
          <h1 className="main-color">{job.title}</h1>
          <p className="bold">Quem eles estão buscando:</p>
          <p className="job-desc">{job.description}</p>
          <p><span className="bold">O salário informado é de: </span>R${job.salary}</p>
          <p>
            Para trabalhar na <span className="bold main-color">{job.company}</span> envie um e-mail para a
            <a href={`mailto:${job.email}`}>{job.email}</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ViewJob;