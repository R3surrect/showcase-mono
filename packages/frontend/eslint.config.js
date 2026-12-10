import storybook from "eslint-plugin-storybook";

import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';

export default defineConfig([
  globalIgnores(['dist', '**/*.css']),

  js.configs.recommended,
  ...tseslint.configs.recommended.map(
    config => ({
      ...config,
      files: ['**/*.{ts,tsx}'],
    })
  ),

  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      '@stylistic': stylistic,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      }
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...reactRefresh.configs.vite.rules,

      'react-hooks/refs': 'off',

      // '@stylistic/indent': ['warn', 4],
      // '@stylistic/jsx-indent-props': ['warn', 4],
      '@stylistic/jsx-max-props-per-line': ['warn', { maximum: { single: 2, multi: 1 } }],
      '@stylistic/jsx-first-prop-new-line': ['warn', 'multiline'],
      '@stylistic/jsx-closing-bracket-location': ['warn', 'line-aligned'],
      // '@stylistic/jsx-closing-tag-location': 'warn',

    },
  },

  ...storybook.configs["flat/recommended"]
])
