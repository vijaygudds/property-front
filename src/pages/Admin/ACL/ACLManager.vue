<template>
  <q-page>
    <div class="row">
      <div class="col-6">
        <RolesCRUD @row-clicked="(evt, row, index) => (roleSelected = row)" />
      </div>
      <div class="col-6">
        <RolePermissions :role-selected="roleSelected" />
      </div>
    </div>
  </q-page>
</template>
<script setup lang="ts">
import RolesCRUD from 'pages/Admin/ACL/RolesCRUD.vue';
import { ref } from 'vue';
import RolePermissions from 'pages/Admin/ACL/RolePermissions.vue';

const roleSelected = ref({});
</script>

<style scoped></style>
