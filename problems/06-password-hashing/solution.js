async function hashPassword(password, bcrypt, rounds = 12) {
  return bcrypt.hash(password, rounds);
}

module.exports = { hashPassword };
