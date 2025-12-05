const fs = require('fs');
const path = require('path');

class FileManager {
    constructor(filePath) {
        this.filePath = path.join(__dirname, "..", filePath);
    }

    read() {
        if (!fs.existsSync(this.filePath)) return [];
        const data = fs.readFileSync(this.filePath, "utf8");
        return JSON.parse(data || "[]");
    }

    write(data) {
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    }
}

module.exports = FileManager;
