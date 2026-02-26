import { useQuasar } from 'quasar';
// import AccountDetails from 'pages/Admin/Accounts/AccountDetails.vue';
// import MemberDetails from 'pages/Admin/Member/MemberDetails.vue';
// import AgentNameDisplayVue from 'src/components/grid-components/AgentNameDisplay.vue';
// import AgentDetails from 'src/pages/Admin/Agent/AgentDetails.vue';
// import DealerDetails from 'src/pages/Admin/Dealer/DealerDetails.vue';
// import EmployeeDetails from 'src/pages/Admin/Employee/EmployeeDetails.vue';
// import SchemeDetails from 'src/pages/Admin/Schemes/SchemeDetails.vue';
// import VoucherDetails from 'components/Digging/VoucherDetails.vue';
// import BalanceSheetAccounts from 'components/Digging/BalanceSheetAccountsListDialog.vue';
// import AccountListAdvanced from 'components/Digging/AccountsListAdcancedDialog.vue';
// import showAccountAdvancedCollection from 'components/Digging/AccountsListAdvancedCollectionDialog.vue';
// import EmployeeRequestList from 'components/Digging/EmployeeRequestList.vue';
// import TdsDetailsList from 'src/pages/Admin/Reports/Account/TdsDetailsList.vue';
// import PANDLSheetAccountsListDialog from 'src/components/Digging/PANDLSheetAccountsListDialog.vue';

export function useDigging() {
  const $q = useQuasar();
  // const showAccountDetails = (
  //   id: number,
  //   fromDate?: string,
  //   toDate?: string,
  // ) => {
  //   $q.dialog({
  //     component: AccountDetails,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       id,
  //       fromDate,
  //       toDate,
  //     },
  //   });
  // };

  // const showMemberDetails = (id: number, showDepositAccount: boolean) => {
  //   $q.dialog({
  //     component: MemberDetails,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       id,
  //       showDepositAccount,
  //     },
  //   });
  // };
  // const showAgentDetails = (id: number) => {
  //   $q.dialog({
  //     component: AgentDetails,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       id,
  //     },
  //   });
  // };
  // const showDealerDetails = (id: number) => {
  //   $q.dialog({
  //     component: DealerDetails,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       id,
  //     },
  //   });
  // };
  // const showEmployeeDetails = (id: number) => {
  //   $q.dialog({
  //     component: EmployeeDetails,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       id,
  //     },
  //   });
  // };

  // const showSchemeDetails = (id: number) => {
  //   $q.dialog({
  //     component: SchemeDetails,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       id,
  //     },
  //   });
  // };

  // const showVoucherDetails = (
  //   transaction_id: number,
  //   showReceiptBtn: boolean,
  // ) => {
  //   $q.dialog({
  //     component: VoucherDetails,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       transaction_id,
  //       showReceiptBtn,
  //     },
  //   });
  // };

  // const showAccountList = (
  //   branchId: number | undefined,
  //   schemeId: number | undefined,
  //   schemeGroup: string[] | undefined,
  //   fromDate: string | undefined,
  //   toDate: string | undefined,
  //   PAndLGroup: string | undefined | string[],
  // ) => {
  //   $q.dialog({
  //     component: BalanceSheetAccounts,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       branchId,
  //       schemeId,
  //       schemeGroup,
  //       PAndLGroup,
  //       fromDate,
  //       toDate,
  //     },
  //   });
  // };
  // const showPANDLAccountList = (
  //   branchId: number | undefined,
  //   schemeId: number | undefined,
  //   schemeGroup: string[] | undefined,
  //   fromDate: string | undefined,
  //   toDate: string | undefined,
  //   PAndLGroup: string | undefined | string[],
  // ) => {
  //   $q.dialog({
  //     component: PANDLSheetAccountsListDialog,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       branchId,
  //       schemeId,
  //       schemeGroup,
  //       PAndLGroup,
  //       fromDate,
  //       toDate,
  //     },
  //   });
  // };
  // const showAccountListAdvanced = (
  //   where: object,
  //   reportPage: boolean,
  //   includesTr = true,
  // ) => {
  //   $q.dialog({
  //     component: AccountListAdvanced,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       where,
  //       reportPage,
  //       includesTr,
  //     },
  //   });
  // };
  // const showAccountListAdvancedCollection = (
  //   whereAccount: object,
  //   whereAccountTrRows: object,
  // ) => {
  //   $q.dialog({
  //     component: showAccountAdvancedCollection,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       whereAccount,
  //       whereAccountTrRows,
  //     },
  //   });
  // };
  // const showEmployeeRequestList = (where: object, reportPage: boolean) => {
  //   $q.dialog({
  //     component: EmployeeRequestList,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       where,
  //       reportPage,
  //     },
  //   });
  // };
  // const showTdsDetailsList = (where: object, reportPage: boolean) => {
  //   $q.dialog({
  //     component: TdsDetailsList,
  //     // props forwarded to your custom component
  //     componentProps: {
  //       where,
  //       reportPage,
  //     },
  //   });
  // };

  // return {
  //   showAccountDetails,
  //   showMemberDetails,
  //   showAgentDetails,
  //   showDealerDetails,
  //   showEmployeeDetails,
  //   showSchemeDetails,
  //   showVoucherDetails,
  //   showAccountList,
  //   showAccountListAdvanced,
  //   showAccountListAdvancedCollection,
  //   showEmployeeRequestList,
  //   showTdsDetailsList,
  //   showPANDLAccountList,
  // };
}
