async function registerUser(User, data) {
  const existingUser = await User.findOne({ email: data.email });

  if (existingUser) {
    const error = new Error('Email already registered');
    error.statusCode = 409;
    throw error;
  }

  return User.create(data);
}

module.exports = { registerUser };
