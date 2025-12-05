
const { v4: uuidv4 } = require("uuid");
const FileManager = require("../utils/fileManager");
const RoomsController = require("./roomsController");

const roomsPath = "./data/rooms.json";
const bookingsPath = "./data/bookings.json";

class BookingsController {

    static getBookings(req, res) {
        const bookings = FileManager.read(bookingsPath);
        res.json(bookings);
    }

    static createBooking(req, res) {
        const { roomId, guest, checkIn, checkOut, adults, children, paymentMethod } = req.body;

        const bookings = FileManager.read(bookingsPath);
        const rooms = FileManager.read(roomsPath);

        // 1. Validar habitación
        const room = rooms.find(r => r.id === roomId);
        if (!room) return res.status(404).json({ message: "Habitación no existe" });

        if (room.status !== "available")
            return res.status(400).json({ message: "Habitación no disponible" });

        // 2. Calcular noches
        const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
        const totalAmount = nights * room.price;

        // 3. Crear reserva
        const newBooking = {
            id: uuidv4(),
            roomId,
            guest,
            checkIn,
            checkOut,
            nights,
            adults,
            children,
            totalAmount,
            advancePayment: req.body.advancePayment ?? 0,
            status: "confirmed",
            specialRequests: req.body.specialRequests ?? "",
            bookingDate: new Date().toISOString(),
            checkInTime: null,
            checkOutTime: null,
            paymentMethod,
            notes: req.body.notes ?? ""
        };

        bookings.push(newBooking);
        FileManager.save(bookingsPath, bookings);

        // 4. Marcar habitación como ocupada
        RoomsController.updateStatus(roomId, "occupied");

        res.json({ message: "Reserva creada", booking: newBooking });
    }

    static cancelBooking(req, res) {
        const { id } = req.params;

        const bookings = FileManager.read(bookingsPath);
        const booking = bookings.find(b => b.id === id);
        if (!booking) return res.status(404).json({ message: "Reserva no encontrada" });

        booking.status = "cancelled";
        FileManager.save(bookingsPath, bookings);

        RoomsController.updateStatus(booking.roomId, "available");

        res.json({ message: "Reserva cancelada" });
    }
}

module.exports = BookingsController;
