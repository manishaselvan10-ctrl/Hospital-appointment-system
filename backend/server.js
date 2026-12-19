const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const appointmentRoutes = require('./routes/appointmentRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Hospital Appointment Backend is Running!");
});

app.use('/api/appointments', appointmentRoutes);

const PORT = 5000;

const startServer = async () => {

    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

};

startServer();