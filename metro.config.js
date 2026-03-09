const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

const config = {
  watchFolders: [
    path.resolve(__dirname, 'node_modules/@react-navigation'),
  ],
  resolver: {
    unstable_enablePackageExports: false,
    assetExts: [...defaultConfig.resolver.assetExts, 'png', 'jpg'],
  },
};

module.exports = mergeConfig(defaultConfig, config);