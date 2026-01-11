const loginAdmin = (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin@123') {
        res.json({
            _id: 'admin',
            name: 'Admin',
            token: 'admin-token-123'
        });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
};
module.exports = { loginAdmin };
