/*
 * WARN: DEBUG INSTRUCTIONS:
 *
 * 1. You may use stderr, `console.error` and your output must be `JSON.stringify`'d.
 * 2. Import `writeFileSync` from "fs" and write your output to a file.
 *
 * NOTE: you cannot pollute stdout, such as via `console.log` or the CLI won't be able to parse
 * this file as JSON.
 *
 * INFO: ESLint's flat config structure is a bit... loose. An external config, such as ESLint's
 * default recommended JS rules, can be an object or an array; therefore, you must specifically
 * spread, `...` the config into your config(s) when it is an array.
 *
 * INFO: To apply an external configuration, such as Vue's ESLint recommended rules, extend, via the
 * `extend` property of a config object, the config object, or spread it if it's an array, and then
 * declare your rules after. Look at `htmlConfig` below for an implementation example.
 *
 * This GitHub issue was particularly helpful for understanding the nuances of extending an external
 * config among your own: https://github.com/eslint/json/issues/56
 */

import eslint from "@eslint/js";
import html from "@html-eslint/eslint-plugin";
import stylistic from "@stylistic/eslint-plugin";
import perfectionist from "eslint-plugin-perfectionist";
import vue from "eslint-plugin-vue";
import { defineConfig } from "eslint/config";
import globals from "globals";
import typescript from "typescript-eslint";

import aliases from "./aliases";

import type {
    Linter,
} from "eslint";

// https://perfectionist.dev/rules/sort-imports#customgroups
interface CustomGroupDefinition {
    elementNamePattern?:
        { flags?: string; pattern: string; } |
        { flags?: string; pattern: string; }[] |
        string |
        string[];
    fallbackSort?: { order?: "asc" | "desc"; type: string; };
    groupName: string;
    modifiers?: string[];
    newlinesInside?: "ignore" | number;
    order?: "asc" | "desc";
    selector?: string;
    type?: "alphabetical" | "line-length" | "natural" | "unsorted";
}

const customGroups: CustomGroupDefinition[] = Object.keys(aliases).map((key) => {
    return {
        // Should match `internalPattern` on "perfectionist/sort-imports"
        elementNamePattern: `^${key}/.+`,
        groupName: key.replace("@", ""),
        modifiers: [
            "value",
        ],
        order: "asc",
        type: "alphabetical",
    };
});

// RuleRecords
// RuleRecords
// RuleRecords

const htmlRules: Linter.RulesRecord = {
    "html/attrs-newline": [ "error", {
        closeStyle: "newline",
        ifAttrsMoreThan: 1,
    } ],
    "html/element-newline": [ "error", {
        inline: [ "strong", "span", "em", "pre", "code", "mark", "cite", "i", "small" ],
    } ],
    "html/id-naming-convention": [ "error", "kebab-case" ],
    "html/indent": [ "error", 4 ],
    "html/lowercase": "error",
    "html/max-element-depth": "off",
    "html/no-abstract-roles": "error",
    "html/no-accesskey-attrs": "error",
    "html/no-aria-hidden-body": "error",
    "html/no-duplicate-attrs": "error",
    "html/no-duplicate-class": "error",
    "html/no-duplicate-id": "error",
    "html/no-extra-spacing-attrs": [ "error", {
        "disallowInAssignment": true,
        "disallowMissing": true,
        "disallowTabs": true,
        "enforceBeforeSelfClose": true,
    } ],
    "html/no-extra-spacing-text": "error",
    "html/no-heading-inside-button": "error",
    "html/no-inline-styles": "error",
    "html/no-invalid-role": "error",
    "html/no-multiple-empty-lines": "error",
    "html/no-multiple-h1": "error",
    "html/no-nested-interactive": "error",
    "html/no-non-scalable-viewport": "error",
    "html/no-obsolete-tags": "error",
    "html/no-positive-tabindex": "error",
    "html/no-restricted-attr-values": "off",
    "html/no-restricted-attrs": "off",
    "html/no-script-style-type": "error",
    "html/no-skip-heading-levels": "error",
    "html/no-target-blank": "error",
    "html/no-trailing-spaces": "error",
    "html/prefer-https": "error",
    "html/quotes": "error",
    "html/require-attrs": [ "error",
        {
            attr: "alt",
            tag: "img",
        },
        {
            attr: "class",
            tag: "div",
        },
        {
            attr: "class",
            tag: "span",
        },
    ],
    "html/require-button-type": "off",
    "html/require-closing-tags": "error",
    "html/require-doctype": "error",
    "html/require-explicit-size": "error",
    "html/require-form-method": "error",
    "html/require-frame-title": "error",
    "html/require-img-alt": "error",
    "html/require-input-label": "error",
    "html/require-lang": "error",
    "html/require-li-container": "error",
    "html/require-meta-charset": "error",
    "html/require-meta-description": "error",
    "html/require-meta-viewport": "error",
    "html/require-open-graph-protocol": "off",
    "html/require-title": "error",
    "html/sort-attrs": "error",
    // We do allow specific newly available or non-baseline if the browser is Safari
    // or there is an alternative implementation for a specific browser, such as anchor-positioning
    // with Firefox
    "html/use-baseline": "warn",
};
const jsRules: Linter.RulesRecord = {
    "@stylistic/array-bracket-spacing": [ "error", "always" ],
    "@stylistic/arrow-parens": [ "error", "always" ],
    "@stylistic/block-spacing": [ "error", "always" ],
    "@stylistic/brace-style": [
        "error",
        "stroustrup",
        {
            "allowSingleLine": false,
        },
    ],
    "@stylistic/comma-dangle": [
        "error",
        {
            "arrays": "always-multiline",
            "exports": "always-multiline",
            "functions": "never",
            "imports": "always-multiline",
            "objects": "always-multiline",
        },
    ],
    "@stylistic/eol-last": [ "error", "always" ],
    "@stylistic/indent": [
        "error",
        4,
        {
            "ignoreComments": false,
            "MemberExpression": 1,
            "SwitchCase": 1,
        },
    ],
    "@stylistic/keyword-spacing": "error",
    "@stylistic/linebreak-style": [ "off", "unix" ],
    "@stylistic/lines-between-class-members": [ "error", {
        enforce: [
            // Always newline betweeen methods
            {
                blankLine: "always",
                next: "method",
                prev: "*",
            },
        ],
    } ],
    "@stylistic/max-len": [
        "error",
        {
            "code": 120,
            "ignoreComments": false,
            "ignoreStrings": true,
            "ignoreTemplateLiterals": true,
            "ignoreTrailingComments": false,
            "ignoreUrls": true,
            "tabWidth": 4,
        },
    ],
    "@stylistic/member-delimiter-style": [ "error", {
        "multiline": {
            "delimiter": "semi",
            "requireLast": true,
        },
        "multilineDetection": "brackets",
        "singleline": {
            "delimiter": "semi",
            "requireLast": true,
        },
    } ],
    "@stylistic/multiline-ternary": [ "error", "always" ],
    "@stylistic/newline-per-chained-call": [ "error", { ignoreChainWithDepth: 3 } ],
    "@stylistic/object-curly-spacing": [ "error", "always" ],
    "@stylistic/padded-blocks": [ "error", { blocks: "never" } ],
    "@stylistic/padding-line-between-statements": [ "error",
        // Always put a newline before directives
        {
            blankLine: "always",
            next: "directive",
            prev: "*",
        },
        // Always put a newline after import statements
        {
            blankLine: "always",
            next: "*",
            prev: "import",
        },
        {
            blankLine: "any",
            next: "import",
            prev: "import",
        },
        // Always put a newline between export statements
        {
            blankLine: "always",
            next: "export",
            prev: "block-like",
        },
        // Always put a newline before express statements
        {
            blankLine: "always",
            next: "expression",
            prev: [ "block-like" ],
            // prev: '*',
        },
        // Always put a newline before try...catch statements
        {
            blankLine: "always",
            next: "try",
            prev: "*",
        },
        // Always put a newline before class declarations
        {
            blankLine: "always",
            next: "class",
            prev: "*",
        },
        // Always put a newline before return after any statement
        {
            blankLine: "always",
            next: "return",
            prev: "*",
        },
        // Always put a newline before any statement after sequences of const, let, or var
        {
            blankLine: "always",
            next: "*",
            prev: [ "const", "let", "var" ],
        },
        {
            blankLine: "always",
            next: [ "const", "let", "var" ],
            prev: "*",
        },
        {
            blankLine: "any",
            next: [ "const", "let", "var" ],
            prev: [ "const", "let", "var" ],
        },
        // Always put a newline before block-like statements
        {
            blankLine: "always",
            next: "block-like",
            prev: "*",
        },
        // Always put a newline before interfaces, enums, types
        {
            blankLine: "always",
            next: [ "enum", "interface", "type" ],
            prev: "*",
        },
        // Do not put a newline before function overloads
        {
            blankLine: "never",
            next: "function",
            prev: "function-overload",
        },
    ],
    "@stylistic/quotes": [ "error", "double" ],
    "@stylistic/semi": [ "error", "always" ],
    "@stylistic/space-before-blocks": [ "error", "always" ],
    "@stylistic/space-before-function-paren": [ "error", "always" ],
    "arrow-body-style": [ "error", "always" ],
    "curly": "error",
    "no-multiple-empty-lines": [ "error", {
        max: 2,
        maxBOF: 0,
        maxEOF: 1,
    } ],
    "no-param-reassign": "error",
    "no-return-assign": "error",
    "no-unused-vars": "error",
    "no-useless-escape": "error",
    "perfectionist/sort-array-includes": [ "error", {
        groups: [
            "spread",
            "literal",
        ],
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-classes": [ "error", {
        groups: [
            "index-signature",
            "property",
            "accessor-property",
            "constructor",
            "static-block",
            "get-method",
            "set-method",
            "method",
        ],
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-decorators": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-exports": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-heritage-clauses": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-imports": [ "error", {
        customGroups,
        environment: "node",
        fallbackSort: {
            type: "unsorted",
        },
        groups: [
            "builtin",
            "external",
            { newlinesBetween: 1 },
            [
                "internal",
                "parent",
                "subpath",
                "sibling",
                ...customGroups
                    .filter((group) => {
                        // Keep style imports grouped together at bottom
                        return ![ "coreStyles" ].includes(group.groupName);
                    }).map((group) => {
                        return group.groupName;
                    }),
            ],
            { newlinesBetween: 1 },
            [ "style", "coreStyles" ],
            [ "side-effect", "side-effect-style" ],
            { newlinesBetween: 1 },
            [ "type" ],
        ],
        ignoreCase: true,
        internalPattern: Object.keys(aliases).map((key) => {
            return `^${key}/.+`;
        }),
        newlinesBetween: 0,
        order: "asc",
        partitionByComment: true,
        specialCharacters: "keep",
        tsconfig: {
            rootDir: ".",
        },
        type: "alphabetical",
    } ],
    "perfectionist/sort-interfaces": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-maps": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-named-exports": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-named-imports": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-objects": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-sets": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-switch-case": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-variable-declarations": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "prefer-object-spread": "error",
};
const tsRules: Linter.RulesRecord = {
    ...jsRules,
    "@typescript-eslint/no-empty-object-type": "warn",
    "@typescript-eslint/no-unused-vars": "error",
    "no-unused-vars": "off",
    "perfectionist/sort-enums": [ "error", {
        order: "asc",
        sortByValue: false,
        type: "alphabetical",
    } ],
    "perfectionist/sort-interfaces": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-intersection-types": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-object-types": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
    "perfectionist/sort-union-types": [ "error", {
        order: "asc",
        type: "alphabetical",
    } ],
};
// TODO: update HTML ruiles to support as many rules from @html-eslint as possible
const vueRules: Linter.RulesRecord = {
    // Unlike js and tsRules, the only rules here are modifications of the
    // flat/recommended config from eslint-plugin-vue
    "vue/attributes-order": [ "error", {
        "alphabetical": true,
        "order": [
            // v-slot, slot, #, is, v-is
            [ "SLOT", "DEFINITION" ],
            // v-for
            "LIST_RENDERING",
            // v-if, v-else-if, v-else, v-show, v-cloak, v-once, v-pre
            [ "CONDITIONALS", "RENDER_MODIFIERS" ],
            // v-custom-directive, v-text, v-html
            [ "OTHER_DIRECTIVES", "CONTENT" ],
            // v-model
            "TWO_WAY_BINDING",
            // @, v-on
            "EVENTS",
            // HTML attributes, props, ref, key
            [ "GLOBAL", "OTHER_ATTR", "UNIQUE" ],
        ],
    } ],
    "vue/block-order": [ "error", {
        "order": [
            "template",
            "script",
            "style[scoped]",
            "style:not([scoped])",
        ],
    } ],
    // Works alongside vue/max-attributes-per-line
    "vue/first-attribute-linebreak": [ "error", {
        "multiline": "below",
        "singleline": "ignore",
    } ],
    "vue/html-closing-bracket-newline": [ "error", {
        "multiline": "always",
        "selfClosingTag": {
            "multiline": "always",
            "singleline": "never",
        },
        "singleline": "never",
    } ],
    "vue/html-indent": [ "error", 4, {
        "alignAttributesVertically": true,
        "attribute": 1,
        "baseIndent": 1,
    } ],
    "vue/max-attributes-per-line": [ "error", {
        "multiline": {
            "max": 1,
        },
        "singleline": {
            "max": 1,
        },
    } ],
    "vue/multi-word-component-names": [ "error", {
        "ignores": [
            "magic",
            "unauthenticated",
            "unauthorized",
        ],
    } ],
    "vue/script-indent": [ "error", 4, {
        "baseIndent": 1,
        "switchCase": 1,
    } ],
    "vue/singleline-html-element-content-newline": "off",
    "vue/v-bind-style": [ "error", "shorthand", {
        "sameNameShorthand": "never",
    } ],
    "vue/v-slot-style": [ "error", {
        "atComponent": "shorthand",
        "default": "shorthand",
        "named": "shorthand",
    } ],
};

// Configs
// Configs
// Configs

const globalConfig: Linter.Config[] = defineConfig([
    {
        languageOptions: {
            ecmaVersion: 2022,
            globals: {
                ...globals.browser,

                __APP_VERSION__: "readonly",
                __BRANCH__: "readonly",
                __COMMIT__: "readonly",
                __VUE_PROD_DEVTOOLS__: "readonly",
            },
            sourceType: "module",
        },
        linterOptions: {
            noInlineConfig: true,
        },
    },
]);
const htmlConfig: Linter.Config[] = defineConfig([
    {
        extends: [ "html/recommended" ],
        files: [ "**/*.html" ],
        language: "html/html",
        plugins: {
            html,
        },
        rules: {
            ...htmlRules,
        },
    },
]);
const tsConfig: Linter.Config[] = defineConfig([
    {
        extends: [
            eslint.configs.recommended,
            ...typescript.configs.recommended,
            ...vue.configs[ "flat/recommended" ],
        ],
        files: [ "**/*.{ts,vue}" ],
        languageOptions: {
            parserOptions: {
                parser: typescript.parser,
            },
        },
        plugins: {
            "@stylistic": stylistic,
            perfectionist,
        },
        rules: {
            ...tsRules,
            ...vueRules,
        },
    },
    // Overrides
    {
        files: [ "**/stores/*.{js,ts}" ],
        plugins: {
            perfectionist,
        },
        rules: {
            "perfectionist/sort-objects": [ "error", {
                customGroups: [
                    {
                        elementNamePattern: "^(?:state)$",
                        groupName: "top",
                        selector: "method",
                    },
                ],
                groups: [
                    "top",
                    [ "member", "unknown" ],
                    "method",
                ],
                order: "asc",
                type: "alphabetical",
            } ],
        },
    },
    {
        files: [ "**/*.vue" ],
        rules: {
            "@stylistic/indent": "off",
            "@typescript-eslint/no-unused-vars": "off",
            "no-unused-vars": "off",
        },
    },
]);

export default [
    // https://github.com/eslint/eslint/discussions/18304
    // This is one of ESLint's most poor implementations, but the summary
    // is global ignores need to be in their OWN config object and put
    // at the top level, which is here
    {
        ignores: [
            "**/dist/**/*",
            "**/node_modules/**/*",
            "**/stylelint.config.js",
            "**/*.md",
        ],
    },

    ...globalConfig,
    ...tsConfig,
    ...htmlConfig,

    // Enable inline ESLint config rules for selected file
    {
        files: [
        ],
        linterOptions: {
            noInlineConfig: false,
        },
    },
];

