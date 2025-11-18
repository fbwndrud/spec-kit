"""
Interactive wizard for SDD project initialization.

Guides users through a Q&A process to define their project structure.
"""

from typing import List, Dict, Optional
from rich.console import Console
from rich.prompt import Prompt, Confirm
from rich.panel import Panel
from rich.markdown import Markdown

console = Console()


class InteractiveWizard:
    """Interactive Q&A wizard for project initialization."""

    def __init__(self):
        """Initialize wizard."""
        self.qa_history: List[Dict[str, str]] = []

    def run(self, project_name: str) -> List[Dict[str, str]]:
        """
        Run the interactive wizard.

        Args:
            project_name: Name of the project

        Returns:
            List of Q&A pairs
        """
        console.print()
        console.print(Panel.fit(
            f"[bold cyan]SDD Interactive Wizard[/bold cyan]\n\n"
            f"프로젝트: [yellow]{project_name}[/yellow]\n\n"
            f"몇 가지 질문을 통해 프로젝트 구조를 함께 만들어가겠습니다.",
            border_style="cyan"
        ))
        console.print()

        # Question 1: Domain
        self._ask("만드려는 서비스의 도메인이 무엇인가요?",
                  "예: 커머스, 블로그, 중고 거래, 소셜 네트워크")

        # Question 2: Core features
        self._ask("핵심 기능 3~5가지를 말씀해 주세요 (쉼표로 구분)",
                  "예: 상품 등록, 검색, 채팅")

        # Parse features
        last_answer = self.qa_history[-1]["answer"]
        features = [f.strip() for f in last_answer.split(",")]

        # Question 3: Details for each feature
        for i, feature in enumerate(features[:5], 1):  # Limit to 5
            self._ask(
                f"'{feature}' 기능에 대해 좀 더 설명해 주세요",
                "예: 어떤 데이터를 다루나요? 실시간성이 중요한가요?"
            )

        # Question 4: Tech stack
        self._ask_choice(
            "프론트엔드 프레임워크를 선택해 주세요",
            ["React", "Vue", "Angular", "Svelte"],
            default="React"
        )

        self._ask_choice(
            "언어를 선택해 주세요",
            ["TypeScript", "JavaScript"],
            default="TypeScript"
        )

        self._ask_choice(
            "스타일링 방식을 선택해 주세요",
            ["Tailwind CSS", "CSS Modules", "Styled Components", "SCSS"],
            default="Tailwind CSS"
        )

        console.print()
        console.print("[bold green]✓[/bold green] 정보 수집이 완료되었습니다!")
        console.print()

        return self.qa_history

    def _ask(self, question: str, example: str = "") -> str:
        """
        Ask a question and record the answer.

        Args:
            question: Question to ask
            example: Example answer

        Returns:
            User's answer
        """
        console.print()
        console.print(f"[bold cyan]Q:[/bold cyan] {question}")
        if example:
            console.print(f"[dim]{example}[/dim]")
        console.print()

        answer = Prompt.ask("[bold yellow]A[/bold yellow]")

        self.qa_history.append({
            "question": question,
            "answer": answer
        })

        return answer

    def _ask_choice(
        self,
        question: str,
        choices: List[str],
        default: Optional[str] = None
    ) -> str:
        """
        Ask a multiple choice question.

        Args:
            question: Question to ask
            choices: List of choices
            default: Default choice

        Returns:
            Selected choice
        """
        console.print()
        console.print(f"[bold cyan]Q:[/bold cyan] {question}")
        console.print()

        for i, choice in enumerate(choices, 1):
            marker = "→" if choice == default else " "
            console.print(f"  {marker} {i}. {choice}")

        console.print()

        while True:
            choice_str = Prompt.ask(
                "[bold yellow]선택[/bold yellow]",
                default=str(choices.index(default) + 1) if default else None
            )

            try:
                choice_idx = int(choice_str) - 1
                if 0 <= choice_idx < len(choices):
                    selected = choices[choice_idx]
                    self.qa_history.append({
                        "question": question,
                        "answer": selected
                    })
                    return selected
            except ValueError:
                pass

            console.print("[red]올바른 번호를 입력해 주세요.[/red]")

    def _ask_confirm(self, question: str, default: bool = True) -> bool:
        """
        Ask a yes/no question.

        Args:
            question: Question to ask
            default: Default answer

        Returns:
            True for yes, False for no
        """
        console.print()
        answer = Confirm.ask(f"[bold cyan]Q:[/bold cyan] {question}", default=default)

        self.qa_history.append({
            "question": question,
            "answer": "예" if answer else "아니오"
        })

        return answer

    def get_summary(self) -> str:
        """
        Get a summary of the Q&A session.

        Returns:
            Formatted summary
        """
        lines = ["# 프로젝트 요약\n"]
        for qa in self.qa_history:
            lines.append(f"**Q:** {qa['question']}")
            lines.append(f"**A:** {qa['answer']}\n")

        return "\n".join(lines)
