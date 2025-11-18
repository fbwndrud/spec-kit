"""
SDD (Spec-Driven Development) CLI - Agent-Native Platform

A CLI tool designed for both humans and AI agents to scaffold
specification-driven development projects.

Usage:
    sdd init --interactive                    # Interactive wizard mode
    sdd init --source requirements.md         # Import from document
    sdd init --agent-mode --interactive       # Agent mode with JSON output
"""

import sys
import asyncio
from pathlib import Path
from typing import Optional
import typer
from rich.console import Console
from rich.panel import Panel

from .models import ProjectContext, SDDNode, NodeType
from .parser import DocumentParser
from .wizard import InteractiveWizard
from .llm import LLMClient
from .scaffolder import Scaffolder
from .utils import (
    print_success,
    print_error,
    print_info,
    print_tree,
    print_json,
    print_panel
)

# Create Typer app
app = typer.Typer(
    name="sdd",
    help="Agent-Native Spec-Driven Development Platform",
    add_completion=False
)

console = Console()


@app.command()
def init(
    project_name: Optional[str] = typer.Argument(
        None,
        help="Name of the project to initialize"
    ),
    source: Optional[Path] = typer.Option(
        None,
        "--source",
        "-s",
        help="Path to requirements document (MD, TXT)",
        exists=True
    ),
    interactive: bool = typer.Option(
        False,
        "--interactive",
        "-i",
        help="Interactive wizard mode"
    ),
    agent_mode: bool = typer.Option(
        False,
        "--agent-mode",
        help="Agent mode - output JSON for machine parsing"
    ),
    output_dir: Optional[Path] = typer.Option(
        None,
        "--output",
        "-o",
        help="Output directory (default: current directory)"
    ),
    framework: str = typer.Option(
        "react",
        "--framework",
        "-f",
        help="Frontend framework (react, vue, angular)"
    ),
    language: str = typer.Option(
        "typescript",
        "--lang",
        "-l",
        help="Programming language (typescript, javascript)"
    ),
):
    """
    Initialize a new SDD project.

    Two modes available:
    1. Import Mode: --source <file.md>
    2. Interactive Mode: --interactive
    """
    # Validate inputs
    if not source and not interactive:
        print_error("Please specify either --source or --interactive mode")
        raise typer.Exit(1)

    if source and interactive:
        print_error("Cannot use both --source and --interactive at the same time")
        raise typer.Exit(1)

    # Determine project name
    if not project_name:
        if source:
            project_name = source.stem
        else:
            project_name = typer.prompt("Project name")

    # Determine output directory
    if not output_dir:
        output_dir = Path.cwd()

    # Print header (skip in agent mode)
    if not agent_mode:
        console.print()
        console.print(Panel.fit(
            f"[bold cyan]SDD Platform - Agent-Native[/bold cyan]\n\n"
            f"프로젝트: [yellow]{project_name}[/yellow]\n"
            f"모드: [green]{'Interactive' if interactive else 'Import'}[/green]",
            border_style="cyan"
        ))
        console.print()

    # Run async initialization
    try:
        result = asyncio.run(_async_init(
            project_name=project_name,
            source=source,
            interactive=interactive,
            agent_mode=agent_mode,
            output_dir=output_dir,
            framework=framework,
            language=language
        ))

        if agent_mode:
            # Output JSON for agent
            print_json(result.to_dict())
        else:
            # Human-friendly output
            if result.success:
                console.print()
                print_success(f"Successfully created {len(result.created_files)} files!")
                console.print()
                console.print("[bold]Created files:[/bold]")
                for file in result.created_files:
                    console.print(f"  [green]✓[/green] {file}")
                console.print()
                print_info(f"Context file: {result.context_file}")
                print_info(f"Map file: {result.map_file}")
                console.print()
            else:
                print_error(f"Failed to create project: {result.error}")
                raise typer.Exit(1)

    except Exception as e:
        if agent_mode:
            print_json({
                "status": "error",
                "error": str(e),
                "created": []
            })
        else:
            print_error(f"Error: {e}")
            import traceback
            traceback.print_exc()

        raise typer.Exit(1)


async def _async_init(
    project_name: str,
    source: Optional[Path],
    interactive: bool,
    agent_mode: bool,
    output_dir: Path,
    framework: str,
    language: str
):
    """Async initialization logic."""

    # Initialize LLM client
    llm = LLMClient()

    # Generate structure based on mode
    if interactive:
        # Interactive wizard mode
        if not agent_mode:
            print_info("Starting interactive wizard...")

        wizard = InteractiveWizard()
        qa_history = wizard.run(project_name)

        if not agent_mode:
            print_info("Generating structure from conversation...")

        tree = await llm.generate_structure_from_conversation(
            qa_history=qa_history,
            project_name=project_name
        )

        # Extract framework/language from Q&A
        for qa in qa_history:
            if "프레임워크" in qa["question"] or "framework" in qa["question"].lower():
                framework = qa["answer"].lower().split()[0]
            if "언어" in qa["question"] or "language" in qa["question"].lower():
                language = qa["answer"].lower().split()[0]

    else:
        # Import mode
        if not agent_mode:
            print_info(f"Parsing document: {source}")

        parser = DocumentParser()
        content = parser.parse_file(source)

        if not agent_mode:
            print_info("Generating structure from document...")

        tree = await llm.generate_structure_from_document(
            content=content,
            project_name=project_name
        )

    # Display structure (skip in agent mode)
    if not agent_mode:
        console.print()
        print_tree(tree, f"SDD Structure: {project_name}")
        console.print()

        # Confirm generation
        if not typer.confirm("Generate files with this structure?"):
            print_info("Cancelled by user")
            raise typer.Exit(0)

    # Create project context
    context = ProjectContext(
        root_path=output_dir,
        tree=tree,
        framework=framework,
        language=language,
        style="tailwind"  # Default to Tailwind
    )

    # Generate files
    if not agent_mode:
        print_info("Generating files...")

    scaffolder = Scaffolder()
    result = scaffolder.generate_all(context, output_dir)

    return result


@app.command()
def version():
    """Show SDD CLI version."""
    console.print("[bold cyan]SDD CLI[/bold cyan] version [yellow]1.0.0[/yellow]")
    console.print("Agent-Native Spec-Driven Development Platform")


def main():
    """Main entry point."""
    app()


if __name__ == "__main__":
    main()
