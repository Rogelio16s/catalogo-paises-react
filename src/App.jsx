// src/App.jsx
import { useState, useEffect } from 'react';
import CountryItem from './components/CountryItem'; // Importamos el nuevo componente

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = "https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies,languages,population";

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        // Ordenar A-Z
        const sortedData = data.sort((a, b) => a.name.common.localeCompare(b.name.common));
        setCountries(sortedData);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-vh-100" style={{ fontFamily: "'Outfit', sans-serif", backgroundColor: '#f4f7f6' }}>
      
      {/* Navbar con degradado azul */}
      <nav className="navbar navbar-dark shadow mb-5" 
           style={{ background: 'linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)' }}>
        <div className="container justify-content-center">
          <span className="navbar-brand mb-0 h1 fw-bold fs-3">
            🌎 PAISES DEL MUNDO
          </span>
        </div>
      </nav>

      {/* Contenedor centralizado y angosto para elegancia */}
      <div className="container" style={{ maxWidth: '850px' }}>
        
        {loading ? (
          <div className="d-flex justify-content-center mt-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
          </div>
        ) : (
          <div>
            <h5 className="text-muted mb-4 text-center">
              Explorando {countries.length} países
            </h5>
            
            {/* Grupo de Acordeones */}
            <div className="accordion accordion-flush" id="countriesAccordion">
              {countries.map((country, index) => (
                <CountryItem key={index} index={index} country={country} />
              ))}
            </div>

          </div>
        )}
      </div>
      
      <footer className="text-center py-5 text-muted mt-5">
        <small>© 2024 Proyecto Estudiantil React</small>
      </footer>
    </div>
  );
}

export default App;
