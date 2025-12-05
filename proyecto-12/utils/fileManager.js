const fs = require("fs");
const path = require("path");

class FileManager {
    constructor(filePath) {
        this.filePath = path.join(__dirname, "..", filePath);
    }

    read() {
        const data = fs.readFileSync(this.filePath, "utf8");
        return JSON.parse(data);
    }

    write(data) {
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), "utf8");
    }
}

module.exports = FileManager;
