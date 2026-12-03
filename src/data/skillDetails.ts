export type SkillItem = {
  key: string;
};

const languages: SkillItem[] = [
  { key: "golang" },
  { key: "typescript" },
  { key: "javascript" },
  { key: "sql" },
];

const frontend: SkillItem[] = [
  { key: "react" },
  { key: "tanstack" },
  { key: "nextjs" },
  { key: "astro" },
  { key: "tailwind" },
  { key: "zustand" },
  { key: "reduxToolkit" },
];

const mobile: SkillItem[] = [
  { key: "expo" },
  { key: "nitroUi" },
];

const backend: SkillItem[] = [
  { key: "chi" },
  { key: "gin" },
  { key: "laravelGo" },
  { key: "restApis" },
  { key: "graphql" },
  { key: "resend" },
];

const database: SkillItem[] = [
  { key: "postgresql" },
  { key: "supabase" },
];

const testing: SkillItem[] = [
  { key: "vitest" },
  { key: "playwright" },
];

const devops: SkillItem[] = [
  { key: "docker" },
  { key: "githubActions" },
  { key: "gitlabCi" },
  { key: "cloudflare" },
  { key: "render" },
  { key: "aws" },
  { key: "terraform" },
  { key: "tailscale" },
];

const tools: SkillItem[] = [
  { key: "git" },
  { key: "bash" },
  { key: "bun" },
  { key: "vite" },
  { key: "dbeaver" },
  { key: "postman" },
  { key: "lighthouse" },
];

const aiTools: SkillItem[] = [
  { key: "claude" },
  { key: "cursor" },
];

export const skillsDetails = {
  languages,
  frontend,
  mobile,
  backend,
  database,
  testing,
  devops,
  tools,
  aiTools,
};