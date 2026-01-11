# CLAUDE.md - AI Assistant Guide

This document provides context and guidance for AI assistants working on the Rainbow CSV Obsidian plugin.

## Project Overview

**Rainbow CSV for Obsidian** is a plugin that adds rainbow coloring to CSV content in markdown code blocks, making it easier to visually distinguish columns.

### Key Features
- Rainbow text coloring for CSV columns (15 colors, cycling for additional columns)
- Multiple delimiter support (comma, tab, semicolon, pipe)
- Theme-aware (light/dark mode support)
- Plain text formatting (no table conversion)
- Performance optimized for large CSV files

## Project Structure

```
obsidian-rainbow/
├── main.ts              # Main plugin entry point
├── styles.css           # CSS for rainbow colors and theming
├── manifest.json        # Plugin metadata
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── esbuild.config.mjs   # Build configuration
└── README.md            # User-facing documentation
```

## Key Files

### main.ts
The main plugin file containing:
- `RainbowCSVPlugin` class extending Obsidian's `Plugin`
- CSV parsing logic with automatic delimiter detection
- Inline rendering using `MarkdownPostProcessor`
- Settings management
- Plugin lifecycle methods (`onload`, `onunload`)

**Important Implementation Details:**
- Uses inline `<span>` elements for coloring individual cells
- Preserves whitespace and formatting with CSS `white-space: pre`
- Detects delimiters by counting occurrences in the first line
- Applies colors via CSS classes (`.csv-col-0` through `.csv-col-14`)

### styles.css
Contains:
- Rainbow color definitions for 15 columns
- Light and dark theme variants using `.theme-light` and `.theme-dark`
- CSV container styling

### manifest.json
Plugin metadata including:
- Plugin ID: `obsidian-rainbow-csv`
- Version information
- Obsidian API version requirements
- Author and description

## Development Workflow

### Building
```bash
npm install          # Install dependencies
npm run dev          # Development mode with watch
npm run build        # Production build
npm run typecheck    # Run TypeScript type checking
```

### Testing Manually
1. Build the plugin with `npm run build`
2. Copy `main.js`, `manifest.json`, and `styles.css` to a test vault's `.obsidian/plugins/obsidian-rainbow-csv/` directory
3. Reload Obsidian and enable the plugin
4. Create a note with CSV code blocks

### Code Block Format
The plugin processes markdown code blocks with the `csv` language identifier:

````markdown
```csv
name,age,city
John,25,NYC
```
````

## Technical Details

### Delimiter Detection
The plugin automatically detects delimiters by:
1. Counting occurrences of `,`, `\t`, `;`, and `|` in the first line
2. Selecting the delimiter with the highest count
3. Defaulting to comma if no clear winner

### Performance Optimizations
- Inline rendering instead of complex DOM manipulation
- Simple string operations for parsing
- CSS-based coloring (no JavaScript-based styling)
- Minimal DOM nodes created

### Color Cycling
15 rainbow colors are defined (red, orange, yellow, green, cyan, blue, purple, pink, etc.).
Columns beyond 15 cycle back to the first color using modulo arithmetic: `col % 15`

## Common Tasks

### Adding New Features
1. Modify `main.ts` for logic changes
2. Update `styles.css` for styling changes
3. Update `README.md` for user-facing documentation
4. Update `manifest.json` version if releasing
5. Test thoroughly with various CSV formats

### Debugging
- Check the Obsidian developer console (Ctrl+Shift+I / Cmd+Option+I)
- Add `console.log()` statements in `main.ts`
- Verify CSS is loading in the developer tools

### Changing Colors
- Edit the CSS custom properties in `styles.css`
- Maintain both `.theme-light` and `.theme-dark` variants
- Keep accessibility in mind (sufficient contrast)

## API Dependencies

### Obsidian API
- `Plugin` - Base class for plugins
- `MarkdownPostProcessor` - For processing code blocks
- `PluginSettingTab` - For settings UI (if extended)
- Standard Obsidian types and interfaces

### External Dependencies
- None! This is a pure Obsidian plugin with no external runtime dependencies

## Conventions

### Code Style
- TypeScript with strict type checking
- ESLint configuration in `.eslintrc`
- EditorConfig for consistent formatting (`.editorconfig`)

### Git Workflow
- Feature branches should start with `claude/` prefix
- Clear, descriptive commit messages
- Push to designated branch only

## Important Notes

- **Do NOT** push to main/master branch without explicit permission
- **Preserve** existing code block formatting (plain text, not tables)
- **Maintain** performance for large CSV files
- **Test** with all four delimiter types (comma, tab, semicolon, pipe)
- **Keep** the plugin lightweight and fast

## Resources

- [Obsidian Plugin API](https://github.com/obsidianmd/obsidian-api)
- [Obsidian Plugin Developer Docs](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)
- [Sample Obsidian Plugin](https://github.com/obsidianmd/obsidian-sample-plugin)

## Support

For issues and feature requests, users should visit the GitHub repository's Issues page.
