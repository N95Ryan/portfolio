export type SkillItem = {
  key: string;
};

const languages: SkillItem[] = [
  { key: "golang" },
  { key: "typescript" },
  { key: "javascript" },
];

const frontend: SkillItem[] = [
  { key: "react" },
  { key: "nextjs" },
  { key: "astro" },
  { key: "expo" },
  { key: "tailwind" },
  { key: "tanstack" },
  { key: "zustand" },
  { key: "reduxToolkit" },
];

const backend: SkillItem[] = [
  { key: "chi" },
  { key: "gin" },
  { key: "restApis" },
  { key: "graphql" },
  { key: "resend" },
];

const database: SkillItem[] = [
  { key: "postgresql" },
  { key: "supabase" },
  { key: "dbeaver" },
];

const testing: SkillItem[] = [
  { key: "vitest" },
  { key: "playwright" },
  { key: "lighthouse" },
  { key: "postman" },
];

const devops: SkillItem[] = [
  { key: "docker" },
  { key: "tailscale" },
  { key: "cloudflare" },
  { key: "aws" },
  { key: "terraform" },
  { key: "render" },
  { key: "githubActions" },
  { key: "gitlabCi" },
];

const tools: SkillItem[] = [
  { key: "git" },
  { key: "bash" },
  { key: "vite" },
  { key: "bun" },
];

const aiTools: SkillItem[] = [
  { key: "claude" },
  { key: "cursor" },
];

export const skillsDetails = {
  languages,
  frontend,
  backend,
  database,
  testing,
  devops,
  tools,
  aiTools,
};
