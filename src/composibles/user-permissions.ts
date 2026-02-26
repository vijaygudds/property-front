import { useRoute } from 'vue-router';
import { useUserStore } from 'src/stores/user-store';

export function usePermission() {
  const route = useRoute();
  const userStore = useUserStore();

  const isPermitted = (postFix: string = '', routePath: string = '') => {
    const user = userStore.user;
    const roleName = user?.qRole?.name;
    const superUser = process.env.SUPER_USER;

    if (roleName && superUser && roleName.toLocaleLowerCase() === superUser) {
      return true;
    }

    const menuPermissions = user?.qRole?.permissions?.menus || [];
    const routePermissions = user?.qRole?.permissions?.routes || [];
    const pathToCheck = routePath || route.path;
    const fullRoute = `${pathToCheck}${postFix ? ':' + postFix : ''}`;

    return (
      menuPermissions.includes(pathToCheck) ||
      routePermissions.includes(fullRoute)
    );
  };

  return {
    isPermitted,
  };
}
