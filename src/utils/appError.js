export const appError = (message, statusCode = 500, errors = undefined) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.errors = errors;
  return error;
};