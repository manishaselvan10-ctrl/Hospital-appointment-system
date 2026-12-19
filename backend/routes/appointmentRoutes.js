const express = require('express');
const router = express.Router();

const Appointment = require('../models/Appointment');


// BOOK APPOINTMENT
router.post('/', async (req, res) => {

    try {

        console.log("Received Data:", req.body);

        const appointment = new Appointment(req.body);

        await appointment.save();

        res.status(201).json({
            message: "Appointment Booked Successfully!",
            appointment: appointment
        });

    } catch (error) {

        console.log("Booking Error:", error.message);

        res.status(400).json({
            message: error.message
        });

    }

});


// GET APPOINTMENTS
router.get('/', async (req, res) => {

    try {

        const appointments = await Appointment.find();

        res.json(appointments);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// CANCEL APPOINTMENT
router.delete('/:id', async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndDelete(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment Not Found"
            });
        }

        res.json({
            message: "Appointment Cancelled Successfully!"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;