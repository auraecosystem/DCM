npx @wonderwhy-er/desktop-commander@latest remote
curl -fsSL https://mcp.desktopcommander.app/install/remote-linux.sh | sh
irm -ErrorAction Stop https://mcp.desktopcommander.app/install/remote-windows.ps1 | iex
# View recent fuzzy search logs
npm run logs:view -- --count 20

# Analyze patterns and performance
npm run logs:analyze -- --threshold 0.8

# Export logs to CSV or JSON
npm run logs:export -- --format json --output analysis.json

# Clear all logs (with confirmation)
npm run logs:clear
