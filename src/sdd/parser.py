"""
Document parser for Import Mode.

Parses various document formats (MD, TXT, etc.) and extracts requirements.
"""

from pathlib import Path
from typing import Optional
import re


class DocumentParser:
    """Parser for requirements documents."""

    def __init__(self):
        """Initialize parser."""
        pass

    def parse_file(self, file_path: Path) -> str:
        """
        Parse a file and extract content.

        Args:
            file_path: Path to the file to parse

        Returns:
            Extracted content as string
        """
        if not file_path.exists():
            raise FileNotFoundError(f"File not found: {file_path}")

        suffix = file_path.suffix.lower()

        if suffix in [".md", ".markdown"]:
            return self._parse_markdown(file_path)
        elif suffix == ".txt":
            return self._parse_text(file_path)
        else:
            # Try to read as text
            return self._parse_text(file_path)

    def _parse_markdown(self, file_path: Path) -> str:
        """
        Parse Markdown file.

        Extracts sections and formats them for LLM consumption.

        Args:
            file_path: Path to markdown file

        Returns:
            Formatted content
        """
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()

        # Basic markdown processing
        # Remove excessive blank lines
        content = re.sub(r'\n{3,}', '\n\n', content)

        # Extract title if present
        title_match = re.search(r'^#\s+(.+)$', content, re.MULTILINE)
        if title_match:
            title = title_match.group(1)
            content = f"Project: {title}\n\n{content}"

        return content

    def _parse_text(self, file_path: Path) -> str:
        """
        Parse plain text file.

        Args:
            file_path: Path to text file

        Returns:
            File content
        """
        with open(file_path, "r", encoding="utf-8") as f:
            return f.read()

    def extract_features(self, content: str) -> list[str]:
        """
        Extract feature list from content.

        Looks for bullet points, numbered lists, etc.

        Args:
            content: Document content

        Returns:
            List of extracted features
        """
        features = []

        # Look for bullet points
        bullet_pattern = r'^\s*[-*+]\s+(.+)$'
        for match in re.finditer(bullet_pattern, content, re.MULTILINE):
            features.append(match.group(1).strip())

        # Look for numbered lists
        numbered_pattern = r'^\s*\d+\.\s+(.+)$'
        for match in re.finditer(numbered_pattern, content, re.MULTILINE):
            features.append(match.group(1).strip())

        return features

    def extract_sections(self, content: str) -> dict[str, str]:
        """
        Extract sections from markdown content.

        Args:
            content: Markdown content

        Returns:
            Dictionary mapping section titles to content
        """
        sections = {}
        current_section = "intro"
        current_content = []

        for line in content.split("\n"):
            # Check for heading
            heading_match = re.match(r'^(#{1,6})\s+(.+)$', line)
            if heading_match:
                # Save previous section
                if current_content:
                    sections[current_section] = "\n".join(current_content).strip()

                # Start new section
                level = len(heading_match.group(1))
                title = heading_match.group(2).strip()
                current_section = title.lower().replace(" ", "-")
                current_content = []
            else:
                current_content.append(line)

        # Save last section
        if current_content:
            sections[current_section] = "\n".join(current_content).strip()

        return sections
