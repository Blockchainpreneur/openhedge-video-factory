#!/bin/bash
# Run JS in the user's open YouTube Studio tab. Usage: js.sh 'code'  (code must return a string)
osascript - "$1" <<'AS'
on run argv
tell application "Google Chrome"
repeat with w in windows
repeat with t in tabs of w
if URL of t contains "studio.youtube" then return execute t javascript (item 1 of argv)
end repeat
end repeat
end tell
return "NO TAB"
end run
AS
