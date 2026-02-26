import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  // {
  //   path: '/',
  //   component: () => import('layouts/MainLayout.vue'),
  //   children: [
  //     { path: '', component: () => import('src/pages/Admin/IndexPage.vue') },
  //   ],
  // },
  {
    path: '/admin/login',
    component: () => import('layouts/EmptyCenter.vue'),
    children: [
      { path: '', component: () => import('pages/Admin/LoginPage.vue') },
    ],
  },
  {
    path: '/client/login',
    component: () => import('layouts/EmptyCenter.vue'),
    children: [
      { path: '', component: () => import('pages/Client/LoginPage.vue') },
    ],
  },

  {
    path: '/admin',
    component: () => import('layouts/AdminLayout.vue'),
    children: [
      {
        path: '',
        component: () => import('pages/Admin/DashboardPage.vue'),
      },
      {
        path: 'acl-manager',
        component: () => import('pages/Admin/ACL/ACLManager.vue'),
      },
      {
        path: 'Staff',
        component: () => import('pages/Admin/Staff/StaffListPage.vue'),
      },
      {
        path: 'client',
        component: () => import('pages/Admin/Client/ClientListPage.vue'),
      },
    ],
  },
  {
    path: '/client',
    component: () => import('layouts/ClientLayout.vue'),
    children: [
      {
        path: '',
        component: () => import('pages/Client/DashboardPage.vue'),
      },
      {
        path: 'state',
        component: () => import('pages/Client/States/StateListPage.vue'),
      },
      {
        path: 'city',
        component: () => import('pages/Client/Cities/CityListPage.vue'),
      },
      {
        path: 'tehsil',
        component: () => import('pages/Client/Tehsill/TehsilListPage.vue'),
      },
      {
        path: 'village',
        component: () => import('pages/Client/Village/VillageListPage.vue'),
      },
      {
        path: 'property',
        component: () => import('pages/Client/Property/PropertyListPage.vue'),
      },
      {
        path: 'plans',
        component: () => import('pages/Client/Property/Plan/PlanListPage.vue'),
      },
      {
        path: 'edit-plan-image/:id',
        component: () =>
          import('pages/Client/Property/Plan/EditPlanImageDrawPage.vue'),
      },
      {
        path: 'acl-manager',
        component: () => import('pages/Admin/ACL/ACLManager.vue'),
      },
      {
        path: 'Staff',
        component: () => import('pages/Admin/Staff/StaffListPage.vue'),
      },
      {
        path: 'client',
        component: () => import('pages/Admin/Client/ClientListPage.vue'),
      },
    ],
  },
  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
