<template>
  <q-layout view="lHh Lpr lFf">
    <!-- Header -->
    <q-header elevated>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
          class="q-mr-sm"
        />

        <!-- Add a spacer to push content to the right -->
        <q-space />

        <!-- User Profile Dropdown -->
        <q-btn-dropdown dense split flat size="md">
          <template #label>
            <div>
              {{ userStore.user.username }} (
              <small>
                {{ userStore.user?.client?.name }}
              </small>
              )
            </div>
          </template>
          <q-item>
            <q-item-section class="cursor-pointer" @click="logout"
              >logout</q-item-section
            >
          </q-item>
        </q-btn-dropdown>
      </q-toolbar>
    </q-header>

    <!-- Left Drawer for Side Menu -->
    <q-drawer
      v-model="leftDrawerOpen"
      bordered
      show-if-above
      :width="200"
      :breakpoint="600"
    >
      <q-scroll-area style="height: calc(100% - 150px); margin-top: 150px">
        <q-list padding>
          <q-item-label header> SideMenu </q-item-label>
          <EssentialLink
            v-for="link in essentialLinks"
            :key="link.title"
            v-bind="link"
          />
        </q-list>
      </q-scroll-area>

      <!-- Drawer Avatar and User Info -->
      <q-img
        class="absolute-top"
        src="https://cdn.quasar.dev/img/material.png"
        style="height: 150px"
      >
        <div class="absolute-bottom bg-transparent text-center q-pa-sm">
          <q-avatar size="56px" class="q-mb-sm">
            <!-- <img src="https://cdn.quasar.dev/img/boy-avatar.png" /> -->
            <img :src="getImageUrl(userStore.user?.photo_image)" />
          </q-avatar>
          <div class="text-weight-bold">
            {{ userStore.user?.name }}
            <small v-if="userStore.user.client_id">
              ({{ userStore.user.mobile }})
            </small>
          </div>
          <span>
            ({{ userStore.user.is_active ? 'Active' : 'Inactive' }})
          </span>
        </div>
      </q-img>
    </q-drawer>

    <!-- Main Content Container -->
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
<script setup lang="ts">
import { adminMenus as adminMenuJson } from 'layouts/AdminMenuJson';
// import AdminMenu from './AdminMenu.vue';
import { onMounted, onUnmounted, ref } from 'vue';
import EssentialLink from '../components/SideMenu.vue';
import { useUserStore } from 'stores/user-store';
import { useRouter } from 'vue-router';
// import DateChanger from 'components/form-inputs/DateChanger.vue';
import { getImageUrl } from 'src/composibles/use-images';

const essentialLinks = [
  {
    title: 'Home',
    caption: 'dashboard',
    icon: 'dashboard',
    link: '/client',
    // route: '/member/profile',
  },
  {
    title: 'State',
    // caption: '',
    icon: 'person',
    link: '/client/state',
    // route: '/member/profile',
  },
  {
    title: 'City',
    // caption: '',
    icon: 'person',
    link: '/client/city',
    // route: '/member/profile',
  },
  {
    title: 'Tehsil',
    // caption: '',
    icon: 'person',
    link: '/client/tehsil',
  },
  {
    title: 'Village',
    // caption: '',
    icon: 'person',
    link: '/client/village',
  },
  {
    title: 'Property',
    // caption: '',
    icon: 'person',
    link: '/client/property',
    // route: '/member/profile',
  },
  {
    title: 'Property Plans',
    // caption: '',
    icon: 'person',
    link: '/client/plans',
    // route: '/member/profile',
  },
  // {
  //   title: 'ACL',
  //   icon: 'account_balance',
  //   link: '/admin/acl-manager',
  // },
  // {
  //   title: 'Client',
  //   // caption: '',
  //   icon: 'person',
  //   link: '/admin/client',
  //   // route: '/member/profile',
  // },
  // {
  //   title: 'Mature Account',
  //   // caption: '',
  //   icon: 'person',
  //   link: '/member/membermatureaccount',
  //   // route: '/member/profile',
  // },
];

const leftDrawerOpen = ref(false);
const userStore = useUserStore();
const router = useRouter();

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

function logout() {
  userStore.logout();
  router.push('/client/login');
}

// onMounted(() => {
  // setManifest('/manifest-member.json');
// });

// onUnmounted(() => {
//   removeManifest();
// });

// function setManifest(href: string) {
//   let link = document.querySelector("link[rel='manifest']");
//   if (!link) {
//     link = document.createElement('link');
//     link.setAttribute('rel', 'manifest');
//     document.head.appendChild(link);
//   }
//   link.setAttribute('href', href);
// }

// function removeManifest() {
//   const link = document.querySelector("link[rel='manifest']");
//   if (link) link.remove();
// }
</script>

<style lang="scss">
/* Add responsiveness to drawer */
.q-drawer {
  @media (max-width: 600px) {
    width: 100%;
  }
}
</style>
