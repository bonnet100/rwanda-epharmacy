import Link from 'next/link';
import { useRouter } from 'next/router';
import useAuthStore from '../lib/auth';

export default function Navbar() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 font-bold text-xl hover:opacity-90 transition">
            <span className="text-2xl">🏥</span>
            <span>Rwanda E-Pharmacy</span>
          </Link>

          <div className="flex items-center space-x-4">
            {isAuthenticated && user ? (
              <>
                <div className="text-sm">
                  <span>Hi, {user.name}</span>
                  <span className="ml-2 text-green-100">({user.role})</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-green-700 hover:bg-green-800 px-4 py-2 rounded-lg text-sm font-semibold transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/" className="hover:bg-green-700 px-4 py-2 rounded-lg transition">
                  Search Medicines
                </Link>
                <Link href="/login" className="bg-white text-green-600 hover:bg-green-50 px-4 py-2 rounded-lg transition font-semibold">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
