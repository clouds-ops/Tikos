const {getDb, getNextId} = require('../data/store');

function getBookedCount(eventId) {
    const db = getDb();
    return db.tickets
    .filter(ticket => ticket.eventId === eventId)
    .reduce((count, ticket) => count + ticket.quantity, 0); 
}

function getAllTickets(req, res) {
    const db = getDb();
    res.status(200).json(db.tickets);
}

function getTicketById(req, res) {
    const db = getDb();

    const ticketId = Number(req.params.id);

    const ticket = db.tickets.find(t => t.id === ticketId);
    if (!ticket) {
        return res.status(404).json({ error: 'Ticket not found' });
    }
    res.status(200).json(ticket);
}

function createTicket(req, res) {
    const db = getDb();
    const { userId, eventId, quantity } = req.body;

    const user = db.users.find(u => u.id === userId);
    if (userId === undefined || eventId === undefined || quantity === undefined) {
        return res.status(400).json({ error: 'Event ID, user ID, and quantity are required' });
    }
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
  const event = db.users.find(u => u.id === eventId);
    if (!eventId || !userId || !quantity) {
        return res.status(400).json({ error: 'Event ID, user ID, and quantity are required' });
    }

    if (typeof quantity !== 'number' || quantity <= 0) {
        return res.status(400).json({ error: 'Quantity must be a positive number' });
    }
    const ticketStatus = status || 'booked';
    if (ticketStatus !=='booked' && ticketStatus !== 'cancelled') {
        return res.status(400).json({ error: 'Invalid ticket status' });
    }  
    if (ticketStatus === 'booked') {
    const alreadyBooked = getBookedCount(Number(eventId));
    const remaining = event.capacity - alreadyBooked;
    if (quantity > remaining) {
      return res.status(400).json({
        message: `Not enough seats. Event capacity is ${event.capacity}, already booked ${alreadyBooked}, remaining ${remaining}, you requested ${quantity}`
      });
    }
  }
    const newTicket = {
        id: getNextId(db.tickets),
        eventId,
        userId,
        quantity
    };
    db.tickets.push(newTicket);
    res.status(201).json(newTicket);
}
function updateTicket(req, res) {
  const db = getDb();
  const id = Number(req.params.id);

  const ticket = db.tickets.find(t => t.id === id);
  if (!ticket) return res.status(404).json({ message: `Ticket with id ${id} not found` });

  const { userId, eventId, quantity, status } = req.body;

   if (userId !== undefined) {
    const user = db.users.find(u => u.id === Number(userId));
    if (!user) return res.status(404).json({ message: `User with id ${userId} not found` });
    ticket.userId = Number(userId);
  }
  if (eventId !== undefined) {
    const event = db.events.find(e => e.id === Number(eventId));
    if (!event) return res.status(404).json({ message: `Event with id ${eventId} not found` });
    ticket.eventId = Number(eventId);
  }
  if (quantity !== undefined) {
    if (typeof quantity !== 'number' || quantity <= 0) {
      return res.status(400).json({ message: 'quantity must be a number greater than 0' });
    }
   if (ticket.status === 'booked') {
      const event = db.events.find(e => e.id === ticket.eventId);
      const alreadyBookedWithoutThis = getBookedCount(ticket.eventId) - ticket.quantity;
      if (alreadyBookedWithoutThis + quantity > event.capacity) {
        return res.status(400).json({ message: `Update would exceed capacity. Remaining seats: ${event.capacity - alreadyBookedWithoutThis}` });
      }
    }
    ticket.quantity = quantity;
  }
  if (status !== undefined) {
    if (status !== 'booked' && status !== 'cancelled') {
      return res.status(400).json({ message: "status must be 'booked' or 'cancelled'" });
    }
    // If changing from cancelled to booked, check capacity again
    if (status === 'booked' && ticket.status === 'cancelled') {
      const event = db.events.find(e => e.id === ticket.eventId);
      const alreadyBooked = getBookedCount(ticket.eventId);
      if (alreadyBooked + ticket.quantity > event.capacity) {
        return res.status(400).json({ message: 'Cannot re-book, not enough seats left' });
      }
    }
    ticket.status = status;
  }

  res.status(200).json(ticket);
}

// DELETE /api/tickets/:id
function deleteTicket(req, res) {
  const db = getDb();
  const id = Number(req.params.id);

  const index = db.tickets.findIndex(t => t.id === id);
  if (index === -1) 
    return res.status(404).json({ message: `Ticket with id ${id} not found` });
  const deleted = db.tickets.splice(index, 1)[0];
  res.status(200).json({ 
    message: 'Ticket deleted', ticket: deleted });
}

module.exports = { 
  getAllTickets, 
  getTicketById, 
  createTicket, 
  updateTicket, 
  deleteTicket
 };