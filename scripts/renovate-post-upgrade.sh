#!/usr/bin/env bash
# Runs inside Renovate after it updates dependencies, before it commits (postUpgradeTasks in
# renovate.json). Applies Biome's safe fixes so a formatting or lint change in a new release
# doesn't fail CI and block the update PR.
#
# Runs Biome through npx at the version in package.json instead of `pnpm install`: it is quicker,
# runs no dependency install scripts and works without pnpm in Renovate's container.
set -euo pipefail

version=$(node -p "require('./package.json').devDependencies['@biomejs/biome']")

# Errors Biome can't fix leave a non-zero exit. CI reports those on the PR, so don't also fail
# the Renovate run here.
npx --yes "@biomejs/biome@${version}" check --write || echo 'Biome left errors it could not fix'
