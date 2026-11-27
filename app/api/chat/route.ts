import { NextResponse } from 'next/server';
import { z } from 'zod';
import { siteConfig } from '@/data/site';
import { projects } from '@/data/projects';
import { achievements, experiences, skillGroups } from '@/data/skills';

const chatRequestSchema = z.object({
  question: z.string().trim().min(2).max(400),
});

function buildGroundedFallbackAnswer(question: string): string {
  const q = question.toLowerCase();

  if (
    q.includes('queue') ||
    q.includes('hospital') ||
    q.includes('triage') ||
    q.includes('heap') ||
    q.includes('fastapi')
  ) {
    const queueProj = projects.find((p) => p.slug === 'ai-queue-system');
    return `${queueProj?.title} is Harshit's multi-tenant clinical queue & telemetry platform built across React 18/Vite, Node.js/Express + Socket.IO + PostgreSQL/Prisma, and Python FastAPI + Scikit-Learn. It features 6 portals, a priority min-heap engine (emergency tokens outrank routine visits), ensemble wait-time forecasting, and 10 live-database integration test suites.`;
  }

  if (q.includes('nextnova') || q.includes('quiz') || q.includes('socket')) {
    const nextnova = projects.find((p) => p.slug === 'nextnova');
    return `${nextnova?.title} (${nextnova?.timeframe}) is Harshit's AI-powered learning platform built with Next.js, Node.js, Express, MongoDB, and Socket.IO. It includes 15+ learning workflows, 5+ AI features (tutor, chatbot, adaptive paths, course generator, roadmaps), 20+ JWT/RBAC REST APIs, and live Socket.IO quiz battles with XP, streaks, and leaderboards.`;
  }

  if (q.includes('code-craft') || q.includes('craft') || q.includes('marketplace')) {
    const cc = projects.find((p) => p.slug === 'code-crafts');
    return `${cc?.title} (${cc?.timeframe}) is a MERN full-stack marketplace supporting 50+ products, 20+ reusable UI components (85% coverage), JWT authentication, a shopping cart and admin CRUD dashboard, 15+ REST APIs, Cloudinary media optimization, and AI-based recommendations.`;
  }

  if (q.includes('intern') || q.includes('experience') || q.includes('work')) {
    const summary = experiences
      .map((e) => `${e.role} at ${e.company} (${e.period})`)
      .join(' and ');
    return `Harshit has completed internships as ${summary}. At Software Services and Solutions, he built 3+ Next.js apps with SSR/SSG/App Router reducing page load time by 35% and integrated 25+ JWT REST APIs; at Geeta Technical Hub, he architected 3+ MERN full-stack apps and 10+ REST APIs.`;
  }

  if (
    q.includes('leetcode') ||
    q.includes('hack') ||
    q.includes('award') ||
    q.includes('milestone') ||
    q.includes('achievement')
  ) {
    return `Harshit placed Top 15 in both the National Hackathon (GNDEC, Ludhiana) and Geeta University Internal Hackathon, holds 4★ C++ on HackerRank, has solved 165+ problems on LeetCode (${siteConfig.socials.leetcode}), and earned GitHub's Pull Shark and Quickdraw badges.`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech')) {
    const groups = skillGroups
      .map((g) => `${g.category}: ${g.items.map((i) => i.name).join(', ')}`)
      .join(' | ');
    return `Harshit's core stack spans ${groups}.`;
  }

  return `${siteConfig.name} (${siteConfig.tagline}) builds full-stack apps with React, Next.js, Node.js, Express, PostgreSQL/Prisma, MongoDB, Socket.IO, FastAPI, and C++/DSA. Ask about the AI Queue System, NEXTNOVA, CODE-CRAFTS, his internships, or LeetCode milestones—or reach him at ${siteConfig.email}.`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as unknown;
    const parsed = chatRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please ask a short question (2–400 characters).' },
        { status: 400 },
      );
    }

    const { question } = parsed.data;
    const openAiKey = process.env.OPENAI_API_KEY?.trim();

    if (openAiKey) {
      const systemContext = [
        `You are a concise portfolio assistant for ${siteConfig.name} (${siteConfig.tagline}).`,
        `Only state facts from this profile: ${siteConfig.summary}`,
        `Projects: ${projects.map((p) => `${p.title}: ${p.problemSolved}`).join(' | ')}`,
        `Experience: ${experiences.map((e) => `${e.company} (${e.period}): ${e.highlights.join(' ')}`).join(' | ')}`,
        `Achievements: ${achievements.map((a) => `${a.title} (${a.metric})`).join(', ')}`,
        `If asked something outside this data, say you don't have that detail and share ${siteConfig.email}.`,
      ].join('\n');

      const aiRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.3,
          max_tokens: 220,
          messages: [
            { role: 'system', content: systemContext },
            { role: 'user', content: question },
          ],
        }),
      });

      if (aiRes.ok) {
        const aiJson = (await aiRes.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const content = aiJson.choices?.[0]?.message?.content?.trim();
        if (content) {
          return NextResponse.json({ answer: content, mode: 'llm' });
        }
      }
    }

    return NextResponse.json({
      answer: buildGroundedFallbackAnswer(question),
      mode: 'grounded-fallback',
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to process question right now.' },
      { status: 500 },
    );
  }
}
