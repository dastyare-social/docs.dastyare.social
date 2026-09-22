"use client";

import dynamic from "next/dynamic";

const GithubInfo = dynamic(
  () => import("fumadocs-ui/components/github-info").then((m) => m.GithubInfo),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col gap-1.5 rounded-lg p-2 text-sm">
        <p className="font-medium">Loading repository…</p>
      </div>
    ),
  },
);

export function ProjectGithubInfo({ repo }: { repo: string }) {
  return <GithubInfo owner="dastyare-social" repo={repo} />;
}
