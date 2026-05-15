const input = document.getElementById("input");
const output = document.getElementById("output");

input.addEventListener("input", () => {
  if (input.value.length > 0) {input.placeholder = ""}
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 120) + "px";
})

import { commands } from "./commands.js";

function print(text, color) {
  const line = document.createElement("div");
  if (color) {
    line.style.color = color;
  };
  line.textContent = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

let revertTimer;
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    const value = input.value.trim();
    if (value === "") return;
    print("> " + value);

    if (commands[value]) {
      print(commands[value](), '#ffffff');
    } else {
      print("command not found", '#ff2b00');
    }

    input.value = "";
    input.style.height = "auto";
  }
});
