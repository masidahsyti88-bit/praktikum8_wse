import fs from 'fs';
import path from 'path';

const base = path.resolve('src/data');

const read = (file) =>
    JSON.parse(fs.readFileSync(path.join(base, file)));

const write = (file, data) =>
    fs.writeFileSync(path.join(base, file), JSON.stringify(data, null, 2));

export { read, write };