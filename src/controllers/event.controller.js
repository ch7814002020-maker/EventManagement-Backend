const service = require('../services/event.service');
exports.list = async (req, res) => res.json({ success: true, ...await service.list(req.validated.query) });
exports.get = async (req, res) => res.json({ success: true, data: await service.get(req.validated.params.id) });
exports.create = async (req, res) => {
  const data = await service.create(req.validated.body);
  res.location(`/api/events/${data.id}`).status(201).json({ success: true, message: 'Event created', data });
};
exports.update = async (req, res) => res.json({ success: true, message: 'Event updated', data: await service.update(req.validated.params.id, req.validated.body) });
exports.publish = async (req, res) => res.json({ success: true, message: 'Event published', data: await service.changeStatus(req.validated.params.id, 'published') });
exports.unpublish = async (req, res) => res.json({ success: true, message: 'Event unpublished', data: await service.changeStatus(req.validated.params.id, 'draft') });
