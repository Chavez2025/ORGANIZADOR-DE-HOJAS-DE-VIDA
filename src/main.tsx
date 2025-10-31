import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import LoginPage from './LoginPage';
import './styles.css';

// Definición de la interfaz User
interface User {
  password: string;
  email: string;
}

// --- Funciones para manejar el almacenamiento de usuarios por usuario ---
const getUsers = (): { [key: string]: User } => {
  const storedUsers = localStorage.getItem('task-manager-users');
  return storedUsers ? JSON.parse(storedUsers) : {};
};

const saveUsers = (users: { [key: string]: User }) => {
  localStorage.setItem('task-manager-users', JSON.stringify(users));
};

interface ProfileSelectionModalProps {
  onClose: () => void;
  onProfileSelect: (profile: string) => void;
}

const ProfileSelectionModal: React.FC<ProfileSelectionModalProps> = ({ onClose, onProfileSelect }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content profile-modal">
        <h2>Selecciona tu Perfil</h2>
        <div className="profile-options">
          <button className="button-primary" onClick={() => onProfileSelect('Estudiante')}>Estudiante</button>
          <button className="button-primary" onClick={() => onProfileSelect('Docente')}>Docente</button>
          <button className="button-primary" onClick={() => onProfileSelect('Administrativo')}>Administrativo</button>
          <button className="button-primary" onClick={() => onProfileSelect('Egresado')}>Egresado</button>
        </div>
        <button onClick={onClose} className="button-secondary">Cerrar</button>
      </div>
    </div>
  );
};

const WelcomePage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleProfileSelect = (profile: string) => {
    // alert(`Perfil seleccionado: ${profile}`);
    setIsModalOpen(false);
    // Aquí puedes agregar la lógica para redirigir o cambiar el estado de la app según el perfil.
    navigate('/profile-form', { state: { profile } });
  };

  return (
    <main className="main-content welcome-page-content">
      <div className="welcome-message">
        <h1>Bienvenido al Gestor de Hojas de Vida</h1>
        <div className="welcome-actions">
          <button className="button-primary large" onClick={() => setIsModalOpen(true)}>Registra aqui tu Hoja de Vida</button>
          <button className="button-primary large" onClick={() => navigate('/cv-bank')}>Banco de Hojas de Vida</button>
          <button className="button-primary large">Empresas Vinculadas</button>
        </div>
      </div>
      {isModalOpen && <ProfileSelectionModal onClose={() => setIsModalOpen(false)} onProfileSelect={handleProfileSelect} />}
    </main>
  );
};

const ProfileFormPage: React.FC = () => {
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setFileError('Por favor, selecciona un archivo PDF.');
        setCvFile(null);
        return;
      }
      if (file.size > 10 * 1024 * 1024) { // 10MB
        setFileError('El archivo no debe superar los 10MB.');
        setCvFile(null);
        return;
      }
      setFileError(null);
      setCvFile(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const successMessage = `Perfil guardado con éxito. ${cvFile ? `Archivo: ${cvFile.name}` : 'No se adjuntó archivo.'}`;
    alert(successMessage);
    // Aquí puedes añadir la lógica para guardar los datos y el archivo
  };
  return (
    <main className="main-content welcome-page-content">
      <div className="profile-form-container">
        <h1>Completa tu Perfil</h1>
        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-field"><label htmlFor="fullName">Nombres Completos</label><input type="text" id="fullName" required /></div>
          <div className="form-field"><label htmlFor="documentId">Documento de Identificación</label><input type="text" id="documentId" required /></div>
          <div className="form-field"><label htmlFor="career">Carrera Afín</label><input type="text" id="career" required /></div>
          <div className="form-field"><label htmlFor="city">Ciudad</label><input type="text" id="city" required /></div>
          <div className="form-field"><label htmlFor="address">Dirección</label><input type="text" id="address" required /></div>
          <div className="form-field">
            <label htmlFor="workProfile">Perfil Laboral</label>
            <textarea id="workProfile" rows={4} required />
          </div>
          <div className="form-field file-upload-field">
            <label htmlFor="cv-upload" className="button-primary file-upload-label">
              Agregar Hoja de Vida (PDF hasta 10MB)
            </label>
            <input type="file" id="cv-upload" onChange={handleFileChange} accept=".pdf" style={{ display: 'none' }} />
            {cvFile && <span className="file-name">{cvFile.name}</span>}
            {fileError && <span className="file-error">{fileError}</span>}
          </div>

          <div className="form-actions">
            <button type="button" className="button-primary" onClick={() => navigate('/welcome')}>Volver</button>
            <button type="submit" className="button-primary">Guardar Perfil</button>
          </div>
        </form>
      </div>
    </main>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="app-footer">
      <span>Avance Proyecto de Software por Oscar Henry Chavez</span>
    </footer>
  );
};

const App = () => {
  // Lee del localStorage para ver si ya hay una sesión activa
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  const isAuthenticated = !!currentUser;

  // Cargar datos del usuario al iniciar
  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLogin = (username: string) => {
    // Guardar el usuario actual en localStorage y en el estado
    localStorage.setItem('currentUser', username);
    setCurrentUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar isAuthenticated={isAuthenticated} username={currentUser} onLogout={handleLogout} />
        <Routes>
          {isAuthenticated ? (
            <>
              <Route path="/profile-form" element={<ProfileFormPage />} />
              <Route path="/welcome" element={<WelcomePage />} />
              {/* Si un usuario autenticado va a /login, lo redirigimos */}
              <Route path="/login" element={<Navigate to="/welcome" replace />} />
              <Route path="/" element={<Navigate to="/welcome" replace />} />
              <Route path="*" element={<Navigate to="/welcome" replace />} />
            </>
          ) : (
            <>
              <Route path="/login" element={<LoginPage onLogin={handleLogin} getUsers={getUsers} saveUsers={saveUsers} />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </>
          )}
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
