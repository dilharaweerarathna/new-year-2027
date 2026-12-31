// Countdown to midnight at the start of 1 January 2027 (Sri Lanka, UTC+05:30).
document.addEventListener('DOMContentLoaded', () => {
  const target = new Date('2027-01-01T00:00:00+05:30').getTime();
  const fields = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
  };
  const message = document.getElementById('countdown-message');
  const twoDigits = value => String(value).padStart(2, '0');

  function updateCountdown() {
    const remaining = target - Date.now();
    if (remaining <= 0) {
      Object.values(fields).forEach(field => field.textContent = '00');
      message.textContent = '🎉 Happy New Year 2027! A new beginning starts now.';
      document.dispatchEvent(new CustomEvent('newYearReached'));
      clearInterval(timer);
      return;
    }
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    fields.days.textContent = twoDigits(days);
    fields.hours.textContent = twoDigits(hours);
    fields.minutes.textContent = twoDigits(minutes);
    fields.seconds.textContent = twoDigits(seconds);
  }

  updateCountdown();
  const timer = setInterval(updateCountdown, 1000);
});
