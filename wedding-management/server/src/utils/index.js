module.exports = {
  generateRandomString: (length = 10) => Math.random().toString(36).substring(2, 2 + length),
};
