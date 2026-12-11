#!/bin/bash
# Brings this machine and every project in dotfiles/projects.txt in line with the harness, so a change to the
# catalogue reaches running projects in one step instead of drifting project by project. Each project gets the
# Design shelf plus whatever extras its line names; plugins from this marketplace it no longer should have are
# uninstalled. Prints what each project ends up with.
#
# projects.txt (kept out of Git, see projects.example.txt): one project per line, its absolute path, then optional
# extra plugins after a tab, separated by spaces. Lines starting with # are skipped.
set -u
here="$(cd "$(dirname "$0")" && pwd)"
list="$here/projects.txt"
market="omelette"

# Every project gets these, installed for that project only.
core=(impeccable modern-web-guidance references reference-research emil-design-engineering)
# These are installed once for the whole machine. frontend-design is switched off in every project below, since
# Impeccable sets direction there and two direction skills pull against each other.
machine=(frontend-design stageshow)

if [ ! -f "$list" ]; then
  echo "No $list. Copy projects.example.txt to projects.txt and list your projects." >&2
  exit 1
fi

installed() { # installed <plugin> <scope> [project]
  claude plugin list --json 2>/dev/null | python3 -I -c '
import json, sys
want, scope, project = sys.argv[1], sys.argv[2], sys.argv[3]
for p in json.load(sys.stdin):
    if p["id"] == want and p["scope"] == scope and (scope != "local" or p.get("projectPath") == project):
        sys.exit(0)
sys.exit(1)' "$1" "$2" "${3:-}"
}

ensure() { # ensure <plugin> <scope>: install, or update when already there
  if installed "$1@$market" "$2" "$PWD"; then
    claude plugin update "$1@$market" --scope "$2" >/dev/null && echo "  updated   $1"
  else
    claude plugin install "$1@$market" --scope "$2" >/dev/null && echo "  installed $1"
  fi
}

echo "Refreshing the $market marketplace"
claude plugin marketplace update "$market" >/dev/null || exit 1

echo "This machine"
cd "$HOME"
for p in "${machine[@]}"; do ensure "$p" user; done
# The copy from Anthropic's own marketplace duplicates the pinned one above.
if installed "frontend-design@claude-plugins-official" user; then
  claude plugin uninstall "frontend-design@claude-plugins-official" --scope user >/dev/null && echo "  removed   frontend-design (Anthropic's copy)"
fi

while IFS=$'\t' read -r project extras || [ -n "$project" ]; do
  case "$project" in ''|\#*) continue ;; esac
  if [ ! -d "$project" ]; then echo "Skipping $project: no such folder" >&2; continue; fi
  echo "$project"
  cd "$project" || continue
  want=("${core[@]}")
  # Word splitting is the point here: extras are space-separated plugin names. (macOS bash 3.2 rejects an empty
  # array under set -u, so no intermediate array.)
  [ -n "${extras:-}" ] && want+=(${extras})
  for p in "${want[@]}"; do ensure "$p" local; done
  # Uninstall what this marketplace installed here but the project no longer gets.
  for id in $(claude plugin list --json 2>/dev/null | python3 -I -c '
import json, sys
for p in json.load(sys.stdin):
    if p["scope"] == "local" and p.get("projectPath") == sys.argv[1] and p["id"].endswith("@" + sys.argv[2]):
        print(p["id"].split("@")[0])' "$project" "$market"); do
    case " ${want[*]} " in *" $id "*) ;; *)
      claude plugin uninstall "$id@$market" --scope local >/dev/null && echo "  removed   $id" ;;
    esac
  done
  claude plugin disable "frontend-design@$market" --scope local >/dev/null 2>&1 && echo "  off here  frontend-design"
  echo "  now: $(claude plugin list --json 2>/dev/null | python3 -I -c '
import json, sys
print(", ".join(sorted(p["id"].split("@")[0] for p in json.load(sys.stdin)
    if p["enabled"] is not False and (p["scope"] == "user" or p.get("projectPath") == sys.argv[1]))))' "$project")"
done < "$list"

echo "Done. Restart open Claude Code sessions in these projects to load the changes."
