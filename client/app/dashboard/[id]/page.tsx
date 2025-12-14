'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '@/lib/api';
import { ArrowLeft, Clock, Globe, Hash } from 'lucide-react';
import { format } from 'date-fns'; // You might need to install this: npm i date-fns

export default function WebsiteDetails() {
  const { id } = useParams(); // Get the ID from the URL
  const router = useRouter();

  const [website, setWebsite] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      // Fetch Website Details
      const siteRes = await api.get(`/websites/${id}`);
      setWebsite(siteRes.data);

      // Fetch History
      const historyRes = await api.get(`/snapshots/history/${id}`);
      setHistory(historyRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading history...</div>;
  if (!website) return <div className="p-10 text-center">Website not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <button 
          onClick={() => router.back()} 
          className="flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </button>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{website.name}</h1>
              <a 
                href={website.url} 
                target="_blank" 
                rel="noreferrer" 
                className="text-blue-600 hover:underline flex items-center gap-2 mt-1"
              >
                <Globe className="w-4 h-4" /> {website.url}
              </a>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              website.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
            }`}>
              {website.status.toUpperCase()}
            </span>
          </div>
          
          <div className="mt-6 flex gap-6 text-sm text-gray-500 border-t pt-4">
             <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Interval: {website.checkInterval || 60}s
             </div>
             {website.selector && (
               <div className="flex items-center gap-2">
                  <Hash className="w-4 h-4" />
                  Selector: <code className="bg-gray-100 px-2 py-0.5 rounded text-gray-800">{website.selector}</code>
               </div>
             )}
          </div>
        </div>

        {/* History List */}
        <h2 className="text-lg font-semibold mb-4 text-gray-900">Check History</h2>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {history.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No history available yet.</div>
          ) : (
            <div className="divide-y divide-gray-100">
              {history.map((snapshot) => (
                <div key={snapshot._id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-900">
                      {snapshot.createdAt ? new Date(snapshot.createdAt).toLocaleString() : 'Just now'}
                    </span>
                    <span className="text-xs font-mono text-gray-400 bg-gray-100 px-2 py-1 rounded">
                      Hash: {snapshot.hash.substring(0, 8)}...
                    </span>
                  </div>
                  
                  {/* Content Preview */}
                  {/* AI Smart Summary */}
                    <div className="mt-2">
                    {snapshot.summary ? (
                        <div className="bg-blue-50 text-blue-900 p-3 rounded-md border border-blue-100 flex gap-2 items-start">
                        <span className="text-xl">🤖</span>
                        <p className="text-sm font-medium">{snapshot.summary}</p>
                        </div>
                    ) : (
                        /* Fallback to Code view if no AI summary */
                        <div className="bg-gray-900 text-gray-300 p-3 rounded-md font-mono text-xs overflow-x-auto h-24">
                        {snapshot.content ? snapshot.content.substring(0, 300) : 'No content'}...
                        </div>
                    )}
                    </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}