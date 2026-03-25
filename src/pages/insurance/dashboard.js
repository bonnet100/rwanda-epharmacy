import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import useAuthStore from '../../lib/auth';
import { PHARMACIES, INSURANCE_TRANSACTIONS } from '../../lib/mockData';

export default function InsuranceDashboard() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    useAuthStore.getState().loadFromStorage();
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?role=insurance');
    }
  }, [isAuthenticated, router]);

  const totalAmount = INSURANCE_TRANSACTIONS.reduce((sum, t) => sum + t.amount_covered, 0);

  if (!isAuthenticated) return null;

  return (
    <Layout>
      <Head>
        <title>Insurance Portal - Rwanda E-Pharmacy</title>
      </Head>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="flex justify-between items-center mb-8 border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">🛡️ Insurance Partner Portal</h1>
            <p className="text-gray-500">Welcome back, {user?.name || 'RSSB Admin'}</p>
          </div>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700"
          >
            {isEditing ? '← Back to Stats' : '⚙️ Settings'}
          </button>
        </div>

        {isEditing ? (
          <Card className="max-w-md mx-auto">
            <h2 className="text-xl font-bold mb-4">Account Settings</h2>
            <p className="text-sm text-gray-600 mb-4">Manage your provider credentials and API keys.</p>
            <div className="space-y-3">
              <input type="text" className="w-full border p-2 rounded" placeholder="Provider Name" defaultValue="RSSB" />
              <button className="w-full bg-green-600 text-white py-2 rounded font-bold">Update Profile</button>
            </div>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-green-50">
                <p className="text-xs font-bold text-green-700 uppercase">Claims Processed</p>
                <p className="text-3xl font-black">{INSURANCE_TRANSACTIONS.length}</p>
              </Card>
              <Card className="bg-blue-50">
                <p className="text-xs font-bold text-blue-700 uppercase">Total Payouts</p>
                <p className="text-3xl font-black">{totalAmount.toLocaleString()} RWF</p>
              </Card>
              <Card className="bg-purple-50">
                <p className="text-xs font-bold text-purple-700 uppercase">Partners</p>
                <p className="text-3xl font-black">{PHARMACIES.length}</p>
              </Card>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1">
                <h3 className="font-bold mb-4 text-gray-700">Partner Pharmacies</h3>
                <div className="space-y-2">
                  {PHARMACIES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPharmacy(p.name)}
                      className={`w-full p-3 text-left rounded border transition ${
                        selectedPharmacy === p.name ? 'bg-blue-600 text-white border-blue-600' : 'bg-white hover:border-blue-400'
                      }`}
                    >
                      <p className="font-bold text-sm">{p.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <Card>
                  <h3 className="font-bold text-lg mb-4">
                    {selectedPharmacy ? `Claims for ${selectedPharmacy}` : 'Select a pharmacy to view claims'}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-gray-400 text-xs uppercase border-b">
                          <th className="pb-2">Patient</th>
                          <th className="pb-2">Medicine</th>
                          <th className="pb-2 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {INSURANCE_TRANSACTIONS.filter(t => !selectedPharmacy || t.pharmacy_name === selectedPharmacy).map((t) => (
                          <tr key={t.id} className="text-sm">
                            <td className="py-3 font-medium">{t.patient_id}</td>
                            <td className="py-3 text-gray-600">{t.medicine_name}</td>
                            <td className="py-3 text-right font-bold text-green-600">{t.amount_covered} RWF</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}