"""
Data models for Agent-Native SDD Platform.

This module defines the core data structures used throughout the SDD system.
"""

from dataclasses import dataclass, field
from typing import List, Dict, Optional, Any
from enum import Enum
from pathlib import Path


class NodeType(str, Enum):
    """Type of SDD node."""
    DOMAIN = "domain"
    FEATURE = "feature"
    COMPONENT = "component"
    FUNCTION = "function"


class FileType(str, Enum):
    """Types of files to generate."""
    SPEC = "spec"
    LOGIC = "logic"
    UI = "ui"
    PAGE = "page"


@dataclass
class SDDNode:
    """
    Represents a node in the SDD tree structure.

    Each node corresponds to a part of the system (domain, feature, component, etc.)
    and can generate multiple file types.
    """
    name: str
    type: NodeType
    description: str
    path: str  # Relative path from project root
    children: List['SDDNode'] = field(default_factory=list)
    metadata: Dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> Dict[str, Any]:
        """Convert to dictionary for JSON serialization."""
        return {
            "name": self.name,
            "type": self.type.value,
            "description": self.description,
            "path": self.path,
            "children": [child.to_dict() for child in self.children],
            "metadata": self.metadata
        }


@dataclass
class FileSpec:
    """Specification for a file to be generated."""
    path: Path
    file_type: FileType
    content: str
    node: SDDNode


@dataclass
class InputSpec:
    """Input specification from user."""
    name: str
    description: str
    inputs: Dict[str, str]
    outputs: Dict[str, str]
    metadata: Dict[str, Any] = field(default_factory=dict)


@dataclass
class ProjectContext:
    """
    Context information about the current project.

    This is used by Claude Code to understand the project structure.
    """
    root_path: Path
    tree: SDDNode
    framework: str = "react"  # react, vue, angular, etc.
    language: str = "typescript"  # typescript, javascript
    style: str = "tailwind"  # tailwind, css, scss, etc.

    def to_dict(self) -> Dict[str, Any]:
        """Convert to dictionary for JSON output."""
        return {
            "root_path": str(self.root_path),
            "tree": self.tree.to_dict(),
            "framework": self.framework,
            "language": self.language,
            "style": self.style
        }

    def to_context_string(self) -> str:
        """Generate context string for .sdd-context file."""
        lines = [
            f"# SDD Project Context",
            f"",
            f"Framework: {self.framework}",
            f"Language: {self.language}",
            f"Style: {self.style}",
            f"",
            f"## Project Structure",
            f"",
            self._tree_to_string(self.tree, 0),
        ]
        return "\n".join(lines)

    def _tree_to_string(self, node: SDDNode, indent: int) -> str:
        """Convert tree to indented string representation."""
        lines = []
        prefix = "  " * indent
        lines.append(f"{prefix}- {node.name} ({node.type.value}): {node.description}")
        for child in node.children:
            lines.append(self._tree_to_string(child, indent + 1))
        return "\n".join(lines)


@dataclass
class GenerationResult:
    """Result of file generation."""
    success: bool
    created_files: List[Path] = field(default_factory=list)
    context_file: Optional[Path] = None
    map_file: Optional[Path] = None
    error: Optional[str] = None

    def to_dict(self) -> Dict[str, Any]:
        """Convert to dictionary for JSON output (agent mode)."""
        return {
            "status": "success" if self.success else "error",
            "created": [str(f) for f in self.created_files],
            "context_file": str(self.context_file) if self.context_file else None,
            "map_file": str(self.map_file) if self.map_file else None,
            "error": self.error
        }
