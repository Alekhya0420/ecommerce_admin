export function useTableLoading(isPending: boolean, isFetching: boolean) {
  return { initialLoading: isPending, refreshing: !isPending && isFetching };
}
