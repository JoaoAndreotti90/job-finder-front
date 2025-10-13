import React from 'react';

function Navbar() {
  return (
    <header>
      <nav className="navbar fixed-top navbar-expand-lg navbar-light bg-light p-2">
        <a className="navbar-brand" href="/">Job Finder</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="/">Ver Vagas</a>
            </li>
            <li className="nav-item">
              <a className="nav-link btn btn-primary" href="/add">Abrir Vagas</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;