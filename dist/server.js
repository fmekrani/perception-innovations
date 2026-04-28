"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const port = process.env.PORT ? Number(process.env.PORT) : 3000;
const publicDir = path_1.default.resolve(__dirname, "../public");
app.use(express_1.default.static(publicDir));
app.get("*", (_req, res) => {
    res.sendFile(path_1.default.join(publicDir, "index.html"));
});
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
