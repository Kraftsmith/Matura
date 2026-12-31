import { request } from '../accountApi';
import type { AdminPayments, AdminUsers } from './types';

export const fetchAdminUsers = () => request<AdminUsers>('GET', '/api/me?resource=admin-users');
export const fetchAdminPayments = () => request<AdminPayments>('GET', '/api/me?resource=admin-payments');
