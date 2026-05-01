// We are defining which component should load for each URL path
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Signup from './pages/Signup';
import AddDepartment from './pages/AddDepartment';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';
import DeleteEmployee from './pages/DeleteEmployee';
import DeleteDepartment from './pages/DeleteDepartment';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Login/>} />                  {/* Route for Login page, this will be the default page when the app loads */}             
          <Route path="/signup" element={<Signup/>} />           {/* Route for Signup page */}

      
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />     {/* Route for Dashboard page */}
          <Route path="/add-department" element={<ProtectedRoute><AddDepartment/></ProtectedRoute>} />
          <Route path="/add-employee" element={<ProtectedRoute><AddEmployee/></ProtectedRoute>} />
          <Route path="/edit-employee/:id" element={<ProtectedRoute><EditEmployee/></ProtectedRoute>} /> 
          <Route path="/delete-employee/:id"element={<ProtectedRoute><DeleteEmployee/></ProtectedRoute>} />
          <Route path="/delete-department/:id"element={<ProtectedRoute><DeleteDepartment/></ProtectedRoute>} /> 
        </Routes> 
    </Router>
  );
}

export default App;