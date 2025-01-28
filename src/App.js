import React from 'react';
import { ThemeProvider, Box } from '@mui/material';
import theme from './styles/theme';
import { UserProvider } from './context/UserContext';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import HomePage from './pages/HomePage';
import ProgressPage from './pages/ProgressPage';
import TaskManagerPage from './pages/TaskManagerPage';
import AllTasksPage from './pages/AllTasksPage';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';


function App() {
  return (
    <Router>
      <ThemeProvider theme={theme}>
        <UserProvider>
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
          }}>
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/progres" element={<ProgressPage />} />
              <Route path="/upravljanje-zadatcima" element={<TaskManagerPage />} />
              <Route path="/pregled-zadataka" element={<AllTasksPage />} />
            </Routes>
            <Footer />
          </Box>
        </UserProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
