import { apiClient, RemoteProfileAnalysis, RemoteUserSocialProfiles } from './api';

export interface GitHubPublicProfileSnapshot {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
  repositories: Array<{
    name: string;
    url: string;
    description: string | null;
    language: string | null;
    stars: number;
    updatedAt: string;
  }>;
  languages: Array<{ name: string; repositories: number }>;
}

interface GitHubUserResponse {
  login: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface GitHubRepositoryResponse {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

const GITHUB_API = 'https://api.github.com';

export function normalizeGitHubProfileUrl(value: string): string {
  const trimmed = value.trim();
  const candidate = /^[a-zA-Z0-9-]{1,39}$/.test(trimmed)
    ? `https://github.com/${trimmed}`
    : trimmed;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error('أدخل اسم مستخدم GitHub أو رابط حساب صحيحاً.');
  }
  const parts = parsed.pathname.split('/').filter(Boolean);
  if (
    parsed.protocol !== 'https:' ||
    !['github.com', 'www.github.com'].includes(parsed.hostname.toLowerCase()) ||
    parsed.username ||
    parts.length !== 1 ||
    !/^[a-zA-Z0-9-]{1,39}$/.test(parts[0])
  ) {
    throw new Error('أدخل رابط حساب GitHub عام صحيحاً، مثل https://github.com/username.');
  }
  return `https://github.com/${parts[0]}`;
}

export function normalizeLinkedInProfileUrl(value: string): string {
  let parsed: URL;
  try {
    parsed = new URL(value.trim());
  } catch {
    throw new Error('أدخل رابط LinkedIn بصيغة https://www.linkedin.com/in/username.');
  }
  const parts = parsed.pathname.split('/').filter(Boolean);
  if (
    parsed.protocol !== 'https:' ||
    !['linkedin.com', 'www.linkedin.com'].includes(parsed.hostname.toLowerCase()) ||
    parsed.username ||
    parts.length !== 2 ||
    parts[0].toLowerCase() !== 'in' ||
    !/^[a-zA-Z0-9%_-]+$/.test(parts[1])
  ) {
    throw new Error('أدخل رابط ملف LinkedIn عام بصيغة https://www.linkedin.com/in/username.');
  }
  return `https://www.linkedin.com/in/${parts[1]}`;
}

async function requestGitHub<T>(path: string): Promise<T> {
  const response = await fetch(`${GITHUB_API}${path}`, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (response.status === 404) throw new Error('حساب GitHub غير موجود أو ملفه غير عام.');
  if (response.status === 403) throw new Error('حد طلبات GitHub العامة انتهى مؤقتاً. حاول لاحقاً.');
  if (!response.ok) throw new Error(`تعذر جلب بيانات GitHub (HTTP ${response.status}).`);
  return response.json() as Promise<T>;
}

export async function fetchGitHubPublicSnapshot(profileUrl: string): Promise<GitHubPublicProfileSnapshot> {
  const normalizedUrl = normalizeGitHubProfileUrl(profileUrl);
  const username = normalizedUrl.split('/').at(-1)!;
  const encodedUsername = encodeURIComponent(username);
  const [user, repositories] = await Promise.all([
    requestGitHub<GitHubUserResponse>(`/users/${encodedUsername}`),
    requestGitHub<GitHubRepositoryResponse[]>(`/users/${encodedUsername}/repos?sort=updated&per_page=100&type=owner`),
  ]);
  const ownedPublicRepos = repositories.filter(repo => !repo.fork);
  const languageCounts = new Map<string, number>();
  for (const repo of ownedPublicRepos) {
    if (repo.language) languageCounts.set(repo.language, (languageCounts.get(repo.language) || 0) + 1);
  }

  return {
    username: user.login,
    profileUrl: user.html_url,
    publicRepos: user.public_repos,
    followers: user.followers,
    following: user.following,
    createdAt: user.created_at,
    repositories: ownedPublicRepos.map(repo => ({
      name: repo.name,
      url: repo.html_url,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      updatedAt: repo.updated_at,
    })),
    languages: [...languageCounts.entries()]
      .map(([name, count]) => ({ name, repositories: count }))
      .sort((a, b) => b.repositories - a.repositories)
      .slice(0, 6),
  };
}

export const SocialProfilesService = {
  get(): Promise<RemoteUserSocialProfiles> {
    return apiClient.get<RemoteUserSocialProfiles>('/api/v1/users/me/social-profiles');
  },

  save(profiles: Partial<RemoteUserSocialProfiles>): Promise<RemoteUserSocialProfiles> {
    return apiClient.patch<RemoteUserSocialProfiles>('/api/v1/users/me/social-profiles', profiles);
  },

  analyzeGithub(repositoryFullNames: string[], linkedinContext?: string): Promise<RemoteProfileAnalysis> {
    return apiClient.post<RemoteProfileAnalysis>('/api/v1/users/me/social-profiles/analyze-github', {
      repository_full_names: repositoryFullNames,
      linkedin_context: linkedinContext?.trim() || null,
      allow_gemini_processing: true,
    });
  },
};
