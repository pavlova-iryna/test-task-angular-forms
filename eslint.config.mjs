import jsEslint from '@eslint/js';
import angular from 'angular-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import importPlugin from 'eslint-plugin-import-x';
import perfectionistPlugin from 'eslint-plugin-perfectionist';
import { Alphabet } from 'eslint-plugin-perfectionist/alphabet';
import rxjsAngularPlugin from 'eslint-plugin-rxjs-angular-x';
import rxjsPlugin from 'eslint-plugin-rxjs-x';
import globals from 'globals';
import tsEslint from 'typescript-eslint';

const alphabet = Alphabet.generateRecommendedAlphabet()
  .sortByNaturalSort()
  .placeCharacterBefore({ characterAfter: '-', characterBefore: '/' })
  .placeCharacterBefore({ characterAfter: '/', characterBefore: '.' })
  .getCharacters();

const globalJSRules = {
  curly: ['error', 'all'],
  'max-lines-per-function': ['error', 120],
  'no-console': 'error',
  'no-implicit-coercion': 'error',
  'padding-line-between-statements': [
    'error',
    { blankLine: 'always', next: '*', prev: 'block-like' },
    { blankLine: 'always', next: 'block-like', prev: '*' },
    { blankLine: 'always', next: '*', prev: ['const', 'let', 'var'] },
    { blankLine: 'always', next: ['const', 'let', 'var'], prev: '*' },
    { blankLine: 'any', next: ['const', 'let', 'var'], prev: ['const', 'let', 'var'] },
    { blankLine: 'any', next: 'case', prev: 'case' },
    { blankLine: 'always', next: 'default', prev: 'case' },
    { blankLine: 'always', next: 'continue', prev: '*' },
    { blankLine: 'always', next: 'return', prev: '*' },
  ],
  'perfectionist/sort-classes': [
    'error',
    {
      customGroups: [
        {
          elementValuePattern: 's?inject(?:<[\\s\\S]*?>)?\\([\\s\\S]*?Store\\)',
          groupName: 'public-angular-inject-store',
          order: 'asc',
          selector: 'property',
          type: 'alphabetical',
        },
        {
          elementValuePattern: 's?inject(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'public-angular-inject',
          selector: 'property',
        },
        {
          elementValuePattern: 's?inject(?:<[\\s\\S]*?>)?\\([\\s\\S]*?Store\\)',
          groupName: 'protected-angular-inject-store',
          modifiers: ['protected'],
          order: 'asc',
          selector: 'property',
          type: 'alphabetical',
        },
        {
          elementValuePattern: 's?inject(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'protected-angular-inject',
          modifiers: ['protected'],
          selector: 'property',
        },
        {
          elementValuePattern: 's?inject(?:<[\\s\\S]*?>)?\\([\\s\\S]*?Store\\)',
          groupName: 'private-angular-inject-store',
          modifiers: ['private'],
          order: 'asc',
          selector: 'property',
          type: 'alphabetical',
        },
        {
          elementValuePattern: 's?inject(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'private-angular-inject',
          modifiers: ['private'],
          selector: 'property',
        },
        {
          elementValuePattern: 's?input(?:\\.required)?(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-input',
          selector: 'property',
        },
        {
          elementValuePattern: 's?model(?:\\.required)?(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-model',
          selector: 'property',
        },
        {
          elementValuePattern: 's?output(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-output',
          selector: 'property',
        },
        {
          elementValuePattern: 's?contentChild(?:\\.required)?(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-content-child',
          selector: 'property',
        },
        {
          elementValuePattern: 's?contentChildren(?:\\.required)?(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-content-children',
          selector: 'property',
        },
        {
          elementValuePattern: 's?viewChild(?:\\.required)?(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-view-child',
          selector: 'property',
        },
        {
          elementValuePattern: 's?viewChildren(?:\\.required)?(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-view-children',
          selector: 'property',
        },
        {
          elementValuePattern: 's?signal(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-signal',
          selector: 'property',
        },
        {
          elementValuePattern: 's?toSignal(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-to-signal',
          selector: 'property',
        },
        {
          elementValuePattern: 's?linkedSignal(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-linked-signal',
          selector: 'property',
        },
        {
          elementValuePattern: 's?computed(?:<[\\s\\S]*?>)?\\([\\s\\S]*?\\)',
          groupName: 'angular-computed',
          selector: 'property',
        },
      ],
      groups: [
        'public-angular-inject',
        { newlinesBetween: 0 },
        'public-angular-inject-store',
        'protected-angular-inject',
        { newlinesBetween: 0 },
        'protected-angular-inject-store',
        'private-angular-inject',
        { newlinesBetween: 0 },
        'private-angular-inject-store',
        ['angular-content-child', 'angular-content-children', 'angular-view-child', 'angular-view-children'],
        'angular-input',
        'angular-model',
        'angular-output',
        ['private-property', 'protected-property', 'public-property'],
        'static-property',
        'angular-signal',
        'angular-to-signal',
        'angular-computed',
        'angular-linked-signal',
        'constructor',
        { group: ['get-method', 'set-method'], newlinesInside: 1 },
        { group: 'static-method', newlinesInside: 1 },
        { group: 'public-static-method', newlinesInside: 1 },
        { group: 'protected-static-method', newlinesInside: 1 },
        { group: 'private-static-method', newlinesInside: 1 },
        { group: 'method', newlinesInside: 1 },
        { group: 'public-method', newlinesInside: 1 },
        { group: 'protected-method', newlinesInside: 1 },
        { group: 'private-method', newlinesInside: 1 },
      ],
      newlinesBetween: 1,
      newlinesInside: 'ignore',
      type: 'unsorted',
    },
  ],
  'perfectionist/sort-exports': [
    'error',
    {
      alphabet,
      customGroups: [],
      fallbackSort: { order: 'asc', type: 'subgroup-order' },
      groups: [],
      ignoreCase: true,
      newlinesBetween: 'ignore',
      newlinesInside: 'ignore',
      order: 'asc',
      partitionByComment: false,
      partitionByNewLine: false,
      specialCharacters: 'keep',
      type: 'custom',
    },
  ],
  'perfectionist/sort-imports': [
    'error',
    {
      alphabet,
      customGroups: [
        {
          elementNamePattern: ['^@e2e/.', '^@lib/.', '^@shared/.', '^apps/.', '^libs/.'],
          groupName: 'type-internal-dependencies',
          modifiers: ['type'],
        },
        {
          elementNamePattern: ['^@e2e/.', '^@lib/.', '^@shared/.', '^apps/.', '^libs/.'],
          groupName: 'internal-dependencies',
          modifiers: ['value'],
        },
      ],
      environment: 'node',
      fallbackSort: { order: 'asc', type: 'subgroup-order' },
      groups: [
        ['type-import', 'value-builtin', 'value-external', 'ts-equals-import', 'unknown'],
        ['type-internal-dependencies', 'internal-dependencies'],
        ['type-internal', 'value-internal'],
        ['type-parent', 'value-parent'],
        ['type-sibling', 'value-sibling', 'type-index', 'value-index'],
      ],
      ignoreCase: true,
      internalPattern: ['^~/.+', '^@/.+', '^#.+'],
      maxLineLength: undefined,
      newlinesBetween: 1,
      newlinesInside: 0,
      order: 'asc',
      partitionByComment: false,
      partitionByNewLine: false,
      sortBy: 'path',
      specialCharacters: 'keep',
      type: 'custom',
      useExperimentalDependencyDetection: true,
    },
  ],
  'perfectionist/sort-interfaces': [
    'error',
    {
      alphabet,
      customGroups: [],
      fallbackSort: { order: 'asc', type: 'subgroup-order' },
      groups: [],
      ignoreCase: true,
      newlinesBetween: 'ignore',
      newlinesInside: 'ignore',
      order: 'asc',
      partitionByComment: false,
      partitionByNewLine: false,
      specialCharacters: 'keep',
      type: 'custom',
    },
  ],
  'perfectionist/sort-named-exports': [
    'error',
    {
      alphabet,
      customGroups: [],
      fallbackSort: { order: 'asc', type: 'subgroup-order' },
      groups: [],
      ignoreAlias: false,
      ignoreCase: true,
      newlinesBetween: 'ignore',
      newlinesInside: 'ignore',
      order: 'asc',
      partitionByComment: false,
      partitionByNewLine: false,
      specialCharacters: 'keep',
      type: 'custom',
    },
  ],
  'perfectionist/sort-named-imports': [
    'error',
    {
      alphabet,
      customGroups: [],
      fallbackSort: { order: 'asc', type: 'subgroup-order' },
      groups: [],
      ignoreAlias: false,
      ignoreCase: true,
      newlinesBetween: 'ignore',
      newlinesInside: 'ignore',
      order: 'asc',
      partitionByComment: false,
      partitionByNewLine: false,
      specialCharacters: 'keep',
      type: 'custom',
    },
  ],
  'perfectionist/sort-objects': [
    'error',
    {
      type: 'unsorted', // NOTE: Don't sort destructured objects
      useConfigurationIf: {
        objectType: 'destructured',
      },
    },
    {
      type: 'unsorted',
      useConfigurationIf: {
        callingFunctionNamePattern: '^(Component|Directive|Inject|NgModule|Pipe)$',
      },
    },
    {
      type: 'natural', // NOTE: Sort numeric keys naturally (by numeric value)
      useConfigurationIf: {
        hasNumericKeysOnly: true,
      },
    },
    {
      alphabet,
      customGroups: [],
      fallbackSort: { order: 'asc', type: 'subgroup-order' },
      groups: [],
      ignoreCase: true,
      newlinesBetween: 'ignore',
      newlinesInside: 'ignore',
      order: 'asc',
      partitionByComment: false,
      partitionByComputedKey: false,
      partitionByNewLine: false,
      specialCharacters: 'keep',
      styledComponents: false,
      type: 'custom',
    },
  ],
  'perfectionist/sort-union-types': [
    'error',
    {
      alphabet,
      customGroups: [
        { elementNamePattern: '^null$', groupName: 'null-literal' },
        { elementNamePattern: '^undefined$', groupName: 'undefined-literal' },
      ],
      fallbackSort: { order: 'asc', type: 'subgroup-order' },
      groups: ['unknown', 'null-literal', 'undefined-literal'],
      ignoreCase: true,
      newlinesBetween: 'ignore',
      newlinesInside: 'ignore',
      order: 'asc',
      partitionByComment: false,
      partitionByNewLine: false,
      specialCharacters: 'keep',
      type: 'custom',
    },
  ],
};

export default tsEslint.config(
  {
    plugins: {
      perfectionist: perfectionistPlugin,
    },
  },

  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.builtin,
        ...globals.node,
      },
    },
  },

  eslintConfigPrettier,

  {
    extends: [
      jsEslint.configs.recommended,
      ...tsEslint.configs.recommended,
      importPlugin.flatConfigs.recommended,
      importPlugin.flatConfigs.typescript,
      rxjsPlugin.configs.strict,
      ...angular.configs.tsAll,
    ],
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      ecmaVersion: 5,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },

      sourceType: 'script',
    },
    plugins: {
      'rxjs-angular-x': rxjsAngularPlugin,
    },
    processor: angular.processInlineTemplates,

    rules: {
      '@angular-eslint/component-selector': [
        'error',
        {
          prefix: ['app'],
          style: 'kebab-case',
          type: 'element',
        },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        {
          prefix: ['app'],
          style: 'camelCase',
          type: 'attribute',
        },
      ],
      '@angular-eslint/prefer-signals': ['error', { preferInputSignals: true, preferQuerySignals: true }],
      '@angular-eslint/require-localize-metadata': 'off',

      '@typescript-eslint/consistent-type-assertions': 'error',
      '@typescript-eslint/consistent-type-definitions': 'error',
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          disallowTypeAnnotations: true,
          fixStyle: 'separate-type-imports',
          prefer: 'type-imports',
        },
      ],
      '@typescript-eslint/explicit-function-return-type': ['error'],
      '@typescript-eslint/member-ordering': 'off',
      '@typescript-eslint/naming-convention': [
        'error',
        {
          format: ['UPPER_CASE'],
          modifiers: ['exported', 'const'],
          selector: 'variable',
          types: ['array', 'boolean', 'number', 'string'],
        },
      ],
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-magic-numbers': [
        'warn',
        {
          ignore: [-1, 0, 1],
          ignoreClassFieldInitialValues: true,
          ignoreDefaultValues: true,
          ignoreEnums: true,
          ignoreNumericLiteralTypes: true,
          ignoreReadonlyClassProperties: true,
          ignoreTypeIndexes: true,
        },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'all',
          argsIgnorePattern: '^_',
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          enableAutofixRemoval: { imports: true },
          ignoreRestSiblings: true,
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/parameter-properties': 'error',
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',

      'import-x/consistent-type-specifier-style': ['error', 'prefer-top-level'],
      'import-x/default': 'off',
      'import-x/export': 'off',
      'import-x/namespace': 'off',
      'import-x/no-duplicates': 'error',
      'import-x/no-extraneous-dependencies': ['error', { packageDir: import.meta.dirname }],
      'import-x/no-unresolved': 'error',
      'no-console': 'error',
      'no-implicit-coercion': 'error',
      'no-unused-vars': 'off',

      'rxjs-angular-x/prefer-takeuntil': [
        'error',
        {
          alias: ['takeUntilDestroyed', 'takeWhile', 'takeUntil'],
          checkComplete: true,
          checkDecorators: ['Component', 'Injectable'],
          checkDestroy: false,
        },
      ],
      'rxjs-x/finnish': [
        'error',
        {
          functions: true,
          methods: true,
          parameters: false,
          properties: false,
          variables: true,
        },
      ],
      'rxjs-x/no-exposed-subjects': ['error', { allowProtected: true }],
      'rxjs-x/no-floating-observables': 'off',
      'rxjs-x/no-ignored-error': 'off',
      'rxjs-x/no-implicit-any-catch': 'off',
      'rxjs-x/no-misused-observables': 'off',
      'rxjs-x/throw-error': 'off',

      ...globalJSRules,
    },

    settings: {
      'import-x/cache': { lifetime: Number.POSITIVE_INFINITY },
      'import-x/internal-regex': '^@(lib|shared|e2e|test)/',
      'import-x/resolver-next': [createTypeScriptImportResolver({ project: 'tsconfig.json' })],
    },
  },

  {
    files: ['**/*.js', '**/*.cjs', '**/*.mjs'],
    rules: {
      ...jsEslint.configs.recommended.rules,
      ...globalJSRules,
      'no-console': 'off',
    },
  },

  {
    extends: [...angular.configs.templateRecommended],
    files: ['**/*.html'],
    rules: {
      '@angular-eslint/template/attributes-order': [
        'error',
        {
          alphabetical: false,
          order: [
            'TEMPLATE_REFERENCE', // e.g. `<input #inputRef>`
            'STRUCTURAL_DIRECTIVE', // e.g. `*ngIf="true"`, `*ngFor="let item of items"`
            'INPUT_BINDING', // e.g. `[id]="3"`, `[attr.colspan]="colspan"`, [style.width.%]="100", [@triggerName]="expression", `bind-id="handleChange()"`
            'ATTRIBUTE_BINDING', // e.g. `<input required>`, `id="3"`
            'OUTPUT_BINDING', // e.g. `(idChange)="handleChange()"`, `on-id="handleChange()"`
            'TWO_WAY_BINDING', // e.g. `[(id)]="id"`, `bindon-id="id"
          ],
        },
      ],
      '@angular-eslint/template/no-duplicate-attributes': 'error',
      '@angular-eslint/template/no-inline-styles': [
        'error',
        {
          allowBindToStyle: true,
          allowNgStyle: true,
        },
      ],
      '@angular-eslint/template/prefer-self-closing-tags': 'error',
    },
  },
);
