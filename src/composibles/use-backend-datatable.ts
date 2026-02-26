import { api } from 'boot/axios';
import { useDatatable } from 'components/qnatk/composibles/use-datatable';
import { TransformedSortOption } from 'components/qnatk/QnatkListDTO';
import { useUserStore } from 'stores/user-store';
// import { formatDate } from './formatDate'; // Import the formatDate function

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useBackendDataTable<T extends Record<string, any> = any>(
  baseModel: string,
  transformSortBy: (sortBy: string) => string | TransformedSortOption = (
    sortBy,
  ) => sortBy,
) {
  const userStore = useUserStore();
  const returns = useDatatable<T>(api, baseModel, 'qnatk', transformSortBy);

  console.log('userStore.user', userStore.user);
  console.log('process.env.SUPER_USER', process.env.SUPER_USER);

  const roleName = userStore.user?.qRole?.name;
  const superUser = process.env.SUPER_USER;

  if (roleName && superUser && roleName.toLocaleLowerCase() !== superUser) {
    returns.callBacks.aclCan = userStore.can;
  }

  // // Use the formatDate function to format date fields
  // returns.callBacks.rowIterator = (row: T) => {
  //   const dateKeys = ['created_at', 'updated_at', 'createdAt', 'updatedAt'];
  //   dateKeys.forEach((key: string) => {
  //     if (key in row && row[key as keyof T]) {
  //       row[key as keyof T] = formatDate(
  //         row[key as keyof T],
  //         false
  //       ) as T[keyof T];
  //     }
  //   });
  //   return row;
  // };

  return returns;
}
