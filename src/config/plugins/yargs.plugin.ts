import yargs from "yargs";
import { hideBin } from "yargs/helpers";

export const yarg = yargs(hideBin(process.argv))
  .option("b", {
    alias: "base",
    type: "number",
    demandOption: true,
    describe: "Multiplicacion table base",
  })
  .option("l", {
    alias: "Limit",
    type: "number",
    default: 10,
    describe: "Multiplicacion table limit",
  })
  .option("s", {
    alias: "show",
    type: "boolean",
    default: false,
    describe: "show Multiplicacion table ",
  })
  .option("n", {
    alias: "name",
    type: "string",
    default: "table",
    describe: "File name ",
  })
  .option("d", {
    alias: "destination",
    type: "string",
    default: "outputs",
    describe: "File destinations",
  })
  .check((argv, options) => {
    if (argv.b <= 1) throw "Error: base mus be greater than 0 ";

    return true;
  })
  .parseAsync();
