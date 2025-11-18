"""
Utility functions for SDD CLI.
"""

import json
from pathlib import Path
from typing import Any, Dict
from rich.console import Console
from rich.tree import Tree
from rich.panel import Panel
from rich.syntax import Syntax

console = Console()


def print_success(message: str) -> None:
    """Print success message with formatting."""
    console.print(f"[bold green]✓[/bold green] {message}")


def print_error(message: str) -> None:
    """Print error message with formatting."""
    console.print(f"[bold red]✗[/bold red] {message}")


def print_info(message: str) -> None:
    """Print info message with formatting."""
    console.print(f"[bold blue]ℹ[/bold blue] {message}")


def print_tree(node: Any, title: str = "SDD Structure") -> None:
    """
    Print tree structure using Rich.

    Args:
        node: SDDNode to visualize
        title: Title for the tree
    """
    tree = Tree(f"[bold]{title}[/bold]")
    _add_node_to_tree(tree, node)
    console.print(tree)


def _add_node_to_tree(tree: Tree, node: Any) -> None:
    """Recursively add nodes to Rich tree."""
    branch = tree.add(f"[cyan]{node.name}[/cyan] ({node.type.value}) - {node.description}")
    for child in node.children:
        _add_node_to_tree(branch, child)


def print_json(data: Dict[str, Any]) -> None:
    """Print JSON with syntax highlighting."""
    json_str = json.dumps(data, indent=2, ensure_ascii=False)
    syntax = Syntax(json_str, "json", theme="monokai", line_numbers=False)
    console.print(syntax)


def print_panel(content: str, title: str = "", style: str = "cyan") -> None:
    """Print content in a panel."""
    panel = Panel(content, title=title, border_style=style)
    console.print(panel)


def save_json(data: Dict[str, Any], path: Path) -> None:
    """Save data to JSON file."""
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)


def load_json(path: Path) -> Dict[str, Any]:
    """Load data from JSON file."""
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def ensure_directory(path: Path) -> None:
    """Ensure directory exists."""
    path.mkdir(parents=True, exist_ok=True)


def read_file(path: Path) -> str:
    """Read file content."""
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def write_file(path: Path, content: str) -> None:
    """Write content to file."""
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
