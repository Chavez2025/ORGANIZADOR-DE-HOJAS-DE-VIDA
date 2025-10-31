import React from 'react';
import { faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface SidebarProps {
  isAuthenticated: boolean;
  username: string | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isAuthenticated, username, onLogout }) => {
  return (
    <header className="top-bar">
      <div className="sidebar-header">
        {/* Aquí podrías poner el logo o el nombre de usuario */}
        <h2 style={{ textAlign: 'center', flexGrow: 1 }}>Gestor-HV</h2>
      </div>
      {isAuthenticated && username && (
        <div className="user-greeting">
          Hola, {username.charAt(0).toUpperCase() + username.slice(1)}
        </div>
      )}
      {isAuthenticated && (
        <nav className="list-nav">
          <ul>
            <li>
              <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); }}>
                <FontAwesomeIcon icon={faSignOutAlt} /> Cerrar Sesión
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Sidebar;