import fs from "fs";

export const readJSON = (path: string) => {
    return JSON.parse(fs.readFileSync(path, "utf-8"));
};

export const writeJSON = (path: string, data: any) => {
    fs.writeFileSync(path, JSON.stringify(data, null, 2));
};