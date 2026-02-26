import { boot } from 'quasar/wrappers';
import { io } from 'socket.io-client';

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $socket: ReturnType<typeof io>;
  }
}

// ✅ VITE_WS_URL ki jagah WS_URL use karo
const URL = process.env.WS_URL || 'ws://localhost:3000';

const socket = io(URL, { autoConnect: false, reconnection: true });

// "async" is optional;
// more info on params: https://v2.quasar.dev/quasar-cli/boot-files
export default boot(async ({ app }) => {
  app.config.globalProperties.$socket = socket;
});

export { socket };
