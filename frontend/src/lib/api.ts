export interface Profile {
  id: number;
  name: string;
  username: string;
  platform: string;
  bio: string;
  image_url: string;
  confidence_score: number;
  links: string[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function searchProfiles(name: string, platform: string): Promise<Profile[]> {
  const response = await fetch(`${API_BASE_URL}/search`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, platform }),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch results');
  }

  return response.json();
}
