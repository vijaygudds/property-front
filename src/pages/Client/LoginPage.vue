<template>
  <!--  Login Page  -->
  <q-page padding class="row justify-center items-center">
    <q-form @submit="login">
      <q-card class="q-ma-md" style="width: 400px">
        <q-card-section class="text-h3"> Client Login </q-card-section>
        <q-separator />
        <q-card-section>
          <q-input
            v-model="username"
            label="Username"
            lazy-rules
            :rules="[(val) => !!val || 'Please enter your username']"
          />
          <q-input
            v-model="password"
            label="Password"
            lazy-rules
            :rules="[(val) => !!val || 'Please enter your password']"
            type="password"
          />
        </q-card-section>
        <!-- <q-card-section class="text-center">
          <router-link to="/agent/login" class="cursor-pointer">
            Agent Login
          </router-link>
        </q-card-section> -->
        <q-card-section>
          <q-item>
            <q-item-section>
              <q-btn type="submit" label="Login" color="primary" />
            </q-item-section>
          </q-item>
        </q-card-section>
      </q-card>
    </q-form>
  </q-page>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { api } from 'boot/axios';
import { useUserStore } from 'stores/user-store';
import { useQuasar } from 'quasar';
import { AxiosError } from 'axios';
import { useRouter } from 'vue-router';

const username = ref('');
const password = ref('');
const rememberMe = ref(false);
const userStore = useUserStore();

const $q = useQuasar();
const router = useRouter();

function login() {
  api
    .post('/auth/client-login', {
      username: username.value,
      password: password.value,
      remember_me: rememberMe.value,
    })
    .then((response) => {
      userStore.setUser(response.data);
      console.log('response.data',userStore)
      console.log('userData',userStore)
      router.push('/client');
    })
    .catch((error: AxiosError) => {
      $q.notify({
        color: 'negative',
        message: error?.response?.data?.message,
      });
    });
}
</script>
