"""
LLM integration for SDD Platform.

Integrates with Claude API to generate SDD structures and specifications.
"""

import os
import json
from typing import Dict, Any, Optional, List
from dataclasses import dataclass
import httpx
from .models import SDDNode, NodeType, InputSpec


@dataclass
class LLMConfig:
    """Configuration for LLM API."""
    api_key: str
    model: str = "claude-sonnet-4-5-20250929"
    max_tokens: int = 4096
    temperature: float = 0.7


class LLMClient:
    """Client for interacting with Claude API."""

    def __init__(self, config: Optional[LLMConfig] = None):
        """
        Initialize LLM client.

        Args:
            config: LLM configuration. If None, reads from environment.
        """
        if config is None:
            api_key = os.getenv("ANTHROPIC_API_KEY")
            if not api_key:
                raise ValueError(
                    "ANTHROPIC_API_KEY environment variable not set. "
                    "Please set it to use LLM features."
                )
            config = LLMConfig(api_key=api_key)

        self.config = config
        self.base_url = "https://api.anthropic.com/v1"
        self.headers = {
            "x-api-key": config.api_key,
            "anthropic-version": "2023-06-01",
            "content-type": "application/json"
        }

    async def generate_structure_from_document(self, content: str, project_name: str) -> SDDNode:
        """
        Generate SDD structure from document content.

        Args:
            content: Document content (markdown, text, etc.)
            project_name: Name of the project

        Returns:
            Root SDDNode representing the project structure
        """
        prompt = self._build_structure_prompt(content, project_name)
        response = await self._call_api(prompt)
        return self._parse_structure_response(response, project_name)

    async def generate_structure_from_conversation(
        self,
        qa_history: List[Dict[str, str]],
        project_name: str
    ) -> SDDNode:
        """
        Generate SDD structure from interactive Q&A conversation.

        Args:
            qa_history: List of Q&A pairs [{"question": "...", "answer": "..."}]
            project_name: Name of the project

        Returns:
            Root SDDNode representing the project structure
        """
        prompt = self._build_conversation_prompt(qa_history, project_name)
        response = await self._call_api(prompt)
        return self._parse_structure_response(response, project_name)

    async def generate_input_output_spec(
        self,
        node: SDDNode,
        context: str = ""
    ) -> InputSpec:
        """
        Generate input/output specification for a node.

        Args:
            node: SDDNode to generate spec for
            context: Additional context about the project

        Returns:
            InputSpec with inputs and outputs defined
        """
        prompt = self._build_spec_prompt(node, context)
        response = await self._call_api(prompt)
        return self._parse_spec_response(response, node.name)

    async def _call_api(self, prompt: str) -> str:
        """
        Call Claude API with prompt.

        Args:
            prompt: System/user prompt

        Returns:
            Response text from Claude
        """
        async with httpx.AsyncClient(timeout=60.0) as client:
            payload = {
                "model": self.config.model,
                "max_tokens": self.config.max_tokens,
                "temperature": self.config.temperature,
                "messages": [
                    {
                        "role": "user",
                        "content": prompt
                    }
                ]
            }

            response = await client.post(
                f"{self.base_url}/messages",
                headers=self.headers,
                json=payload
            )

            if response.status_code != 200:
                raise Exception(f"API call failed: {response.status_code} - {response.text}")

            data = response.json()
            return data["content"][0]["text"]

    def _build_structure_prompt(self, content: str, project_name: str) -> str:
        """Build prompt for structure generation from document."""
        return f"""You are an expert in Spec-Driven Development (SDD).

Given the following project requirements document, create a hierarchical SDD structure.

Project Name: {project_name}

Requirements:
{content}

Please analyze the requirements and create a tree structure with:
- Domains (top-level business domains)
- Features (key features within each domain)
- Components (reusable UI/logic components)

Return the structure as a JSON object with this format:
{{
  "name": "project-name",
  "type": "domain",
  "description": "Brief description",
  "children": [
    {{
      "name": "feature-name",
      "type": "feature",
      "description": "Feature description",
      "children": [...]
    }}
  ]
}}

Only return valid JSON, no other text."""

    def _build_conversation_prompt(
        self,
        qa_history: List[Dict[str, str]],
        project_name: str
    ) -> str:
        """Build prompt for structure generation from conversation."""
        conversation = "\n\n".join([
            f"Q: {qa['question']}\nA: {qa['answer']}"
            for qa in qa_history
        ])

        return f"""You are an expert in Spec-Driven Development (SDD).

Based on the following conversation about a project, create a hierarchical SDD structure.

Project Name: {project_name}

Conversation:
{conversation}

Please analyze the conversation and create a tree structure with:
- Domains (top-level business domains)
- Features (key features within each domain)
- Components (reusable UI/logic components)

Return the structure as a JSON object with this format:
{{
  "name": "project-name",
  "type": "domain",
  "description": "Brief description",
  "children": [
    {{
      "name": "feature-name",
      "type": "feature",
      "description": "Feature description",
      "children": [...]
    }}
  ]
}}

Only return valid JSON, no other text."""

    def _build_spec_prompt(self, node: SDDNode, context: str) -> str:
        """Build prompt for input/output specification."""
        return f"""You are an expert in TypeScript and API design.

For the following component/feature, define clear input and output interfaces.

Component: {node.name}
Type: {node.type.value}
Description: {node.description}

Additional Context:
{context}

Please define:
1. Input interface (props, parameters, etc.)
2. Output interface (return type, emitted events, etc.)

Return as JSON:
{{
  "inputs": {{
    "paramName": "type description"
  }},
  "outputs": {{
    "returnName": "type description"
  }}
}}

Only return valid JSON, no other text."""

    def _parse_structure_response(self, response: str, project_name: str) -> SDDNode:
        """Parse LLM response into SDDNode structure."""
        try:
            # Try to extract JSON from response
            json_start = response.find("{")
            json_end = response.rfind("}") + 1
            if json_start >= 0 and json_end > json_start:
                json_str = response[json_start:json_end]
                data = json.loads(json_str)
                return self._dict_to_node(data, "")
            else:
                raise ValueError("No JSON found in response")
        except Exception as e:
            # Fallback: create basic structure
            return SDDNode(
                name=project_name,
                type=NodeType.DOMAIN,
                description=f"Project: {project_name}",
                path=f"src/{project_name}",
                children=[]
            )

    def _dict_to_node(self, data: Dict[str, Any], parent_path: str) -> SDDNode:
        """Convert dictionary to SDDNode recursively."""
        name = data.get("name", "unknown")
        node_type = NodeType(data.get("type", "component"))
        description = data.get("description", "")

        # Build path
        if parent_path:
            path = f"{parent_path}/{name}"
        else:
            path = f"src/{name}"

        # Recursively process children
        children = []
        for child_data in data.get("children", []):
            children.append(self._dict_to_node(child_data, path))

        return SDDNode(
            name=name,
            type=node_type,
            description=description,
            path=path,
            children=children
        )

    def _parse_spec_response(self, response: str, name: str) -> InputSpec:
        """Parse LLM response into InputSpec."""
        try:
            json_start = response.find("{")
            json_end = response.rfind("}") + 1
            if json_start >= 0 and json_end > json_start:
                json_str = response[json_start:json_end]
                data = json.loads(json_str)
                return InputSpec(
                    name=name,
                    description="",
                    inputs=data.get("inputs", {}),
                    outputs=data.get("outputs", {})
                )
        except Exception:
            pass

        # Fallback
        return InputSpec(
            name=name,
            description="",
            inputs={"props": "any"},
            outputs={"result": "void"}
        )
