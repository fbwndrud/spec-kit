# SDD Platform Quick Start Guide

> **Get started with Agent-Native Spec-Driven Development in 5 minutes**

## What is SDD Platform?

SDD Platform is a CLI tool that automatically generates well-structured, specification-driven codebases. It's designed to work with both human developers and AI agents like Claude Code.

## Installation

```bash
# Install from source (development)
cd spec-kit
uv pip install -e .

# Verify installation
sdd version
```

## Prerequisites

1. **Python 3.11+**
2. **Anthropic API Key**

Get your API key from: https://console.anthropic.com/

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
```

## Quick Start

### Option 1: Interactive Mode (Recommended)

Perfect when you're starting a new project and want guided assistance.

```bash
sdd init my-project --interactive
```

You'll be asked:
- What domain are you building? (e.g., "todo app")
- What are the core features? (e.g., "create, edit, delete tasks")
- Technical details for each feature
- Framework preference (React, Vue, etc.)
- Language choice (TypeScript, JavaScript)

**Example Session:**

```
┌─────────────────────────────────────────────┐
│  SDD Interactive Wizard                     │
│                                             │
│  프로젝트: my-project                        │
│                                             │
│  몇 가지 질문을 통해 프로젝트 구조를          │
│  함께 만들어가겠습니다.                       │
└─────────────────────────────────────────────┘

Q: 만드려는 서비스의 도메인이 무엇인가요?
   예: 커머스, 블로그, 중고 거래, 소셜 네트워크

A: todo app

Q: 핵심 기능 3~5가지를 말씀해 주세요 (쉼표로 구분)
   예: 상품 등록, 검색, 채팅

A: create task, edit task, delete task, filter tasks

✓ 정보 수집이 완료되었습니다!
✓ SDD 구조 생성 중...
✓ 파일 생성 중...

Successfully created 16 files!

Created files:
  ✓ /my-project/src/todo/create.spec.ts
  ✓ /my-project/src/todo/create.logic.ts
  ✓ /my-project/src/todo/create.ui.tsx
  ✓ /my-project/src/todo/create.page.tsx
  ...
```

### Option 2: Import from Document

Perfect when you have existing requirements documents.

**Step 1:** Create a requirements file

```bash
cat > requirements.md << 'EOF'
# My Todo App

A simple todo application with these features:

- Create new tasks with title and description
- Mark tasks as complete/incomplete
- Delete tasks
- Filter by status (all, active, completed)
- Search tasks by title

Technical requirements:
- React + TypeScript
- Tailwind CSS
- Local storage for persistence
EOF
```

**Step 2:** Generate project

```bash
sdd init todo-app --source requirements.md
```

**Output:**

```
✓ Parsing document: requirements.md
✓ Generating structure from document...
✓ Generating files...

Successfully created 20 files!
```

## What Gets Generated?

After running `sdd init`, you'll have:

```
my-project/
├── src/
│   └── todo/
│       ├── create/
│       │   ├── create.spec.ts    # TypeScript interfaces
│       │   ├── create.logic.ts   # Business logic
│       │   ├── create.ui.tsx     # React component
│       │   └── create.page.tsx   # Page orchestration
│       ├── edit/
│       │   └── ...
│       ├── delete/
│       │   └── ...
│       └── filter/
│           └── ...
├── sdd-map.json        # Project structure metadata
├── .sdd-context        # AI-readable context
└── .cursorrules        # AI development guidelines
```

### File Structure Explained

#### 1. `.spec.ts` - Specification

Defines interfaces and types:

```typescript
// create.spec.ts
export interface CreateTaskInput {
  title: string;
  description?: string;
}

export interface CreateTaskOutput {
  id: string;
  task: Task;
}
```

#### 2. `.logic.ts` - Business Logic

Pure functions, no UI:

```typescript
// create.logic.ts
export async function createTaskLogic(
  input: CreateTaskInput
): Promise<CreateTaskOutput> {
  // TODO: Implement business logic
  throw new Error('Not Implemented: create-task logic');
}
```

#### 3. `.ui.tsx` - Presentation

React components, no business logic:

```typescript
// create.ui.tsx
export function CreateTaskUI(props: CreateTaskProps) {
  return (
    <div className={props.className}>
      <h3>Create Task</h3>
      {/* TODO: Implement UI */}
    </div>
  );
}
```

#### 4. `.page.tsx` - Orchestration

Connects UI and logic:

```typescript
// create.page.tsx
export function CreateTaskPage() {
  const [loading, setLoading] = useState(false);

  const handleAction = async () => {
    const input: CreateTaskInput = { /* ... */ };
    const output = await createTaskLogic(input);
    // Handle result
  };

  return <CreateTaskUI onAction={handleAction} />;
}
```

## Using with Claude Code

SDD Platform is designed to work seamlessly with Claude Code!

### Step 1: Initialize Project

```bash
# In Claude Code terminal
sdd init my-app --interactive --agent-mode
```

### Step 2: Claude Reads Context

Claude Code can now read `.sdd-context` to understand:
- Project structure
- Domains and features
- Framework choices
- Development guidelines

### Step 3: Develop with Claude

Ask Claude to implement features:

```
@Claude Implement the createTaskLogic function in src/todo/create/create.logic.ts

@Claude Create the UI for the CreateTaskUI component with a form

@Claude Connect the CreateTaskPage to save tasks to localStorage
```

Claude will follow the rules in `.cursorrules`:
- ✅ Keep logic separate from UI
- ✅ Use TypeScript strictly
- ✅ Follow SDD structure
- ❌ Don't mix concerns

## Advanced Usage

### Custom Framework

```bash
sdd init my-app --interactive --framework vue --lang typescript
```

### Custom Output Directory

```bash
sdd init my-app --interactive --output ./apps/my-app
```

### Agent Mode (JSON Output)

For programmatic usage:

```bash
sdd init my-app --interactive --agent-mode
```

Output:
```json
{
  "status": "success",
  "created": [
    "/path/to/file1.ts",
    "/path/to/file2.tsx"
  ],
  "context_file": "/path/to/.sdd-context",
  "map_file": "/path/to/sdd-map.json"
}
```

## Next Steps

### 1. Explore Generated Files

```bash
cd my-project
tree src/
```

### 2. Install Dependencies

```bash
npm init -y
npm install react react-dom typescript
npm install -D @types/react @types/react-dom
npm install -D tailwindcss postcss autoprefixer
```

### 3. Implement Logic

Start with `.logic.ts` files - they're pure functions, easy to implement and test.

### 4. Build UI

Implement `.ui.tsx` components based on the specs.

### 5. Connect in Pages

Wire everything together in `.page.tsx` files.

## Common Workflows

### Workflow 1: Feature-First Development

1. Run `sdd init` to generate structure
2. Implement `.spec.ts` (define interfaces)
3. Write tests for `.logic.ts`
4. Implement `.logic.ts`
5. Create `.ui.tsx` components
6. Connect in `.page.tsx`
7. Iterate!

### Workflow 2: AI-Assisted Development

1. Run `sdd init --agent-mode`
2. Ask Claude to read `.sdd-context`
3. Ask Claude to implement features one by one
4. Review and test
5. Iterate with Claude

### Workflow 3: Team Development

1. One person runs `sdd init`
2. Commit generated structure
3. Team members pick features
4. Implement in parallel
5. Integration is easy (clean interfaces!)

## Tips & Tricks

### Tip 1: Start Small

Don't try to model everything at once. Start with 2-3 core features.

### Tip 2: Iterate

You can always add more features later. The structure is extensible.

### Tip 3: Use with Claude

The real power comes from combining SDD with Claude Code. Let AI handle boilerplate!

### Tip 4: Read the Rules

Check `.cursorrules` to understand the development philosophy.

### Tip 5: Keep Separation

Always maintain separation between:
- Spec (interfaces)
- Logic (pure functions)
- UI (components)
- Pages (orchestration)

## Troubleshooting

### API Key Not Set

**Error:** `ANTHROPIC_API_KEY environment variable not set`

**Fix:**
```bash
export ANTHROPIC_API_KEY="sk-ant-your-key"
```

### Module Not Found

**Error:** `ModuleNotFoundError: No module named 'jinja2'`

**Fix:**
```bash
uv pip install jinja2
```

### Permission Denied

**Error:** `PermissionError: [Errno 13] Permission denied`

**Fix:**
```bash
chmod +w .
sdd init my-project --interactive
```

## Examples

### Example 1: Todo App

```bash
sdd init todo-app --source examples/todo-requirements.md
```

See: [`examples/todo-requirements.md`](examples/todo-requirements.md)

### Example 2: E-commerce

```bash
sdd init shop --source examples/ecommerce-requirements.md
```

See: [`examples/ecommerce-requirements.md`](examples/ecommerce-requirements.md)

## Resources

- **Full Documentation**: [docs/SDD-PLATFORM.md](docs/SDD-PLATFORM.md)
- **Spec-Kit Docs**: [README.md](README.md)
- **Contributing**: [CONTRIBUTING.md](CONTRIBUTING.md)

## Get Help

- GitHub Issues: https://github.com/github/spec-kit/issues
- Documentation: https://docs.claude.com/

## What's Next?

Now that you've created your first SDD project:

1. ✅ Explore the generated files
2. ✅ Read `.cursorrules` to understand the philosophy
3. ✅ Start implementing features
4. ✅ Use Claude Code to accelerate development
5. ✅ Share your experience!

Happy coding! 🚀
