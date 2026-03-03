import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import AdminEvaluations from './pages/admin/Evaluations';
import AdminEvaluationDetail from './pages/admin/EvaluationDetail';
import AdminUsers from './pages/admin/Users';
import EvaluatorList from './pages/evaluator/EvaluatorList';
import Scoring from './pages/evaluator/Scoring';
import MyEvaluations from './pages/evaluatee/MyEvaluations';
import MyEvaluationDetail from './pages/evaluatee/MyEvaluationDetail';
import Messages from './pages/Messages';
import Guidelines from './pages/Guidelines';
import Support from './pages/Support';
import Directory from './pages/Directory';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col font-sans">
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-8">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              <Route path="/home" element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              } />

              <Route path="/messages" element={
                <ProtectedRoute>
                  <Messages />
                </ProtectedRoute>
              } />

              <Route path="/guidelines" element={
                <ProtectedRoute>
                  <Guidelines />
                </ProtectedRoute>
              } />

              <Route path="/support" element={
                <ProtectedRoute>
                  <Support />
                </ProtectedRoute>
              } />

              <Route path="/directory" element={
                <ProtectedRoute>
                  <Directory />
                </ProtectedRoute>
              } />

              <Route path="/admin/evaluations" element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminEvaluations />
                </ProtectedRoute>
              } />

              <Route path="/admin/evaluations/:id" element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminEvaluationDetail />
                </ProtectedRoute>
              } />

              <Route path="/admin/users" element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminUsers />
                </ProtectedRoute>
              } />

              <Route path="/evaluator/evaluations" element={
                <ProtectedRoute roles={['EVALUATOR']}>
                  <EvaluatorList />
                </ProtectedRoute>
              } />

              <Route path="/evaluator/evaluations/:id" element={
                <ProtectedRoute roles={['EVALUATOR']}>
                  <Scoring />
                </ProtectedRoute>
              } />

              <Route path="/me/evaluations" element={
                <ProtectedRoute roles={['EVALUATEE']}>
                  <MyEvaluations />
                </ProtectedRoute>
              } />

              <Route path="/me/evaluations/:id" element={
                <ProtectedRoute roles={['EVALUATEE']}>
                  <MyEvaluationDetail />
                </ProtectedRoute>
              } />

              <Route path="/" element={<Navigate to="/home" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
