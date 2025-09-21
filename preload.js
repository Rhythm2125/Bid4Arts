const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
	title: "Bid4Arts",
	createNote: (data) => ipcRenderer.invoke('create-file', data)
})