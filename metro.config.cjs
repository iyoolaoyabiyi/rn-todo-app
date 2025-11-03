const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');
const config = getDefaultConfig(__dirname);

// ✅ allow PNPM's symlinked node_modules
config.resolver.unstable_enableSymlinks = true;
config.resolver.unstable_conditionNames = [
  'react-native',
  'require',
  'import',
  'default'
];

try {
  const { withNativeWind } = require('nativewind/metro');
  module.exports = withNativeWind(config, { input: './global.css' });
} catch (err) {
  console.warn('[metro] nativewind/metro not found, using default config.', err.message);
  module.exports = config;
}
