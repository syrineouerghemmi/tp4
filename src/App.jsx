import React from 'react';
import { UserProvider } from './context/UserContext';
import UserProfile from './components/UserProfile';
import Notifications from './components/Notifications';
import NotificationCounter from './components/NotificationCounter';
import Time from './components/Time';
import { ThemeProvider, ThemeToggle } from './components/ThemeToggle';
import UserList from './components/UserList'; // si tu veux l’utiliser

function App() {
  return (
    <UserProvider>
      <div style={{ fontFamily: 'Arial', padding: 20 }}>
        <h1>Mon Application React</h1>
        <Time />
        <ThemeProvider>
          <ThemeToggle />
        </ThemeProvider>
        <UserList />
        <UserProfile />
        <Notifications />
        <NotificationCounter />
        
      </div>
    </UserProvider>
  );
}

export default App;
