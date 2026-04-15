import { yarg } from "./config/plugins/yargs.plugin";
import { serverApp } from "./Presentation/server-app";

(async () => {
  await main();
})();

async function main() {
  const {
    b: base,
    l: limit,
    s: show,
    n: Filename,
    d: destination,
  } = await yarg;
  serverApp.run({
    base: base,
    limit: limit,
    show: show,
    destination: destination,
    name: Filename,
  });
}
