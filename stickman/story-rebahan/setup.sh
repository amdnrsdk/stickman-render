#!/usr/bin/env bash
# Creates a new short project:  bash tools/setup.sh <project_dir>
# Needs: node >= 22.6 (type stripping), python3 + numpy, ffmpeg, git, Playwright Chromium (npx playwright install chromium if missing).
set -e
KIT="$(cd "$(dirname "$0")/.." && pwd)"; P="${1:?project dir}"
mkdir -p "$P/web/lib" "$P/work" "$P/stills" "$P/out"
cp "$KIT"/engine/*.js "$KIT"/engine/index.html "$P/web/"
cp "$KIT"/example/soldier/story.js "$P/web/story.js"        # starting point: rewrite for the new story
cp "$KIT"/example/soldier/audio.py "$P/audio.py"            # starting point: rewrite the cue table
cp "$KIT"/tools/*.mjs "$KIT"/tools/*.py "$KIT"/tools/*.sh "$KIT"/tools/*.bat "$P/" 2>/dev/null || true
chmod +x "$P"/*.sh 2>/dev/null || true
# three.js r160 (module build). npm first, then a sparse git clone (works where only GitHub is reachable).
if [ ! -f "$P/web/lib/three.module.js" ]; then
  ( cd /tmp && rm -rf _three && mkdir _three && cd _three && npm pack three@0.160.0 >/dev/null 2>&1 && tar xzf three-0.160.0.tgz && cp package/build/three.module.js "$P/web/lib/" ) \
  || ( cd /tmp && rm -rf _t3 && git clone -q --depth 1 --filter=blob:none --sparse --branch r160 https://github.com/mrdoob/three.js _t3 && cd _t3 && git sparse-checkout set build && cp build/three.module.js "$P/web/lib/" )
fi
# toon base: the Pen / head / face library from mromidev/claude-animated-shorts, types stripped
if [ ! -f "$KIT/vendor/toon.ts" ]; then mkdir -p "$KIT/vendor"; git clone -q --depth 1 https://github.com/mromidev/claude-animated-shorts /tmp/_cas && cp /tmp/_cas/templates/bridge/toon.ts "$KIT/vendor/toon.ts"; fi
node -e "const m=require('node:module'),fs=require('fs');fs.writeFileSync('$P/web/toonbase.js',m.stripTypeScriptTypes(fs.readFileSync('$KIT/vendor/toon.ts','utf8'),{mode:'transform'}))" 2>/dev/null
cat "$P/web/toonbase.js" "$P/web/roman.js" > "$P/web/toon.js"
# playwright: install for real into the project's own node_modules (not a symlink to a
# global install) so it ships inside the project when it's delivered/zipped to the user and
# they don't have to run npm install themselves. playwright + playwright-core are pure JS
# (no native .node/.exe binaries), so a copy made here is safe to reuse on Windows/Mac/Linux
# alike. Only the actual browser binary (npx playwright install chromium, ~300MB, platform-
# specific) still can't be bundled and must still be downloaded on the user's own machine.
if [ ! -d "$P/node_modules/playwright" ]; then
  ( cd "$P" && npm install --no-save playwright >/dev/null 2>&1 ) \
  || echo "warn: npm install playwright failed in $P — the user will need to run it manually" >&2
fi
# Remotion wrapper (optional alternate render path — some users already have a Remotion-based
# render tool/GUI and want to open the project there instead of/alongside the dashboard). Must
# be copied in AFTER the playwright install above, not before: once package.json exists and
# lists remotion's own deps, any further `npm install` call (even a scoped `--no-save <pkg>`
# one) resolves the FULL tree, which would pull Remotion's platform-specific native compositor
# binary into THIS (the kit-authoring) machine — exactly what must never end up bundled. Leaving
# node_modules/remotion missing is intentional: the user's own machine installs it (see SKILL.md
# "Remotion wrapper" + work/PLAN.md's Option C).
cp "$KIT"/remotion/package.json "$KIT"/remotion/package-lock.json "$KIT"/remotion/tsconfig.json "$KIT"/remotion/remotion.config.ts "$P/"
mkdir -p "$P/src"; cp "$KIT"/remotion/src/*.ts "$KIT"/remotion/src/*.tsx "$P/src/"
echo "ready: $P   (after editing cast code run: cat web/toonbase.js web/roman.js > web/toon.js)"
