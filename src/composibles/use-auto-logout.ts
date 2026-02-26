// src/composables/useAutoLogout.ts
import { watch, onUnmounted, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from 'src/stores/user-store';

export function useAutoLogout() {
  const router = useRouter();
  const userStore = useUserStore();

  let inactivityTimer: ReturnType<typeof setTimeout> | null = null;
  const INACTIVITY_TIMEOUT = 15 * 60 * 1000; // 1 minute in milliseconds

  const resetInactivityTimer = () => {
    if (inactivityTimer) clearTimeout(inactivityTimer);
    if (userStore.isLoggedIn) {
      inactivityTimer = setTimeout(logout, INACTIVITY_TIMEOUT);
    }
  };

  const logout = () => {
    userStore.logout();
    router.push('/admin/login'); // Redirect to login page
  };

  const handleBeforeUnload = () => {
    if (userStore.isLoggedIn) {
      sessionStorage.setItem('pending_logout', 'true');
    }
  };

  const checkPendingLogout = () => {
    if (sessionStorage.getItem('pending_logout') === 'true') {
      sessionStorage.removeItem('pending_logout');
      // We're back from a refresh, don't logout
      updateLastActivity();
    } else {
      // This is a genuine close (or the first load)
      const lastActivity = userStore._user.lastActivity;
      if (lastActivity) {
        const timeSinceLastActivity = Date.now() - lastActivity;
        if (timeSinceLastActivity >= INACTIVITY_TIMEOUT) {
          // It's been too long since the last activity, perform logout
          logout();
        } else {
          // It's within the allowed time frame, just update the activity
          updateLastActivity();
        }
      } else {
        // No last activity recorded, likely first load or cleared storage
        if (userStore.isLoggedIn) {
          updateLastActivity();
        }
      }
    }
  };

  const updateLastActivity = () => {
    userStore.setLastActivity(Date.now());
  };

  const autoLogoutSystem = () => {
    // Check for pending logout on mount
    checkPendingLogout();

    // Activity events to reset the inactivity timer and update last activity
    const activityEvents = ['mousedown', 'keydown', 'touchstart', 'scroll'];

    const handleActivity = () => {
      resetInactivityTimer();
      updateLastActivity();
    };

    activityEvents.forEach((eventName) => {
      document.addEventListener(eventName, handleActivity, true);
    });

    window.addEventListener('beforeunload', handleBeforeUnload);

    // Initial setup of inactivity timer
    resetInactivityTimer();

    // Watch for changes in login state
    const unwatchLoginState = watch(
      () => userStore.isLoggedIn,
      (newValue) => {
        if (newValue) {
          resetInactivityTimer();
          updateLastActivity();
        } else {
          if (inactivityTimer) clearTimeout(inactivityTimer);
        }
      },
    );

    // Cleanup function
    onUnmounted(() => {
      activityEvents.forEach((eventName) => {
        document.removeEventListener(eventName, handleActivity, true);
      });

      window.removeEventListener('beforeunload', handleBeforeUnload);

      if (inactivityTimer) clearTimeout(inactivityTimer);
      unwatchLoginState();
    });
  };

  return { autoLogoutSystem };
}
