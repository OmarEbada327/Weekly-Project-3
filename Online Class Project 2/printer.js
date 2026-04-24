import fs from "fs";
import chalk from "chalk";

export const checkOrder = async () => {
  console.log(chalk.blue(".Reading order..."));
  const raw = fs.readFileSync("order.json", "utf-8");
  const order = JSON.parse(raw);

  const updated = { ...order, status: "shipped" };

  console.log(chalk.blue("writing update..."));

  fs.writeFileSync("order.json", JSON.stringify(updated, null, 2));
  return updated;
};
