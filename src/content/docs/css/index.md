---
title: CSS
description: CSS tools, parsers, and layout libraries
---

Modern CSS tooling has evolved beyond preprocessors. This collection covers parsing engines, layout libraries that power frameworks like React Native, and converters that bridge CSS to other formats.

---

## Overview

| Category   | Tools       | Use Case                                        |
| ---------- | ----------- | ----------------------------------------------- |
| CSS-in-JS  | Compiled    | Zero-runtime styling with static extraction     |
| Parsing    | CSSTree     | Building tools that analyze or transform CSS    |
| Layout     | Yoga, Taffy | Cross-platform layout engines for native apps   |
| Conversion | Transform   | Converting between CSS, JSON, and other formats |

---

## CSS-in-JS

### Compiled CSS-in-JS

**[Compiled](https://compiledcssinjs.com/docs/writing-css)** extracts styles at build time, eliminating runtime overhead while preserving the developer experience of CSS-in-JS.

Key features:

- Automatic critical CSS extraction
- TypeScript support with autocomplete
- Compatible with React Server Components
- Zero runtime in production

> **When to use:** You want the colocation benefits of CSS-in-JS without the runtime performance cost.

---

## Parsing & Analysis

### CSSTree

**[CSSTree](https://github.com/csstree/csstree)** is a production-grade CSS toolkit used by tools like Svelte and cssnano.

```bash
npm install css-tree
```

Capabilities:

- **Parser** — Detailed AST following W3C specs
- **Walker** — Traverse and transform the AST
- **Generator** — Convert AST back to CSS
- **Lexer** — Validate values against CSS grammar

Use cases:

- Building CSS linters or formatters
- Analyzing specificity or unused selectors
- Minification and optimization pipelines

---

## Layout Engines

These libraries implement Flexbox layout algorithms for non-browser environments.

| Library                                          | Language            | Used By                           |
| ------------------------------------------------ | ------------------- | --------------------------------- |
| [Yoga](https://www.yogalayout.dev/docs/styling/) | C++ (with bindings) | React Native, Litho, ComponentKit |
| [Taffy](https://github.com/DioxusLabs/taffy)     | Rust                | Dioxus, Bevy UI, custom renderers |

### Yoga

Facebook's cross-platform layout engine. If you're building a React Native app, you're already using Yoga under the hood.

- Implements Flexbox spec with minor deviations
- Bindings available for JavaScript, Java, C#, and more
- Battle-tested in production at massive scale

### Taffy

A modern Rust alternative to Yoga with a focus on correctness and performance.

- Full Flexbox and CSS Grid support
- WebAssembly compatible
- Actively maintained with excellent documentation

---

## Code Converters

### Transform

**[Transform](https://github.com/ritz078/transform)** is a Swiss Army knife for code conversion.

Supported transformations:

- CSS ↔ JS objects
- SVG → JSX / React Native
- JSON ↔ TypeScript types
- GraphQL → TypeScript
- And 30+ more formats

Try it online at [transform.tools](https://transform.tools)
