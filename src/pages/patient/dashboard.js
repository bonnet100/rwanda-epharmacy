import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import { MEDICINES, PHARMACY_INVENTORY, PHARMACIES, getMedicineById, getPharmacyById } from '../../lib/mockData';

export default function PatientDashboard() {
  const router = useRouter();
  const [medicines, setMedicines] = useState(MEDICINES.slice(0, 10));
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [priceComparison, setPriceComparison] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = MEDICINES.filter(m => m.name.toLowerCase().includes(query.toLowerCase()));
      setMedicines(results);
      setShowSearch(true);
    } else {
      setMedicines(MEDICINES.slice(0, 10));
      setShowSearch(false);
    }
  };

  const handleSelectMedicine = (medicineId) => {
    setSelectedMedicine(medicineId);
    // Get all pharmacies that have this medicine in stock
    const inventory = PHARMACY_INVENTORY.filter(inv => inv.medicine_id === medicineId);
    const comparison = inventory.map(inv => ({
      pharmacy_id: inv.pharmacy_id,
      pharmacy_name: getPharmacyById(inv.pharmacy_id)?.name,
      price: inv.price,
      stock: inv.stock,
      status: inv.stock === 0 ? 'Out of Stock' : inv.stock < 10 ? 'Low Stock' : 'In Stock',
    })).sort((a, b) => a.price - b.price);

    setPriceComparison(comparison);
  };

  return (
    <Layout>
      <Head>
        <title>Search Medicines - Rwanda E-Pharmacy</title>
      </Head>

      <div className="py-8 px-4">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🔍 Medicine Search</h1>
          <p className="text-gray-600">Find medicines and compare prices across pharmacies</p>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search medicine by name..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full px-6 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500 text-lg"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setMedicines(MEDICINES.slice(0, 10));
                  setShowSearch(false);
                }}
                className="absolute right-4 top-3 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            )}
          </div>
          {showSearch && medicines.length === 0 && (
            <p className="text-gray-600 text-center py-4">No medicines found matching "{searchQuery}"</p>
          )}
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Available Medicines */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <h2 className="text-xl font-bold mb-4">💊 Available Medicines</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {medicines.map((medicine) => (
                  <button
                    key={medicine.id}
                    onClick={() => handleSelectMedicine(medicine.id)}
                    className={`w-full text-left p-3 rounded-lg transition ${
                      selectedMedicine === medicine.id
                        ? 'bg-green-100 border-2 border-green-600'
                        : 'bg-gray-50 border-2 border-gray-200 hover:border-green-400'
                    }`}
                  >
                    <div className="font-semibold text-gray-900">{medicine.name}</div>
                    <div className="text-xs text-gray-600">{medicine.category}</div>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Price Comparison */}
          <div className="lg:col-span-2">
            {selectedMedicine ? (
              <Card>
                <h2 className="text-2xl font-bold mb-6">
                  💰 Price Comparison - {getMedicineById(selectedMedicine)?.name}
                </h2>

                {priceComparison.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-600">
                      This medicine is not available in any pharmacy right now.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {priceComparison.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:shadow-md transition"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-lg text-gray-900">
                              🏥 {item.pharmacy_name}
                            </h3>
                            <p className="text-gray-600 text-sm">Pharmacy</p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-green-600">
                              {item.price} RWF
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 border-t pt-3">
                          <div>
                            <p className="text-gray-600 text-sm">Stock</p>
                            <p className="font-semibold">{item.stock} units</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Status</p>
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold inline-block ${
                                item.status === 'In Stock'
                                  ? 'bg-green-100 text-green-700'
                                  : item.status === 'Low Stock'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <div className="text-right">
                            <Link
                              href="/search-results"
                              className="text-green-600 hover:text-green-700 font-semibold text-sm"
                            >
                              Details →
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Best Price Highlight */}
                    {priceComparison.length > 0 && (
                      <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                        <p className="text-sm text-gray-600">
                          💰 Cheapest price: <span className="font-bold text-green-600">{Math.min(...priceComparison.map(p => p.price))} RWF</span>
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </Card>
            ) : (
              <Card className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  Select a medicine from the list to see prices across pharmacies
                </p>
              </Card>
            )}
          </div>
        </div>

        {/* Medicine Details */}
        {selectedMedicine && (
          <Card className="mt-8">
            <h3 className="text-2xl font-bold mb-4">ℹ️ About This Medicine</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-600 mb-2">Description</p>
                <p className="text-gray-900 font-semibold">{getMedicineById(selectedMedicine)?.description}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-2">Category</p>
                <p className="text-gray-900 font-semibold">{getMedicineById(selectedMedicine)?.category}</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
}

          <SearchBar onSearch={handleSearch} placeholder="Search by medicine name..." />
        </Card>

        {/* Filters */}
        <Card className="mb-8">
          <h3 className="text-lg font-bold mb-4">Filter by Insurance</h3>
          <select
            value={insuranceFilter}
            onChange={(e) => setInsuranceFilter(e.target.value)}
            className="input-field"
          >
            <option value="">All Insurance Companies</option>
            {insuranceCompanies.map((ins) => (
              <option key={ins.id} value={ins.name}>
                {ins.name}
              </option>
            ))}
          </select>
        </Card>

        {/* Medicines List */}
        {medicines.length > 0 && (
          <Card className="mb-8">
            <h3 className="text-lg font-bold mb-4">Available Medicines</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {medicines.map((med) => (
                <button
                  key={med.id}
                  onClick={() => handleSelectMedicine(med.id)}
                  className={`p-4 rounded-lg border-2 transition text-left ${
                    selectedMedicine === med.id
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <p className="font-semibold">{med.name}</p>
                  <p className="text-sm text-gray-600">Click to see prices</p>
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* Price Comparison */}
        {priceComparison.length > 0 && (
          <Card>
            <h3 className="text-lg font-bold mb-4">💰 Price Comparison</h3>
            <div className="space-y-4">
              {priceComparison.map((item) => (
                <div key={item.id} className="p-4 border border-gray-200 rounded-lg hover:bg-green-50 transition">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-lg">{item.name}</h4>
                      <p className="text-gray-600">{item.pharmacy_name}</p>
                      <p className="text-sm text-gray-500">📍 {item.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">{item.price} RWF</p>
                      <p className="text-sm text-gray-600">Stock: {item.stock}</p>
                    </div>
                  </div>
                  {item.accepted_insurance && item.accepted_insurance.length > 0 && (
                    <p className="text-sm text-blue-600 mt-2">
                      🛡️ Insurance: {item.accepted_insurance.join(', ')}
                    </p>
                  )}
                  <button className="mt-3 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-semibold transition">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Nearby Pharmacies */}
        {pharmacies.length > 0 && !selectedMedicine && (
          <Card>
            <h3 className="text-lg font-bold mb-4">🏪 Nearby Pharmacies</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pharmacies.map((pharmacy) => (
                <Card key={pharmacy.id} className="border-2 border-green-100">
                  <h4 className="font-bold text-lg mb-2">{pharmacy.name}</h4>
                  <p className="text-gray-600 text-sm">📍 {pharmacy.location}</p>
                  <p className="text-gray-600 text-sm">📞 {pharmacy.phone}</p>
                  {pharmacy.accepted_insurance && pharmacy.accepted_insurance.length > 0 && (
                    <p className="text-sm text-blue-600 mt-2">
                      Accepts: {pharmacy.accepted_insurance.join(', ')}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
}
