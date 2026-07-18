const fs = require('node:fs/promises');

const filename = './db.json';

let data = [];

const fileDb = {
    async init() {
        try {
            const file = await fs.readFile(filename, 'utf8');
            data = JSON.parse(file);
        } catch {
            data = [];
        }
    },

    getMessages() {
        return data;
    },

    async addMessage(message) {
        data.push(message);
        await fs.writeFile(filename, JSON.stringify(data, null, 2));
    }
};

module.exports = fileDb;