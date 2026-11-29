# Skill Hub: 13 skills + one agent

Works automatically when Claude Code runs inside this repo (`.claude/skills`, `.claude/agents`).

## Use them everywhere (all projects)

Copy into your user-level Claude folder:

```bash
git clone -b claude/adoring-ptolemy-qiui87 https://github.com/mjalili1991-tech/eden
mkdir -p ~/.claude/skills ~/.claude/agents
cp -r eden/.claude/skills/* ~/.claude/skills/
cp eden/.claude/agents/skill-hub.md ~/.claude/agents/
npm i -g agent-browser   # needed by the agent-browser skill
```

For claude.ai / the desktop app: zip a skill folder and upload it under Settings → Capabilities → Skills.

## Contents

| Skill | Source |
|---|---|
| grill-me, grilling | mattpocock/skills |
| caveman | JuliusBrussee/caveman |
| agent-browser | vercel-labs/agent-browser |
| find-skills | vercel-labs/skills |
| anti-ui-slop (deslop) | gustavo-henriq/antislop-ui-ux-skill |
| web-design-guidelines | vercel-labs/agent-skills |
| canvas-design | anthropics/skills |
| seo-audit, ai-seo, content-strategy, pricing | coreyhaines31/marketingskills |
| video-lens | kar2phi/video-lens |
| video-use | browser-use/video-use |

Agent: `skill-hub` (`.claude/agents/skill-hub.md`) routes each request to the right skill.
