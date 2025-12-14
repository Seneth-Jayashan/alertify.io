'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { toast } from 'sonner';
import { Plus, Trash2, ExternalLink, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const router = useRouter();
  const [websites, setWebsites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [newUrl, setNewUrl] = useState('');
  const [newName, setNewName] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newSelector, setNewSelector] = useState('');

  // 1. Fetch Websites on Load
  useEffect(() => {
    fetchWebsites();
  }, []);

  const fetchWebsites = async () => {
    try {
      const res = await api.get('/websites');
      setWebsites(res.data);
    } catch (error) {
      console.error(error);
      // If error is 401 (Unauthorized), redirect to login
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  // 2. Add New Website
  const handleAddWebsite = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdding(true);

    try {
      const res = await api.post('/websites', {
        url: newUrl,
        name: newName,
        selector: newSelector, // <--- Send this
      });
      
      setWebsites([...websites, res.data]); // Update list instantly
      setNewUrl('');
      setNewName('');
      toast.success('Website added to monitor!');
    } catch (error) {
      toast.error('Failed to add website');
    } finally {
      setIsAdding(false);
    }
  };

  // 3. Delete Website
  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/websites/${id}`);
      setWebsites(websites.filter((site) => site._id !== id));
      toast.success('Website removed');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <button 
            onClick={() => {
                localStorage.removeItem('token');
                router.push('/login');
            }}
            className="text-sm text-gray-500 hover:text-red-500"
          >
            Logout
          </button>
        </div>

        {/* --- Add Website Form --- */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <h2 className="text-lg font-semibold mb-4">Monitor a new site</h2>
          <form onSubmit={handleAddWebsite} className="flex gap-4">
            <input
              type="text"
              placeholder="Site Name (e.g. iPhone Price)"
              className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              required
            />
            <input
              type="url"
              placeholder="https://example.com"
              className="flex-[2] rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              required
            />
            <input
                type="text"
                placeholder="CSS Selector (Optional, e.g. .price)"
                className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                value={newSelector}
                onChange={(e) => setNewSelector(e.target.value)}
            />
            <button
              type="submit"
              disabled={isAdding}
              className="bg-blue-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
            >
              {isAdding ? <Loader2 className="animate-spin w-4 h-4" /> : <Plus className="w-4 h-4" />}
              Add Monitor
            </button>
          </form>
        </div>

        {/* --- Website List --- */}
        <div className="grid gap-4">
          {loading ? (
            <p className="text-gray-500">Loading your monitors...</p>
          ) : websites.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500">You aren't monitoring any sites yet.</p>
            </div>
          ) : (
            websites.map((site) => (
              <div key={site._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    {/* Make the name a Link */}
                    <Link href={`/dashboard/${site._id}`} className="hover:underline">
                    <h3 className="font-semibold text-gray-900 text-lg">{site.name}</h3>
                    </Link>
                    
                    <a href={site.url} target="_blank" rel="noreferrer" className="text-sm text-blue-500 hover:underline flex items-center gap-1">
                    {site.url} <ExternalLink className="w-3 h-3" />
                    </a>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${site.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {site.status.toUpperCase()}
                  </span>
                  <button 
                    onClick={() => handleDelete(site._id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}