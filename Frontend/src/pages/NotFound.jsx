import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
    return (
        <div className="notfound-page">
            <div className="notfound-content">
                <span className="notfound-code">404</span>
                <h1>Página no encontrada</h1>
                <p>Lo sentimos, la página que buscas no existe o ha sido movida.</p>
                <Link to="/" className="notfound-btn">
                    🏠 Volver al Inicio
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
