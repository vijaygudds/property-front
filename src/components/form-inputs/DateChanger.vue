<template>
  <div :class="{ 'bg-negative': isChanged, row: true }">
    <DateInput
      v-model="date"
      label=""
      dense
      readonly
      today-btn
      class="col"
      :disable-selection="!isPermitted('date_changer', 'allPages')"
      :showAcl="true"
    />
  </div>
</template>
<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import DateInput from 'components/form-inputs/DateInput.vue';
import { useUserStore } from 'stores/user-store';
import { api } from 'boot/axios';
import { useRouter } from 'vue-router';
import { AxiosError } from 'axios';
import { useQuasar } from 'quasar';
import { usePermission } from 'src/composibles/user-permissions';

const { isPermitted } = usePermission();

const userStore = useUserStore();
const date = ref(userStore.user.workingDate);
const router = useRouter();

const $q = useQuasar();

function dateChange() {
  const hyphenDate = date.value; //.replace(/\//g, '-');
  api
    .get(
      '/auth/dateChange/' +
        userStore.user.username +
        '/' +
        hyphenDate +
        '/' +
        userStore.user.branch_id
    )
    .then((response) => {
      userStore.setUser(response.data);
      router.push('/admin');
    })
    .catch((error: AxiosError) => {
      $q.notify({
        color: 'negative',
        message: error?.response?.data?.message,
      });
    });
}

watch(date, async (newDate) => {
  await dateChange();
});

const isChanged = computed(() => {
  const currentDate = new Date().toISOString().split('T')[0];
  return date.value !== currentDate;
});

const inputStyle = computed(() => ({
  color: isChanged.value ? 'red' : 'black',
}));
</script>

<style scoped></style>
