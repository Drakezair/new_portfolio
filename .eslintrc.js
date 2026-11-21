module.exports = {
  root: true,
  plugins: ['@typescript-eslint', 'simple-import-sort', 'unused-imports'],
  extends: [
    'next/core-web-vitals',
    'plugin:@typescript-eslint/recommended',
    'prettier',
  ],
  rules: {
    'no-console': 'warn',
    '@typescript-eslint/no-unused-vars': 'off',
    'unused-imports/no-unused-imports': 'warn',
    'unused-imports/no-unused-vars': [
      'warn',
      {
        vars: 'all',
        varsIgnorePattern: '^_',
        args: 'after-used',
        argsIgnorePattern: '^_',
      },
    ],
    'simple-import-sort/imports': 'warn',
    'simple-import-sort/exports': 'warn',
    // Pages ship without React's runtime: plain <a> links do full page loads on purpose.
    '@next/next/no-html-link-for-pages': 'off',
    '@next/next/no-img-element': 'off',
    '@next/next/no-css-tags': 'off',
    '@next/next/no-sync-scripts': 'off',
  },
  ignorePatterns: [
    'public/assets/**',
    '.agents/**',
    '.claude/**',
    '.taste-skill/**',
  ],
};
