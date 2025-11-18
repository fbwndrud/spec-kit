# S-SDD Ecosystem v3.0

**Structural Spec-Driven Development Ecosystem**

> "코드가 있는 위치가 곧 명세이며, 함수 시그니처가 곧 계약이다."

## 프로젝트 비전

**Mission**: 코드가 있는 위치가 곧 명세이며, 함수 시그니처가 곧 계약이다.

### Core Values

- **Context as Path**: 파일 경로는 기술적 분류가 아닌 비즈니스 맥락을 따른다
- **Function as Unit**: 모든 비즈니스 로직은 순수 함수로 격리한다
- **Spec First**: 구현보다 인터페이스 정의가 우선한다
- **Tool-Assisted**: 인간의 기억력이 아닌, 도구의 강제성에 의존한다

## The 4 Pillars

### 🏛️ Pillar A: Core Protocol

표준 규약과 디렉토리 구조 정의

- 표준 디렉토리 구조 (`app/`, `domains/`, `shared/`)
- 파일 네이밍 규칙 (`feature-name.{spec,logic,ui,page}.ts`)
- IDE 중립 전략 (VS Code + JetBrains 지원)

[📖 Documentation](./docs/core-protocol.md)

### 🛠️ Pillar B: Spec-CLI

자동화된 개발 도구

- `sdd gen <path>` - 스캐폴딩
- `sdd sync <tree-file>` - 인터랙티브 마이그레이션
- `sdd check` - 아키텍처 린터 & 검증

[📖 Documentation](./docs/cli-reference.md)

### 📊 Pillar C: Spec-Viewer

실시간 문서 시각화 대시보드

- TypeScript 파서 (ts-morph)
- 의존성 그래프 시각화 (Mermaid.js)
- Zero-Config 문서 생성

[📖 Documentation](./docs/spec-viewer-guide.md)

### 🤖 Pillar D: AI-Native Kit

AI 협업 환경

- `.cursorrules` 프롬프트 룰셋
- Claude Code 컨텍스트 인젝션
- Copilot System Prompt

[📖 Documentation](./docs/ai-integration.md)

## Quick Start

### Installation

```bash
# Install S-SDD CLI globally
npm install -g @sdd/cli

# Or use with npx
npx @sdd/cli init my-project
```

### Initialize New Project

```bash
sdd init my-project
cd my-project
```

### Generate Feature

```bash
sdd gen domains/user/authentication
```

This creates:
```
domains/user/authentication/
├── authentication.spec.ts    # Type definitions
├── authentication.logic.ts   # Business logic
├── authentication.ui.tsx     # UI components
└── authentication.page.tsx   # Page orchestrator
```

### Validate Architecture

```bash
sdd check
```

### Sync with Design Tree

```bash
sdd sync design-tree.yaml
```

## Implementation Roadmap

### Phase 1: Foundation & Culture (W1-W2)

- ✅ 표준 폴더 구조 및 네이밍 컨벤션 문서
- ✅ VS Code / JetBrains 설정 파일
- ✅ AI용 `.cursorrules` 작성
- 🔄 Pilot Project

### Phase 2: Automation & Efficiency (W3-W6)

- 🔄 `sdd gen` 명령어 개발
- 🔄 `sdd check` (Incremental Linter) 개발
- 🔄 Spec-Viewer 프로토타입

### Phase 3: Stability & Ecosystem (W7+)

- ⏳ `sdd sync` (Interactive Mode) 개발
- ⏳ CI/CD 통합
- ⏳ 레거시 마이그레이션 가이드

## Project Structure

```
sdd-ecosystem/
├── docs/                    # 📚 Documentation
│   ├── core-protocol.md
│   ├── cli-reference.md
│   ├── spec-viewer-guide.md
│   └── ai-integration.md
├── cli/                     # 🛠️ CLI Tool
│   ├── src/
│   │   ├── commands/
│   │   │   ├── gen.ts
│   │   │   ├── check.ts
│   │   │   └── sync.ts
│   │   └── index.ts
│   └── package.json
├── viewer/                  # 📊 Spec Viewer
│   ├── src/
│   │   ├── parser/
│   │   └── visualizer/
│   └── package.json
├── templates/               # 📝 Project Templates
│   ├── .vscode/
│   ├── .idea/
│   ├── .cursorrules
│   └── project-structure/
└── examples/                # 💡 Example Projects

## Success Criteria

1. **문서 질문의 소멸**: 누구나 Spec-Viewer URL 또는 폴더 구조만 보고 기능 파악
2. **AI 생산성 300% 증가**: 명확한 스펙으로 AI가 한 번에 동작하는 코드 생성
3. **공포 없는 리팩토링**: 신규 입사자도 첫날부터 기능 수정 및 배포 가능

## Contributing

S-SDD Ecosystem은 오픈소스 프로젝트입니다. 기여를 환영합니다!

1. Fork this repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

## Acknowledgements

Inspired by:
- **Spec-Kit** by GitHub (Spec-Driven Development)
- **Feature-Sliced Design** (FSD Architecture)
- **Clean Architecture** principles

---

**Built with ❤️ by the S-SDD Community**
