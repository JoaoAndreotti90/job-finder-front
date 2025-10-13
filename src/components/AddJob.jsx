import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddJob() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [salary, setSalary] = useState('');
  const navigate = useNavigate();

  const API_URL = 'https://job-finder-backend-ynvu.onrender.com/api/jobs/add';

  const handleSubmit = (event) => {
    event.preventDefault();

    const newJob = { title, description, company, email, salary };

    fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newJob),
    })
    .then(response => {
      if (response.ok) {
        navigate('/');
      } else {
        alert('Falha ao adicionar vaga.');
      }
    })
    .catch(err => console.error("Erro ao enviar formulário:", err));
  };

  return (
    <div id="add-form-container" className="container pt-5 mt-5">
      <div className="row">
        <div className="col-md-12">
          <h1 className="text-center">Divulgue a vaga preenchendo o formulário</h1>
        </div>
        <div id="form-box" className="col-md-12">
          <h2>Preencha os dados da melhor forma possível para encontrar mais rápido seu dev!</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-5 mt-5">
              <label htmlFor="title">Título da vaga:</label>
              <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div className="form-group mb-5">
              <label htmlFor="description">Descrição da vaga:</label>
              <textarea className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
            </div>
            <div className="form-group mb-5">
              <label htmlFor="company">Empresa contratante:</label>
              <input type="text" className="form-control" value={company} onChange={(e) => setCompany(e.target.value)} required />
            </div>
            <div className="form-group mb-5">
              <label htmlFor="email">E-mail para contrato:</label>
              <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-group mb-5">
              <label htmlFor="salary">Salário oferecido:</label>
              <input type="text" className="form-control" value={salary} onChange={(e) => setSalary(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary">Enviar</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddJob;