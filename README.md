# OpenRouter & AI Tools Workspace

This workspace is configured for experimenting with various AI tools and APIs, including:
- OpenRouter API for accessing multiple LLMs
- Gemini CLI for Google's Gemini models
- Chrome DevTools MCP for browser automation and inspection

## 📁 Contents

- `info.txt` - Contains API keys and example curl commands
- `.env` - Environment variables (including OpenRouter API key)
- `example.js` - Example usage of OpenRouter SDK
- `node_modules/` - Installed npm packages
- `package.json` - Project dependencies
- `package-lock.json` - Dependency lock file

## 🔧 Setup

### Prerequisites
- Node.js (v20+ recommended)
- npm (comes with Node.js)

### Environment Variables
The `.env` file should contain:
```
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

### Installing Dependencies
```bash
npm install
```

## 🚀 Usage

### OpenRouter Example
Run the example JavaScript file:
```bash
node example.js
```

### Gemini CLI
The Gemini CLI is installed globally. Use it directly:
```bash
gemini --version
gemini "Explain quantum computing in simple terms"
```

### Chrome DevTools MCP
This is configured globally for MCP clients like Claude Code. To use it:
1. Ensure you have an MCP client (Claude Code, Cursor, etc.) configured to use the chrome-devtools-mcp server
2. In your MCP client, try prompts like:
   ```
   Check the performance of https://developers.chrome.com
   ```
   ```
   Take a screenshot of https://example.com
   ```

## 📝 Notes

- The `.env` file contains sensitive API keys - **do not commit this to version control**
- This workspace is primarily for experimentation and learning
- All CLI tools (gemini, chrome-devtools-mcp) are installed globally for easy access across projects

## 🔗 Resources

- [OpenRouter Documentation](https://openrouter.ai/docs)
- [Gemini CLI GitHub](https://github.com/google-gemini/gemini-cli)
- [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp)

## ⚠️ Security Warning

Never expose your API keys in public repositories or shared environments. The `.env` file is intentionally excluded from version control considerations.