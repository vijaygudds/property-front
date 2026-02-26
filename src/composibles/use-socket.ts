import { getCurrentInstance, onUnmounted } from 'vue';
import { useUserStore } from 'stores/user-store';

export function useSocket() {
  const instance = getCurrentInstance();
  const socket = instance?.appContext.config.globalProperties.$socket;
  if (!socket) {
    throw new Error('Socket.io is not initialized');
  }

  const userStore = useUserStore();

  const connectSocket = (callback?: () => void) => {
    if (!userStore.user) {
      return;
    }
    if (!socket.connected) {
      socket.auth = { username: userStore.user.id };
      socket.connect();
      if (callback) {
        callback();
      }
    }
  };

  const disconnectSocket = () => {
    if (socket.connected) {
      socket.disconnect();
    }
  };

  const onAnyEvent = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    socket.onAny((event: any, ...args: any[]) => {
      console.log('onAny', event, args);
    });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onEvent = (event: string, callback: (data: any) => void) => {
    socket.on(event, callback);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const emitEvent = (event: string, payload: any) => {
    console.log('emitEvent', event, payload);
    socket.emit(event, payload);
  };

  onUnmounted(() => {
    disconnectSocket();
  });

  return { connectSocket, disconnectSocket, onAnyEvent, onEvent, emitEvent };
}
