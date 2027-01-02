import { request } from '../accountApi';
import type { AdminMail, AdminPayments, AdminPerson, AdminUsers } from './types';

export const fetchAdminUsers = () => request<AdminUsers>('GET', '/api/me?resource=admin-users');
export const fetchAdminPayments = () => request<AdminPayments>('GET', '/api/me?resource=admin-payments');
export const fetchAdminPeople = async () => (await request<{ people: AdminPerson[] }>('GET', '/api/me?resource=admin-people')).people;
export const fetchAdminMails = async () => (await request<{ mails: AdminMail[] }>('GET', '/api/me?resource=admin-mails')).mails;
