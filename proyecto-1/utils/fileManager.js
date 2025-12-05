const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

class FileManager {
    constructor(filename) {
        this.filePath = path.join(__dirname, '..', 'data', filename);
    }

    async leerDatos() {
        try {
            const data = await fs.readFile(this.filePath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async guardarDatos(data) {
        await fs.writeFile(this.filePath, JSON.stringify(data, null, 2));
    }

    async buscarPorId(id) {
        const data = await this.leerDatos();
        return data.find(item => item.id === id);
    }

    async crear(nuevoObj) {
        const data = await this.leerDatos();

        const newItem = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            ...nuevoObj
        };

        data.push(newItem);
        await this.guardarDatos(data);
        return newItem;
    }

    async actualizar(id, updates) {
        const data = await this.leerDatos();
        const index = data.findIndex(item => item.id === id);

        if (index === -1) return null;

        data[index] = { ...data[index], ...updates };
        await this.guardarDatos(data);

        return data[index];
    }

    async eliminar(id) {
        const data = await this.leerDatos();
        const filtered = data.filter(item => item.id !== id);
        const deleted = filtered.length !== data.length;

        if (deleted) await this.guardarDatos(filtered);

        return deleted;
    }
}

module.exports = FileManager;
