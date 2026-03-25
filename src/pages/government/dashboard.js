import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import useAuthStore from '../../lib/auth';
import {
  MEDICINES,
  RWANDA_REGIONS,
  PHARMACY_INVENTORY,
  getMedicineById,
  getMedicineUsageData,
} from '../../lib/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function GovernmentDashboard() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [selectedRegion, setSelectedRegion] = useState('kigali');
  const [regionMedicines, setRegionMedicines] = useState([]);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [medicineUsageData, setMedicineUsageData] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      useAuthStore.getState().loadFromStorage();
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?role=government');
    } else {
      loadRegionData(selectedRegion);
    }
  }, [isAuthenticated, selectedRegion]);

  const loadRegionData = (regionId) => {
    const region = RWANDA_REGIONS.find(r => r.id === regionId);
    if (region) {
      const medicines = region.medicines.map(id => getMedicineById(id));
      setRegionMedicines(medicines);
      setSelectedMedicine(null);
      setMedicineUsageData(null);
    }
  };

  const handleMedicineClick = (medicineId) => {
    setSelectedMedicine(medicineId);
    const data = getMedicineUsageData(medicineId);
    const chartData = data.labels.map((label, idx) => ({
      name: label,
      usage: data.data[idx],
    }));
    setMedicineUsageData({ ...data, chartData });
  };

  const totalPharmacies = RWANDA_REGIONS.reduce((sum, r) => sum + r.pharmacies.length, 0);
  const outOfStockCount = PHARMACY_INVENTORY.filter(inv => inv.stock === 0).length;
  const lowStockCount = PHARMACY_INVENTORY.filter(inv => inv.stock < 10 && inv.stock > 0).length;

  if (!isAuthenticated) return null;

  return (
    <Layout>
      <Head>
        <title>Government Dashboard - Rwanda E-Pharmacy</title>
      </Head>

      <div className="py-8 px-4 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🏛️ National Health Monitor</h1>
          <p className="text-gray-600 font-medium">Ministry of Health Data Portal</p>
        </div>

        {/* Key National Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center border-t-4 border-green-500">
            <p className="text-gray-500 text-xs font-bold uppercase">Pharmacies</p>
            <p className="text-3xl font-black text-gray-900">{totalPharmacies}</p>
          </Card>
          <Card className="text-center border-t-4 border-blue-500">
            <p className="text-gray-500 text-xs font-bold uppercase">Unique Meds</p>
            <p className="text-3xl font-black text-gray-900">{MEDICINES.length}</p>
          </Card>
          <Card className="text-center border-t-4 border-yellow-500">
            <p className="text-gray-500 text-xs font-bold uppercase">Low Stock</p>
            <p className="text-3xl font-black text-yellow-600">{lowStockCount}</p>
          </Card>
          <Card className="text-center border-t-4 border-red-500">
            <p className="text-gray-500 text-xs font-bold uppercase">Out of Stock</p>
            <p className="text-3xl font-black text-red-600">{outOfStockCount}</p>
          </Card>
        </div>

        {/* Region Selector */}
        <Card className="mb-8">
          <h2 className="text-xl font-bold mb-4">🗺️ Select Region for Analysis</h2>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {RWANDA_REGIONS.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region.id)}
                className={`p-3 rounded-lg text-sm font-bold transition border-2 ${
                  selectedRegion === region.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50 border-gray-200'
                }`}
              >
                {region.name}
              </button>
            ))}
          </div>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Medicine List */}
          <Card className="lg:col-span-1 h-fit">
            <h3 className="font-bold mb-4 text-gray-800">Medicines in {selectedRegion.toUpperCase()}</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
              {regionMedicines.map((med) => (
                <button
                  key={med.id}
                  onClick={() => handleMedicineClick(med.id)}
                  className={`w-full text-left p-3 rounded border ${
                    selectedMedicine === med.id ? 'bg-blue-50 border-blue-500' : 'bg-white border-gray-100'
                  }`}
                >
                  <p className="font-semibold text-sm">{med.name}</p>
                  <p className="text-xs text-gray-500">{med.category}</p>
                </button>
              ))}
            </div>
          </Card>

          {/* Analytics Chart */}
          <Card className="lg:col-span-2 min-h-[400px]">
            {medicineUsageData ? (
              <>
                <h3 className="text-xl font-bold mb-6 text-blue-900">📈 6-Month Usage Trend: {medicineUsageData.medicine.name}</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={medicineUsageData.chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="usage" stroke="#2563eb" strokeWidth={3} dot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm text-blue-800 font-medium">Regional Insight:</p>
                  <p className="text-xs text-blue-700 mt-1">Average monthly consumption is {Math.round(medicineUsageData.data.reduce((a, b) => a + b, 0) / 6)} units. Stock levels in {selectedRegion} are currently sufficient for the next 45 days.</p>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400 italic">
                Select a medicine from the list to view regional analytics
              </div>
            )}
          </Card>
        </div>
      </div>
    </Layout>
  );
}