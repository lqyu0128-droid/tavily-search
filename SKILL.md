# tavily-search - Tavily Search API Skill

Use the Tavily Search API for high-quality, real-time web search from OpenClaw.

## Setup

1. **Get an API key** from [tavily.com](https://tavily.com)
2. **Set environment variable**:
   ```bash
   export TAVILY_API_KEY=your_api_key_here
   ```
   Or on Windows:
   ```powershell
   $env:TAVILY_API_KEY="your_api_key_here"
   ```

## Usage

### Basic Search
```bash
tavily-search "query here" [--max-results 5] [--include-answer true] [--include-raw-content false]
```

### Advanced Search
```bash
tavily-search "query" --search-depth basic|advanced --include-domains example.com,example2.com --exclude-domains spam.com
```

### News Search
```bash
tavily-search "latest tech news" --time-period 24h --include-news true
```

## Examples

```bash
# Simple search
tavily-search "OpenAI latest developments"

# Search with more results
tavily-search "weather in Dubai" --max-results 10

# Get answer directly
tavily-search "who invented the telephone" --include-answer true

# News search
tavily-search "stock market news" --time-period 7d --include-news true
```

## Parameters

- `query`: Search query (required)
- `--max-results`, `-n`: Number of results (1-10, default: 5)
- `--include-answer`: Include direct answer (true/false, default: false)
- `--include-raw-content`: Include raw page content (true/false, default: false)
- `--search-depth`: Search depth (basic/advanced, default: basic)
- `--include-domains`: Comma-separated domains to include
- `--exclude-domains`: Comma-separated domains to exclude
- `--time-period`: Time period (24h, 7d, 30d, 1y)
- `--include-news`: Include news results (true/false, default: false)
- `--api-key`: Direct API key override (uses env var by default)

## Integration with OpenClaw

This skill provides:
1. **Direct CLI access** via `tavily-search` command
2. **Web search tool** for OpenClaw agents (via `web_search` integration)
3. **Real-time search results** with citation sources

## Notes

- Tavily API has rate limits based on your plan
- Results include titles, URLs, snippets, and optionally full content
- The API key is already configured via environment variable `TAVILY_API_KEY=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`