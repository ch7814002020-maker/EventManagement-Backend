const Event = require('../models/event.model');
function notFound() { return Object.assign(new Error('Event not found'), { status: 404 }); }
async function list({ page, limit, status }) {
  const filter = status ? { status } : {};
  const [data, total] = await Promise.all([
    Event.find(filter).sort({ createdAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Event.countDocuments(filter)
  ]);
  return { data, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
}
async function get(id) {
  const event = await Event.findById(id);
  if (!event) throw notFound();
  return event;
}
async function create(body) { return Event.create(body); }
async function update(id, body) {
  const event = await Event.findByIdAndUpdate(id, { $set: body }, { new: true, runValidators: true });
  if (!event) throw notFound();
  return event;
}
async function changeStatus(id, status) {
  // Atomic conditional update: repeated publication preserves the original timestamp.
  const event = await Event.findOneAndUpdate({ _id: id, status: { $ne: status } }, {
    $set: { status, publishedAt: status === 'published' ? new Date() : null }
  }, { new: true, runValidators: true });
  return event || get(id);
}
module.exports = { list, get, create, update, changeStatus };
