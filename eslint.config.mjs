// @ts-check
// Bật type-check cho file JS này bằng TypeScript

// Import bộ rule mặc định của ESLint
import eslint from '@eslint/js';

// Import config tích hợp Prettier + ESLint
// Giúp tránh conflict format giữa ESLint và Prettier
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

// Import danh sách global variables cho môi trường Node.js, Jest,...
import globals from 'globals';

// Bộ config chính thức cho TypeScript ESLint
import tseslint from 'typescript-eslint';

// Export ESLint Flat Config
export default tseslint.config(
  /**
   * =========================================
   * GLOBAL CONFIG
   * =========================================
   */
  {
    ignores: [
      // Ignore thư mục build output
      '**/dist/**',
      '**/build/**',

      // Ignore coverage test
      '**/coverage/**',

      // Ignore dependencies
      '**/node_modules/**',

      // Ignore turbo cache
      '**/.turbo/**',

      // Ignore cache folders
      '**/.cache/**',

      // Ignore Next.js build
      '**/.next/**',

      // Ignore config files
      '**/*.config.mjs',
    ],
  },

  /**
   * =========================================
   * JAVASCRIPT CONFIG
   * =========================================
   */
  {
    // Áp dụng cho file JS
    files: ['**/*.{js,mjs,cjs}'],

    extends: [
      // Rule mặc định ESLint
      eslint.configs.recommended,

      // Tắt type-check cho JS
      // Vì JS không cần TypeScript type checking
      tseslint.configs.disableTypeChecked,

      // Tích hợp Prettier
      eslintPluginPrettierRecommended,
    ],

    languageOptions: {
      // Khai báo global variables cho môi trường Node.js
      globals: globals.node,

      // Dùng ES Module
      sourceType: 'module',
    },

    rules: {
      // Báo lỗi nếu format không đúng prettier
      // endOfLine auto để tránh conflict Windows/Linux
      'prettier/prettier': ['error', { endOfLine: 'auto' }],
    },
  },

  /**
   * =========================================
   * TYPESCRIPT CONFIG
   * =========================================
   */
  {
    // Áp dụng cho file TypeScript
    files: ['**/*.ts'],

    extends: [
      // Rule mặc định ESLint
      eslint.configs.recommended,

      // Bộ rule TypeScript có type-checking
      ...tseslint.configs.recommendedTypeChecked,

      // Tích hợp prettier
      eslintPluginPrettierRecommended,
    ],

    languageOptions: {
      globals: {
        // Global của Node.js
        ...globals.node,

        // Global của Jest test
        ...globals.jest,
      },

      parserOptions: {
        /**
         * Tự động tìm tsconfig phù hợp
         * Hỗ trợ monorepo rất tốt
         */
        projectService: true,

        /**
         * Root directory của tsconfig
         * import.meta.dirname = thư mục hiện tại
         */
        tsconfigRootDir: import.meta.dirname,
      },

      // Dùng ES Module
      sourceType: 'module',
    },

    rules: {
      /**
       * Cho phép dùng any
       * Thường bật khi project còn early-stage
       */
      '@typescript-eslint/no-explicit-any': 'off',

      /**
       * Warn khi Promise không được await
       *
       * Ví dụ:
       * doSomethingAsync();
       */
      '@typescript-eslint/no-floating-promises': 'warn',

      /**
       * Warn khi truyền dữ liệu unsafe
       * Thường gặp với any hoặc unknown
       */
      '@typescript-eslint/no-unsafe-argument': 'warn',

      /**
       * Check format bằng prettier
       */
      'prettier/prettier': ['error', { endOfLine: 'auto' }],
    },
  },
);
