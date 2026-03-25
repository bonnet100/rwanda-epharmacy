import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import Card from '../components/Card';
import { MEDICINES, PHARMACY_INVENTORY, PHARMACIES } from '../lib/mockData';

export default function SearchResults() {
  const router = useRouter();
  const { medicine, name } = router.query;
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (medicine) {
      // Get all pharmacies that have this medicine in stock
      const inventory = PHARMACY_INVENTORY.filter(inv => inv.medicine_id === parseInt(medicine));
      const pharmacyResults = inventory.map(inv => {
        const pharmacy = PHARMACIES.find(p => p.id === inv.pharmacy_id);
        return {
          pharmacy_id: pharmacy.id,
          pharmacy_name: pharmacy.name,
          region: pharmacy.region,
          address: pharmacy.address,
          medicine_name: name,
          price: inv.price,
          stock: inv.stock,
          status: inv.stock === 0 ? 'Out of Stock' : inv.stock < 10 ? 'Low Stock' : 'In Stock',
        };
      });
      setResults(pharmacyResults);
      setLoading(false);
    }
  }, [medicine, name]);

  if (loading) {
    return (
      <Layout>
        <div className="py-16 text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Head>
        <title>Search Results - {name} | Rwanda E-Pharmacy</title>
      </Head>

      <div className="py-8 px-4">
        <button
          onClick={() => router.back()}
          className="mb-6 text-green-600 hover:text-green-700 font-semibold"
        >
          ← Back to Search
        </button>

        <h1 className="text-4xl font-bold text-gray-900 mb-2">💊 {name}</h1>
        <p className="text-gray-600 mb-8">Found in {results.length} pharmacy/pharmacies</p>

        {results.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-600 text-lg">
              Sorry, this medicine is not available in any pharmacy right now.
            </p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {results.map((result, idx) => (
              <Card key={idx} className="hover:shadow-lg transition">
                <div className="grid md:grid-cols-5 gap-4">
                  <div>
                    <p className="text-gray-600 text-sm">Pharmacy</p>
                    <p className="font-bold text-gray-900">{result.pharmacy_name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Region</p>
                    <p className="font-semibold text-gray-900">{result.region}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Price</p>
                    <p className="font-bold text-green-600 text-lg">{result.price} RWF</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Stock</p>
                    <p className="font-semibold text-gray-900">{result.stock} units</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Status</p>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        result.status === 'In Stock'
                          ? 'bg-green-100 text-green-700'
                          : result.status === 'Low Stock'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {result.status}
                    </span>
                  </div>
                </div>
                <div className="text-sm text-gray-600 mt-4">
                  📍 {result.address}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Search Again */}
        <div className="mt-12 text-center">
          <button
            onClick={() => router.push('/')}
            className="btn-primary text-lg"
          >
            Search Another Medicine
          </button>
        </div>
      </div>
    </Layout>
  );
}
