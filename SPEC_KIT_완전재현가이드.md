# Spec-Kit 완전 재현 가이드

> 본 문서는 spec-kit 프로젝트를 처음부터 완전히 재현할 수 있도록 모든 구성 요소와 구현 세부사항을 담고 있습니다.

**작성일**: 2025-11-19
**버전**: 0.0.22 기준
**저장소**: https://github.com/github/spec-kit

---

## 목차

1. [프로젝트 개요](#1-프로젝트-개요)
2. [핵심 개념: Spec-Driven Development](#2-핵심-개념-spec-driven-development)
3. [전체 아키텍처](#3-전체-아키텍처)
4. [디렉토리 구조](#4-디렉토리-구조)
5. [핵심 구성 요소](#5-핵심-구성-요소)
6. [Python CLI 구현](#6-python-cli-구현)
7. [템플릿 시스템](#7-템플릿-시스템)
8. [스크립트 시스템](#8-스크립트-시스템)
9. [AI 에이전트 통합](#9-ai-에이전트-통합)
10. [CI/CD 파이프라인](#10-cicd-파이프라인)
11. [재현 단계](#11-재현-단계)
12. [사용 워크플로우](#12-사용-워크플로우)

---

## 1. 프로젝트 개요

### 1.1 Spec-Kit이란?

Spec-Kit은 **Spec-Driven Development (SDD)** 방법론을 구현하기 위한 오픈소스 툴킷입니다.

**핵심 목적**:
- 명세서(Specification)를 실행 가능한 소스로 만들기
- 코드가 아닌 명세서를 개발의 중심으로 두기
- AI 코딩 에이전트와 함께 체계적인 개발 프로세스 구축
- 요구사항 변경에 빠르게 대응할 수 있는 개발 환경 제공

**지원 AI 에이전트** (15개):
- Claude Code
- GitHub Copilot
- Gemini CLI
- Cursor
- Windsurf
- Qwen Code
- opencode
- Codex CLI
- Kilo Code
- Auggie CLI
- CodeBuddy
- Roo Code
- Amazon Q Developer CLI
- Amp
- SHAI (OVHcloud)

### 1.2 주요 기능

1. **Specify CLI**: 프로젝트 부트스트랩 도구
2. **템플릿 시스템**: 명세서, 계획, 태스크 템플릿
3. **명령어 시스템**: AI 에이전트용 슬래시 커맨드
4. **자동화 스크립트**: Bash 및 PowerShell 스크립트
5. **멀티 에이전트 지원**: 다양한 AI 도구 통합

---

## 2. 핵심 개념: Spec-Driven Development

### 2.1 패러다임 전환

**전통적 개발**:
```
요구사항 → 문서 → 코드 (코드가 진실의 소스)
```

**Spec-Driven Development**:
```
명세서 → 구현 계획 → 코드 생성 (명세서가 진실의 소스)
```

### 2.2 핵심 원칙

1. **명세서를 공통 언어로**: 명세서가 주요 산출물이며, 코드는 특정 언어/프레임워크에서의 표현
2. **실행 가능한 명세서**: 명세서는 정확하고 완전하며 명확해야 함
3. **지속적인 개선**: AI가 지속적으로 명세서의 모호성, 모순, 공백을 분석
4. **연구 기반 컨텍스트**: 기술 옵션, 성능, 제약사항을 자동으로 조사
5. **양방향 피드백**: 운영 결과가 명세서 개선에 반영
6. **탐색을 위한 브랜치**: 동일 명세서에서 여러 구현 접근법 탐색

### 2.3 워크플로우

```
/speckit.constitution  → 프로젝트 원칙 수립
       ↓
/speckit.specify       → 기능 명세서 작성 (WHAT & WHY)
       ↓
/speckit.clarify       → 명세서 명확화 (선택)
       ↓
/speckit.plan          → 기술 구현 계획 (HOW)
       ↓
/speckit.tasks         → 태스크 분해
       ↓
/speckit.implement     → 구현 실행
```

---

## 3. 전체 아키텍처

### 3.1 시스템 구성도

```
┌─────────────────────────────────────────────────────────┐
│                    Specify CLI (Python)                  │
│  - 프로젝트 초기화                                        │
│  - 템플릿 다운로드 (GitHub API)                           │
│  - 에이전트별 설정                                        │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│              프로젝트 구조 생성                           │
│                                                          │
│  .specify/                  .claude/  (또는 다른 에이전트)│
│  ├── memory/                ├── commands/               │
│  │   └── constitution.md    │   ├── speckit.specify.md │
│  ├── scripts/               │   ├── speckit.plan.md    │
│  │   ├── bash/              │   ├── speckit.tasks.md   │
│  │   └── powershell/        │   └── ...                │
│  ├── specs/                 └── ...                     │
│  └── templates/                                         │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                 개발 워크플로우                          │
│                                                          │
│  1. AI 에이전트가 /speckit.* 명령어 실행                 │
│  2. 명령어가 Bash/PowerShell 스크립트 트리거             │
│  3. 스크립트가 Git 브랜치 생성, 디렉토리 구조 설정       │
│  4. 템플릿 로드 및 명세서/계획/태스크 생성               │
│  5. AI가 태스크 실행하여 코드 생성                       │
└─────────────────────────────────────────────────────────┘
```

### 3.2 데이터 흐름

```
사용자 입력 (자연어)
    ↓
AI 에이전트 (Claude, Gemini, etc.)
    ↓
슬래시 커맨드 (/speckit.specify)
    ↓
Bash/PowerShell 스크립트 (create-new-feature.sh)
    ↓
Git 브랜치 생성 + 디렉토리 구조
    ↓
템플릿 복사 및 커스터마이징
    ↓
명세서/계획/태스크 문서 생성
    ↓
AI가 문서 읽고 코드 생성
```

---

## 4. 디렉토리 구조

### 4.1 저장소 루트 구조

```
spec-kit/
├── .devcontainer/              # 개발 컨테이너 설정
│   ├── devcontainer.json
│   └── post-create.sh
│
├── .github/
│   └── workflows/              # CI/CD 파이프라인
│       ├── release.yml         # 자동 릴리스
│       ├── lint.yml            # Markdown 린팅
│       ├── docs.yml            # 문서 빌드
│       └── scripts/            # 릴리스 헬퍼 스크립트
│           ├── get-next-version.sh
│           ├── check-release-exists.sh
│           ├── create-release-packages.sh
│           ├── generate-release-notes.sh
│           ├── create-github-release.sh
│           └── update-version.sh
│
├── docs/                       # 문서
│   ├── index.md
│   ├── installation.md
│   ├── quickstart.md
│   ├── local-development.md
│   ├── upgrade.md
│   ├── docfx.json
│   └── toc.yml
│
├── media/                      # 이미지 및 미디어
│   ├── logo_small.webp
│   ├── spec-kit-video-header.jpg
│   └── specify_cli.gif
│
├── memory/                     # 프로젝트 메모리/상태
│
├── scripts/
│   ├── bash/                   # Bash 스크립트
│   │   ├── create-new-feature.sh
│   │   ├── check-prerequisites.sh
│   │   ├── setup-plan.sh
│   │   ├── update-agent-context.sh
│   │   └── common.sh
│   │
│   └── powershell/             # PowerShell 스크립트
│       ├── create-new-feature.ps1
│       ├── check-prerequisites.ps1
│       ├── setup-plan.ps1
│       └── ...
│
├── src/
│   └── specify_cli/            # Python CLI 소스
│       └── __init__.py         # 메인 CLI (1,357 라인)
│
├── templates/                  # 프로젝트 템플릿
│   ├── commands/               # AI 에이전트 명령어
│   │   ├── specify.md
│   │   ├── plan.md
│   │   ├── tasks.md
│   │   ├── implement.md
│   │   ├── clarify.md
│   │   ├── analyze.md
│   │   ├── checklist.md
│   │   ├── constitution.md
│   │   └── taskstoissues.md
│   │
│   ├── spec-template.md        # 기능 명세서 템플릿
│   ├── plan-template.md        # 구현 계획 템플릿
│   ├── tasks-template.md       # 태스크 분해 템플릿
│   ├── checklist-template.md   # 품질 체크리스트 템플릿
│   ├── agent-file-template.md  # 에이전트 설정 템플릿
│   └── vscode-settings.json    # VS Code 설정
│
├── pyproject.toml              # Python 프로젝트 설정
├── README.md                   # 메인 문서 (638 라인)
├── spec-driven.md              # SDD 방법론 가이드 (404 라인)
├── AGENTS.md                   # AI 에이전트 통합 문서
├── CHANGELOG.md                # 버전 히스토리
├── CONTRIBUTING.md             # 기여 가이드
└── LICENSE                     # MIT 라이선스
```

### 4.2 초기화 후 프로젝트 구조

`specify init my-project --ai claude` 실행 후:

```
my-project/
├── .claude/                    # Claude Code 전용
│   └── commands/
│       ├── speckit.constitution.md
│       ├── speckit.specify.md
│       ├── speckit.plan.md
│       ├── speckit.tasks.md
│       ├── speckit.implement.md
│       ├── speckit.clarify.md
│       ├── speckit.analyze.md
│       └── speckit.checklist.md
│
├── .specify/
│   ├── memory/
│   │   └── constitution.md     # 프로젝트 원칙
│   │
│   ├── scripts/
│   │   ├── check-prerequisites.sh
│   │   ├── create-new-feature.sh
│   │   ├── common.sh
│   │   ├── setup-plan.sh
│   │   └── update-agent-context.sh
│   │
│   ├── specs/                  # 기능별 명세서 (동적 생성)
│   │   └── 001-feature-name/
│   │       ├── spec.md         # 기능 명세서
│   │       ├── plan.md         # 구현 계획
│   │       ├── research.md     # 기술 조사
│   │       ├── data-model.md   # 데이터 모델
│   │       ├── contracts/      # API 계약
│   │       ├── quickstart.md   # 빠른 시작
│   │       └── tasks.md        # 태스크 목록
│   │
│   └── templates/
│       ├── spec-template.md
│       ├── plan-template.md
│       ├── tasks-template.md
│       └── CLAUDE-template.md  # 에이전트별 템플릿
│
├── .git/                       # Git 저장소
└── .vscode/                    # VS Code 설정 (선택)
    └── settings.json
```

---

## 5. 핵심 구성 요소

### 5.1 pyproject.toml

```toml
[project]
name = "specify-cli"
version = "0.0.22"
description = "Specify CLI, part of GitHub Spec Kit. A tool to bootstrap your projects for Spec-Driven Development (SDD)."
requires-python = ">=3.11"
dependencies = [
    "typer",              # CLI 프레임워크
    "rich",               # 터미널 포매팅
    "httpx[socks]",       # HTTP 클라이언트
    "platformdirs",       # 크로스 플랫폼 디렉토리
    "readchar",           # 키보드 입력
    "truststore>=0.10.4", # SSL/TLS 인증서
]

[project.scripts]
specify = "specify_cli:main"  # CLI 진입점

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[tool.hatch.build.targets.wheel]
packages = ["src/specify_cli"]
```

### 5.2 에이전트 설정 (AGENT_CONFIG)

각 AI 에이전트는 고유한 설정을 가집니다:

```python
AGENT_CONFIG = {
    "claude": {
        "name": "Claude Code",
        "folder": ".claude/",              # 명령어 디렉토리
        "install_url": "https://...",
        "requires_cli": True,              # CLI 도구 필요 여부
    },
    "gemini": {
        "name": "Gemini CLI",
        "folder": ".gemini/",
        "install_url": "https://...",
        "requires_cli": True,
    },
    "copilot": {
        "name": "GitHub Copilot",
        "folder": ".github/",
        "install_url": None,               # IDE 기반, CLI 불필요
        "requires_cli": False,
    },
    # ... 총 15개 에이전트 지원
}
```

**에이전트별 디렉토리 매핑**:

| 에이전트 | 디렉토리 | 파일 형식 | 스크립트 |
|---------|---------|----------|---------|
| Claude Code | `.claude/commands/` | Markdown | bash/PowerShell |
| Gemini CLI | `.gemini/commands/` | TOML | bash/PowerShell |
| GitHub Copilot | `.github/agents/` | Markdown | bash/PowerShell |
| Cursor | `.cursor/commands/` | Markdown | bash/PowerShell |
| Windsurf | `.windsurf/workflows/` | Markdown | bash/PowerShell |

---

## 6. Python CLI 구현

### 6.1 주요 기능

**파일**: `src/specify_cli/__init__.py` (1,357 라인)

**주요 함수**:

1. **`init()`** - 프로젝트 초기화
   - 디렉토리 생성
   - Git 초기화
   - 템플릿 다운로드
   - 에이전트별 설정
   - VS Code 설정 병합

2. **`check()`** - 도구 설치 확인
   - Git 설치 확인
   - AI 에이전트 CLI 도구 확인
   - 버전 정보 표시

3. **`version()`** - CLI 버전 표시

### 6.2 핵심 로직: 프로젝트 초기화

```python
def init(
    project_name: str,
    ai: str = None,              # AI 에이전트 선택
    script: str = None,          # 스크립트 타입 (sh/ps)
    ignore_agent_tools: bool = False,
    no_git: bool = False,
    here: bool = False,
    force: bool = False,
    skip_tls: bool = False,
    debug: bool = False,
    github_token: str = None,
):
    # 1. 프로젝트 디렉토리 설정
    if here or project_name == ".":
        project_dir = Path.cwd()
    else:
        project_dir = Path.cwd() / project_name

    # 2. AI 에이전트 선택 (대화형 또는 플래그)
    if not ai:
        ai = select_agent_interactive()

    # 3. 스크립트 타입 결정 (bash 또는 PowerShell)
    if not script:
        script = detect_script_type()

    # 4. 에이전트 CLI 도구 확인
    if not ignore_agent_tools:
        check_agent_installation(ai)

    # 5. 디렉토리 생성
    project_dir.mkdir(parents=True, exist_ok=True)

    # 6. Git 초기화
    if not no_git:
        subprocess.run(["git", "init"], cwd=project_dir)

    # 7. GitHub에서 템플릿 다운로드
    download_template_from_github(
        project_dir,
        ai,
        script,
        github_token,
        skip_tls,
        debug,
    )

    # 8. 스크립트 실행 권한 설정 (Unix)
    set_script_permissions(project_dir, script)

    # 9. VS Code 설정 병합
    merge_vscode_settings(project_dir)

    # 10. 성공 메시지 표시
    display_success_message(project_name, ai)
```

### 6.3 템플릿 다운로드 로직

```python
def download_template_from_github(
    project_dir: Path,
    ai: str,
    script: str,
    github_token: str,
    skip_tls: bool,
    debug: bool,
):
    # GitHub API를 통해 최신 코드 다운로드
    repo_url = "https://api.github.com/repos/github/spec-kit/zipball/main"

    # 인증 헤더 추가
    headers = _github_auth_headers(github_token)

    # ZIP 파일 다운로드
    with tempfile.TemporaryDirectory() as tmpdir:
        zip_path = Path(tmpdir) / "spec-kit.zip"

        response = httpx.get(
            repo_url,
            headers=headers,
            follow_redirects=True,
            verify=not skip_tls,
        )

        if response.status_code == 403:
            # Rate limit 에러 처리
            error_msg = _format_rate_limit_error(
                response.status_code,
                response.headers,
                repo_url,
            )
            console.print(error_msg)
            raise typer.Exit(1)

        # ZIP 압축 해제
        with zipfile.ZipFile(zip_path) as zf:
            zf.extractall(tmpdir)

        # 필요한 파일만 복사
        copy_templates(tmpdir, project_dir, ai, script)
```

### 6.4 대화형 에이전트 선택

```python
def select_agent_interactive():
    """화살표 키로 에이전트 선택"""
    agents = list(AGENT_CONFIG.keys())
    selected_index = 0

    while True:
        # 화면 렌더링
        render_agent_selection(agents, selected_index)

        # 키 입력 대기
        key = readchar.readkey()

        if key == readchar.key.UP:
            selected_index = (selected_index - 1) % len(agents)
        elif key == readchar.key.DOWN:
            selected_index = (selected_index + 1) % len(agents)
        elif key in [readchar.key.ENTER, readchar.key.CR, readchar.key.LF]:
            return agents[selected_index]
        elif key == readchar.key.ESC:
            raise typer.Abort()
```

### 6.5 진행 상황 표시

```python
class StepTracker:
    """진행 단계 추적 (이모지 없음)"""
    def __init__(self, console):
        self.console = console
        self.steps = []
        self.current_step = None

    def add_step(self, title: str):
        self.steps.append({
            "title": title,
            "status": "pending",
        })

    def start_step(self, index: int):
        self.steps[index]["status"] = "in_progress"
        self.current_step = index
        self.render()

    def complete_step(self, index: int):
        self.steps[index]["status"] = "completed"
        self.render()

    def render(self):
        table = Table(show_header=False, box=None)

        for step in self.steps:
            if step["status"] == "completed":
                icon = "[green]✓[/green]"
            elif step["status"] == "in_progress":
                icon = "[yellow]→[/yellow]"
            else:
                icon = "[dim]○[/dim]"

            table.add_row(icon, step["title"])

        self.console.print(table)
```

---

## 7. 템플릿 시스템

### 7.1 명세서 템플릿 (spec-template.md)

**구조**:

```markdown
# Feature Specification: [FEATURE NAME]

**Feature Branch**: `[###-feature-name]`
**Created**: [DATE]
**Status**: Draft

## User Scenarios & Testing (필수)

### User Story 1 - [제목] (Priority: P1)

[사용자 여정 설명]

**Why this priority**: [우선순위 이유]

**Independent Test**: [독립적 테스트 방법]

**Acceptance Scenarios**:
1. **Given** [초기 상태], **When** [행동], **Then** [예상 결과]
2. ...

---

### User Story 2 - [제목] (Priority: P2)
...

## Requirements (필수)

### Functional Requirements

- **FR-001**: System MUST [구체적 기능]
- **FR-002**: System MUST [구체적 기능]
- **FR-003**: [NEEDS CLARIFICATION: 명확화 필요]

### Key Entities

- **[Entity 1]**: [설명, 주요 속성]
- **[Entity 2]**: [설명, 주요 속성]

## Success Criteria

- [측정 가능한 성공 지표]
- [비즈니스 메트릭]

## Edge Cases

- What happens when [경계 조건]?
- How does system handle [에러 시나리오]?

## Assumptions

- [가정 사항]

## Out of Scope

- [범위 밖 항목]
```

**핵심 특징**:

1. **우선순위 기반**: P1, P2, P3로 사용자 스토리 우선순위 지정
2. **독립적 테스트 가능**: 각 스토리를 독립적으로 테스트 가능
3. **Given-When-Then**: 명확한 수용 시나리오
4. **명확화 마커**: `[NEEDS CLARIFICATION]`로 불분명한 요구사항 표시

### 7.2 구현 계획 템플릿 (plan-template.md)

**구조**:

```markdown
# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]`
**Date**: [DATE]
**Spec**: [링크]

## Summary

[기능 명세서에서 추출한 주요 요구사항 + 기술적 접근]

## Technical Context

**Language/Version**: [예: Python 3.11]
**Primary Dependencies**: [예: FastAPI]
**Storage**: [예: PostgreSQL 또는 N/A]
**Testing**: [예: pytest]
**Target Platform**: [예: Linux server]
**Project Type**: [single/web/mobile]
**Performance Goals**: [예: 1000 req/s]
**Constraints**: [예: <200ms p95]
**Scale/Scope**: [예: 10k users]

## Constitution Check

*Phase 0 전에 통과 필요. Phase 1 설계 후 재확인.*

[헌법 파일 기반 게이트 체크]

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # 이 파일
├── research.md          # Phase 0 결과
├── data-model.md        # Phase 1 결과
├── quickstart.md        # Phase 1 결과
├── contracts/           # Phase 1 결과
└── tasks.md             # Phase 2 결과 (/speckit.tasks)
```

### Source Code (repository root)

```text
# Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# Option 2: Web application
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/
```

## Complexity Tracking

> Constitution Check에 위반이 있고 정당화가 필요한 경우만 작성

[복잡성 추적]

## Phase 0: Research

### Required Research

1. [조사 항목 1]
2. [조사 항목 2]

### Research Findings

[조사 결과]

## Phase 1: Design

### Data Model

[데이터 모델 설계 → data-model.md로 분리]

### API Contracts

[API 계약 → contracts/ 디렉토리로 분리]

## Phase 2: Core Implementation

### File Creation Order

1. Create `contracts/` with API specs
2. Create test files: contract → integration → e2e → unit
3. Create source files to make tests pass

### Implementation Steps

1. [구현 단계 1]
2. [구현 단계 2]

## Phase 3: Refinement

[개선 사항]

## Checkpoints

- [ ] Phase 0: Research completed
- [ ] Phase 1: Design validated
- [ ] Phase 2: Core implementation working
- [ ] Phase 3: All tests passing
```

**핵심 특징**:

1. **헌법 체크**: 프로젝트 원칙 준수 확인
2. **단계별 구조**: Phase 0 (조사) → Phase 1 (설계) → Phase 2 (구현)
3. **파일 생성 순서**: 계약 → 테스트 → 소스
4. **복잡성 추적**: 과도한 엔지니어링 방지

### 7.3 태스크 템플릿 (tasks-template.md)

**구조**:

```markdown
# Tasks: [FEATURE]

**Branch**: `[###-feature-name]`
**Generated**: [DATE]
**Source**: plan.md

## Phase 1: Setup (Shared Infrastructure)

- [ ] [T001] Setup project structure
- [ ] [T002] [P] Configure build system
- [ ] [T003] [P] Setup testing framework

**Checkpoint**: Build succeeds, tests can run

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] [T004] Create data models (src/models/user.py)
- [ ] [T005] Setup database migrations
- [ ] [T006] Create base service layer

**Checkpoint**: Models created, migrations applied

## Phase 3: User Story - US1 (Priority P1)

- [ ] [T007] [P] [US1] Implement user registration endpoint
- [ ] [T008] [P] [US1] Create registration form UI
- [ ] [T009] [US1] Add validation logic (depends on T007)
- [ ] [T010] [US1] Write integration tests

**Checkpoint**: US1 independently testable and functional

## Phase 4: User Story - US2 (Priority P2)

- [ ] [T011] [P] [US2] Implement login endpoint
- [ ] [T012] [P] [US2] Create login form UI
...

**Final Checkpoint**: All acceptance criteria met
```

**핵심 특징**:

1. **병렬 실행 마커**: `[P]`는 병렬로 실행 가능한 태스크
2. **의존성 명시**: "depends on T007" 형식
3. **파일 경로 지정**: 정확한 파일 위치 표시
4. **체크포인트**: 각 단계 완료 검증

### 7.4 명령어 템플릿 (commands/specify.md)

**YAML 프론트매터**:

```yaml
---
description: Create or update the feature specification
handoffs:
  - label: Build Technical Plan
    agent: speckit.plan
    prompt: Create a plan for the spec...
  - label: Clarify Spec Requirements
    agent: speckit.clarify
    prompt: Clarify specification requirements
    send: true
scripts:
  sh: scripts/bash/create-new-feature.sh --json "{ARGS}"
  ps: scripts/powershell/create-new-feature.ps1 -Json "{ARGS}"
---
```

**명령어 본문**:

```markdown
## User Input

```text
$ARGUMENTS
```

## Outline

1. **Generate a concise short name** (2-4 words):
   - 기능 설명 분석
   - 가장 의미 있는 키워드 추출
   - action-noun 형식 사용

2. **Check for existing branches**:
   a. Fetch all remote branches
   b. Find highest feature number
   c. Determine next number
   d. Run script with calculated number

3. Load `templates/spec-template.md`

4. Follow execution flow:
   - Parse user description
   - Extract key concepts
   - Generate user stories
   - Fill template
   - Save to specs/###-feature/spec.md
```

---

## 8. 스크립트 시스템

### 8.1 create-new-feature.sh (핵심 스크립트)

**목적**: 새 기능 브랜치 및 명세서 디렉토리 생성

**주요 기능**:

```bash
#!/usr/bin/env bash
set -e

# 1. 파라미터 파싱
JSON_MODE=false
SHORT_NAME=""
BRANCH_NUMBER=""
FEATURE_DESCRIPTION=""

while getopts ":h-:" opt; do
    case "$opt" in
        --json) JSON_MODE=true ;;
        --short-name) SHORT_NAME="$2" ;;
        --number) BRANCH_NUMBER="$2" ;;
    esac
done

# 2. 저장소 루트 찾기
find_repo_root() {
    # .git 또는 .specify 디렉토리 검색
}

REPO_ROOT=$(find_repo_root)
cd "$REPO_ROOT"

# 3. 기존 브랜치 확인 및 다음 번호 결정
check_existing_branches() {
    local short_name="$1"

    # 원격 브랜치 확인
    git fetch --all --prune 2>/dev/null || true

    # 로컬 브랜치 확인
    local_branches=$(git branch | grep -E "^[0-9]+-${short_name}$")

    # specs 디렉토리 확인
    spec_dirs=$(find specs/ -name "[0-9]*-${short_name}")

    # 최대 번호 + 1 반환
    echo $((max_num + 1))
}

# 4. 브랜치 이름 생성
generate_branch_name() {
    local description="$1"

    # 불용어 제거
    stop_words="^(i|a|an|the|to|for|of|in|on|at|...)$"

    # 의미 있는 단어 추출 (3-4개)
    meaningful_words=(...)

    # 하이픈으로 연결
    echo "word1-word2-word3"
}

BRANCH_SUFFIX=$(generate_branch_name "$FEATURE_DESCRIPTION")
BRANCH_NUMBER=$(check_existing_branches "$BRANCH_SUFFIX")
FEATURE_NUM=$(printf "%03d" "$BRANCH_NUMBER")
BRANCH_NAME="${FEATURE_NUM}-${BRANCH_SUFFIX}"

# 5. GitHub 브랜치 이름 제한 (244바이트)
if [ ${#BRANCH_NAME} -gt 244 ]; then
    # 잘라내기
fi

# 6. Git 브랜치 생성
git checkout -b "$BRANCH_NAME"

# 7. 디렉토리 및 템플릿 복사
FEATURE_DIR="specs/$BRANCH_NAME"
mkdir -p "$FEATURE_DIR"
cp templates/spec-template.md "$FEATURE_DIR/spec.md"

# 8. 환경 변수 설정
export SPECIFY_FEATURE="$BRANCH_NAME"

# 9. JSON 출력
if $JSON_MODE; then
    printf '{"BRANCH_NAME":"%s","SPEC_FILE":"%s","FEATURE_NUM":"%s"}\n' \
        "$BRANCH_NAME" "$SPEC_FILE" "$FEATURE_NUM"
fi
```

**출력 예시**:

```json
{
  "BRANCH_NAME": "001-user-authentication",
  "SPEC_FILE": "specs/001-user-authentication/spec.md",
  "FEATURE_NUM": "001"
}
```

### 8.2 setup-plan.sh

**목적**: 구현 계획 후 프로젝트 구조 설정

```bash
#!/usr/bin/env bash

# 1. 현재 기능 디렉토리 확인
FEATURE_DIR=$(find_current_feature)

# 2. 필요한 하위 디렉토리 생성
mkdir -p "$FEATURE_DIR/contracts"

# 3. 에이전트 컨텍스트 파일 업데이트
update_agent_context_file

# 4. 성공 메시지
echo "Plan setup completed for $FEATURE_DIR"
```

### 8.3 update-agent-context.sh

**목적**: AI 에이전트가 읽을 컨텍스트 파일 업데이트

```bash
#!/usr/bin/env bash

# 1. 현재 기능 찾기
FEATURE=$(get_current_feature)

# 2. 에이전트별 컨텍스트 파일 경로
AGENT_FILE=".claude/CLAUDE.md"  # 또는 .gemini/GEMINI.toml 등

# 3. 컨텍스트 업데이트
cat > "$AGENT_FILE" <<EOF
# Current Feature: $FEATURE

## Relevant Files

- specs/$FEATURE/spec.md
- specs/$FEATURE/plan.md
- specs/$FEATURE/tasks.md

## Next Steps

1. Review the specification
2. Validate the plan
3. Execute tasks in order
EOF
```

---

## 9. AI 에이전트 통합

### 9.1 명령어 실행 흐름

```
사용자: /speckit.specify Build a todo app
    ↓
AI 에이전트 (Claude Code)
    ↓
.claude/commands/speckit.specify.md 읽기
    ↓
YAML 프론트매터에서 스크립트 경로 추출
    ↓
scripts/bash/create-new-feature.sh --json "Build a todo app" 실행
    ↓
스크립트가 JSON 반환:
{
  "BRANCH_NAME": "001-todo-app",
  "SPEC_FILE": "specs/001-todo-app/spec.md",
  "FEATURE_NUM": "001"
}
    ↓
AI가 JSON 파싱하고 템플릿 로드
    ↓
AI가 명세서 작성 및 저장
```

### 9.2 에이전트별 명령어 형식

**Claude Code** (.claude/commands/):

```markdown
---
description: Create feature specification
scripts:
  sh: scripts/bash/create-new-feature.sh --json "{ARGS}"
---

[명령어 지침]
```

**Gemini CLI** (.gemini/commands/):

```toml
description = "Create feature specification"

[scripts]
sh = 'scripts/bash/create-new-feature.sh --json "{ARGS}"'
ps = 'scripts/powershell/create-new-feature.ps1 -Json "{ARGS}"'

[instruction]
content = """
[명령어 지침]
"""
```

**GitHub Copilot** (.github/agents/):

```markdown
---
description: Create feature specification
scripts:
  sh: scripts/bash/create-new-feature.sh --json "{ARGS}"
---

[명령어 지침]
```

### 9.3 핸드오프 시스템

명령어 간 자동 전환:

```yaml
handoffs:
  - label: Build Technical Plan
    agent: speckit.plan
    prompt: Create a plan for the spec with Python and FastAPI
    send: true  # 자동으로 다음 명령어 실행
```

---

## 10. CI/CD 파이프라인

### 10.1 자동 릴리스 (.github/workflows/release.yml)

**트리거**:
- `main` 브랜치에 memory/, scripts/, templates/ 변경 푸시
- 수동 디스패치

**단계**:

```yaml
name: Release

on:
  push:
    branches: [main]
    paths:
      - 'memory/**'
      - 'scripts/**'
      - 'templates/**'
      - '.github/workflows/**'
  workflow_dispatch:

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      # 1. 전체 히스토리 체크아웃
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      # 2. 다음 버전 계산
      - name: Calculate next version
        run: |
          VERSION=$(.github/workflows/scripts/get-next-version.sh)
          echo "VERSION=$VERSION" >> $GITHUB_ENV

      # 3. 릴리스 존재 확인
      - name: Check if release exists
        run: |
          EXISTS=$(.github/workflows/scripts/check-release-exists.sh $VERSION)
          if [ "$EXISTS" = "true" ]; then
            echo "Release $VERSION already exists"
            exit 0
          fi

      # 4. 릴리스 패키지 생성
      - name: Create release packages
        run: .github/workflows/scripts/create-release-packages.sh $VERSION

      # 5. 릴리스 노트 생성
      - name: Generate release notes
        run: .github/workflows/scripts/generate-release-notes.sh $VERSION

      # 6. GitHub 릴리스 생성
      - name: Create GitHub release
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: .github/workflows/scripts/create-github-release.sh $VERSION

      # 7. pyproject.toml 버전 업데이트
      - name: Update version
        run: .github/workflows/scripts/update-version.sh $VERSION
```

### 10.2 버전 관리 (get-next-version.sh)

```bash
#!/usr/bin/env bash

# 1. 최신 태그 가져오기
latest_tag=$(git describe --tags --abbrev=0 2>/dev/null || echo "v0.0.0")

# 2. 버전 파싱
version=${latest_tag#v}
IFS='.' read -r major minor patch <<< "$version"

# 3. 변경된 파일 유형에 따라 버전 증가
changed_files=$(git diff --name-only HEAD~1 HEAD)

if echo "$changed_files" | grep -q "^src/"; then
    # 주요 변경: major 증가
    major=$((major + 1))
    minor=0
    patch=0
elif echo "$changed_files" | grep -q "^templates/"; then
    # 기능 추가: minor 증가
    minor=$((minor + 1))
    patch=0
else
    # 버그 수정: patch 증가
    patch=$((patch + 1))
fi

# 4. 새 버전 출력
echo "v${major}.${minor}.${patch}"
```

### 10.3 Markdown 린팅 (.github/workflows/lint.yml)

```yaml
name: Lint Markdown

on: [push, pull_request]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Lint Markdown files
        uses: DavidAnson/markdownlint-cli2-action@v9
        with:
          globs: |
            **/*.md
            !node_modules
```

---

## 11. 재현 단계

### 11.1 필수 요구사항

- Python 3.11+
- Git
- uv (Python 패키지 관리자)
- Bash (Linux/macOS) 또는 PowerShell (Windows)

### 11.2 단계별 재현

#### Step 1: 프로젝트 구조 생성

```bash
mkdir spec-kit
cd spec-kit

# 기본 디렉토리
mkdir -p .devcontainer
mkdir -p .github/workflows/scripts
mkdir -p docs
mkdir -p media
mkdir -p memory
mkdir -p scripts/{bash,powershell}
mkdir -p src/specify_cli
mkdir -p templates/commands
```

#### Step 2: Python 프로젝트 설정

`pyproject.toml` 생성:

```toml
[project]
name = "specify-cli"
version = "0.0.22"
description = "Specify CLI for Spec-Driven Development"
requires-python = ">=3.11"
dependencies = [
    "typer",
    "rich",
    "httpx[socks]",
    "platformdirs",
    "readchar",
    "truststore>=0.10.4",
]

[project.scripts]
specify = "specify_cli:main"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[tool.hatch.build.targets.wheel]
packages = ["src/specify_cli"]
```

#### Step 3: CLI 메인 파일 작성

`src/specify_cli/__init__.py`:

```python
#!/usr/bin/env python3
import typer
from rich.console import Console

app = typer.Typer()
console = Console()

AGENT_CONFIG = {
    "claude": {
        "name": "Claude Code",
        "folder": ".claude/",
        "requires_cli": True,
    },
    "copilot": {
        "name": "GitHub Copilot",
        "folder": ".github/",
        "requires_cli": False,
    },
    # ... 나머지 에이전트
}

@app.command()
def init(
    project_name: str,
    ai: str = typer.Option(None, help="AI agent"),
    script: str = typer.Option(None, help="Script type (sh/ps)"),
    no_git: bool = typer.Option(False, help="Skip git init"),
    here: bool = typer.Option(False, help="Init in current dir"),
):
    """Initialize a new Specify project"""
    console.print(f"[green]Initializing {project_name}...[/green]")

    # 프로젝트 초기화 로직
    # (위의 6.2 참조)

@app.command()
def check():
    """Check installed tools"""
    console.print("[blue]Checking tools...[/blue]")
    # 도구 확인 로직

@app.command()
def version():
    """Show version"""
    console.print("specify-cli v0.0.22")

def main():
    app()

if __name__ == "__main__":
    main()
```

#### Step 4: 템플릿 파일 생성

`templates/spec-template.md`, `templates/plan-template.md`, `templates/tasks-template.md` 생성 (위의 7장 참조)

#### Step 5: 스크립트 생성

`scripts/bash/create-new-feature.sh` 생성 (위의 8.1 참조)

실행 권한 부여:

```bash
chmod +x scripts/bash/*.sh
```

#### Step 6: 명령어 템플릿 생성

`templates/commands/specify.md`, `templates/commands/plan.md` 등 생성

#### Step 7: 문서 작성

`README.md`, `spec-driven.md`, `AGENTS.md` 작성

#### Step 8: CI/CD 설정

`.github/workflows/release.yml` 생성 (위의 10.1 참조)

#### Step 9: 로컬 테스트

```bash
# 의존성 설치
uv sync

# CLI 테스트
uv run specify --help

# 프로젝트 초기화 테스트
uv run specify init test-project --ai claude
cd test-project
ls -la
```

#### Step 10: Git 저장소 초기화

```bash
git init
git add .
git commit -m "Initial commit: Spec-Kit v0.0.22"
git remote add origin https://github.com/your-org/spec-kit.git
git push -u origin main
```

---

## 12. 사용 워크플로우

### 12.1 프로젝트 시작

```bash
# 1. Specify CLI 설치
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git

# 2. 새 프로젝트 초기화
specify init my-app --ai claude

# 3. 프로젝트로 이동
cd my-app

# 4. Claude Code 실행 (또는 선택한 AI 에이전트)
claude
```

### 12.2 개발 워크플로우

```bash
# AI 에이전트 내에서:

# 1. 프로젝트 원칙 수립
/speckit.constitution Create principles for clean code, TDD, and performance

# 2. 기능 명세서 작성
/speckit.specify Build a todo app with user authentication,
task creation, and due date reminders

# 3. 명세서 명확화 (선택)
/speckit.clarify

# 4. 구현 계획 작성
/speckit.plan Use Python 3.11 with FastAPI, PostgreSQL database,
and React frontend

# 5. 태스크 분해
/speckit.tasks

# 6. 구현 실행
/speckit.implement
```

### 12.3 결과물

```
my-app/
├── .claude/
│   └── commands/          # AI 명령어
│
├── .specify/
│   ├── memory/
│   │   └── constitution.md     # ✓ 프로젝트 원칙
│   │
│   └── specs/
│       └── 001-todo-app/
│           ├── spec.md          # ✓ 기능 명세서
│           ├── plan.md          # ✓ 구현 계획
│           ├── research.md      # ✓ 기술 조사
│           ├── data-model.md    # ✓ 데이터 모델
│           ├── contracts/       # ✓ API 계약
│           │   ├── api-spec.json
│           │   └── events.md
│           ├── quickstart.md    # ✓ 빠른 시작 가이드
│           └── tasks.md         # ✓ 태스크 목록
│
├── src/                   # ✓ 생성된 소스 코드
│   ├── models/
│   ├── services/
│   └── api/
│
├── tests/                 # ✓ 생성된 테스트
│   ├── contract/
│   ├── integration/
│   └── unit/
│
└── README.md              # ✓ 프로젝트 문서
```

### 12.4 기능 추가

```bash
# 새 기능 브랜치에서 작업
# AI 에이전트가 자동으로 처리:

/speckit.specify Add email notifications for task deadlines

# 결과:
# - 새 브랜치: 002-email-notifications
# - 새 디렉토리: specs/002-email-notifications/
# - 독립적인 명세서, 계획, 태스크
```

---

## 부록

### A. 주요 파일 크기

| 파일 | 라인 수 | 설명 |
|-----|---------|------|
| `src/specify_cli/__init__.py` | 1,357 | CLI 메인 로직 |
| `README.md` | 638 | 프로젝트 문서 |
| `spec-driven.md` | 404 | SDD 방법론 가이드 |
| `scripts/bash/create-new-feature.sh` | 306 | 기능 생성 스크립트 |

### B. 의존성 버전

```
Python >= 3.11
typer >= 0.9.0
rich >= 13.0.0
httpx[socks] >= 0.24.0
platformdirs >= 3.0.0
readchar >= 4.0.0
truststore >= 0.10.4
```

### C. 지원 플랫폼

- Linux (Ubuntu, Debian, Fedora, etc.)
- macOS (Intel & Apple Silicon)
- Windows (PowerShell 5.1+)

### D. 참고 링크

- 공식 저장소: https://github.com/github/spec-kit
- 문서: https://github.github.io/spec-kit/
- 이슈 트래커: https://github.com/github/spec-kit/issues

---

## 결론

본 가이드는 spec-kit 프로젝트의 모든 구성 요소를 상세히 설명합니다. 이 문서를 따라하면 spec-kit을 처음부터 완전히 재현할 수 있으며, Spec-Driven Development 방법론을 이해하고 적용할 수 있습니다.

**핵심 포인트**:

1. **명세서 중심 개발**: 코드가 아닌 명세서를 진실의 소스로
2. **AI 에이전트 활용**: 15개 AI 도구와 통합
3. **체계적 프로세스**: 헌법 → 명세 → 계획 → 태스크 → 구현
4. **자동화**: Python CLI + Bash/PowerShell 스크립트
5. **크로스 플랫폼**: Linux, macOS, Windows 지원

spec-kit은 단순한 도구가 아니라 소프트웨어 개발의 패러다임을 전환하는 방법론입니다.
