const express = require('express');
const app = express();
const port = 3000;

// Sample JSON Records
const dishes = [
  { type: 'Adobo', province: 'Pampanga', price: 120 },
  { type: 'Laing', province: 'Bicol', price: 100 },
  { type: 'Bagnet', province: 'Ilocos', price: 150 },
  { type: 'Kinilaw', province: 'Cebu', price: 130 },
  { type: 'Paksiw na Isda', province: 'Batangas', price: 90 },
];

// 1. Route to display all records
app.get('/dishes', (req, res) => {
  res.json(dishes);
});

// 2. Route to display specific record based on dish type
app.get('/dishes/:type', (req, res) => {
  const dishType = req.params.type.toLowerCase();
  const dish = dishes.find((d) => d.type.toLowerCase() === dishType);

  if (dish) {
    res.json(dish);
  } else {
    res.json({ message: 'Record not found' });
  }
});

// 3. Handle undefined routes
app.use((req, res) => {
  res.status(404).json({ message: 'Record not found' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
