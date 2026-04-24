import fs from "fs";

export function readFileSyncWay(file) {
    return fs.readFileSync(file, "utf-8");
}

export function readFileAsyncWay(file, callback) {
    fs.readFile(file, "utf-8", (err, data) => {
        if (err) throw err;
        callback(data);
    })
}