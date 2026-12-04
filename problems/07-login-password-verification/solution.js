async function verifyPassword(enteredPassword, storedHash, bcrypt) {
  return bcrypt.compare(enteredPassword, storedHash);
}

module.exports = { verifyPassword };
