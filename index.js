const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

function getUkraineTimeParts() {
  const timeString = new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Europe/Kyiv',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const [hours, minutes, seconds] = timeString.split(':').map(Number);

  // Converts a number (0-255) into an 8-bit binary string like "00010011"
  const to8Bit = (num) => num.toString(2).padStart(8, '0');

  return {
    hours: to8Bit(hours),
    minutes: to8Bit(minutes),
    seconds: to8Bit(seconds)
  };
}

// Returns Hours in 8-bit binary (e.g., 19 -> {"value":"00010011"})
app.get('/hours', (req, res) => {
  res.json({ value: getUkraineTimeParts().hours });
});

// Returns Minutes in 8-bit binary (e.g., 02 -> {"value":"00000010"})
app.get('/minutes', (req, res) => {
  res.json({ value: getUkraineTimeParts().minutes });
});

// Returns Seconds in 8-bit binary (e.g., 45 -> {"value":"00101101"})
app.get('/seconds', (req, res) => {
  res.json({ value: getUkraineTimeParts().seconds });
});

// Default route returns Minutes (or change to .hours / .seconds)
app.get('/', (req, res) => {
  res.json({ value: getUkraineTimeParts().minutes });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
