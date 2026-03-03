import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User, BarChart2 } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-eval-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/home" className="flex items-center space-x-2">
          <BarChart2 className="w-8 h-8 text-eval-red-500" />
          <span className="text-xl font-bold tracking-tight">Performance Evaluation System</span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          {user ? (
            <>
              {user.role === 'ADMIN' && (
                <Link to="/admin/evaluations" className="hover:text-eval-red-300 transition-colors">แผงดูแลระบบ</Link>
              )}
              {user.role === 'EVALUATOR' && (
                <Link to="/evaluator/evaluations" className="hover:text-eval-red-300 transition-colors">แผงผู้ประเมิน</Link>
              )}
              {user.role === 'EVALUATEE' && (
                <Link to="/me/evaluations" className="hover:text-eval-red-300 transition-colors">การประเมินของฉัน</Link>
              )}
              
              <div className="flex items-center space-x-3 bg-eval-blue-900 px-4 py-2 rounded-full border border-eval-blue-700">
                <div className="w-8 h-8 rounded-full bg-eval-red-500 flex items-center justify-center font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">{user.name}</span>
                  <span className="text-xs text-blue-200">{user.role}</span>
                </div>
                <button onClick={handleLogout} className="ml-2 p-1 hover:text-eval-red-400 transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </>
          ) : (
            <div className="space-x-4">
              <Link to="/login" className="hover:text-blue-200">เข้าสู่ระบบ</Link>
              <Link to="/register" className="bg-eval-red-600 px-4 py-2 rounded-lg font-bold hover:bg-eval-red-700 transition-colors">ลงทะเบียน</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
