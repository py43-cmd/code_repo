function getHttpStatus(error) {
  if (error && error.statusCode === 409) {
    return 409;
  }

  return 500;
}

module.exports = { getHttpStatus };
