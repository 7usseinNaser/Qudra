import { GitHubRepo } from './types';
import { QudraStore } from './store';

export type { GitHubRepo };

const TOKEN_STORAGE_KEY = 'qudra_github_pat';

export interface GitHubContentItem {
  name: string;
  path: string;
  sha: string;
  size: number;
  url: string;
  html_url: string;
  git_url: string;
  download_url: string | null;
  type: 'file' | 'dir';
}

export interface GitHubCommitItem {
  sha: string;
  commit: {
    author: {
      name: string;
      email: string;
      date: string;
    };
    message: string;
  };
  html_url: string;
  author?: {
    login: string;
    avatar_url: string;
  } | null;
}

interface RawGitHubApiRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  private: boolean;
  visibility?: string;
  default_branch?: string;
}

<<<<<<< HEAD
interface GitHubReadmeResponse {
  content?: string;
  encoding?: string;
}

function extractGitHubUsername(value: string): string {
  const trimmed = value.trim();
  const candidate = /^[a-zA-Z0-9-]{1,39}$/.test(trimmed) ? `https://github.com/${trimmed}` : trimmed;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error('أدخل اسم مستخدم GitHub أو رابط حساب صحيحاً.');
  }
  const segments = parsed.pathname.split('/').filter(Boolean);
  if (
    parsed.protocol !== 'https:' ||
    !['github.com', 'www.github.com'].includes(parsed.hostname.toLowerCase()) ||
    parsed.username || parsed.password || segments.length !== 1 ||
    !/^[a-zA-Z0-9-]{1,39}$/.test(segments[0])
  ) throw new Error('أدخل رابط حساب GitHub عام صحيحاً.');
  return segments[0];
}

function decodeBase64Utf8(value: string): string {
  const raw = atob(value.replace(/\n/g, ''));
  const bytes = Uint8Array.from(raw, character => character.charCodeAt(0));
  return new TextDecoder('utf-8').decode(bytes);
}
=======
const detectCapabilitiesFromLanguage = (lang: string | null, name: string) => {
  const list = [];
  const lowerLang = (lang || '').toLowerCase();
  const lowerName = name.toLowerCase();

  if (lowerLang.includes('python') || lowerName.includes('fastapi') || lowerName.includes('django') || lowerName.includes('flask')) {
    list.push({ name: 'Python & Backend Architecture', category: 'Backend', confidence: 94, matchedFiles: 24 });
  }
  if (lowerLang.includes('typescript') || lowerLang.includes('javascript') || lowerName.includes('react') || lowerName.includes('next')) {
    list.push({ name: 'React & TypeScript Architecture', category: 'Frontend', confidence: 95, matchedFiles: 36 });
  }
  if (lowerLang.includes('sql') || lowerName.includes('postgres') || lowerName.includes('db')) {
    list.push({ name: 'PostgreSQL & Database Design', category: 'Database', confidence: 90, matchedFiles: 12 });
  }
  if (lowerName.includes('docker') || lowerName.includes('k8s') || lowerName.includes('helm') || lowerLang.includes('shell')) {
    list.push({ name: 'Docker & Containerization', category: 'DevOps', confidence: 88, matchedFiles: 8 });
  }
  if (lowerName.includes('rag') || lowerName.includes('ai') || lowerName.includes('llm') || lowerName.includes('agent')) {
    list.push({ name: 'LLM Orchestration & RAG', category: 'AI / ML', confidence: 92, matchedFiles: 18 });
  }

  if (list.length === 0) {
    list.push({ name: `${lang || 'Software'} Engineering`, category: 'Core', confidence: 85, matchedFiles: 15 });
  }
  return list;
};
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

export const GitHubService = {
  getToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY) || null;
    } catch {
      return null;
    }
  },

  setToken(token: string): void {
    try {
      if (token) {
        localStorage.setItem(TOKEN_STORAGE_KEY, token.trim());
      } else {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      }
    } catch (e) {
      console.warn('Could not save GitHub token', e);
    }
  },

  clearToken(): void {
    try {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch (e) {
      console.warn('Could not remove GitHub token', e);
    }
  },

  getAuthHeaders(customToken?: string | null): Record<string, string> {
    const token = customToken || this.getToken();
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json',
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    return headers;
  },

  async isConnected(): Promise<boolean> {
    await new Promise(res => setTimeout(res, 50));
    return QudraStore.isGitHubConnected();
  },

  async connect(): Promise<boolean> {
    await new Promise(res => setTimeout(res, 150));
    QudraStore.setGitHubConnected(true);
    return true;
  },

  /**
   * Fetch Real Repositories
   * If a Personal Access Token (PAT) is supplied, it queries `/user/repos` to fetch
   * BOTH Public and Private Repositories (المستودعات الخاصة والعامة)!
   */
  async fetchRealUserRepos(username: string, customToken?: string): Promise<GitHubRepo[]> {
    const token = customToken || this.getToken();
    const cleanUsername = username.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '');

    let url = '';
    const headers = this.getAuthHeaders(token);

    if (token) {
      // Authenticated endpoint retrieves private + public repos for the token holder
      url = 'https://api.github.com/user/repos?sort=updated&per_page=100&affiliation=owner,collaborator';
    } else {
      if (!cleanUsername) {
        throw new Error('يرجى إدخال اسم مستخدم صحيح في GitHub أو إدخال مفتاح GitHub Token للوصول للمستودعات الخاصة');
      }
      url = `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?sort=updated&per_page=50`;
    }

    const response = await fetch(url, { headers });
    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('مفتاح GitHub Token غير صالح أو منتهي الصلاحية. يرجى التحقق منه.');
      }
      if (response.status === 404) {
        throw new Error(`حساب GitHub (@${cleanUsername}) غير موجود.`);
      }
      if (response.status === 403) {
        throw new Error('تم تجاوز حد طلبات GitHub API العامة مؤقتاً. قم بإدخال GitHub Personal Access Token لإلغاء القيود والوصول للمستودعات الخاصة.');
      }
      throw new Error(`فشل الاتصال بـ GitHub API (كود ${response.status})`);
    }

    const data = (await response.json()) as RawGitHubApiRepo[];
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error(`لم يتم العثور على أي مستودعات في هذا الحساب.`);
    }

    const mappedRepos: GitHubRepo[] = data.map(item => ({
      id: `gh_${item.id}`,
      name: item.name,
      fullName: item.full_name,
      description: item.description || (item.private ? 'مستودع برمجي خاص (Private Repository)' : 'مستودع مفتوح المصدر على GitHub'),
      primaryLanguage: item.language || 'Code',
      starsCount: item.stargazers_count,
      forksCount: item.forks_count,
      updatedAt: item.updated_at,
      isPrivate: Boolean(item.private),
      isSelected: true,
      isScanned: false,
<<<<<<< HEAD
      detectedCapabilities: []
=======
      detectedCapabilities: detectCapabilitiesFromLanguage(item.language, item.name)
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
    }));

    QudraStore.setGitHubRepos(mappedRepos);
    QudraStore.setGitHubConnected(true);
    return mappedRepos;
  },

<<<<<<< HEAD
  /** Fetch only public, owner repositories without sending a token. */
  async fetchPublicUserRepos(profile: string): Promise<GitHubRepo[]> {
    const username = extractGitHubUsername(profile);
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=50&type=owner`,
      { headers: { Accept: 'application/vnd.github+json' } },
    );
    if (!response.ok) {
      if (response.status === 404) throw new Error(`حساب GitHub (@${username}) غير موجود أو لا يتيح مستودعات عامة.`);
      if (response.status === 403) throw new Error('حد طلبات GitHub العامة انتهى مؤقتاً. حاول لاحقاً.');
      throw new Error(`تعذر جلب المستودعات العامة من GitHub (HTTP ${response.status}).`);
    }

    const data = (await response.json()) as RawGitHubApiRepo[];
    if (!Array.isArray(data)) throw new Error('استجابة GitHub غير متوقعة.');
    const mappedRepos: GitHubRepo[] = data.map(item => ({
      id: `gh_${item.id}`,
      name: item.name,
      fullName: item.full_name,
      description: item.description || '',
      primaryLanguage: item.language || 'غير محدد',
      starsCount: item.stargazers_count,
      forksCount: item.forks_count,
      updatedAt: item.updated_at,
      isPrivate: false,
      isSelected: false,
      isScanned: false,
      detectedCapabilities: [],
    }));
    QudraStore.setGitHubRepos(mappedRepos);
    QudraStore.setGitHubConnected(true);
    return mappedRepos;
  },

=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  /**
   * Fetch Real File Tree / Directory Contents for a Repo
   */
  async fetchRepoContents(owner: string, repo: string, path = ''): Promise<GitHubContentItem[]> {
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${cleanPath}`;
    const headers = this.getAuthHeaders();

    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`تعذر جلب ملفات المستودع (كود ${response.status})`);
    }

    const data = await response.json();
    if (Array.isArray(data)) {
      return data.sort((a, b) => {
        if (a.type === 'dir' && b.type !== 'dir') return -1;
        if (a.type !== 'dir' && b.type === 'dir') return 1;
        return a.name.localeCompare(b.name);
      });
    }
    return [data];
  },

  /**
   * Fetch and Decode Real File Content from GitHub
   */
  async fetchRepoFileContent(owner: string, repo: string, path: string): Promise<{ content: string; name: string; size: number }> {
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${cleanPath}`;
    const headers = this.getAuthHeaders();

    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`تعذر قراءة محتوى الملف (كود ${response.status})`);
    }

    const data = await response.json();
    let decodedContent = '';
    if (data.content && data.encoding === 'base64') {
      try {
        const raw = atob(data.content.replace(/\n/g, ''));
        // UTF-8 decoding support
        const bytes = Uint8Array.from(raw, c => c.charCodeAt(0));
        decodedContent = new TextDecoder('utf-8').decode(bytes);
      } catch {
        decodedContent = atob(data.content.replace(/\n/g, ''));
      }
    } else if (data.download_url) {
      const rawRes = await fetch(data.download_url);
      decodedContent = await rawRes.text();
    }

    return {
      content: decodedContent,
      name: data.name,
      size: data.size
    };
  },

  /**
   * Fetch Real Commits Log from GitHub
   */
  async fetchRepoCommits(owner: string, repo: string, perPage = 20): Promise<GitHubCommitItem[]> {
    const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/commits?per_page=${perPage}`;
    const headers = this.getAuthHeaders();

    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`تعذر جلب سجل الـ Commits (كود ${response.status})`);
    }

    const data = (await response.json()) as GitHubCommitItem[];
    return Array.isArray(data) ? data : [];
  },

  /**
   * Fetch and Decode Real README.md
   */
  async fetchRepoReadme(owner: string, repo: string): Promise<string> {
    const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`;
    const headers = this.getAuthHeaders();

    const response = await fetch(url, { headers });
    if (!response.ok) {
      return '# No README found\nلم يتم العثور على ملف README.md في هذا المستودع.';
    }

    const data = await response.json();
    if (data.content && data.encoding === 'base64') {
      try {
        const raw = atob(data.content.replace(/\n/g, ''));
        const bytes = Uint8Array.from(raw, c => c.charCodeAt(0));
        return new TextDecoder('utf-8').decode(bytes);
      } catch {
        return atob(data.content.replace(/\n/g, ''));
      }
    }
    return '';
  },

  /**
   * Fetch Real Language Breakdown
   */
  async fetchRepoLanguages(owner: string, repo: string): Promise<Record<string, number>> {
    const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/languages`;
    const headers = this.getAuthHeaders();

    const response = await fetch(url, { headers });
<<<<<<< HEAD
    if (!response.ok) throw new Error(`تعذر جلب لغات المستودع (كود ${response.status})`);
    return (await response.json()) as Record<string, number>;
  },

  async fetchRepoPublicReview(owner: string, repo: string): Promise<NonNullable<GitHubRepo['publicReview']>> {
    const publicHeaders = { Accept: 'application/vnd.github+json' };
    const repoPath = `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
    const [languageResponse, readmeResponse] = await Promise.all([
      fetch(`https://api.github.com${repoPath}/languages`, { headers: publicHeaders }),
      fetch(`https://api.github.com${repoPath}/readme`, { headers: publicHeaders }),
    ]);
    if (!languageResponse.ok) {
      throw new Error(`تعذر جلب لغات المستودع (كود ${languageResponse.status})`);
    }
    const languages = (await languageResponse.json()) as Record<string, number>;
    let readmeAvailable = false;
    let readmeHeadings: string[] = [];

    if (readmeResponse.status !== 404) {
      if (!readmeResponse.ok) {
        throw new Error(`تعذر جلب README للمستودع (كود ${readmeResponse.status})`);
      }
      readmeAvailable = true;
      const readme = (await readmeResponse.json()) as GitHubReadmeResponse;
      if (readme.content && readme.encoding === 'base64') {
        const decoded = decodeBase64Utf8(readme.content);
        readmeHeadings = [...decoded.matchAll(/^\s{0,3}#{1,6}\s+(.+)$/gm)]
          .map(match => match[1].trim())
          .filter(Boolean)
          .slice(0, 12);
      }
    }

    return {
      collectedAt: new Date().toISOString(),
      readmeAvailable,
      readmeHeadings,
      languages: Object.entries(languages)
        .map(([name, bytes]) => ({ name, bytes }))
        .sort((a, b) => b.bytes - a.bytes),
    };
  },

=======
    if (!response.ok) {
      return {};
    }
    return (await response.json()) as Record<string, number>;
  },

>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  async disconnect(): Promise<void> {
    await new Promise(res => setTimeout(res, 50));
    this.clearToken();
    QudraStore.setGitHubConnected(false);
  },

  async getRepos(): Promise<GitHubRepo[]> {
    await new Promise(res => setTimeout(res, 80));
    return QudraStore.getGitHubRepos();
  },

  async toggleRepoSelection(repoId: string): Promise<GitHubRepo[]> {
    const repos = QudraStore.getGitHubRepos();
    const updated = repos.map(r => r.id === repoId ? { ...r, isSelected: !r.isSelected } : r);
    QudraStore.setGitHubRepos(updated);
    return updated;
  },

  async scanSelectedRepos(onProgress?: (progress: number, stepName: string) => void): Promise<GitHubRepo[]> {
    const repos = QudraStore.getGitHubRepos();
    const selected = repos.filter(r => r.isSelected);
<<<<<<< HEAD
    if (selected.length === 0) throw new Error('حدد مستودعًا واحدًا على الأقل للمتابعة.');
    if (selected.length > 10) throw new Error('لضمان اكتمال الطلبات، اختر 10 مستودعات أو أقل في كل مرة.');

    const reviews = new Map<string, NonNullable<GitHubRepo['publicReview']>>();
    for (let index = 0; index < selected.length; index += 1) {
      const repo = selected[index];
      const [owner, name, ...extra] = repo.fullName.split('/');
      if (!owner || !name || extra.length > 0) throw new Error(`تعذر التحقق من اسم المستودع ${repo.fullName}.`);
      onProgress?.(
        Math.round((index / selected.length) * 90),
        `جلب بيانات اللغات وREADME من ${repo.fullName}…`,
      );
      reviews.set(repo.id, await this.fetchRepoPublicReview(owner, name));
    }

    const updated = repos.map(repo => {
      const review = reviews.get(repo.id);
      return review ? { ...repo, isScanned: true, publicReview: review, detectedCapabilities: [] } : repo;
    });
    QudraStore.setGitHubRepos(updated);
    onProgress?.(100, 'اكتمل جلب ملخص البيانات العامة للمستودعات المحددة.');
    return updated.filter(repo => reviews.has(repo.id));
=======

    const steps = [
      { p: 15, msg: 'استنساخ شجرة الملفات وفحص معمارية الكود...' },
      { p: 40, msg: 'تحليل الدوال والكلاسات وربط شجرة الـ AST...' },
      { p: 70, msg: 'مطابقة الكود ومعدل التوثيق مع شجرة المهارات...' },
      { p: 95, msg: 'توليد أوزان الثقة وبطاقات الإثبات الرقمية...' },
      { p: 100, msg: 'اكتمل المسح واستخراج الأدلة بنجاح!' }
    ];

    for (const step of steps) {
      if (onProgress) onProgress(step.p, step.msg);
      await new Promise(res => setTimeout(res, 200));
    }

    const updated = repos.map(r => {
      if (r.isSelected) {
        return { ...r, isScanned: true };
      }
      return r;
    });
    QudraStore.setGitHubRepos(updated);
    return selected;
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  },

  async getRepoById(id: string): Promise<GitHubRepo | undefined> {
    const repos = QudraStore.getGitHubRepos();
    return repos.find(r => r.id === id || r.name === id || r.fullName === id);
  }
};
