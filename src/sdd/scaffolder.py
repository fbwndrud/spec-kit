"""
Code scaffolder for generating SDD files.

Generates spec, logic, ui, and page files based on SDD structure.
"""

from pathlib import Path
from typing import List, Optional
from jinja2 import Environment, FileSystemLoader, Template
import json

from .models import (
    SDDNode,
    FileSpec,
    FileType,
    ProjectContext,
    GenerationResult,
    InputSpec
)
from .utils import ensure_directory, write_file, save_json


class Scaffolder:
    """Code file scaffolder."""

    def __init__(self, template_dir: Optional[Path] = None):
        """
        Initialize scaffolder.

        Args:
            template_dir: Directory containing Jinja2 templates
        """
        if template_dir is None:
            # Default to templates/sdd directory
            template_dir = Path(__file__).parent.parent.parent / "templates" / "sdd"

        self.template_dir = template_dir
        self.env = Environment(
            loader=FileSystemLoader(str(template_dir)),
            trim_blocks=True,
            lstrip_blocks=True,
            keep_trailing_newline=True
        )

    def generate_all(
        self,
        context: ProjectContext,
        output_dir: Path
    ) -> GenerationResult:
        """
        Generate all files for a project.

        Args:
            context: Project context with SDD tree
            output_dir: Output directory

        Returns:
            GenerationResult with created files
        """
        created_files: List[Path] = []

        try:
            # Generate files for each node in the tree
            self._generate_node_files(context.tree, output_dir, context, created_files)

            # Generate sdd-map.json
            map_file = output_dir / "sdd-map.json"
            save_json(context.to_dict(), map_file)
            created_files.append(map_file)

            # Generate .sdd-context
            context_file = output_dir / ".sdd-context"
            write_file(context_file, context.to_context_string())
            created_files.append(context_file)

            # Generate .cursorrules (AI directives)
            cursorrules_file = output_dir / ".cursorrules"
            cursorrules_content = self._generate_cursorrules(context)
            write_file(cursorrules_file, cursorrules_content)
            created_files.append(cursorrules_file)

            return GenerationResult(
                success=True,
                created_files=created_files,
                context_file=context_file,
                map_file=map_file
            )

        except Exception as e:
            return GenerationResult(
                success=False,
                created_files=created_files,
                error=str(e)
            )

    def _generate_node_files(
        self,
        node: SDDNode,
        base_dir: Path,
        context: ProjectContext,
        created_files: List[Path]
    ) -> None:
        """
        Recursively generate files for a node and its children.

        Args:
            node: SDDNode to generate files for
            base_dir: Base output directory
            context: Project context
            created_files: List to append created files to
        """
        # Determine output directory for this node
        node_dir = base_dir / node.path

        # Generate spec file
        spec_file = self._generate_spec_file(node, node_dir, context)
        if spec_file:
            created_files.append(spec_file)

        # Generate logic file
        logic_file = self._generate_logic_file(node, node_dir, context)
        if logic_file:
            created_files.append(logic_file)

        # Generate UI file
        ui_file = self._generate_ui_file(node, node_dir, context)
        if ui_file:
            created_files.append(ui_file)

        # Generate page file (orchestration)
        page_file = self._generate_page_file(node, node_dir, context)
        if page_file:
            created_files.append(page_file)

        # Recursively process children
        for child in node.children:
            self._generate_node_files(child, base_dir, context, created_files)

    def _generate_spec_file(
        self,
        node: SDDNode,
        output_dir: Path,
        context: ProjectContext
    ) -> Optional[Path]:
        """Generate .spec.ts file."""
        template = self.env.get_template("spec.ts.j2")
        content = template.render(
            node=node,
            context=context,
            inputs={"props": "any"},  # Will be filled by LLM later
            outputs={"result": "void"}
        )

        file_path = output_dir / f"{node.name}.spec.ts"
        ensure_directory(output_dir)
        write_file(file_path, content)
        return file_path

    def _generate_logic_file(
        self,
        node: SDDNode,
        output_dir: Path,
        context: ProjectContext
    ) -> Optional[Path]:
        """Generate .logic.ts file."""
        template = self.env.get_template("logic.ts.j2")
        content = template.render(
            node=node,
            context=context
        )

        file_path = output_dir / f"{node.name}.logic.ts"
        ensure_directory(output_dir)
        write_file(file_path, content)
        return file_path

    def _generate_ui_file(
        self,
        node: SDDNode,
        output_dir: Path,
        context: ProjectContext
    ) -> Optional[Path]:
        """Generate .ui.tsx file."""
        template = self.env.get_template("ui.tsx.j2")
        content = template.render(
            node=node,
            context=context,
            framework=context.framework
        )

        file_path = output_dir / f"{node.name}.ui.tsx"
        ensure_directory(output_dir)
        write_file(file_path, content)
        return file_path

    def _generate_page_file(
        self,
        node: SDDNode,
        output_dir: Path,
        context: ProjectContext
    ) -> Optional[Path]:
        """Generate .page.tsx file (orchestration)."""
        template = self.env.get_template("page.tsx.j2")
        content = template.render(
            node=node,
            context=context,
            framework=context.framework
        )

        file_path = output_dir / f"{node.name}.page.tsx"
        ensure_directory(output_dir)
        write_file(file_path, content)
        return file_path

    def _generate_cursorrules(self, context: ProjectContext) -> str:
        """Generate .cursorrules file content."""
        template = self.env.get_template("cursorrules.j2")
        return template.render(context=context)
