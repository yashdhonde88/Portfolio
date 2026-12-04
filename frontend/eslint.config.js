export default [
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    plugins: [
      await import('eslint-plugin-react-hooks').then((m) => m.default),
      await import('eslint-plugin-react-refresh').then((m) => m.default),
    ],
    rules: {
      ...import('eslint-plugin-react-hooks').then((m) => m.configs.recommended.rules),
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
]
