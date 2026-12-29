// Must stay the first import: it sets up polyfills for the rest of Storybook.
import { view } from './storybook.requires';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { registerRootComponent } from 'expo';

const StorybookUIRoot = view.getStorybookUI({
  storage: { getItem: AsyncStorage.getItem, setItem: AsyncStorage.setItem },
});

// With `npm run start:storybook` this file is the entry point of the whole app.
registerRootComponent(StorybookUIRoot);

export default StorybookUIRoot;
