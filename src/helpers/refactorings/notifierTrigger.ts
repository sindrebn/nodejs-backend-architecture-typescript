import { NotificationRepository, Notifier } from './notifier';

const notifier = new Notifier(new NotificationRepository());

notifier.notifyUser('1337', 'Velkommen som ny bruker');
notifier.notifyUser('42', 'Velkommen som ny bruker');

const allUsers = ['1337', '42'];
notifier.notifyUsers(allUsers, 'Varsel om nedetid');
