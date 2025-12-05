
const FileManager = require("../utils/fileManager");
const roomsPath = "./data/rooms.json";

class RoomsController {
    static getRooms(req, res) {
        const rooms = FileManager.read(roomsPath);
        res.json(rooms);
    }

    static getRoom(req, res) {
        const rooms = FileManager.read(roomsPath);
        const room = rooms.find(r => r.id === req.params.id);
        if (!room) return res.status(404).json({ message: "Habitación no encontrada" });
        res.json(room);
    }

    static updateStatus(roomId, status) {
        const rooms = FileManager.read(roomsPath);
        const index = rooms.findIndex(r => r.id === roomId);
        if (index === -1) return;
        rooms[index].status = status;
        FileManager.save(roomsPath, rooms);
    }
}

module.exports = RoomsController;

