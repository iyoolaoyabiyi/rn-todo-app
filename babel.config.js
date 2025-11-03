// babel.config.cjs
module.exports = function (api) {
  api.cache(true);
  return {
    // NativeWind goes in PRESETS (with Expo)
    presets: ['babel-preset-expo', 'nativewind/babel'],
    // Reanimated stays as a PLUGIN and MUST be last
    plugins: ['react-native-reanimated/plugin']
  };
};
