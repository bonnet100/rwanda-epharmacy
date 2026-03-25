import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import Card from '../components/Card';
import { MEDICINES } from '../lib/mockData';

// This is your clean Logo component for a professional medical look
const Logo = () => (
  <div className="flex items-center gap-2 mb-8 justify-center">
    <svg width="50" height="50" viewBox="0 0 100 100" className="text-green-600">
      <rect x="35" y="10" width="30" height="80" fill="currentColor" rx="5" />
      <rect x="10" y="35" width="80" height="30" fill="currentColor" rx="5" />
    </svg>
    <span className="font-bold text-2xl text-gray-800">Rwanda E-Pharmacy</span>
  </div>
);

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = MEDICINES.filter(m => 
        m.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 10);
      setSearchResults(results);
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };

  const handleMedicineClick = (medicine) => {
    router.push(`/search-results?medicine=${medicine.id}&name=${medicine.name}`);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file.name);
      const randomCount = Math.random() > 0.5 ? 2 : 3;
      const shuffled = [...MEDICINES].sort(() => Math.random() - 0.5);
      const detected = shuffled.slice(0, randomCount);
      setSearchResults(detected);
      setShowResults(true);
      setSearchQuery(`Detected: ${detected.map(m => m.name).join(', ')}`);
    }
  };

  return (
    <Layout>
      <Head>
        <title>Rwanda E-Pharmacy - Find Medicines Easily</title>
      </Head>

      {/* Hero Section */}
      <section className="py-12 px-4 bg-gradient-to-r from-green-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto text-center">
          <Logo />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Your Digital Healthcare Hub
          </h1>
          <p className="text-lg text-gray-600 mb-10">
            Find medicines, compare prices, and connect with pharmacies across Rwanda
          </p>

          {/* Search Section */}
          <Card className="mb-12 shadow-xl border-t-4 border-green-500">
            <h2 className="text-xl font-bold mb-6 text-gray-800">🔍 Search Medicines (No Login Required)</h2>
            <div className="space-y-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter medicine name (e.g., Paracetamol)"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full px-6 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-green-500 text-lg shadow-sm"
                />
                {showResults && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl mt-2 shadow-2xl z-50">
                    {searchResults.map((medicine) => (
                      <button
                        key={medicine.id}
                        onClick={() => handleMedicineClick(medicine)}
                        className="w-full text-left px-6 py-4 hover:bg-green-50 border-b last:border-b-0 first:rounded-t-xl last:rounded-b-xl transition"
                      >
                        <div className="font-bold text-green-700">{medicine.name}</div>
                        <div className="text-sm text-gray-500">{medicine.category}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-100">
                <label className="block text-gray-500 text-sm mb-3">Or upload a photo of your prescription:</label>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="p-upload" />
                <label htmlFor="p-upload" className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-green-500 text-green-600 rounded-lg font-bold cursor-pointer hover:bg-green-50 transition">
                  <span>📷</span> Upload Prescription
                </label>
                {uploadedFile && <p className="text-green-600 text-sm mt-2">✓ {uploadedFile} analyzed</p>}
              </div>
            </div>
          </Card>

          {/* User Roles */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:border-green-500 border-2 border-transparent transition cursor-pointer">
              <h3 className="font-bold text-lg mb-2 text-green-600">🏪 Pharmacy</h3>
              <p className="text-sm text-gray-600 mb-4">Update stock and manage orders.</p>
              <Link href="/login?role=pharmacy" className="text-sm font-bold underline">Login</Link>
            </Card>
            <Card className="hover:border-green-500 border-2 border-transparent transition cursor-pointer">
              <h3 className="font-bold text-lg mb-2 text-green-600">🏛️ Government</h3>
              <p className="text-sm text-gray-600 mb-4">View national health trends.</p>
              <Link href="/login?role=government" className="text-sm font-bold underline">Login</Link>
            </Card>
            <Card className="hover:border-green-500 border-2 border-transparent transition cursor-pointer">
              <h3 className="font-bold text-lg mb-2 text-green-600">🛡️ Insurance</h3>
              <p className="text-sm text-gray-600 mb-4">Track claims and partnerships.</p>
              <Link href="/login?role=insurance" className="text-sm font-bold underline">Login</Link>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-10 text-center">
        <p className="opacity-50 text-sm">&copy; 2026 Rwanda E-Pharmacy. Built for Mastercard Foundation SEF 2.0.</p>
      </footer>
    </Layout>
  );
}
