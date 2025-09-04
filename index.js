const { program } = require("commander");
const {
  listContacts,
  getContactById,
  removeContact,
  addContact,
} = require("./contacts");

program
  .requiredOption("-a, --action <type>", "choose action: list|get|add|remove")
  .option("-i, --id <id>", "contact id")
  .option("-n, --name <name>", "contact name")
  .option("-e, --email <email>", "contact email")
  .option("-p, --phone <phone>", "contact phone");

program.parse(process.argv);
const argv = program.opts();

async function invokeAction({ action, id, name, email, phone }) {
  try {
    switch (action) {
      case "list": {
        const contacts = await listContacts();
        console.table(contacts);
        break;
      }
      case "get": {
        const contact = await getContactById(id);
        console.log(contact);
        break;
      }
      case "add": {
        const newContact = await addContact(name, email, phone);
        console.log(newContact);
        break;
      }
      case "remove": {
        const removed = await removeContact(id);
        console.log(removed);
        break;
      }
      default:
        console.warn("Unknown action type. Use: list|get|add|remove");
    }
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

invokeAction(argv);
