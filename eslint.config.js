// ESLint flat config. Implements the frontend guard rules FG-0 to FG-5 from
// Readiness §11.6.1. Exceptions are named files in override blocks below, never
// inline eslint-disable comments (FG-0). `npm run guards:selftest` proves every
// rule fires on a deliberately bad fixture in guard-fixtures/.
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import comments from '@eslint-community/eslint-plugin-eslint-comments';

/** Production source, plus the guard fixtures (linted only by the self-test). */
const SOURCE = ['src/**/*.{ts,tsx}', 'guard-fixtures/**/*.{ts,tsx}'];
const TESTS = ['src/test/**/*.{ts,tsx}', 'src/**/*.test.{ts,tsx}'];
const API_CLIENT = ['src/api/**/*.ts'];
const LOGGER = ['src/app/logger.ts'];

const CREDENTIAL_NAME = '/[Pp]assw(or)?d|[Tt]oken|[Ss]ecret|[Aa]uthorization|[Cc]ookie|[Oo]tp/';

// FG-1 storage + FG-4 network globals.
const storageGlobals = [
  {
    name: 'localStorage',
    message:
      'FG-1: never use browser web storage (tokens live in memory, refresh token in an HttpOnly cookie).',
  },
  { name: 'sessionStorage', message: 'FG-1: never use browser web storage.' },
];
const networkGlobals = [
  { name: 'fetch', message: 'FG-4: call the API only through the generated client in src/api/.' },
  { name: 'XMLHttpRequest', message: 'FG-4: call the API only through the generated client in src/api/.' },
  { name: 'WebSocket', message: 'FG-4: no direct network access outside src/api/.' },
  { name: 'EventSource', message: 'FG-4: no direct network access outside src/api/.' },
];

const storageProperties = ['window', 'globalThis', 'self'].flatMap((object) => [
  { object, property: 'localStorage', message: 'FG-1: never use browser web storage.' },
  { object, property: 'sessionStorage', message: 'FG-1: never use browser web storage.' },
]);
const networkProperties = ['window', 'globalThis', 'self'].map((object) => ({
  object,
  property: 'fetch',
  message: 'FG-4: call the API only through the generated client in src/api/.',
}));

const restrictedSyntax = [
  {
    selector: "MemberExpression[object.name='document'][property.name='cookie']",
    message: 'FG-1: never read or set cookies from JavaScript.',
  },
  {
    selector: `CallExpression[callee.object.name='logger'] Identifier[name=${CREDENTIAL_NAME}]`,
    message: 'FG-2: never pass credentials, tokens or passwords to the logger.',
  },
  {
    selector: `CallExpression[callee.object.name='logger'] Literal[value=${CREDENTIAL_NAME}]`,
    message: 'FG-2: never log credential fields.',
  },
  {
    selector: 'Literal[value=/^https?:\\/\\/(localhost|127\\.0\\.0\\.1)/]',
    message: 'FG-4: no hard-coded local API URLs; the base URL comes from src/app/config.ts.',
  },
  {
    selector: 'TemplateElement[value.raw=/^https?:\\/\\/(localhost|127\\.0\\.0\\.1)/]',
    message: 'FG-4: no hard-coded local API URLs; the base URL comes from src/app/config.ts.',
  },
];

const mockImportPatterns = [
  { group: ['msw', 'msw/*', '@mswjs/*', '@faker-js/*'], message: 'FG-3: test mocks are for tests only.' },
  {
    group: ['**/test/**', '**/__mocks__/**', '**/*.fixture*'],
    message: 'FG-3: production code never imports test code.',
  },
];
const legacyImportPattern = {
  group: ['**/legacy/**'],
  message: 'FG-5: legacy code is reference only; never import it.',
};
const networkImportPattern = {
  group: ['axios', 'ky', 'superagent', 'openapi-fetch'],
  message: 'FG-4: call the API only through the generated client in src/api/.',
};

export default tseslint.config(
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'legacy/**',
      'docs/**',
      'guard-fixtures/**',
      'src/api/schema.d.ts',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,mjs}'],
    plugins: { '@eslint-community/eslint-comments': comments },
    rules: {
      // FG-0: guard rules cannot be switched off inline; exceptions live in this file.
      '@eslint-community/eslint-comments/no-restricted-disable': [
        'error',
        'no-restricted-globals',
        'no-restricted-properties',
        'no-restricted-syntax',
        'no-restricted-imports',
        'no-console',
      ],
    },
  },
  {
    files: ['scripts/**/*.mjs', 'buildtools/**/*.ts', 'vite.config.ts', 'eslint.config.js'],
    languageOptions: { globals: globals.node },
  },
  {
    files: SOURCE,
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'no-console': 'error', // FG-2
      'no-restricted-globals': ['error', ...storageGlobals, ...networkGlobals], // FG-1, FG-4
      'no-restricted-properties': ['error', ...storageProperties, ...networkProperties], // FG-1, FG-4
      'no-restricted-syntax': ['error', ...restrictedSyntax], // FG-1, FG-2, FG-4
      'no-restricted-imports': [
        'error',
        { patterns: [...mockImportPatterns, legacyImportPattern, networkImportPattern] }, // FG-3, FG-4, FG-5
      ],
    },
  },
  {
    // The generated client is the one place allowed to use fetch / openapi-fetch.
    files: API_CLIENT,
    rules: {
      'no-restricted-globals': ['error', ...storageGlobals],
      'no-restricted-properties': ['error', ...storageProperties],
      'no-restricted-imports': ['error', { patterns: [...mockImportPatterns, legacyImportPattern] }],
    },
  },
  {
    // The single reviewed logger (FG-2): redacts credential fields, silent below warn in production.
    files: LOGGER,
    rules: { 'no-console': 'off' },
  },
  {
    // Tests may use MSW and test helpers, never legacy code or web storage.
    files: TESTS,
    rules: {
      'no-restricted-imports': ['error', { patterns: [legacyImportPattern] }],
      'no-restricted-globals': ['error', ...storageGlobals],
      'no-restricted-properties': ['error', ...storageProperties],
      // Tests may exercise the logger with credential-like fields to prove redaction.
      'no-restricted-syntax': ['error', restrictedSyntax[0]],
    },
  },
);
