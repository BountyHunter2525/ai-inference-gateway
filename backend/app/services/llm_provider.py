import asyncio
import logging
from typing import Any

import httpx

from app.config import settings

logger = logging.getLogger(__name__)


def _is_configured_key(value: str | None) -> bool:
    """Return True if an API key is present and not an obvious placeholder."""
    if not value:
        return False
    cleaned = value.strip().lower()
    if not cleaned:
        return False
    placeholder_prefixes = ("your_", "your-", "placeholder", "<your")
    return not cleaned.startswith(placeholder_prefixes)


class LLMProvider:
    async def generate(
        self,
        prompt: str,
        model: str | None = None,
        max_tokens: int = 256,
        temperature: float = 0.7,
    ) -> tuple[str, int, str]:
        """Returns (generated_text, tokens_used, model_name_used)."""
        raise NotImplementedError


class MockLLMProvider(LLMProvider):
    async def generate(
        self,
        prompt: str,
        model: str | None = None,
        max_tokens: int = 256,
        temperature: float = 0.7,
    ) -> tuple[str, int, str]:
        await asyncio.sleep(0.12)
        selected_model = model or "nexus-mock-v1"
        lower = prompt.lower()

        if "weather" in lower:
            if "tokyo" in lower:
                text = (
                    "I don't have access to real-time weather data. For current weather in Tokyo, "
                    "check the Japan Meteorological Agency or your local weather app. Tokyo typically "
                    "has hot, humid summers and mild winters."
                )
            elif "paris" in lower:
                text = (
                    "I cannot provide real-time weather information. For current Paris weather, "
                    "check a live forecast service. Paris has a temperate oceanic climate with "
                    "mild winters (3-8°C) and warm summers (15-25°C)."
                )
            elif "new york" in lower or "nyc" in lower:
                text = (
                    "I don't have real-time weather access. For current New York weather, visit "
                    "weather.gov. NYC has a humid subtropical climate with cold winters and warm summers."
                )
            else:
                text = (
                    "I don't have access to real-time weather data. Please check a live weather "
                    "service or local forecast app for current conditions."
                )
        elif "capital" in lower:
            if "france" in lower or "french" in lower:
                text = (
                    "The capital of France is Paris. Located in northern France along the Seine River, "
                    "it is the country's largest city and a global center for art, fashion, gastronomy, "
                    "and culture, known for landmarks like the Eiffel Tower and the Louvre."
                )
            elif "japan" in lower or "japanese" in lower:
                text = (
                    "The capital of Japan is Tokyo. Home to over 14 million residents in the city proper, "
                    "it serves as Japan's political, economic, and cultural hub."
                )
            elif "india" in lower or "indian" in lower:
                text = (
                    "The capital of India is New Delhi, part of the National Capital Territory of Delhi "
                    "and seat of all three branches of the Indian government."
                )
            elif "usa" in lower or "united states" in lower or "america" in lower:
                text = (
                    "The capital of the United States is Washington, D.C., established along the "
                    "Potomac River in 1790 as the seat of the U.S. federal government."
                )
            else:
                text = (
                    "Please specify which country you're asking about (for example: "
                    "'What is the capital of France?')."
                )
        elif (
            "machine learning" in lower
            or " ml " in lower
            or "artificial intelligence" in lower
            or " ai " in lower
        ):
            text = (
                "Machine Learning (ML) is a subset of AI that enables systems to learn patterns "
                "from data without being explicitly programmed.\n\n"
                "Core paradigms:\n"
                "- Supervised Learning: training with labeled examples (classification, regression)\n"
                "- Unsupervised Learning: discovering structure in unlabeled data (clustering)\n"
                "- Reinforcement Learning: optimizing actions through environment feedback"
            )
        elif "python" in lower and any(
            kw in lower for kw in ("code", "function", "script", "example")
        ):
            text = (
                "Here is a concise Python helper:\n\n"
                "```python\n"
                "def analyze_text(text: str) -> dict[str, int | str | None]:\n"
                '    """Return basic word statistics for a string."""\n'
                "    words = text.lower().split()\n"
                "    freq: dict[str, int] = {}\n"
                "    for word in words:\n"
                "        freq[word] = freq.get(word, 0) + 1\n"
                "    most_common = max(freq, key=freq.get) if freq else None\n"
                "    return {\n"
                '        "total_words": len(words),\n'
                '        "unique_words": len(freq),\n'
                '        "most_common_word": most_common,\n'
                "    }\n"
                "```"
            )
        elif any(kw in lower for kw in ("what is", "explain", "tell me about")):
            if "python" in lower:
                text = (
                    "Python is a high-level, interpreted language created by Guido van Rossum in 1991, "
                    "widely used across backend APIs, data science, machine learning, and automation."
                )
            elif "react" in lower:
                text = (
                    "React is a JavaScript library for building component-based user interfaces using "
                    "declarative state and hooks."
                )
            elif "blockchain" in lower:
                text = (
                    "A blockchain is an append-only distributed ledger where blocks of transactions "
                    "are linked cryptographically and validated by consensus."
                )
            else:
                text = (
                    f"NexusAI Inference Result: '{prompt}' processed via {selected_model}. "
                    "Provide additional domain context for a more tailored explanation."
                )
        elif "summarize" in lower or "summary" in lower:
            text = (
                f"Summary: Key points distilled from your request ({prompt[:72]}). "
                "Share the full source text to generate a detailed multi-point summary."
            )
        elif "translate" in lower:
            if "french" in lower:
                text = "Translation (French): Bonjour ! Comment puis-je vous aider aujourd'hui ?"
            elif "spanish" in lower:
                text = "Translation (Spanish): ¡Hola! ¿Cómo puedo ayudarte hoy?"
            else:
                text = "Translation: Please include the source text and target language."
        else:
            text = (
                f"NexusAI Inference Result for '{prompt[:100]}'. "
                f"Generated by {selected_model}."
            )

        estimated_tokens = len(prompt.split()) + len(text.split())
        return text, estimated_tokens, selected_model


class _OpenAICompatibleProvider(LLMProvider):
    """Shared async client for OpenAI-compatible Chat Completions endpoints."""

    provider_label: str = "OpenAI"

    def __init__(
        self,
        api_key: str | None,
        base_url: str,
        default_model: str,
        extra_headers: dict[str, str] | None = None,
        timeout: float = 45.0,
    ):
        self.api_key = api_key
        self.base_url = base_url.rstrip("/")
        self.default_model = default_model
        self.extra_headers = extra_headers or {}
        self.timeout = timeout

    async def generate(
        self,
        prompt: str,
        model: str | None = None,
        max_tokens: int = 256,
        temperature: float = 0.7,
    ) -> tuple[str, int, str]:
        selected_model = model or self.default_model
        if not _is_configured_key(self.api_key):
            logger.warning(
                f"{self.provider_label} API key not configured. Falling back to MockLLMProvider."
            )
            return await MockLLMProvider().generate(prompt, selected_model, max_tokens, temperature)

        url = f"{self.base_url}/chat/completions"
        headers: dict[str, str] = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
            **self.extra_headers,
        }
        payload: dict[str, Any] = {
            "model": selected_model,
            "messages": [{"role": "user", "content": prompt}],
            "max_tokens": max_tokens,
            "temperature": temperature,
        }

        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                resp = await client.post(url, headers=headers, json=payload)
                if resp.status_code != 200:
                    logger.error(f"{self.provider_label} API error {resp.status_code}: {resp.text}")
                    raise RuntimeError(
                        f"{self.provider_label} API returned status {resp.status_code}: {resp.text}"
                    )

                data = resp.json()
                out = data["choices"][0]["message"]["content"]
                tokens = data.get("usage", {}).get(
                    "total_tokens", len(prompt.split()) + len(out.split())
                )
                return out, tokens, selected_model
        except Exception as exc:
            logger.error(f"{self.provider_label} provider error: {exc}")
            raise


class OpenAIProvider(_OpenAICompatibleProvider):
    provider_label = "OpenAI"

    def __init__(
        self,
        api_key: str | None = None,
        base_url: str | None = None,
        default_model: str | None = None,
    ):
        super().__init__(
            api_key=api_key or settings.OPENAI_API_KEY,
            base_url=base_url or settings.OPENAI_BASE_URL,
            default_model=default_model or settings.OPENAI_MODEL_NAME,
        )


class GroqProvider(_OpenAICompatibleProvider):
    """Groq — Fast inference with free tier."""

    provider_label = "Groq"

    def __init__(self, api_key: str | None = None, default_model: str | None = None):
        super().__init__(
            api_key=api_key or settings.GROQ_API_KEY,
            base_url="https://api.groq.com/openai/v1",
            default_model=default_model or settings.GROQ_MODEL_NAME,
            timeout=30.0,
        )


class OpenRouterProvider(_OpenAICompatibleProvider):
    """OpenRouter — Unified access to multiple hosted models."""

    provider_label = "OpenRouter"

    def __init__(self, api_key: str | None = None, default_model: str | None = None):
        super().__init__(
            api_key=api_key or settings.OPENROUTER_API_KEY,
            base_url="https://openrouter.ai/api/v1",
            default_model=default_model or settings.OPENROUTER_MODEL_NAME,
            extra_headers={
                "HTTP-Referer": "https://nexusai.dev",
                "X-Title": "NexusAI Gateway",
            },
        )


class HuggingFaceProvider(LLMProvider):
    def __init__(self, token: str | None = None, default_model: str | None = None):
        self.token = token or settings.HF_API_TOKEN
        self.default_model = default_model or settings.HF_MODEL_NAME

    async def generate(
        self,
        prompt: str,
        model: str | None = None,
        max_tokens: int = 256,
        temperature: float = 0.7,
    ) -> tuple[str, int, str]:
        selected_model = model or self.default_model
        if not _is_configured_key(self.token):
            logger.warning("HF_API_TOKEN is not configured. Falling back to MockLLMProvider.")
            return await MockLLMProvider().generate(prompt, selected_model, max_tokens, temperature)

        url = f"https://api-inference.huggingface.co/models/{selected_model}"
        headers = {"Authorization": f"Bearer {self.token}"}
        payload = {
            "inputs": prompt,
            "parameters": {
                "max_new_tokens": max_tokens,
                "temperature": max(0.1, temperature),
                "return_full_text": False,
            },
        }

        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                resp = await client.post(url, headers=headers, json=payload)
                if resp.status_code != 200:
                    logger.error(f"Hugging Face API error {resp.status_code}: {resp.text}")
                    raise RuntimeError(
                        f"Hugging Face API returned status {resp.status_code}: {resp.text}"
                    )

                data = resp.json()
                first = data[0] if isinstance(data, list) and data else data
                if isinstance(first, dict):
                    out = (
                        first.get("generated_text")
                        or first.get("translation_text")
                        or first.get("summary_text")
                        or str(first)
                    )
                else:
                    out = str(data)

                tokens = len(prompt.split()) + len(out.split())
                return out, tokens, selected_model
        except Exception as exc:
            logger.error(f"HuggingFace provider error: {exc}")
            raise


class ClaudeProvider(LLMProvider):
    """Anthropic Claude provider via Messages API."""

    def __init__(self, api_key: str | None = None, default_model: str | None = None):
        self.api_key = api_key or settings.ANTHROPIC_API_KEY
        self.default_model = default_model or settings.ANTHROPIC_MODEL_NAME

    async def generate(
        self,
        prompt: str,
        model: str | None = None,
        max_tokens: int = 256,
        temperature: float = 0.7,
    ) -> tuple[str, int, str]:
        selected_model = model or self.default_model
        if not _is_configured_key(self.api_key):
            logger.warning("ANTHROPIC_API_KEY is not configured. Falling back to MockLLMProvider.")
            return await MockLLMProvider().generate(prompt, selected_model, max_tokens, temperature)

        url = "https://api.anthropic.com/v1/messages"
        headers = {
            "x-api-key": self.api_key,
            "anthropic-version": "2023-06-01",
            "Content-Type": "application/json",
        }
        payload = {
            "model": selected_model,
            "max_tokens": max_tokens,
            "temperature": temperature,
            "messages": [{"role": "user", "content": prompt}],
        }

        try:
            async with httpx.AsyncClient(timeout=60.0) as client:
                resp = await client.post(url, headers=headers, json=payload)
                if resp.status_code != 200:
                    logger.error(f"Anthropic API error {resp.status_code}: {resp.text}")
                    raise RuntimeError(
                        f"Anthropic API returned status {resp.status_code}: {resp.text}"
                    )

                data = resp.json()
                out = data["content"][0]["text"]
                usage = data.get("usage", {})
                tokens = usage.get("input_tokens", len(prompt.split())) + usage.get(
                    "output_tokens", len(out.split())
                )
                return out, tokens, selected_model
        except Exception as exc:
            logger.error(f"Claude provider error: {exc}")
            raise


class LLMService:
    def __init__(self):
        self.mock_provider = MockLLMProvider()
        self.groq_provider = GroqProvider()
        self.hf_provider = HuggingFaceProvider()
        self.openai_provider = OpenAIProvider()
        self.openrouter_provider = OpenRouterProvider()
        self.claude_provider = ClaudeProvider()

        self._providers: dict[str, tuple[LLMProvider, str]] = {
            "groq": (self.groq_provider, "groq"),
            "huggingface": (self.hf_provider, "huggingface"),
            "openai": (self.openai_provider, "openai"),
            "openrouter": (self.openrouter_provider, "openrouter"),
            "claude": (self.claude_provider, "claude"),
            "anthropic": (self.claude_provider, "claude"),
        }

    async def execute_inference(
        self,
        prompt: str,
        provider_name: str | None = None,
        model_name: str | None = None,
        max_tokens: int = 256,
        temperature: float = 0.7,
    ) -> tuple[str, int, str, str]:
        """
        Executes inference against the chosen provider.
        Returns: (output_text, tokens_used, model_name, active_provider)
        """
        chosen = (provider_name or settings.DEFAULT_LLM_PROVIDER).lower()
        provider, label = self._providers.get(chosen, (self.mock_provider, "mock"))
        text, tokens, model = await provider.generate(prompt, model_name, max_tokens, temperature)
        return text, tokens, model, label


llm_service = LLMService()
