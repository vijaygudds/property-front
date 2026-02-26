<template>
  <q-btn
    label="ACL"
    color="primary"
    @click="openDialog"
    v-if="isSuperUser"
    size="xs"
  >
    <q-dialog v-model="showDialog" persistent>
      <q-card style="width: 100%">
        <q-card-section>
          <div class="text-h6">Access Control List (ACL)</div>
        </q-card-section>

        <q-card-section>
          <div class="row" v-if="postFix !== ''">
            <div class="col-6">Route: {{ fullRoute }}</div>
            <div class="col-6">
              <q-select
                v-model="routeRoles"
                multiple
                :options="roles"
                option-value="id"
                option-label="name"
                emit-value
                map-options
              />
            </div>
          </div>
          <div v-else>
            <div class="row">
              <div class="col-6">Menu: {{ currentMenu.label }}</div>
              <div class="col-6">
                <q-select
                  v-model="menuRoles"
                  multiple
                  :options="roles"
                  option-value="id"
                  option-label="name"
                  emit-value
                  map-options
                />
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn color="primary" label="Save" @click="saveACL" />
          <q-btn color="primary" label="Cancel" @click="showDialog = false" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-btn>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { adminMenus } from 'src/layouts/AdminMenuJson';
import { useBackendFind } from 'src/composibles/use-backend-find';
import { useBackendForm } from 'src/composibles/use-backend-form';
import { useUserStore } from 'src/stores/user-store';

const props = defineProps({
  postFix: {
    type: String,
    required: false,
    default: '',
  },
  routeOverride: {
    type: String,
    required: false,
    default: undefined,
  },
});

const showDialog = ref(false);
const route = useRoute();

const { findAll } = useBackendFind();

const { validateAndSubmit, values } = useBackendForm(
  'qnatk/QRoles/ActionExecute/updatePermissions/true',
  {
    route: '',
    routeRoles: [],
    menu: '',
    menuRoles: [],
  }
);

// Define roles
const roles: { id: number; name: string }[] = [];

// Separate refs for route roles and menu roles
const routeRoles = ref([]);
const menuRoles = ref([]);

const userStore = useUserStore();

const isSuperUser = computed(() => {
  const roleName = userStore.user?.qRole?.name;
  const superUser = process.env.SUPER_USER;

  return !!roleName && !!superUser && roleName.toLocaleLowerCase() === superUser;
});

const fullRoute = computed(() => {
  if (props.routeOverride) {
    return props.routeOverride + (props.postFix ? ':' + props.postFix : '');
  } else {
    return `${route.path}${props.postFix ? ':' + props.postFix : ''}`;
  }
});

// Recursive function to find menu by route
const findMenuByRoute = (routePath, menu = adminMenus.menu) => {
  for (const m of menu) {
    if (m.route === routePath) {
      return m;
    }
    if (m.submenu) {
      const submenu = findMenuByRoute(routePath, m.submenu);
      if (submenu) {
        return submenu;
      }
    }
  }
  return null;
};

const currentMenu = computed(() => {
  const menuObj = findMenuByRoute(route.path);
  if (menuObj) {
    return reactive(menuObj);
  }
  return null;
});

const openDialog = async () => {
  // Fetch roles
  const { data } = await findAll('QRoles', {});
  console.log('Roles:', data.value);
  roles.push(...data.value);

  // Set existing selections
  setExistingSelections();

  showDialog.value = true;
};

// Function to set existing selections for routeRoles and menuRoles
const setExistingSelections = () => {
  for (const role of roles) {
    if (role.permissions.routes.includes(fullRoute.value)) {
      routeRoles.value.push(role.id);
    }
    if (
      currentMenu.value &&
      role.permissions.menus.includes(currentMenu.value.label)
    ) {
      menuRoles.value.push(role.id);
    }
  }
};

// Save ACL
const saveACL = async () => {
  // Save the roles for current route and menu to your backend or state management system
  console.log('Current Route:', route.path);
  console.log('Route Roles:', routeRoles.value);
  console.log('Current Menu:', currentMenu.value);
  console.log('Menu Roles:', menuRoles.value);
  showDialog.value = false;

  values.value.route = fullRoute.value;
  values.value.routeRoles = routeRoles.value;
  values.value.menu = currentMenu.value ? currentMenu.value.label : '';
  values.value.menuRoles = menuRoles.value;

  await validateAndSubmit();
};
</script>
