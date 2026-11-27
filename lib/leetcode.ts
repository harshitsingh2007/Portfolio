import { siteConfig } from '@/data/site';

export interface LeetCodeStats {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalSubmissions: number;
  ranking: number;
  source: 'live' | 'fallback';
  fetchedAt: string;
}

interface GraphQLSubmissionCount {
  difficulty: 'All' | 'Easy' | 'Medium' | 'Hard';
  count: number;
  submissions: number;
}

interface LeetCodeGraphQLResponse {
  data?: {
    matchedUser?: {
      username?: string;
      profile?: {
        ranking?: number;
      };
      submitStatsGlobal?: {
        acSubmissionNum?: GraphQLSubmissionCount[];
      };
    };
  };
}

export async function getLeetCodeStats(): Promise<LeetCodeStats> {
  const username = siteConfig.socials.leetcodeUsername;
  const fallback: LeetCodeStats = {
    ...siteConfig.leetcodeFallback,
    source: 'fallback',
    fetchedAt: new Date().toISOString(),
  };

  try {
    const query = `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          username
          profile {
            ranking
          }
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
          }
        }
      }
    `;

    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
      },
      body: JSON.stringify({ query, variables: { username } }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) return fallback;

    const json = (await response.json()) as LeetCodeGraphQLResponse;
    const matched = json.data?.matchedUser;
    const acList = matched?.submitStatsGlobal?.acSubmissionNum;

    if (!matched || !acList?.length) return fallback;

    const findCount = (diff: GraphQLSubmissionCount['difficulty']) =>
      acList.find((item) => item.difficulty === diff);

    const all = findCount('All');
    const easy = findCount('Easy');
    const medium = findCount('Medium');
    const hard = findCount('Hard');

    return {
      username: matched.username ?? username,
      totalSolved: all?.count ?? fallback.totalSolved,
      easySolved: easy?.count ?? fallback.easySolved,
      mediumSolved: medium?.count ?? fallback.mediumSolved,
      hardSolved: hard?.count ?? fallback.hardSolved,
      totalSubmissions: all?.submissions ?? fallback.totalSubmissions,
      ranking: matched.profile?.ranking ?? fallback.ranking,
      source: 'live',
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return fallback;
  }
}
