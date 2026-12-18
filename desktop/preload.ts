import { contextBridge, ipcRenderer } from "electron";
import type { Request } from "./contract";

const request: Request = input => ipcRenderer.invoke("studiry:command", input);
contextBridge.exposeInMainWorld("studiry", { request });
