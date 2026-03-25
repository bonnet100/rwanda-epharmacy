import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import useAuthStore from '../../lib/auth';
import { MEDICINES, PHARMACY_INVENTORY, PHARMACIES, getPharmacyById, getMedicineById } from '../../lib/mockData';

export default function PharmacyDashboard() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [pharmacyData, setPharmacyData] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [stats, setStats] = useState({ totalMedicines: 0, lowStockCount: 0, outOfStockCount: 0, totalStock: 0 });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      useAuthStore.getState().loadFromStorage();
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?role=pharmacy_owner');
    } else {
      loadPharmacyData();
    }
  }, [isAuthenticated]);

  const loadPharmacyData = () => {
    const pharmacyId = 1; // Default for MVP demo
    const pharmacy = getPharmacyById(pharmacyId);
    setPharmacyData(pharmacy);

    const pharmacyInventory = PHARMACY_INVENTORY.filter(inv => inv.pharmacy_id === pharmacyId).map(inv => ({
      ...inv,
      medicine_name: getMedicineById(inv.medicine_id)?.name,
      category: getMedicineById(inv.medicine_id)?.category,
      status: inv.stock === 0 ? 'Out of Stock' : inv.stock < 10 ? 'Low Stock' : 'In Stock',
    }));

    setInventory(pharmacyInventory);

    setStats({
      totalMedicines: pharmacyInventory.length,
      lowStockCount: pharmacyInventory.filter(item => item.stock < 10 && item.stock > 0).length,
      outOfStockCount: pharmacyInventory.filter(item => item.stock === 0).length,
      totalStock: pharmacyInventory.reduce((sum, item) => sum + item.stock, 0),
    });
  };

  if (!isAuthenticated) return null;

  return (
    <Layout>
      <Head>
        <title>Pharmacy Dashboard - Rwanda E-Pharmacy</title>
      </Head>

      <div className="py-8 px-4 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 border-b pb-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🏥 Pharmacy Management</h1>
          {pharmacyData && (
            <p className="text-green-600 font-medium">{pharmacyData.name} — {pharmacyData.region} Region</p>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center">
            <p className="text-gray-500 text-sm">Total Types</p>
            <p className="text-3xl font-bold text-gray-900">{stats.totalMedicines}</p>
          </Card>
          <Card className="text-center">
            <p className="text-gray-500 text-sm">Total Units</p>
            <p className="text-3xl font-bold text-blue-600">{stats.totalStock}</p>
          </Card>
          <Card className="text-center">
            <p className="text-gray-500 text-sm">Low Stock</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.lowStockCount}</p>
          </Card>
          <Card className="text-center">
            <p className="text-gray-500 text-sm">Out of Stock</p>
            <p className="text-3xl font-bold text-red-600">{stats.outOfStockCount}</p>
          </Card>
        </div>

        {/* Inventory Table */}
        <Card className="mb-8 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">📋 Inventory Overview</h2>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition">
              + Update Stock
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-bold border-b">
                  <th className="p-4">Medicine</th>
                  <th className="p-4">Category</th>
                  <th className="p-4 text-right">Price (RWF)</th>
                  <th className="p-4 text-right">Qty</th>
                  <th className="p-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {inventory.map((item, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition">
                    <td className="p-4 font-semibold text-gray-900">{item.medicine_name}</td>
                    <td className="p-4 text-gray-600">{item.category}</td>
                    <td className="p-4 text-right font-medium">{item.price} RWF</td>
                    <td className="p-4 text-right font-bold">{item.stock}</td>
                    <td className="p-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        item.status === 'In Stock' ? 'bg-green-100 text-green-700' : 
                        item.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Insurance Partners Section */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h2 className="text-xl font-bold mb-4">🛡️ Insurance Partners</h2>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded border border-blue-200 text-sm font-bold">RSSB (RAMA)</span>
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded border border-blue-200 text-sm font-bold">MITUELLE</span>
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded border border-blue-200 text-sm font-bold">BRITAM</span>
            </div>
            <p className="mt-4 text-xs text-gray-500 italic text-center">Connected via E-Pharmacy Gateway</p>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <h2 className="text-xl font-bold text-green-800 mb-2">💡 Quick Tip</h2>
            <p className="text-sm text-green-700">
              Medicines with "Low Stock" status are automatically flagged on the <b>National Government Dashboard</b> to help predict regional shortages.
            </p>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
