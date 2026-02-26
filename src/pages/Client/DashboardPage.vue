<template>
  <div class="q-pa-md row items-start q-gutter-md">
    <q-card class="my-card bg-primary text-white text-center full-width">
      <q-card-section>
        <div class="text-h6">Client Dashboard</div>
      </q-card-section>
      <!-- <q-separator dark /> -->

      <q-card-section>
        <div class="text-subtitle2">
          <!-- {{ userStore }} -->
          Account Holder: {{ userStore.user.username }}<br />
          <!-- Saving Account : {{ memberSavingAccount?.AccountNumber }} -->
        </div>
      </q-card-section>

      <q-separator dark />
      </q-card>
  </div>
  
</template>
<script setup lang="ts">
import { useUserStore } from 'stores/user-store';
import { onMounted, ref, watch } from 'vue';
import { useBackendFind } from 'src/composibles/use-backend-find';
const userStore = useUserStore();
const memberSavingAccount = ref([]);
const memberDepositAccount = ref([]);
const memberLoanAccount = ref([]);
const slide = ref('FD');
const autoplay = ref(true);
// Computed Property for Calculated Balance
const balance = ref(0);

const { findOne, findAll } = useBackendFind('qnatk');

// Fetch Data on Component Mount
// onMounted(async () => {
//   //   // Fetch Saving Account Data
//   const { data: savingData } = await findOne('SavingAccount', {
//     attributes: [
//       'id',
//       'AccountNumber',
//       'scheme_name',
//       'scheme_type',
//       'scheme_sub_type',
//       'ActiveStatus',
//       'branch_id',
//       'account_type',
//       'MaturedStatus',
//       'Group',
//       'OpeningBalanceCr',
//       'OpeningBalanceDr',
//       'CurrentBalanceCr',
//       'CurrentBalanceDr',
//     ],
//     where: {
//       member_id: userStore.user.id,
//       ActiveStatus: true,
//       account_type: 'Saving',
//       scheme_json: {
//         is_security: 0,
//       },
//     },
//   });
//   memberSavingAccount.value = savingData.value;
//   balance.value =
//     memberSavingAccount.value?.OpeningBalanceCr +
//     memberSavingAccount.value?.CurrentBalanceCr -
//     memberSavingAccount.value?.OpeningBalanceDr -
//     memberSavingAccount.value?.CurrentBalanceDr;
//   console.log('savingAccountData', memberSavingAccount);
//   console.log('balance.value', balance);
//   // Fetch Deposit Account Data
//   const { data: depositAccountData } = await findAll('Account', {
//     attributes: [
//       'id',
//       'AccountNumber',
//       'scheme_name',
//       'scheme_type',
//       'scheme_sub_type',
//       'ActiveStatus',
//       'branch_id',
//       'account_type',
//       'MaturedStatus',
//       'Group',
//       'OpeningBalanceCr',
//       'OpeningBalanceDr',
//       'CurrentBalanceCr',
//       'CurrentBalanceDr',
//     ],
//     where: {
//       member_id: userStore.user.id,
//       ActiveStatus: true,
//       // account_type: {
//       //   $notIn: ['Loan'],
//       // },
//     },
//   });
//   memberDepositAccount.value = depositAccountData.value;
//   // Fetch Loan Account Data
//   //   const { data: loanAccountData } = await findAll('LoanAccount', {
//   //     attributes: [
//   //       'id',
//   //       'AccountNumber',
//   //       'scheme_name',
//   //       'scheme_type',
//   //       'scheme_sub_type',
//   //       'ActiveStatus',
//   //       'branch_id',
//   //       'account_type',
//   //       'MaturedStatus',
//   //       'Group',
//   //       'OpeningBalanceCr',
//   //       'OpeningBalanceDr',
//   //       'CurrentBalanceCr',
//   //       'CurrentBalanceDr',
//   //     ],
//   //     where: {
//   //       member_id: userStore.user.id,
//   //       ActiveStatus: true,
//   //     },
//   //   });
//   //   memberLoanAccount.value = loanAccountData.value;
// });
</script>

<style scoped>
.full-width {
  margin-left: 16px !important;
}
</style>
