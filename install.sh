#!/usr/bin/env bash
set -eu

cd "$(dirname "$0")"

echo "==> OpsBoard install"

# 1. Create .env if missing, generate NEXTAUTH_SECRET
if [ ! -f .env ]; then
  echo "--> Creating .env from .env.example"
  cp .env.example .env

  SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
  if echo "$OSTYPE" | grep -q darwin; then
    sed -i '' "s/your-secret-here/$SECRET/" .env
  else
    sed -i "s/your-secret-here/$SECRET/" .env
  fi
  echo "--> Generated NEXTAUTH_SECRET"
else
  echo "--> .env already exists, skipping"
fi

# 2. Install dependencies
echo "--> Installing dependencies (npm ci)"
npm ci

# 3. Production build (verifies TS + Next.js compile)
echo "--> Running production build"
npm run build

echo ""
echo "==> Done. Run 'npm run dev' to start the dev server."
echo "    Then open http://localhost:3000"
