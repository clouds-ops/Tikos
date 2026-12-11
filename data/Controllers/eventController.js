const { getDb, getNextId } = requires('../data/store');

function getAllEvents(req, res) {
    const db = getDb();
    res.json(db.events);
}

function getEventById(req, res) {
    const db = getDb();
    const eventId = Number(req.params.id);
    const event = db.events.find(e => e.id === eventId);
    if (!event) {
        return res.status(404).json({ error: 'Event not found' });
    }
    res.json(event);
}

function createEvent(req, res) {
    const db = getDb();
    const {title, venue, date, price, capacity } = req.body;

    if (!title || !venue || !date || !price || !capacity) {
        return res.status(400).json({ error: 'Title, venue, date, price, and capacity are required' });
    }

    if (typeof price !== 'number' || typeof capacity !== 'number') {
        return res.status(400).json({ error: 'Price and capacity must be numbers or integers' });
    }   
    if(typeof capacity !== 'number' || capacity <= 0) {
        return res.status(400).json({ error: 'Capacity must be a positive number or greater than zero' });
    }

    const newEvent = {
        id: getNextId(db.events),
        title,
        venue,
        date,
        price,
        capacity
    };
    db.events.push(newEvent);
    res.status(201).json(newEvent);
}

function updateEvent(req, res) {
    const db = getDb();
    const eventId = Number(req.params.id);
    const { title, venue, date, price, capacity } = req.body;
    const event = db.events.find(e => e.id === eventId);
    if (!event) {
        return res.status(404).json({ error: 'Event not found' });
    }
    if (title) event.title = title;
    if (venue) event.venue = venue;
    if (date) event.date = date;
    if (price) event.price = price;
    if (capacity) event.capacity = capacity;
    res.json(event);
}

function deleteEvent(req, res) {
    const db = getDb();
    const eventId = Number(req.params.id);
    const eventIndex = db.events.findIndex(e => e.id === eventId);
    if (eventIndex === -1) {
        return res.status(404).json({ error: 'Event not found' });
    }
    db.events.splice(eventIndex, 1);
    res.json({ message: 'Event deleted successfully' });
}

module.exports = {
    getAllEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent
};
