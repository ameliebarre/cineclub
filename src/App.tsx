import { Outlet } from 'react-router';
import './App.css';

function App() {
  return (
    <>
      <header>CinéClub</header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default App;
