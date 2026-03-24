import fs from "fs";

export const readJSON = <T>(path: string): T => {
    const data = fs.readFileSync(path, "utf-8");
    return data ? JSON.parse(data) : [];
};

export const writeJSON = <T>(path: string, data: T) => {
    fs.writeFileSync(path, JSON.stringify(data, null, 2));
};