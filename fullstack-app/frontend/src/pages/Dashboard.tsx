import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import api from '../lib/axios';
import { MdDashboard, MdPeople, MdLogout } from 'react-icons/md';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      logout();
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <nav className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">A</span>
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">{user?.name?.charAt(0)}</span>
                </div>
                <span className="text-gray-700 font-medium">Halo, {user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <MdLogout className="text-lg" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <div className="flex">
        <nav className="w-64 bg-white/60 backdrop-blur-md shadow-xl border-r border-white/20">
          <div className="p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
              <div className="h-6 w-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-md"></div>
              Menu
            </h2>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/dashboard"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 ${
                    location.pathname === '/dashboard' 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg' 
                      : 'text-gray-600 hover:bg-white/80 hover:shadow-md'
                  }`}
                >
                  <MdDashboard className="text-xl" />
                  <span className="font-medium">Dashboard</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/users"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 ${
                    location.pathname === '/users' 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg' 
                      : 'text-gray-600 hover:bg-white/80 hover:shadow-md'
                  }`}
                >
                  <MdPeople className="text-xl" />
                  <span className="font-medium">User Management</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>
        
        <main className="flex-1 p-6">
          <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-20 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <span className="text-white text-3xl font-bold">🎉</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                Selamat Datang!
              </h2>
              <p className="text-gray-600 text-lg">
                Anda berhasil login sebagai <span className="font-semibold text-blue-600">{user?.email}</span>
              </p>
              <div className="mt-6 flex justify-center space-x-4">
                <div className="bg-blue-100 px-4 py-2 rounded-xl">
                  <span className="text-blue-800 font-medium">Status: Online</span>
                </div>
                <div className="bg-green-100 px-4 py-2 rounded-xl">
                  <span className="text-green-800 font-medium">Verified</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;