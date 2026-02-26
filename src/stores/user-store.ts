import { defineStore } from 'pinia';

export const useUserStore = defineStore('userStore', {
  state: () => ({
    _user: {
      id: 0,
      username: 'admin',
      // branch_id: 0,
      // branch: {
      //   name: '',
      //   address: '',
      //   Code: '',
      //   id: 0,
      // },
      client_id: 0,
      client: {
        name: '',
        client_code: '',
        database_name: '',
        standalone_db_name: '',
        status: '',
        id: 0,
      },
      qRole: {
        id: 0,
        name: '',
        permissions: {
          menus: [] as string[],
          routes: [] as string[],
        },
      },
      token: '',
      workingDate: '',
      permissions: [''],
      // permitted_branches: [] as { id: number; name: string }[],
      role: 'null',
      userType: 'null',
      lastActivity: 0, // Add this field
      envVariables: {} as {
        IS_LIVE: boolean;
        DB_NAME: string;
        DB_HOST: string;
      },
    },
  }),
  getters: {
    user: (state) => state._user,
    isLoggedIn: (state) => !!state._user.token,
    role: (state) => state._user.role,
    isDefaultUser: (state) =>
      state._user.client.name.toLowerCase().includes('default'),
    isCodeLive: (state) => state._user.envVariables.IS_LIVE,
    isProduction: (state) =>
      state._user.envVariables.DB_NAME.toLowerCase().includes('production'),
    isStaging: (state) =>
      state._user.envVariables.DB_NAME.toLowerCase().includes('staging'),
    isDevelopment: (state) =>
      state._user.envVariables.DB_HOST.toLowerCase().includes('127.0.0.1') ||
      state._user.envVariables.DB_HOST.toLowerCase().includes('localhost'),
  },
  actions: {
    setUser(user: {
      id: number;
      username: string;
      token: string;
      client_id: number;
      // branch_id: number;
      client: {
        name: '';
        client_code: '';
        database_name: '';
        standalone_db_name: '';
        status: '';
        id: 0;
      };
      // branch: { name: string; address: string; Code: string; id: number };
      workingDate: string;
      permissions: string[];
      role: string;
      userType: string;
      qRole: {
        id: number;
        name: string;
        permissions: { menus: string[]; routes: string[] };
      };
      // permitted_branches: { id: number; name: string }[];
      envVariables: { IS_LIVE: boolean; DB_NAME: string; DB_HOST: string };
    }) {
      this._user = { ...user, lastActivity: Date.now() };
    },
    logout() {
      this._user = {
        id: 0,
        username: '',
        // branch_id: 0,
        // branch: {
        //   name: '',
        //   address: '',
        //   Code: '',
        //   id: 0,
        // },
        client_id: 0,
        client: {
          name: '',
          client_code: '',
          database_name: '',
          standalone_db_name: '',
          status: '',
          id: 0,
        },
        token: '',
        workingDate: '',
        permissions: [],
        // permitted_branches: [],
        role: 'null',
        userType: 'null',
        qRole: {
          id: 0,
          name: '',
          permissions: {
            menus: [] as string[],
            routes: [] as string[],
          },
        },
        lastActivity: 0,
        envVariables: {
          IS_LIVE: false,
          DB_NAME: '',
          DB_HOST: '',
        },
      };
    },
    can(action: string, model: string) {
      return this._user.permissions.includes(action + ':' + model);
    },
    setLastActivity(timestamp: number) {
      this._user.lastActivity = timestamp;
    },
  },
  // persist: {
  //   key: 'xbank',
  // },
});
