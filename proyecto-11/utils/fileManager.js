const fs = require("fs");

class FileManager {
    static read(path) {
        if (!fs.existsSync(path)) return [];
        return JSON.parse(fs.readFileSync(path, "utf8"));
    }

    static save(path, data) {
        fs.writeFileSync(path, JSON.stringify(data, null, 2));
    }
}

module.exports = FileManager;
