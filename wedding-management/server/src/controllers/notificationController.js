const notificationService = require('../services/notificationService');

class NotificationController {
  async getNotifications(req, res, next) {
    try {
      const notifications = await notificationService.getUserNotifications(req.user.id);
      return res.status(200).json({ success: true, data: notifications });
    } catch (error) { next(error); }
  }

  async markAsRead(req, res, next) {
    try {
      const updated = await notificationService.markAsRead(req.params.id);
      return res.status(200).json({ success: true, data: updated });
    } catch (error) { next(error); }
  }
}

module.exports = new NotificationController();
