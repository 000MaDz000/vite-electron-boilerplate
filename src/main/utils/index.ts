import { BrowserWindow } from "electron";
import { join } from "path";

export const loadMainWindowSource = (window: BrowserWindow) => {
    if (process.env.NODE_ENV === "development") {
        window.loadURL("http://localhost:5173");
    }
    else {
        window.loadFile(join(__dirname, "../renderer/index.html"));
    }
};


export const createMainWindow = () => {
    const window = new BrowserWindow();
    loadMainWindowSource(window);
}