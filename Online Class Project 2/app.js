import { checkOrder } from "./printer.js";
import chalk from "chalk";

const main = async () => {
  try {
    console.log(chalk.yellow("checking your order..."));
    const { id, item, status } = await checkOrder();
    console.log(chalk.green("Done " + id + "  | " + item + "  | " + status));
  } catch (err) {
    console.log(chalk.red("Error: " + err.message));
  } finally {
    console.log(chalk.grey("System done."));
  }
};

main();
