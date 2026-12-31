import { request } from '../accountApi';
import type { AdminUsers } from './types';

export const fetchAdminUsers = () => request<AdminUsers>('GET', '/api/me?resource=admin-users');
