const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "posts.json");

exports.readJSON = () => {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
};

exports.writeJSON = (content) => {
    fs.writeFileSync(filePath, JSON.stringify(content, null, 2));
};
