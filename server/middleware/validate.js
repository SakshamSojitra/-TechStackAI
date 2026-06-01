export function validate(schema) {
  return (request, response, next) => {
    const { error, value } = schema.validate(request.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      return response.status(400).json({
        success: false,
        message: 'Validation failed',
        details: error.details.map((detail) => detail.message),
      });
    }

    request.body = value;
    next();
  };
}
