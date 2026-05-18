const API = "http://localhost:8000";

let mands = "help: get this help output.\nmenu: summon cursor interactable menu for the pages\nclear: clear the terminal screen.\nsend <msg>: send a chat message\nchat: view all chat messages";

export const commands = {
  help: () => "WELCOME to headspace_v.1.0\nyou can pass all the commands through the input field.\nThe whole website can be interacted with the input field alone.\n\navailable commands:\n\n" + mands,
  clear: () => {},  // placeholder - actual clear is in main.js

  send: async (msg) => {
    if (!msg) return "usage: send <your message>";
    const res = await fetch(API + "/messages", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({username: "manas", content: msg}),
    });
    const data = await res.json();
    return "sent: " + data.content;
  },

  chat: async () => {
    const res = await fetch(API + "/messages");
    const msgs = await res.json();
    if (msgs.length === 0) return "no messages yet";
    return msgs.map(m => `[${m.username}] ${m.content}`).join("\n");
  },
};
