import React from 'react';
import { Link } from 'react-router-dom';

const Error404 = () => {
  return (
    <div className="container text-center py-5">
      <h1 className="display-1 text-danger fw-bold">404</h1>
      <h2 className="mb-3">Página no encontrada</h2>
      <p className="mb-4 text-muted">
        Lo sentimos, la página que estás buscando no existe o ha sido movida.
      </p>
      <Link to="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </div>
  );
};

export default Error404;
