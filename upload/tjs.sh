#!/bin/bash
# Run JS in the upload tab (id in tab.id) of the user's Chrome. Usage: tjs.sh 'code'
TID=$(cat "$(dirname "$0")/tab.id")
osascript - "$TID" "$1" <<'AS'
on run argv
set tid to (item 1 of argv) as integer
tell application "Google Chrome"
repeat with w in windows
repeat with t in tabs of w
if (id of t as text) is (item 1 of argv) then return execute t javascript (item 2 of argv)
end repeat
end repeat
end tell
return "NO TAB"
end run
AS
