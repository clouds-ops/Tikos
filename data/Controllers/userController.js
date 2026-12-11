const {getDb, getNextId} = requires('..data/store');

function getAllUsers(req, res) {
    const db = getDb();
    res.json(db.users);
}

function getUserById(req, res) {
    const db = getDb();
    const userId = Number (req.params.id);
    const user = db.users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
}

function createUser(req, res) {
    const db = getDb();
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    const exists = db.users.find(u => u.email === email);
    if(exists) {
        return res.status(400).json({ errorMessage: 'Email already exists' });
    }
    const newUser = {
        id:getNextId(db.users),
        name: name,
        email: email
    };
    db.users.push(newUser);
    res.status(201).json(newUser);
}

function updateUser(req, res) {
    const db = getDb();
    const userId = Number(req.params.id);
    const { name, email } = req.body;
    const user = db.users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    if(name)
    user.name = name;
    if(email)
    user.email = email;
    res.json(user);
}

function deleteUser(req, res) {
    const db = getDb();
    const userId = Number(req.params.id);
    const userIndex = db.users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    db.users.splice(userIndex, 1);
    res.json({ message: 'User deleted successfully' });
}
module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
