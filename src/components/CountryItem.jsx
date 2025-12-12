// src/components/CountryItem.jsx
import React from 'react';

const CountryItem = ({ country, index }) => {
  const { name, flags, capital, population, languages, currencies } = country;
  
  // Identificadores únicos para que cada país abra su propia caja
  const headingId = `heading${index}`;
  const collapseId = `collapse${index}`;

  const getCurrencies = (curr) => curr ? Object.values(curr).map(c => c.name).join(', ') : 'N/A';
  const getLanguages = (lang) => lang ? Object.values(lang).join(', ') : 'N/A';

  return (
    <div className="accordion-item mb-3 border-0 shadow-sm rounded-3 overflow-hidden">
      <h2 className="accordion-header" id={headingId}>
        <button 
          className="accordion-button collapsed bg-white" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target={`#${collapseId}`} 
          aria-expanded="false" 
          aria-controls={collapseId}
        >
          {/* Diseño: Bandera circular pequeña + Nombre */}
          <div className="d-flex align-items-center gap-3">
            <img 
              src={flags.svg} 
              alt={name.common} 
              className="rounded-circle border"
              style={{ width: '40px', height: '40px', objectFit: 'cover' }}
            />
            <span className="fw-bold text-dark">
              {name.common}
            </span>
          </div>
        </button>
      </h2>
      <div 
        id={collapseId} 
        className="accordion-collapse collapse" 
        aria-labelledby={headingId} 
        data-bs-parent="#countriesAccordion"
      >
        <div className="accordion-body bg-light">
          <div className="row g-3 align-items-center">
            {/* Columna Izquierda: Bandera grande */}
            <div className="col-md-4 text-center">
              <img 
                src={flags.png} 
                className="img-fluid rounded shadow-sm" 
                style={{ maxHeight: '120px' }} 
                alt="Flag detail" 
              />
            </div>
            {/* Columna Derecha: Datos */}
            <div className="col-md-8">
              <div className="row">
                <div className="col-6 mb-3">
                  <small className="text-muted fw-bold text-uppercase" style={{fontSize: '0.75rem'}}>Capital</small>
                  <div className="fw-medium">{capital ? capital[0] : 'N/A'}</div>
                </div>
                <div className="col-6 mb-3">
                  <small className="text-muted fw-bold text-uppercase" style={{fontSize: '0.75rem'}}>Población</small>
                  <div className="fw-medium">{population.toLocaleString()}</div>
                </div>
                <div className="col-6 mb-3">
                  <small className="text-muted fw-bold text-uppercase" style={{fontSize: '0.75rem'}}>Moneda</small>
                  <div className="text-primary fw-medium">{getCurrencies(currencies)}</div>
                </div>
                <div className="col-6 mb-3">
                  <small className="text-muted fw-bold text-uppercase" style={{fontSize: '0.75rem'}}>Idiomas</small>
                  <div className="fw-medium">{getLanguages(languages)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryItem;