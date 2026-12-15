from typing import List, Optional

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

    PROJECT_NAME: str = "NexusAI - Intelligent Inference Gateway"
    VERSION: str = "1.0.0"
    API_V1_PREFIX: str = "/api/v1"

    # Server
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    DEBUG: bool = False

    # Security & Auth
    API_KEYS: str = "sk-nexus-dev-demo-key,sk-test-client-123"

    # Enterprise — Admin & Quota (Option 4)
    # Master key required for all /admin/* endpoints
    ADMIN_API_KEY: str = "sk-nexus-admin-master-key"
    # Default daily request quota per API key (0 = unlimited)
    QUOTA_DAILY_REQUESTS: int = 1000
    # Default daily token quota per API key (0 = unlimited)
    QUOTA_DAILY_TOKENS: int = 100000
    # How long audit log entries are retained in Redis (seconds)
    AUDIT_LOG_TTL_SECONDS: int = 604800   # 7 days
    # Max audit entries returned per admin query
    AUDIT_LOG_MAX_ENTRIES: int = 200

    # Redis & Storage
    REDIS_URL: str = "redis://localhost:6379/0"
    USE_IN_MEMORY_FALLBACK: bool = True

    # Semantic Caching
    SIMILARITY_THRESHOLD: float = 0.92
    DEFAULT_CACHE_TTL_SECONDS: int = 3600  # 1 hour

    # Advanced Cache Management (Option 3)
    CACHE_MAX_ENTRIES: int = 500          # LRU eviction kicks in above this limit
    CACHE_WARMING_ENABLED: bool = True    # Run seed-query warmer on startup
    # Pipe-separated seed prompts for cache warming. Set to "" to disable.
    CACHE_WARM_QUERIES: str = (
        "What is the capital of France?|"
        "Explain how TCP/IP works|"
        "What is machine learning?|"
        "How does the internet work?|"
        "What is a neural network?|"
        "Explain the OSI model|"
        "What is REST API?|"
        "How does HTTPS work?|"
        "What is Docker?|"
        "Explain microservices architecture"
    )

    # Adaptive TTL windows (seconds) per query category
    CACHE_TTL_FACTUAL: int = 86400        # 24 h  — stable facts, definitions
    CACHE_TTL_TECHNICAL: int = 21600      # 6 h   — code, how-to, architecture
    CACHE_TTL_GENERAL: int = 3600         # 1 h   — everything else

    @property
    def warm_queries_list(self) -> list[str]:
        return [q.strip() for q in self.CACHE_WARM_QUERIES.split("|") if q.strip()]

    # Rate Limiting
    RATE_LIMIT_MAX_REQUESTS: int = 30
    RATE_LIMIT_WINDOW_SECONDS: int = 60

    # LLM Providers: "mock", "huggingface", "openai", "groq", "openrouter", "claude"
    DEFAULT_LLM_PROVIDER: str = "mock"

    # Groq Configuration (Free, Fast - GPT-OSS models)
    GROQ_API_KEY: str | None = None
    GROQ_MODEL_NAME: str = "openai/gpt-oss-20b"  # Fast 1000 T/sec, or "openai/gpt-oss-120b" for quality

    # Hugging Face Configuration
    HF_API_TOKEN: str | None = None
    HF_MODEL_NAME: str = "google/flan-t5-base"

    # OpenAI / OpenRouter Compatible Configuration
    OPENAI_API_KEY: str | None = None
    OPENAI_BASE_URL: str = "https://api.openai.com/v1"
    OPENAI_MODEL_NAME: str = "gpt-4o-mini"

    # OpenRouter Configuration (Access to many models)
    OPENROUTER_API_KEY: str | None = None
    OPENROUTER_MODEL_NAME: str = "meta-llama/llama-3.1-8b-instruct:free"  # Free tier

    # Anthropic Claude Configuration (Paid API - Best reasoning)
    ANTHROPIC_API_KEY: str | None = None
    ANTHROPIC_MODEL_NAME: str = "claude-3-5-sonnet-20241022"  # or "claude-3-haiku-20240307" for cheaper

    @property
    def valid_api_keys(self) -> list[str]:
        return [k.strip() for k in self.API_KEYS.split(",") if k.strip()]


settings = Settings()
