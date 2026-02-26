<template>
  <!--  Login Page  -->
  <q-page padding class="row justify-center items-center">
    <q-card class="q-ma-md" style="width: 400px">
      <q-card-section class="text-h3"> Admin Login </q-card-section>
      <q-separator />
      <q-card-section>
        <q-form @submit="login">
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
          <q-item>
            <q-item-section>
              <!--              <q-checkbox v-model="rememberMe" label="Remember me" />-->
            </q-item-section>
            <q-item-section side>
              <!--              <q-btn flat label="Forgot Password?" />-->
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section>
              <q-btn type="submit" label="Login" color="primary" />
            </q-item-section>
          </q-item>
        </q-form>
      </q-card-section>
    </q-card>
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
    .post('/auth/admin-login', {
      username: username.value,
      password: password.value,
      remember_me: rememberMe.value,
    })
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
</script>
