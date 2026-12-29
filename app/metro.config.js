const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');
const { withStorybook } = require('@storybook/react-native/withStorybook');

const appRoot = __dirname;
const sharedRoot = path.resolve(appRoot, '../shared');
const sharedSrc = path.join(sharedRoot, 'src');

const config = getDefaultConfig(appRoot);

// `@beauty/shared` is read straight from ../shared/src (see `paths` in tsconfig.json), so there is
// nothing to build first and changes there hot-reload in the app.
config.watchFolders = [...(config.watchFolders ?? []), sharedRoot];
config.resolver.nodeModulesPaths = [path.join(appRoot, 'node_modules')];

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (context.originModulePath.startsWith(sharedSrc)) {
    // Its TypeScript files import each other as `./file.js`.
    if (moduleName.startsWith('.') && moduleName.endsWith('.js')) {
      return context.resolveRequest(context, moduleName.slice(0, -3), platform);
    }
    // Everything else (zod) comes from the app, so there is a single copy of it.
    if (!moduleName.startsWith('.')) {
      return context.resolveRequest(
        { ...context, originModulePath: path.join(appRoot, 'package.json') },
        moduleName,
        platform,
      );
    }
  }
  return context.resolveRequest(context, moduleName, platform);
};

// With STORYBOOK_ENABLED=true the app starts as Storybook. Otherwise Storybook is not in the bundle.
module.exports = withStorybook(config);
