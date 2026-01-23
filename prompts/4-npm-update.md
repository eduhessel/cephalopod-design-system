# Prompt: Publish Design System to NPM

## Context

You are an autonomous coding agent responsible for preparing and publishing a Design System package to **NPM**.

The project already has:
- Components implemented
- Storybook configured and working
- TypeScript enabled
- shadcn/ui patterns
- A valid NPM account already exists (authentication required)

⚠️ IMPORTANT:
You must **NOT** ask for or handle passwords or secrets.
Authentication will be handled manually by the user.

---

## Objective

Prepare the project for NPM publication and guide the final publish step safely.

The final result must be:
- A valid NPM package
- Proper build output
- Correct exports
- Ready for public publishing under the user’s NPM account

---

## Step 1: Validate Project Structure

Ensure the project has:
src/
├─ components/
├─ tokens/
└─ index.ts
.storybook/
package.json
tsconfig.json
README.md


If missing:
- Create `src/index.ts`
- Ensure only public exports are exposed from this file

---

## Step 2: Configure `package.json`

Update or create the following fields:

```json
{
  "name": "@YOUR_NPM_SCOPE/design-system",
  "version": "1.0.0",
  "description": "Design System built with shadcn/ui",
  "license": "Proprietary",
  "private": false,

  "main": "dist/index.js",
  "module": "dist/index.mjs",
  "types": "dist/index.d.ts",

  "files": ["dist"],

  "sideEffects": false,

  "scripts": {
    "build": "tsup src/index.ts --format esm,cjs --dts",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build"
  },

  "peerDependencies": {
    "react": "^18",
    "react-dom": "^18"
  }
}
