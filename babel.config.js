/** @type {import('react-native-worklets/plugin').PluginOptions} */
const workletsPluginOptions = {
  // Your custom options.
};

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@components': './src/components',
          '@screens': './src/screen',
          '@assets': './src/assets',
          '@navigation': './src/navigation',
          '@utils': './src/utils',
          '@hooks': './src/hooks',
          '@provider': './src/provider',
          '@config': './src/config',
          '@mock': './src/mock',
          '@type': './src/types',
          // Add other aliases as needed
        },
      },
    ],
    ['react-native-worklets/plugin', workletsPluginOptions],
  ],
};
