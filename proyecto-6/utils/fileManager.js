import fs from "fs";
import path from "path";

const filePath = path.resolve("data/tickets.json");

export const readFile = () => {
    if (!fs.existsSync(filePath)) return [];
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data || "[]");
};

export const writeFile = (data) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};
