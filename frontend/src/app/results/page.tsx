'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { searchProfiles, Profile } from '@/lib/api';
import { ProfileCard } from '@/components/ProfileCard';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

function ResultsContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || '';
  const platform = searchParams.get('platform') || '';

  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (name) {
      setLoading(true);
      searchProfiles(name, platform)
        .then(setProfiles)
        .catch(err => {
          console.error(err);
          setError('Failed to find matching profiles. Please try again later.');
        })
        .finally(() => setLoading(false));
    }
  }, [name, platform]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-600 font-medium">Analyzing social graph and matching profiles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Oops! Something went wrong</h2>
        <p className="text-slate-600 mb-6">{error}</p>
        <Link href="/" className="text-blue-600 font-bold hover:underline">
          Go back to search
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto w-full px-4 py-12">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Results for <span className="text-blue-600">"{name}"</span>
          </h1>
          <p className="text-slate-500 mt-2">
            Found {profiles.length} potential matches across {new Set(profiles.map(p => p.platform)).size} platforms.
          </p>
        </div>
        <Link
          href="/"
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold transition-colors bg-slate-100 px-4 py-2 rounded-lg"
        >
          <ArrowLeft className="w-4 h-4" /> New Search
        </Link>
      </div>

      {profiles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map(profile => (
            <ProfileCard key={`${profile.platform}-${profile.username}`} profile={profile} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-2xl border-2 border-dashed border-slate-200">
          <p className="text-slate-400 text-lg">No matches found above the 50% confidence threshold.</p>
          <button
            onClick={() => window.location.href = '/'}
            className="mt-4 text-blue-600 font-bold hover:underline"
          >
            Try a different name or platform
          </button>
        </div>
      )}
    </div>
  );
}

export default function ResultsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
        </div>
      }>
        <ResultsContent />
      </Suspense>
    </main>
  );
}
