import { registerRootComponent } from 'expo';
import App from './App';

// registerRootComponent llama a AppRegistry.registerComponent('main', () => App);
// y también maneja la configuración correcta en iOS/Android/Web
registerRootComponent(App);
