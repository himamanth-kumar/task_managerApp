import AppError from '../utils/app-error.js';

const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const message = error.details
        .map((detail) => detail.message)
        .join(', ');

      return next(
        new AppError(message, 400, 'VALIDATION_ERROR')
      );
    }

    if (source === 'query') {
      req.validatedQuery = value;
    } else {
      req[source] = value;
    }

    return next();
  };
};

export default validate;