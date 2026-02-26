import { boot } from 'quasar/wrappers';
import { useUserStore } from 'stores/user-store';

// "async" is optional;
// more info on params: https://v2.quasar.dev/quasar-cli/boot-files
export default boot(async ({ app, redirect, store, urlPath }) => {
  const userStore = useUserStore(store);
  const loggedIn = userStore.isLoggedIn;
  const role = userStore.user.userType;

  // Define the login routes for each role
  const loginRoutes: Record<string, string> = {
    admin: '/admin/login',
    client: '/client/login',
  };

  // Define the base routes for each role
  const baseRoutes: Record<string, string> = {
    admin: '/admin',
    client: '/client',
  };

  // Check if the user is not logged in and accessing a protected route
  if (!loggedIn && !urlPath.endsWith('/login')) {
    // Determine the role based on the accessed path
    let roleForPath = null;
    if (urlPath.startsWith('/admin')) {
      roleForPath = 'admin';
    } else if (urlPath.startsWith('/client')) {
      roleForPath = 'client';
    }

    // Redirect to the appropriate login route based on the accessed path
    if (roleForPath) {
      redirect(loginRoutes[roleForPath]);
    }
  } else if (loggedIn) {
    // Check if the user's role matches the accessed path
    const expectedRole = urlPath.split('/')[1]; // Extract the role from the path
    if (role !== expectedRole) {
      // Redirect to the base route for the user's role if there's a role mismatch
      redirect(baseRoutes[role]);
    }
  }

  // Set the current user in global properties if logged in
  if (loggedIn) {
    app.config.globalProperties.$currentUser = userStore.user;
  }
});
