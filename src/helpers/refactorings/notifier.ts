export type Notification = {
  recipientId: string;
  message: string;
  type: NotificationType;
};

export type NotificationType = 'INFO' | 'WARNING';

export class NotificationRepository {
  save(notification: Notification): void {}
}

export class Notifier {
  constructor(private readonly repository: NotificationRepository) {}

  notifyUser(recipientId: string, message: string) {
    const notification: Notification = {
      recipientId: recipientId,
      message: message,
      type: 'INFO',
    };
    this.repository.save(notification);
  }

  notifyUsers(recipientIds: string[], message: string) {
    for (const id of recipientIds) {
      this.notifyUser(id, message);
    }
  }
}
