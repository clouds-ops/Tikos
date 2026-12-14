
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Event Ticketing System API is running', endpoints: '/api/users, /api/events, /api/tickets' });
});

const userRoutes = require('./routes/userRoutes');
const eventRoutes = require('./routes/eventRoutes');
const ticketRoutes = require('./routes/ticketRoutes');

const errorHandler =
require('./middleware/errorHandler');

app.use(express.json());

app.get('/',(req, res) => {
  res.status(200).json({
    message: 'welcome to the Event Ticketing System API'
  });
});

app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);


app.use((req, res) => {
  res.status(404).json({ message: 'Route not found: ' + req.originalUrl });
});


app.use(errorHandler);


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Users: http://localhost:3000/api/users');
  console.log('Events: http://localhost:3000/api/events');
  console.log('Tickets: http://localhost:3000/api/tickets');
});