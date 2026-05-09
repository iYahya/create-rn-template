import { useToastContext } from '@shared/components/AppToast/ToastProvider';

type UseToastReturn = ReturnType<typeof useToastContext>;

export const useToast = (): UseToastReturn => useToastContext();
