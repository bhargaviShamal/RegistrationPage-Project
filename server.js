const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index', { pageTitle: 'User Registration Form' });
});

app.post('/submit', (req, res) => {
    const { username, password, email } = req.body;

    if (!username || !password || !email) {
        return res.status(400).send('Error: Username, password, and email are required.');
    }

    res.render('confirmation', {
        pageTitle: 'Submission Confirmed!',
        submittedUsername: username,
        submittedEmail: email,
        submittedPassword: password, // <-- THIS IS THE FIX
        submissionTime: new Date().toLocaleTimeString(),
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop.');
});