import js from '@eslint/js';
import globals from 'globals';
import pluginVue from 'eslint-plugin-vue';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist', 'Proto', 'android']),
  {
    files: ['**/*.{js,mjs,cjs,vue}'],
    extends: [js.configs.recommended, ...pluginVue.configs['flat/recommended']],
    languageOptions: {
      globals: globals.browser
    }
  }
]);
