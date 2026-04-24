import chalk from "chalk";
import fs from "fs";
import os from "os";

console.log(chalk.blue("1.platform:" + process.platform));
const data = fs.readFileSync("config.json", "utf-8");
const config = JSON.parse(data);

console.log(chalk.yellow("2.config loaded:" + config.name));

const saveReport = new Promise((resolve, reject) => {
    const ram = os.totalmem();
    fs.writeFile("report.txt", "RAM: " + ram, (err) => {
        if (err) reject (err);
        else resolve("Report saved with RAM: " + ram);
    });
});
saveReport
.then((massage) => {
    console.log(chalk.green("Sucess: " + massage));
})
.catch((err) => {
    console.log(chalk.red("Failed: " + err.message));
});

console.log(chalk.grey("4. i run without no report"))
