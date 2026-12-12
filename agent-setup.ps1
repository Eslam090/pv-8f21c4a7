irm https://antigravity.google/cli/install.ps1 | iex
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
winget install astral-sh.uv -e --accept-source-agreements --accept-package-agreements
winget install OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
winget install yt-dlp -e --accept-source-agreements --accept-package-agreements
winget install Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
agy plugin install gmail
agy plugin install gdrive
agy plugin install gcalendar
agy mcp add youtube-transcript -- uvx --from git+https://github.com/jkawamoto/mcp-youtube-transcript mcp-youtube-transcript
agy mcp add markitdown -- uvx markitdown-mcp
agy mcp add yt-dlp -- npx -y @kevinwatt/yt-dlp-mcp@latest
