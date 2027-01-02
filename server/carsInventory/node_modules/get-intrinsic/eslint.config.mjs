import ljharb from '@ljharb/eslint-config/flat';
import latest from '@ljharb/eslint-config/flat/node/latest';

export default [
	...ljharb,
	{
		languageOptions: {
			globals: {
				DataView: false,
				Float16Array: false,
				Float32Array: false,
				Float64Array: false,
				Int8Array: false,
				Int16Array: false,
				Int32Array: false,
				Uint8Array: false,
				Uint8ClampedArray: false,
				Uint16Array: false,
				Uint32Array: false,
			},
		},
		rules: {
			'array-bracket-newline': 'off',
			complexity: 'off',
			eqeqeq: ['error', 'allow-null'],
			'func-name-matching': 'off',
			'id-length': 'off',
			'max-lines': 'off',
			'max-lines-per-function': ['error', 90],
			'max-params': ['error', 4],
			'max-statements': 'off',
			'max-statements-per-line': ['error', { max: 2 }],
			'multiline-comment-style': 'off',
			'no-magic-numbers': 'off',
			'sort-keys': 'off',
		},
	},
	{
		files: ['test/**'],
		rules: {
			'new-cap': 'off',
		},
	},
	...latest.filter(({ files }) => !files).map((config) => ({
		...config,
		files: ['README.md/**'],
	})),
];
