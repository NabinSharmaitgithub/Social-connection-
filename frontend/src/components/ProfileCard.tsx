import { Profile } from '@/lib/api';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';

interface ProfileCardProps {
  profile: Profile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  const getConfidenceColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 75) return 'text-blue-600 bg-blue-50 border-blue-200';
    return 'text-amber-600 bg-amber-50 border-amber-200';
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <img
              src={profile.image_url}
              alt={profile.username}
              className="w-16 h-16 rounded-full object-cover border-2 border-slate-100"
            />
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                {profile.name}
                {profile.confidence_score > 90 && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
              </h3>
              <p className="text-slate-500 font-medium">@{profile.username}</p>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">
              {profile.platform}
            </span>
          </div>
        </div>

        <p className="mt-4 text-slate-600 text-sm line-clamp-2">
          {profile.bio}
        </p>

        <div className="mt-6 flex items-center justify-between">
          <div className={clsx(
            "flex items-center gap-1 px-3 py-1.5 rounded-lg border text-sm font-bold",
            getConfidenceColor(profile.confidence_score)
          )}>
            {Math.round(profile.confidence_score)}% Match
          </div>

          <a
            href="#"
            className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors"
            onClick={(e) => e.preventDefault()}
          >
            View Profile <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
