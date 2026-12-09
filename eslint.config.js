import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'src/slides.json'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: { ecmaVersion: 2022, globals: { ...globals.browser, ...globals.node } },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // Visualizers deliberately catch errors from pure parsing helpers (bad user input) and
      // render a message; nothing inside the try renders a component that could throw.
      'react-hooks/error-boundaries': 'off',
      // Unit modules export a component list next to their components; fast refresh still works for edits.
      'react-refresh/only-export-components': 'off',
    },
  },
)
