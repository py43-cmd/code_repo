function countActiveUsers(activities, currentTime, windowSeconds = 300) {
  const activeUsers = new Set();

  for (const activity of activities) {
    const age = currentTime - activity.timestamp;

    if (age >= 0 && age <= windowSeconds) {
      activeUsers.add(activity.userId);
    }
  }

  return activeUsers.size;
}

module.exports = { countActiveUsers };
