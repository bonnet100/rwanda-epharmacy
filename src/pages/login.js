import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';
import Card from '../components/Card';
import useAuthStore from '../lib/auth';

export default function Login() {
  const router = useRouter();
  const { role: queryRole } = router.query;
  const { setAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [role, setRole] = useState(queryRole || 'pharmacy_owner');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate authentication for the SEF 2.0 MVP
      const mockUser = {
        id: 'user-' + Math.random().toString(36).substr(2, 4),
        name: role.replace('_', ' ').toUpperCase(),
        email: formData.email,
        role: role,
      };

      const mockToken = 'mock-session-token';
      setAuth(mockUser, mockToken);

      // Redirect based on selected dashboard
      const roleRoutes = {
        pharmacy_owner: '/pharmacy/dashboard',
        government: '/government/dashboard',
        insurance: '/insurance/dashboard',
      };

      router.push(roleRoutes[role] || '/');
    } catch (err) {
      setError('Invalid credentials. Please try the demo login below.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Head>
        <title>Login - Rwanda E-Pharmacy</title>
      </Head>

      <div className="py-12 px-4 min-h-screen flex items-center bg-gray-50">
        <div className="max-w-md mx-auto w-full">
          <Card className="shadow-2xl border-t-4 border-green-600">
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Platform Portal</h1>
              <p className="text-gray-600">Secure access for healthcare partners</p>
            </div>

            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Select Your Role:</label>
                <select 
                  value={role} 
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:border-green-500 outline-none transition font-medium"
                >
                  <option value="pharmacy_owner">🏪 Pharmacy Owner</option>
                  <option value="government">🏛️ Government Admin</option>
                  <option value="insurance">🛡️ Insurance Company</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@gov.rw"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:border-green-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:border-green-500 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl transition shadow-lg disabled:opacity-50"
              >
                {loading ? 'Authenticating...' : 'Enter Dashboard'}
              </button>
            </form>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-xs font-bold text-blue-800 mb-2 uppercase">Demo Access Credentials:</p>
              <ul className="text-xs text-blue-700 space-y-1">
                <li><strong>Pharmacy:</strong> pierre@pharmacy.com / password123</li>
                <li><strong>Gov:</strong> admin@gov.rw / password123</li>
              </ul>
            </div>

            <div className="mt-6 text-center">
              <Link href="/" className="text-sm text-gray-500 hover:text-green-600 transition">
                ← Return to Public Medicine Search
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
