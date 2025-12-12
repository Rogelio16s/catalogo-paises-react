// src/components/CountryCard.jsx
import React from 'react';

const CountryCard = ({ country }) => {
  // Desestructuración segura de datos
  const { name, flags, capital, population, languages, currencies } = country;

  // Helper para obtener nombres de monedas y lenguajes (la API devuelve objetos)
  const getCurrencies = (curr) => curr ? Object.values(curr).map(c => c.name).join(', ') : 'N/A';
  const getLanguages = (lang) => lang ? Object.values(lang).join(', ') : 'N/A';

  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm">
        <img 
          src={flags.png} 
          className="card-img-top" 
          alt={`Flag of ${name.common}`} 
          style={{ height: '160px', objectFit: 'cover' }}
        />
        <div className="card-body">
          <h5 className="card-title fw-bold">{name.common}</h5>
          <ul className="list-group list-group-flush small">
            <li className="list-group-item">
              <strong>Capital:</strong> {capital ? capital[0] : 'N/A'}
            </li>
            <li className="list-group-item">
              <strong>Población:</strong> {population.toLocaleString()}
            </li>
            <li className="list-group-item">
              <strong>Moneda:</strong> {getCurrencies(currencies)}
            </li>
            <li className="list-group-item">
              <strong>Idiomas:</strong> {getLanguages(languages)}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CountryCard;