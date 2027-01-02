import { json, notFound, requireAdmin } from '../http.js';
import { adminMails } from '../mailLog.js';
import { adminPayments } from './payments.js';
import { adminPeople } from './people.js';
import { adminUsers } from './users.js';

/** The data of the admin panel (Spec "Панель администратора"). The panel only reads. Whoever is not the administrator gets a 404, as if it did not exist. */
export const adminGet = async (req: Request, params: URLSearchParams): Promise<Response> => {
  if (!(await requireAdmin(req))) return notFound();
  if (params.get('resource') === 'admin-users') return json(await adminUsers());
  if (params.get('resource') === 'admin-payments') return json(await adminPayments());
  if (params.get('resource') === 'admin-people') return json({ people: await adminPeople() });
  if (params.get('resource') === 'admin-mails') return json({ mails: await adminMails() });
  return notFound();
};
