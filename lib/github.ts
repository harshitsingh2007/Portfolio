import { siteConfig } from '@/data/site';

export interface GitHubRepoCard {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  pinned?: boolean;
}

export interface LanguageSlice {
  name: string;
  count: number;
  percent: number;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubProfileData {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  repos: GitHubRepoCard[];
  topLanguages: LanguageSlice[];
  contributions: ContributionDay[];
  totalContributions: number;
  contributionMode: 'calendar' | 'public-events' | 'fallback';
  source: 'live' | 'fallback';
}

interface RestRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
  pushed_at: string;
}

interface RestUser {
  public_repos: number;
  followers: number;
}

interface RestEvent {
  type: string;
  created_at: string;
  payload?: {
    commits?: unknown[];
  };
}

interface JogruberContributionResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
  }>;
}

const PINNED_PRIORITY = [
  'NextNova',
  'hospital-management-webside',
  'codeCrafts-frontend',
  'codeCrafts-backend',
  'GNDEC-LEARN_NOVA',
  'Hackthon-internal',
];

const FALLBACK_REPOS: GitHubRepoCard[] = [
  {
    name: 'NextNova',
    description: 'AI-powered adaptive learning platform with Socket.IO quiz battles.',
    url: 'https://github.com/harshitsingh2007/NextNova',
    homepage: 'https://next-nova-main.vercel.app',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-09-17T15:42:37Z',
    pinned: true,
  },
  {
    name: 'hospital-management-webside',
    description: 'Web-based hospital workflow & scheduling application.',
    url: 'https://github.com/harshitsingh2007/hospital-management-webside',
    homepage: null,
    language: 'JavaScript',
    stars: 1,
    forks: 0,
    updatedAt: '2026-11-25T18:52:40Z',
    pinned: true,
  },
  {
    name: 'codeCrafts-frontend',
    description: 'MERN full-stack marketplace frontend supporting 50+ products.',
    url: 'https://github.com/harshitsingh2007/codeCrafts-frontend',
    homepage: 'https://code-crafts-frontend.vercel.app',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    updatedAt: '2025-10-14T17:36:08Z',
    pinned: true,
  },
  {
    name: 'codeCrafts-backend',
    description: 'Express, MongoDB, JWT auth, Cloudinary & AI recommendations API.',
    url: 'https://github.com/harshitsingh2007/codeCrafts-backend',
    homepage: null,
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    updatedAt: '2025-10-17T14:55:15Z',
    pinned: true,
  },
  {
    name: 'GNDEC-LEARN_NOVA',
    description: 'National hackathon build (Top 15 at GNDEC, Ludhiana).',
    url: 'https://github.com/harshitsingh2007/GNDEC-LEARN_NOVA',
    homepage: null,
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2025-11-26T16:25:03Z',
  },
  {
    name: 'Hackthon-internal',
    description: 'Top 15 finalist build for Geeta University Internal Hackathon.',
    url: 'https://github.com/harshitsingh2007/Hackthon-internal',
    homepage: null,
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    updatedAt: '2025-11-05T15:49:14Z',
  },
];

function computeTopLanguages(repos: { language: string | null }[]): LanguageSlice[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0) || 1;
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      count,
      percent: Math.round((count / total) * 100),
    }));
}

function buildRecentDayWindow(daysCount = 112): ContributionDay[] {
  const today = new Date();
  const days: ContributionDay[] = [];
  for (let i = daysCount - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      count: 0,
      level: 0,
    });
  }
  return days;
}

function toLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

async function fetchGraphQLData(username: string, token: string) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        followers { totalCount }
        repositories(privacy: PUBLIC) { totalCount }
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              url
              homepageUrl
              stargazerCount
              forkCount
              updatedAt
              primaryLanguage { name }
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      'User-Agent': 'harshit-singh-portfolio',
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;
  const json = (await res.json()) as {
    data?: {
      user?: {
        followers?: { totalCount: number };
        repositories?: { totalCount: number };
        pinnedItems?: {
          nodes: Array<{
            name: string;
            description: string | null;
            url: string;
            homepageUrl: string | null;
            stargazerCount: number;
            forkCount: number;
            updatedAt: string;
            primaryLanguage: { name: string } | null;
          }>;
        };
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions: number;
            weeks: Array<{
              contributionDays: Array<{
                date: string;
                contributionCount: number;
                contributionLevel:
                  | 'NONE'
                  | 'FIRST_QUARTILE'
                  | 'SECOND_QUARTILE'
                  | 'THIRD_QUARTILE'
                  | 'FOURTH_QUARTILE';
              }>;
            }>;
          };
        };
      };
    };
  };

  return json.data?.user ?? null;
}

export async function getGitHubData(): Promise<GitHubProfileData> {
  const username = siteConfig.socials.githubUsername;
  const profileUrl = siteConfig.socials.github;
  const token = process.env.GITHUB_TOKEN?.trim();

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'harshit-singh-portfolio',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  try {
    // 1. Fetch REST repos & user profile
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=40&sort=pushed`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    const userJson = userRes.ok ? ((await userRes.json()) as RestUser) : null;
    const reposJson = reposRes.ok ? ((await reposRes.json()) as RestRepo[]) : [];
    const nonForkRepos = reposJson.filter((r) => !r.fork);
    const topLanguages = computeTopLanguages(
      nonForkRepos.length ? nonForkRepos : FALLBACK_REPOS,
    );

    // 2. If GITHUB_TOKEN is available, pull exact pinned repos + 52-week calendar via GraphQL
    if (token) {
      const gqlUser = await fetchGraphQLData(username, token);
      if (gqlUser) {
        const pinnedRepos: GitHubRepoCard[] = (gqlUser.pinnedItems?.nodes ?? []).map(
          (node) => ({
            name: node.name,
            description: node.description,
            url: node.url,
            homepage: node.homepageUrl || null,
            language: node.primaryLanguage?.name ?? null,
            stars: node.stargazerCount,
            forks: node.forkCount,
            updatedAt: node.updatedAt,
            pinned: true,
          }),
        );

        const rawDays = (
          gqlUser.contributionsCollection?.contributionCalendar?.weeks ?? []
        ).flatMap((w) => w.contributionDays);
        const recentDays = rawDays.slice(-140).map((d) => {
          const levelMap: Record<string, 0 | 1 | 2 | 3 | 4> = {
            NONE: 0,
            FIRST_QUARTILE: 1,
            SECOND_QUARTILE: 2,
            THIRD_QUARTILE: 3,
            FOURTH_QUARTILE: 4,
          };
          return {
            date: d.date,
            count: d.contributionCount,
            level: levelMap[d.contributionLevel] ?? 0,
          };
        });

        return {
          username,
          profileUrl,
          publicRepos: gqlUser.repositories?.totalCount ?? userJson?.public_repos ?? 25,
          followers: gqlUser.followers?.totalCount ?? userJson?.followers ?? 3,
          repos: pinnedRepos.length ? pinnedRepos : FALLBACK_REPOS,
          topLanguages,
          contributions: recentDays,
          totalContributions:
            gqlUser.contributionsCollection?.contributionCalendar?.totalContributions ??
            0,
          contributionMode: 'calendar',
          source: 'live',
        };
      }
    }

    // 3. Unauthenticated path: prioritize real flagship repos from REST API
    const prioritizedRepos: GitHubRepoCard[] = nonForkRepos
      .slice()
      .sort((a, b) => {
        const idxA = PINNED_PRIORITY.indexOf(a.name);
        const idxB = PINNED_PRIORITY.indexOf(b.name);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      })
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        description:
          repo.description ??
          FALLBACK_REPOS.find((f) => f.name === repo.name)?.description ??
          null,
        url: repo.html_url,
        homepage: repo.homepage || null,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.pushed_at,
        pinned: PINNED_PRIORITY.includes(repo.name),
      }));

    // Try public contributions endpoint first, then fall back to GitHub public events API
    let contributions: ContributionDay[] = [];
    let totalContributions = 0;
    let contributionMode: GitHubProfileData['contributionMode'] = 'public-events';

    try {
      const contribRes = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
        { next: { revalidate: 3600 } },
      );
      if (contribRes.ok) {
        const contribJson = (await contribRes.json()) as JogruberContributionResponse;
        if (contribJson.contributions?.length) {
          const slice = contribJson.contributions.slice(-140);
          contributions = slice.map((c) => ({
            date: c.date,
            count: c.count,
            level: c.level,
          }));
          totalContributions =
            contribJson.total?.lastYear ??
            contributions.reduce((acc, day) => acc + day.count, 0);
          contributionMode = 'calendar';
        }
      }
    } catch {
      // Fallback handled below via GitHub public events API
    }

    if (!contributions.length) {
      const eventsRes = await fetch(
        `https://api.github.com/users/${username}/events/public?per_page=100`,
        { headers, next: { revalidate: 3600 } },
      );
      const days = buildRecentDayWindow(112);
      const dayMap = new Map<string, ContributionDay>(days.map((d) => [d.date, d]));

      if (eventsRes.ok) {
        const events = (await eventsRes.json()) as RestEvent[];
        for (const ev of events) {
          const dateKey = ev.created_at.slice(0, 10);
          const cell = dayMap.get(dateKey);
          if (!cell) continue;
          const weight =
            ev.type === 'PushEvent' ? Math.max(1, ev.payload?.commits?.length ?? 1) : 1;
          cell.count += weight;
          cell.level = toLevel(cell.count);
          totalContributions += weight;
        }
      }
      contributions = days;
      contributionMode = 'public-events';
    }

    return {
      username,
      profileUrl,
      publicRepos: userJson?.public_repos ?? 25,
      followers: userJson?.followers ?? 3,
      repos: prioritizedRepos.length ? prioritizedRepos : FALLBACK_REPOS,
      topLanguages,
      contributions,
      totalContributions,
      contributionMode,
      source: userRes.ok || reposRes.ok ? 'live' : 'fallback',
    };
  } catch {
    return {
      username,
      profileUrl,
      publicRepos: 25,
      followers: 3,
      repos: FALLBACK_REPOS,
      topLanguages: computeTopLanguages(FALLBACK_REPOS),
      contributions: buildRecentDayWindow(112),
      totalContributions: 0,
      contributionMode: 'fallback',
      source: 'fallback',
    };
  }
}
