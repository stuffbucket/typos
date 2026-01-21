---
title: Figma to Code
description: Tools for bridging design and development
---

The gap between design and development has never been smaller. These tools help translate Figma designs into production code, maintain design-development parity, and automate repetitive translation work.

---

## The Landscape

| Approach               | Tools                          | Trade-offs                          |
| ---------------------- | ------------------------------ | ----------------------------------- |
| **Manual with guides** | Code Connect, SDS              | High fidelity, requires maintenance |
| **Auto-generation**    | FigmaToCode, react-figma       | Fast iteration, may need cleanup    |
| **AI-assisted**        | Figma-Context-MCP, micro-agent | Emerging, context-aware             |

---

## Official Figma Tools

Figma's own solutions for bridging the gap.

### Code Connect

**[figma/code-connect](https://github.com/figma/code-connect)** links your design system components directly to their code implementations.

How it works:

1. Annotate Figma components with metadata
2. Connect annotations to your codebase
3. Developers see real code snippets in Figma's Dev Mode

Supported frameworks: React, Vue, SwiftUI, Jetpack Compose

---

### Simple Design System (SDS)

**[figma/sds](https://github.com/figma/sds)** is a reference implementation showing how Figma's Variables, Styles, and Components map to a React codebase.

Study this repo to understand:

- Token naming conventions that translate cleanly
- Component API patterns that mirror Figma's properties
- Build processes that keep design and code in sync

---

### Plugin Resources

**[figma/plugin-resources](https://github.com/figma/plugin-resources)** — A curated collection of open-source plugins, widgets, and starter templates for extending Figma.

---

## Code Generation

### FigmaToCode

**[bernaferrari/FigmaToCode](https://github.com/bernaferrari/FigmaToCode)** — The most mature auto-generation option.

| Output   | Quality | Notes                                    |
| -------- | ------- | ---------------------------------------- |
| HTML/CSS | ★★★★☆   | Clean markup, may need responsive tweaks |
| Tailwind | ★★★★☆   | Excellent utility class mapping          |
| Flutter  | ★★★☆☆   | Good starting point, needs refinement    |
| SwiftUI  | ★★★☆☆   | Captures layout, styling needs work      |

### react-figma

**[react-figma/react-figma](https://github.com/react-figma/react-figma)** — Write React components that render _to_ Figma, not _from_ it.

Use case: Generate Figma designs programmatically from data or component libraries.

---

## Component Libraries

Pre-built React components with matching Figma files.

| Library                                                                 | Components | Figma Kit | Style          |
| ----------------------------------------------------------------------- | ---------- | --------- | -------------- |
| [Functional UI Kit](https://github.com/functional-ui/functional-ui-kit) | 50+        | ✓         | Minimal        |
| [Reshaped](https://github.com/reshaped-ui/reshaped)                     | 80+        | ✓         | Professional   |
| [Flowbite](https://github.com/themesberg/flowbite)                      | 400+       | ✓         | Tailwind-based |

---

## Storybook Integration

### addon-designs

**[storybookjs/addon-designs](https://github.com/storybookjs/addon-designs)** embeds Figma frames directly in Storybook's addon panel.

Benefits:

- Visual reference while developing
- Clickable links to source designs
- Supports Figma, images, and iframes

---

## AI & Automation

### Figma-Context-MCP

**[GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP)** — An MCP server that provides Figma layout information to AI coding agents.

Works with: Cursor, Claude, and other MCP-compatible tools.

> **Emerging pattern:** Rather than generating code directly, this approach gives AI assistants context about your designs so they can write more accurate implementations.

### micro-agent

**[BuilderIO/micro-agent](https://github.com/BuilderIO/micro-agent)** — AI agent that iteratively writes and tests code until it works.

---

## Visual Effects

### ShaderGradient

**[ruucm/shadergradient](https://github.com/ruucm/shadergradient)** — Create animated gradient backgrounds for web and Figma.

- WebGL-powered, smooth 60fps
- Framer and Figma plugins
- React component for easy integration

---

## Additional Resources

- **[awesome-design-systems](https://github.com/klaufel/awesome-design-systems)** — Curated list of design system resources for developers
- **[Figma Linux](https://github.com/Figma-Linux/figma-linux)** — Unofficial desktop client for Linux users
