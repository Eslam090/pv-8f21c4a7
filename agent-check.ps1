$c=@('uv','node','yt-dlp','ffmpeg','agy'); foreach($x in $c){ if(Get-Command $x -ErrorAction SilentlyContinue){"$x OK"}else{"$x MISSING"} }
agy mcp list
