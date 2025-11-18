# Agent-Native SDD Platform

> **Spec-Driven Development (SDD) Platform designed for both humans and AI agents**

## Overview

The SDD Platform is a next-generation CLI tool that scaffolds Spec-Driven Development projects. Unlike traditional tools designed only for human developers, SDD Platform is **Agent-Native** - it's built from the ground up to be used by both humans and AI agents like Claude Code.

## Key Features

### 🤖 **Agent-Native Design**

- **Dual Output Modes**: Human-friendly colored terminal output AND machine-parseable JSON
- **Context Injection**: Automatically generates `.sdd-context` file for AI agents to understand project structure
- **Structured Output**: `--agent-mode` flag enables JSON output for programmatic consumption

### 📝 **Dual Entry Points**

#### Mode 1: Import Mode
Start with existing requirements documents (Markdown, Text, etc.):

```bash
sdd init my-project --source requirements.md
```

The CLI will:
1. Parse the document
2. Send it to Claude API
3. Generate SDD structure
4. Create all necessary files

#### Mode 2: Interactive Mode
Start from scratch with guided Q&A:

```bash
sdd init my-project --interactive
```

The CLI will:
1. Ask about your domain
2. Ask about core features
3. Dive into details
4. Generate structure from conversation

### 🏗️ **Structured Output**

Every SDD initialization creates a complete file structure:

```
your-project/
├── src/
│   └── [domain]/
│       └── [feature]/
│           ├── [component].spec.ts     # Input/Output interfaces
│           ├── [component].logic.ts    # Pure business logic
│           ├── [component].ui.tsx      # Presentation component
│           └── [component].page.tsx    # Orchestration layer
├── sdd-map.json                        # Project structure metadata
├── .sdd-context                        # AI-readable project context
└── .cursorrules                        # AI development guidelines
```

## Installation

### From PyPI (after release)

```bash
uv tool install specify-cli
```

### From Git (development)

```bash
cd spec-kit
uv pip install -e .
```

### Verify Installation

```bash
sdd version
```

## Usage

### Prerequisites

**Required:**
- Python 3.11+
- `ANTHROPIC_API_KEY` environment variable

```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

### Quick Start

#### 1. Interactive Mode (Recommended for new projects)

```bash
sdd init my-todo-app --interactive
```

The wizard will guide you through:
- Domain definition
- Core features
- Technical stack
- Implementation details

#### 2. Import Mode (When you have requirements)

Create a `requirements.md`:

```markdown
# Todo Application

A simple todo list application with the following features:

- Create todos with title and description
- Mark todos as complete/incomplete
- Delete todos
- Filter by status (all, active, completed)
```

Then run:

```bash
sdd init todo-app --source requirements.md
```

#### 3. Agent Mode (For Claude Code)

When using with Claude Code or other AI agents:

```bash
sdd init my-project --interactive --agent-mode
```

Output will be JSON:

```json
{
  "status": "success",
  "created": [
    "/path/to/src/todo/create.spec.ts",
    "/path/to/src/todo/create.logic.ts",
    "/path/to/src/todo/create.ui.tsx",
    "/path/to/src/todo/create.page.tsx",
    ...
  ],
  "context_file": "/path/to/.sdd-context",
  "map_file": "/path/to/sdd-map.json"
}
```

### Command Reference

```bash
# Initialize new project (interactive)
sdd init [PROJECT_NAME] --interactive

# Initialize from document
sdd init [PROJECT_NAME] --source <file.md>

# Agent mode with JSON output
sdd init [PROJECT_NAME] --interactive --agent-mode

# Custom output directory
sdd init my-project --interactive --output ./my-app

# Specify framework and language
sdd init my-project --interactive --framework react --lang typescript

# Show version
sdd version
```

### Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--source` | `-s` | Path to requirements document | None |
| `--interactive` | `-i` | Interactive wizard mode | False |
| `--agent-mode` | | Output JSON for agents | False |
| `--output` | `-o` | Output directory | Current dir |
| `--framework` | `-f` | Frontend framework | react |
| `--lang` | `-l` | Programming language | typescript |

## Architecture

### System Flow

```
┌─────────────────────────────────────────────────────────────┐
│                         User Input                          │
│  (Human via CLI  OR  Claude Code via Tool)                 │
└───────────────┬─────────────────────────────────────────────┘
                │
                ▼
┌───────────────────────────────────────────────────────────┐
│                     SDD CLI                                │
│  ┌──────────────┐              ┌──────────────┐          │
│  │  Document    │              │  Interactive │          │
│  │  Parser      │              │  Wizard      │          │
│  └──────┬───────┘              └──────┬───────┘          │
│         │                              │                  │
│         └──────────┬───────────────────┘                  │
│                    ▼                                       │
│         ┌──────────────────────┐                         │
│         │   Context Generator   │                         │
│         └──────────┬────────────┘                         │
│                    ▼                                       │
│         ┌──────────────────────┐                         │
│         │   LLM API (Claude)   │                         │
│         └──────────┬────────────┘                         │
│                    ▼                                       │
│         ┌──────────────────────┐                         │
│         │   Code Scaffolder    │                         │
│         └──────────┬────────────┘                         │
└────────────────────┼──────────────────────────────────────┘
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   Generated Files                           │
│  • spec.ts  • logic.ts  • ui.tsx  • page.tsx               │
│  • sdd-map.json  • .sdd-context  • .cursorrules            │
└─────────────────────────────────────────────────────────────┘
```

### File Structure Philosophy

The SDD Platform enforces **strict separation of concerns**:

1. **`.spec.ts`** - Specification Layer
   - Defines interfaces only
   - No implementation
   - Single source of truth for types

2. **`.logic.ts`** - Business Logic Layer
   - Pure functions
   - No UI dependencies
   - Easily testable

3. **`.ui.tsx`** - Presentation Layer
   - React components
   - No business logic
   - Receives data via props

4. **`.page.tsx`** - Orchestration Layer
   - Connects UI and logic
   - Handles state management
   - Coordinates data flow

## Integration with Claude Code

### Usage in Claude Code

```bash
# In Claude Code terminal
@Claude sdd init todo-app --interactive

# Claude will:
# 1. Run the SDD wizard
# 2. Answer questions based on context
# 3. Generate complete file structure
# 4. Read .sdd-context to understand project
```

### Context Injection

After running `sdd init`, Claude Code can read `.sdd-context` to understand:

- Project structure
- Domains and features
- Framework and language choices
- Development guidelines

### AI Development Rules

The generated `.cursorrules` file contains guidelines for AI assistants:

- **MUST** keep logic separate from UI
- **MUST** use TypeScript strict mode
- **MUST** follow naming conventions
- **NEVER** mix concerns across layers

## Examples

### Example 1: E-commerce Platform

```bash
sdd init ecommerce --interactive
```

**Wizard Dialog:**
```
Q: 만드려는 서비스의 도메인이 무엇인가요?
A: 전자상거래

Q: 핵심 기능 3~5가지를 말씀해 주세요
A: 상품 목록, 장바구니, 결제, 주문 관리

Q: '상품 목록' 기능에 대해 좀 더 설명해 주세요
A: 카테고리별 필터링, 검색, 정렬 기능이 필요합니다
...
```

**Generated Structure:**
```
src/
├── product/
│   ├── list/
│   │   ├── list.spec.ts
│   │   ├── list.logic.ts
│   │   ├── list.ui.tsx
│   │   └── list.page.tsx
│   └── detail/
│       └── ...
├── cart/
│   └── ...
└── checkout/
    └── ...
```

### Example 2: Import from Document

**requirements.md:**
```markdown
# Blog Platform

Features:
- User authentication
- Create/edit/delete posts
- Comments system
- Tag-based filtering
```

**Command:**
```bash
sdd init blog --source requirements.md
```

**Result:**
```
✓ 4 domains created
✓ 12 features generated
✓ 48 files created
✓ Context injected
```

## Troubleshooting

### API Key Issues

**Error:** `ANTHROPIC_API_KEY environment variable not set`

**Solution:**
```bash
export ANTHROPIC_API_KEY="your-key"
```

### Import Errors

**Error:** `ModuleNotFoundError: No module named 'jinja2'`

**Solution:**
```bash
uv pip install jinja2
```

### Template Not Found

**Error:** `TemplateNotFound: spec.ts.j2`

**Solution:**
Ensure templates are in `templates/sdd/` directory relative to the source.

## Development

### Project Structure

```
spec-kit/
├── src/
│   ├── sdd/
│   │   ├── __init__.py      # CLI entry point
│   │   ├── models.py        # Data models
│   │   ├── parser.py        # Document parser
│   │   ├── wizard.py        # Interactive wizard
│   │   ├── llm.py           # LLM integration
│   │   ├── scaffolder.py    # Code generator
│   │   └── utils.py         # Utilities
│   └── specify_cli/         # Existing specify CLI
├── templates/
│   └── sdd/
│       ├── spec.ts.j2
│       ├── logic.ts.j2
│       ├── ui.tsx.j2
│       ├── page.tsx.j2
│       └── cursorrules.j2
└── docs/
    └── SDD-PLATFORM.md      # This file
```

### Running Tests

```bash
# Install in development mode
uv pip install -e .

# Test interactive mode
sdd init test-project --interactive

# Test import mode
echo "# Test\n- Feature 1" > test.md
sdd init test-project --source test.md

# Test agent mode
sdd init test-project --interactive --agent-mode
```

## Roadmap

### Phase 1 (Current)
- ✅ Core CLI implementation
- ✅ Interactive wizard
- ✅ Document parser
- ✅ LLM integration
- ✅ File scaffolder
- ✅ Agent mode support

### Phase 2 (Planned)
- [ ] Enhanced LLM prompts
- [ ] Support for more file types (PDF, DOCX)
- [ ] Template customization
- [ ] Multi-language support
- [ ] Integration with other frameworks (Vue, Angular)

### Phase 3 (Future)
- [ ] Live development mode
- [ ] Spec validation
- [ ] Automated testing generation
- [ ] Code generation from specs
- [ ] Version control integration

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

## License

See [LICENSE](../LICENSE) for details.

## Credits

Built on top of [Spec-Kit](https://github.com/github/spec-kit) by GitHub.

Designed for the AI-native development era.
