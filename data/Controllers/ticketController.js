const {getDb, getNextId} = requires('../data/store');

function getBookedCount(eventId) {
    const db = getDb();
    return db.tickets
    .filter(ticket => ticket.eventId === eventId)
    .reduce((count, ticket) => count + ticket.quantity, 0); 
}

function getAllTickets(req, res) {
    const db = getDb();
    res.json(db.tickets);
}

function getTicketById(req, res) {
    const db = getDb();
    const ticketId = Number(req.params.id);
    const ticket = db.tickets.find(t => t.id === ticketId);
    if (!ticket) {
        return res.status(404).json({ error: 'Ticket not found' });
    }
    res.json(ticket);
}

function createTicket(req, res) {
    const db = getDb();
    const { eventId, userId, quantity } = req.body;
    if (userId === undefined || eventId === undefined || quantity === undefined) {
        return res.status(400).json({ error: 'Event ID, user ID, and quantity are required' });
    }

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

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
