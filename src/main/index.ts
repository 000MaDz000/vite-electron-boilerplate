import { app } from "electron";
import { createMainWindow } from "./utils";

app.whenReady().then(() => {
    createMainWindow();
});
