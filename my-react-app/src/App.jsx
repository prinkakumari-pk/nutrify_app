import { Routes, Route, BrowserRouter} from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import NotFound from './components/NotFound'
import Track from './components/Track'
import Private from './components/Private'
import './App.css'
import { UserContext } from './contexts/UserContext'
import { useEffect, useState } from 'react';
import {jwtDecode} from "jwt-decode";
import Diet from './components/Diet'


function App() {
  const [loggedUser, setLoggedUser] = useState(null);
  const [loading, setLoading] = useState(true); // 👈 Add this

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      try {
        const decoded = jwtDecode(token);
        console.log(decoded, "decoded token", token);
        setLoggedUser({ ...decoded, token });
      } catch (err) {
        console.error('Invalid token:', err);
        localStorage.removeItem('token');
      }
    }

    setLoading(false); // 👈 stop loading once token is checked
  }, []);

  if (loading) {
    return <div>Loading...</div>; // ⏳ Prevent routes from rendering too early
  }

  return (
    <UserContext.Provider value={{ loggedUser, setLoggedUser }}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='*' element={<NotFound />} />
          <Route path='/track' element={<Private Component={Track} />} />
          <Route path='/diet' element={<Private Component={Diet} />} />
        </Routes>
      </BrowserRouter>
    </UserContext.Provider>
  );
}
export default App;
