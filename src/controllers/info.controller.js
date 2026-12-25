export function getInfo(req, res) {
  res.json({
    data: {
      fullName: 'Kuatbay Merey',
      group: 'SE-2537',
      variant: 6,
      resource: 'courses',
      endpoints: [
        'GET /',
        'GET /api/courses',
        'GET /api/courses/:id',
        'POST /api/courses',
        'PUT /api/courses/:id',
        'PATCH /api/courses/:id',
        'DELETE /api/courses/:id',
      ],
    },
  });
}
