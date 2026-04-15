import fs from "fs";
import { yarg } from "./config/plugins/yargs.plugin";


const { } = yarg;

let outputMessage = '';


const headerMessage = `
===========================================
                Tabla de 5 
===========================================
`;
(async () => {

  const base = (await yarg).b;
  const limit = (await yarg).l;
  const show = (await yarg).s;


  for (let i = 1; i <= limit; i++) {
    outputMessage += `${base}` + " x " + i + " = " +` ${base * i}` + "\n";
  }
  if( show === true) {
    console.log(outputMessage)
  }

  outputMessage = headerMessage + outputMessage; 
  
  const outputPath = 'outputs';
  
  
  fs.mkdirSync(outputPath, {recursive: true});
  fs.writeFileSync(`${outputPath}/tabla-${base}.txt`, outputMessage);
  console.log("file create")
})()



