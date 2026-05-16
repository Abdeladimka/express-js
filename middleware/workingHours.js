module.exports = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 Sunday - 6 Saturday
  const hour = now.getHours();

  const isWorkingDay = day >= 1 && day <= 5; // Mon-Fri
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.send('<h1>Sorry, the website is only available during working hours (Mon-Fri 9-17)</h1>');
  }
};