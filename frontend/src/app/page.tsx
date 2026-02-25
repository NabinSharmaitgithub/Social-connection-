'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function Home() {
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('instagram');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      router.push(`/results?name=${encodeURIComponent(name)}&platform=${encodeURIComponent(platform)}`);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm flex flex-col">
        <h1 className="text-6xl font-bold mb-8 text-slate-900 tracking-tight">
          CrossSocial <span className="text-blue-600">Finder</span>
        </h1>
        <p className="text-xl text-slate-600 mb-12 text-center max-w-2xl">
          Search a person on one platform and automatically find their accounts on others using AI-powered matching.
        </p>

        <form onSubmit={handleSearch} className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Person's Name</label>
              <input
                type="text"
                id="name"
                placeholder="e.g. Alex Kumar"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-900"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="w-full md:w-48">
              <label htmlFor="platform" className="block text-sm font-medium text-slate-700 mb-1">Source Platform</label>
              <select
                id="platform"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white text-slate-900"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
              >
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="twitter">Twitter / X</option>
                <option value="facebook">Facebook</option>
                <option value="snapchat">Snapchat</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 text-lg"
          >
            Find Accounts
          </button>
        </form>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-slate-400 opacity-60">
          <div className="flex items-center gap-2">🔍 AI Matching</div>
          <div className="flex items-center gap-2">📊 Confidence Scoring</div>
          <div className="flex items-center gap-2">🌐 Cross-Platform</div>
          <div className="flex items-center gap-2">🛡️ Public Data Only</div>
        </div>
      </div>
    </main>
  );
}
