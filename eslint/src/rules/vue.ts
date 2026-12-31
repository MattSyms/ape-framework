import type { Rules } from '../Rules.js'

const vueRules: Rules<'vue/'> = {
  'vue/array-bracket-newline': 'off',
  'vue/array-bracket-spacing': 'off',
  'vue/array-element-newline': 'off',
  'vue/arrow-spacing': 'off',
  'vue/attribute-hyphenation': [
    'error',
  ],
  'vue/attributes-order': [
    'error',
  ],
  'vue/block-lang': [
    'error',
    {
      script: {
        lang: 'ts',
      },
    },
  ],
  'vue/block-order': [
    'error',
  ],
  'vue/block-spacing': 'off',
  'vue/block-tag-newline': [
    'error',
  ],
  'vue/brace-style': 'off',
  'vue/camelcase': 'off',
  'vue/comma-dangle': 'off',
  'vue/comma-spacing': 'off',
  'vue/comma-style': 'off',
  'vue/comment-directive': [
    'error',
  ],
  'vue/component-api-style': [
    'error',
  ],
  'vue/component-definition-name-casing': [
    'error',
  ],
  'vue/component-name-in-template-casing': [
    'error',
  ],
  'vue/component-options-name-casing': [
    'error',
  ],
  'vue/custom-event-name-casing': [
    'error',
  ],
  'vue/define-emits-declaration': [
    'error',
  ],
  'vue/define-macros-order': [
    'error',
  ],
  'vue/define-props-declaration': [
    'error',
  ],
  'vue/define-props-destructuring': [
    'error',
  ],
  'vue/dot-location': 'off',
  'vue/dot-notation': 'off',
  'vue/enforce-style-attribute': [
    'error',
  ],
  'vue/eqeqeq': [
    'error',
  ],
  'vue/first-attribute-linebreak': [
    'error',
  ],
  'vue/func-call-spacing': 'off',
  'vue/html-button-has-type': [
    'error',
  ],
  'vue/html-closing-bracket-newline': [
    'error',
  ],
  'vue/html-closing-bracket-spacing': [
    'error',
  ],
  'vue/html-comment-content-newline': [
    'error',
  ],
  'vue/html-comment-content-spacing': [
    'error',
  ],
  'vue/html-comment-indent': [
    'error',
  ],
  'vue/html-end-tags': [
    'error',
  ],
  'vue/html-indent': [
    'error',
  ],
  'vue/html-quotes': [
    'error',
  ],
  'vue/html-self-closing': [
    'error',
  ],
  'vue/jsx-uses-vars': [
    'error',
  ],
  'vue/key-spacing': 'off',
  'vue/keyword-spacing': 'off',
  'vue/match-component-file-name': [
    'error',
  ],
  'vue/match-component-import-name': [
    'error',
  ],
  'vue/max-attributes-per-line': [
    'error',
  ],
  'vue/max-len': 'off',
  'vue/max-lines-per-block': [
    'error',
  ],
  'vue/max-props': [
    'error',
  ],
  'vue/max-template-depth': [
    'error',
  ],
  'vue/multi-word-component-names': 'off',
  'vue/multiline-html-element-content-newline': [
    'error',
  ],
  'vue/multiline-ternary': 'off',
  'vue/mustache-interpolation-spacing': [
    'error',
  ],
  'vue/new-line-between-multi-line-property': [
    'error',
  ],
  'vue/next-tick-style': [
    'error',
  ],
  'vue/no-arrow-functions-in-watch': [
    'error',
  ],
  'vue/no-async-in-computed-properties': [
    'error',
  ],
  'vue/no-bare-strings-in-template': 'off',
  'vue/no-boolean-default': [
    'error',
  ],
  'vue/no-child-content': [
    'error',
  ],
  'vue/no-computed-properties-in-data': [
    'error',
  ],
  'vue/no-console': [
    'error',
  ],
  'vue/no-constant-condition': [
    'error',
  ],
  'vue/no-content-outside-block': [
    'error',
  ],
  'vue/no-custom-modifiers-on-v-model': [
    'error',
  ],
  'vue/no-define-model-default': [
    'error',
  ],
  'vue/no-deprecated-data-object-declaration': [
    'error',
  ],
  'vue/no-deprecated-delete-set': [
    'error',
  ],
  'vue/no-deprecated-destroyed-lifecycle': [
    'error',
  ],
  'vue/no-deprecated-dollar-listeners-api': [
    'error',
  ],
  'vue/no-deprecated-dollar-scopedslots-api': [
    'error',
  ],
  'vue/no-deprecated-events-api': [
    'error',
  ],
  'vue/no-deprecated-filter': [
    'error',
  ],
  'vue/no-deprecated-functional-template': [
    'error',
  ],
  'vue/no-deprecated-html-element-is': [
    'error',
  ],
  'vue/no-deprecated-html-elements': [
    'error',
  ],
  'vue/no-deprecated-inline-template': [
    'error',
  ],
  'vue/no-deprecated-model-definition': [
    'error',
  ],
  'vue/no-deprecated-props-default-this': [
    'error',
  ],
  'vue/no-deprecated-router-link-tag-prop': [
    'error',
  ],
  'vue/no-deprecated-scope-attribute': [
    'error',
  ],
  'vue/no-deprecated-slot-attribute': [
    'error',
  ],
  'vue/no-deprecated-slot-scope-attribute': [
    'error',
  ],
  'vue/no-deprecated-v-bind-sync': [
    'error',
  ],
  'vue/no-deprecated-v-is': [
    'error',
  ],
  'vue/no-deprecated-v-on-native-modifier': [
    'error',
  ],
  'vue/no-deprecated-v-on-number-modifiers': [
    'error',
  ],
  'vue/no-deprecated-vue-config-keycodes': [
    'error',
  ],
  'vue/no-dollar-el': [
    'error',
  ],
  'vue/no-dupe-keys': [
    'error',
  ],
  'vue/no-dupe-v-else-if': [
    'error',
  ],
  'vue/no-duplicate-attr-inheritance': [
    'error',
  ],
  'vue/no-duplicate-attributes': [
    'error',
  ],
  'vue/no-duplicate-class-names': [
    'error',
  ],
  'vue/no-empty-component-block': [
    'error',
  ],
  'vue/no-empty-pattern': [
    'error',
  ],
  'vue/no-export-in-script-setup': [
    'error',
  ],
  'vue/no-expose-after-await': [
    'error',
  ],
  'vue/no-extra-parens': 'off',
  'vue/no-implicit-coercion': [
    'error',
  ],
  'vue/no-import-compiler-macros': [
    'error',
  ],
  'vue/no-irregular-whitespace': [
    'error',
  ],
  'vue/no-lifecycle-after-await': [
    'error',
  ],
  'vue/no-literals-in-template': [
    'error',
  ],
  'vue/no-lone-template': [
    'error',
  ],
  'vue/no-loss-of-precision': [
    'error',
  ],
  'vue/no-multi-spaces': [
    'error',
  ],
  'vue/no-multiple-objects-in-class': [
    'error',
  ],
  'vue/no-multiple-slot-args': [
    'error',
  ],
  'vue/no-multiple-template-root': [
    'error',
  ],
  'vue/no-mutating-props': [
    'error',
  ],
  'vue/no-negated-condition': [
    'error',
  ],
  'vue/no-negated-v-if-condition': [
    'error',
  ],
  'vue/no-parsing-error': [
    'error',
  ],
  'vue/no-potential-component-option-typo': [
    'error',
  ],
  'vue/no-props-shadow': [
    'error',
  ],
  'vue/no-ref-as-operand': [
    'error',
  ],
  'vue/no-ref-object-reactivity-loss': [
    'error',
  ],
  'vue/no-required-prop-with-default': [
    'error',
  ],
  'vue/no-reserved-component-names': [
    'error',
  ],
  'vue/no-reserved-keys': [
    'error',
  ],
  'vue/no-reserved-props': [
    'error',
  ],
  'vue/no-restricted-block': [
    'error',
  ],
  'vue/no-restricted-call-after-await': [
    'error',
  ],
  'vue/no-restricted-class': [
    'error',
  ],
  'vue/no-restricted-component-names': [
    'error',
  ],
  'vue/no-restricted-component-options': [
    'error',
  ],
  'vue/no-restricted-custom-event': [
    'error',
  ],
  'vue/no-restricted-html-elements': [
    'error',
  ],
  'vue/no-restricted-props': [
    'error',
  ],
  'vue/no-restricted-static-attribute': [
    'error',
  ],
  'vue/no-restricted-syntax': 'off',
  'vue/no-restricted-v-bind': [
    'error',
  ],
  'vue/no-restricted-v-on': [
    'error',
  ],
  'vue/no-root-v-if': [
    'error',
  ],
  'vue/no-setup-props-reactivity-loss': [
    'error',
  ],
  'vue/no-shadow-native-events': [
    'error',
  ],
  'vue/no-shared-component-data': [
    'error',
  ],
  'vue/no-side-effects-in-computed-properties': [
    'error',
  ],
  'vue/no-spaces-around-equal-signs-in-attribute': [
    'error',
  ],
  'vue/no-sparse-arrays': [
    'error',
  ],
  'vue/no-static-inline-styles': [
    'error',
  ],
  'vue/no-template-key': [
    'error',
  ],
  'vue/no-template-shadow': [
    'error',
  ],
  'vue/no-template-target-blank': [
    'error',
  ],
  'vue/no-textarea-mustache': [
    'error',
  ],
  'vue/no-this-in-before-route-enter': [
    'error',
  ],
  'vue/no-undef-components': 'off',
  'vue/no-undef-directives': [
    'error',
  ],
  'vue/no-undef-properties': [
    'error',
  ],
  'vue/no-unsupported-features': [
    'error',
  ],
  'vue/no-unused-components': [
    'error',
  ],
  'vue/no-unused-emit-declarations': [
    'error',
  ],
  'vue/no-unused-properties': [
    'error',
  ],
  'vue/no-unused-refs': [
    'error',
  ],
  'vue/no-unused-vars': [
    'error',
  ],
  'vue/no-use-computed-property-like-method': [
    'error',
  ],
  'vue/no-use-v-else-with-v-for': [
    'error',
  ],
  'vue/no-use-v-if-with-v-for': [
    'error',
  ],
  'vue/no-useless-concat': [
    'error',
  ],
  'vue/no-useless-mustaches': [
    'error',
  ],
  'vue/no-useless-template-attributes': [
    'error',
  ],
  'vue/no-useless-v-bind': [
    'error',
  ],
  'vue/no-v-for-template-key-on-child': [
    'error',
  ],
  'vue/no-v-html': [
    'error',
  ],
  'vue/no-v-text': [
    'error',
  ],
  'vue/no-v-text-v-html-on-component': [
    'error',
  ],
  'vue/no-watch-after-await': [
    'error',
  ],
  'vue/object-curly-newline': 'off',
  'vue/object-curly-spacing': 'off',
  'vue/object-property-newline': 'off',
  'vue/object-shorthand': [
    'error',
  ],
  'vue/one-component-per-file': [
    'error',
  ],
  'vue/operator-linebreak': 'off',
  'vue/order-in-components': [
    'error',
  ],
  'vue/padding-line-between-blocks': [
    'error',
  ],
  'vue/padding-line-between-tags': [
    'error',
  ],
  'vue/padding-lines-in-component-definition': [
    'error',
  ],
  'vue/prefer-define-options': [
    'error',
  ],
  'vue/prefer-import-from-vue': [
    'error',
  ],
  'vue/prefer-prop-type-boolean-first': [
    'error',
  ],
  'vue/prefer-separate-static-class': [
    'error',
  ],
  'vue/prefer-single-event-payload': [
    'error',
  ],
  'vue/prefer-template': [
    'error',
  ],
  'vue/prefer-true-attribute-shorthand': [
    'error',
  ],
  'vue/prefer-use-template-ref': [
    'error',
  ],
  'vue/prefer-v-model': [
    'error',
  ],
  'vue/prop-name-casing': [
    'error',
  ],
  'vue/quote-props': 'off',
  'vue/require-component-is': [
    'error',
  ],
  'vue/require-default-export': [
    'error',
  ],
  'vue/require-default-prop': 'off',
  'vue/require-direct-export': [
    'error',
  ],
  'vue/require-emit-validator': [
    'error',
  ],
  'vue/require-explicit-emits': [
    'error',
  ],
  'vue/require-explicit-slots': [
    'error',
  ],
  'vue/require-expose': [
    'error',
  ],
  'vue/require-macro-variable-name': [
    'error',
  ],
  'vue/require-name-property': [
    'error',
  ],
  'vue/require-prop-comment': 'off',
  'vue/require-prop-type-constructor': [
    'error',
  ],
  'vue/require-prop-types': [
    'error',
  ],
  'vue/require-render-return': [
    'error',
  ],
  'vue/require-slots-as-functions': [
    'error',
  ],
  'vue/require-toggle-inside-transition': [
    'error',
  ],
  'vue/require-typed-object-prop': [
    'error',
  ],
  'vue/require-typed-ref': [
    'error',
  ],
  'vue/require-v-for-key': [
    'error',
  ],
  'vue/require-valid-default-prop': [
    'error',
  ],
  'vue/restricted-component-names': 'off',
  'vue/return-in-computed-property': [
    'error',
  ],
  'vue/return-in-emits-validator': [
    'error',
  ],
  'vue/script-indent': [
    'error',
  ],
  'vue/singleline-html-element-content-newline': [
    'error',
  ],
  'vue/slot-name-casing': [
    'error',
  ],
  'vue/sort-keys': 'off',
  'vue/space-in-parens': 'off',
  'vue/space-infix-ops': 'off',
  'vue/space-unary-ops': 'off',
  'vue/static-class-names-order': 'off',
  'vue/template-curly-spacing': 'off',
  'vue/this-in-template': [
    'error',
  ],
  'vue/use-v-on-exact': [
    'error',
  ],
  'vue/v-bind-style': [
    'error',
  ],
  'vue/v-for-delimiter-style': [
    'error',
  ],
  'vue/v-if-else-key': [
    'error',
  ],
  'vue/v-on-event-hyphenation': [
    'error',
  ],
  'vue/v-on-handler-style': [
    'error',
    'inline-function',
  ],
  'vue/v-on-style': [
    'error',
  ],
  'vue/v-slot-style': [
    'error',
  ],
  'vue/valid-attribute-name': [
    'error',
  ],
  'vue/valid-define-emits': [
    'error',
  ],
  'vue/valid-define-options': [
    'error',
  ],
  'vue/valid-define-props': [
    'error',
  ],
  'vue/valid-next-tick': [
    'error',
  ],
  'vue/valid-template-root': [
    'error',
  ],
  'vue/valid-v-bind': [
    'error',
  ],
  'vue/valid-v-cloak': [
    'error',
  ],
  'vue/valid-v-else': [
    'error',
  ],
  'vue/valid-v-else-if': [
    'error',
  ],
  'vue/valid-v-for': [
    'error',
  ],
  'vue/valid-v-html': [
    'error',
  ],
  'vue/valid-v-if': [
    'error',
  ],
  'vue/valid-v-is': [
    'error',
  ],
  'vue/valid-v-memo': [
    'error',
  ],
  'vue/valid-v-model': [
    'error',
  ],
  'vue/valid-v-on': [
    'error',
  ],
  'vue/valid-v-once': [
    'error',
  ],
  'vue/valid-v-pre': [
    'error',
  ],
  'vue/valid-v-show': [
    'error',
  ],
  'vue/valid-v-slot': [
    'error',
  ],
  'vue/valid-v-text': [
    'error',
  ],
}

export {
  vueRules,
}
