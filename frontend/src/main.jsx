import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Auth from './Auth.jsx';
import * as api from './api';
import './App.css';

function Root() {
  const [user, setUser] = useState(api.isLoggedIn() ? api.getUser() : null);

  const onLogout = async () => {
    await api.logout();
    api.setSession(null);
    setUser(null);
  };

  return user ? <App user={user} onLogout={onLogout} /> : <Auth onAuth={setUser} />;
}

createRoot(document.getElementById('root')).render(<Root />);
