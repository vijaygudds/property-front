import { useBackendFind } from 'src/composibles/use-backend-find';
import { useUserStore } from 'stores/user-store';

const { findOne } = useBackendFind('qnatk');

export function useAccountFinder() {
  const userStore = useUserStore();

  const findAccount = async (accountNumber: string) => {
    return await findOne('accounts', {
      attributes: ['id', 'AccountNumber'],
      where: {
        AccountNumber: accountNumber,
      },
    });
  };

  // const findBranchCashAccount = async (branchId: number) => {
  //   return await findOne('Account', {
  //     attributes: ['id', 'AccountNumber'],
  //     where: {
  //       branch_id: userStore.user.branch_id,
  //       AccountNumber: userStore.user.branch.Code + 'Cash Account',
  //     },
  //   });
  // };

  // const findCurrentBranchCashAccount = async () => {
  //   return await findOne('Account', {
  //     attributes: ['id', 'AccountNumber'],
  //     where: {
  //       branch_id: userStore.user.branch_id,
  //       AccountNumber: userStore.user.branch.Code + ' Cash Account',
  //     },
  //   });
  // };

  // return { findAccount, findBranchCashAccount, findCurrentBranchCashAccount };
}
