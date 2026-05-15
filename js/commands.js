let mands = "help: get this help output.\nmenu: summon cursor interactable menu for the pages\nclear: clear the terminal screen.";
export const commands = {
  help: () => "WELCOME to headspace_v.1.0\nyou can pass all the commands through the input field.\nThe whole website can be interacted with the input field alone.\n\navailable commands:\n\n" + mands,
  clear: () => {while (output.firstChild) output.firstChild.remove()},
};
