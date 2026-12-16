# agentic-workspace-fr — English summary

**A French-language workspace template for working with several AI agents, whatever tool each one runs in.** Plain Markdown files in a git repository, with written rules so that projects outlive any change of agent, model or tool.

- **Projects are tool-agnostic.** Each project folder holds everything an agent needs: mission, roles, rules, current state. Any agent, in any tool, can take it over by reading that folder alone.
- **One coordinator per tool** (Claude Code, Codex, OpenCode, OpenBot, Hermes, MausBot…) sets up its team's agents, keeps their profiles and scheduled routines, and carries shared rules into every project.
- **Several agents per project, one per role** (for example communications and website). Each role writes in its own work folder; work moves between roles through hand-off files with a status.
- **The owner decides.** Agents act autonomously within the task given; changing the framework, publishing or granting access stays a written human decision.
- **Nothing sensitive in the repository.** It is read by hosted models: secrets stay in a vault, and a rule defines what may circulate between agents.

**Getting started**: create your own (preferably private) repository from this template, open your first agent at its root and ask it to read `AGENTS.md`. With an empty registry, it follows `_guides/01-premier-demarrage.md`.

The template is written in French. Versions follow `MAJOR.MINOR.PATCH` (see `NOTES-DE-VERSION.md`). License: [CC BY 4.0](LICENSE).
