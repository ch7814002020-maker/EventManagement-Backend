const ref = name => ({ $ref: `#/components/schemas/${name}` });
const id = { name: 'id', in: 'path', required: true, schema: { type: 'string', pattern: '^[a-fA-F0-9]{24}$' }, example: '64b123456789abcdef123456' };
const response = (description, schema) => ({ description, content: { 'application/json': { schema } } });
const errors = { 400: response('Invalid input', ref('Error')), 404: response('Event not found', ref('Error')), 500: response('Server error', ref('Error')) };
const body = { required: true, content: { 'application/json': { schema: ref('EventInput') } } };
const operation = (summary, opts = {}) => ({ tags: ['Events'], summary, ...(opts.id ? { parameters: [id] } : {}), ...(opts.body ? { requestBody: body } : {}), responses: { [opts.create ? 201 : 200]: response('Success', ref('EventResponse')), ...errors } });
const properties = {
  title: { type: 'string', minLength: 1, maxLength: 150, example: 'Technology Conference 2027' },
  description: { type: 'string', maxLength: 5000, example: 'Annual technology and networking event', default: '' },
  location: { type: 'string', minLength: 1, maxLength: 300, example: 'New Delhi Convention Centre' },
  startDate: { type: 'string', format: 'date-time', example: '2027-02-15T09:00:00+05:30' },
  endDate: { type: 'string', format: 'date-time', example: '2027-02-15T18:00:00+05:30', description: 'Must be later than startDate' },
  capacity: { type: 'integer', minimum: 1, maximum: Number.MAX_SAFE_INTEGER, nullable: true, default: null, example: 200 }
};
module.exports = {
  openapi: '3.0.3', info: { title: 'Event Management API', version: '1.0.0', description: 'Local development API. New events start in draft status. PUT replaces editable fields. Authentication is not implemented.' }, servers: [{ url: '/' }], tags: [{ name: 'Events' }],
  paths: {
    '/api/events': {
      get: { tags: ['Events'], summary: 'List all events', parameters: [
        { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 1000000, default: 1 } },
        { name: 'limit', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        { name: 'status', in: 'query', schema: { type: 'string', enum: ['draft', 'published'] } }
      ], responses: { 200: response('Paginated events', ref('EventList')), 400: errors[400], 500: errors[500] } },
      post: operation('Create event', { body: true, create: true })
    },
    '/api/events/{id}': { get: operation('Get event details', { id: true }), put: operation('Update event', { id: true, body: true }) },
    '/api/events/{id}/publish': { patch: operation('Publish event', { id: true }) },
    '/api/events/{id}/unpublish': { patch: operation('Unpublish event', { id: true }) }
  },
  components: { schemas: {
    EventInput: { type: 'object', additionalProperties: false, required: ['title', 'location', 'startDate', 'endDate'], properties },
    Event: { type: 'object', properties: { _id: { type: 'string' }, ...properties, status: { type: 'string', enum: ['draft', 'published'] }, publishedAt: { type: 'string', format: 'date-time', nullable: true }, createdAt: { type: 'string', format: 'date-time' }, updatedAt: { type: 'string', format: 'date-time' } } },
    EventResponse: { type: 'object', properties: { success: { type: 'boolean', example: true }, message: { type: 'string' }, data: ref('Event') } },
    EventList: { type: 'object', properties: { success: { type: 'boolean', example: true }, data: { type: 'array', items: ref('Event') }, pagination: { type: 'object', properties: Object.fromEntries(['page', 'limit', 'total', 'totalPages'].map(k => [k, { type: 'integer' }])) } } },
    Error: { type: 'object', properties: { success: { type: 'boolean', example: false }, message: { type: 'string' }, errors: { type: 'array', items: { type: 'object', properties: { field: { type: 'string' }, message: { type: 'string' } } } } } }
  } }
};
