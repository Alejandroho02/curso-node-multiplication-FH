import { CreateTable } from "../domain/use-Cases/create-table.use-case";
import { SaveFile } from "../domain/use-Cases/save-file.use-case";

interface runOptions {
  base: number;
  limit: number;
  show: boolean;
  name: string;
  destination: string;
}

export class serverApp {

  static run({ base, limit, show, name, destination  }: runOptions) {
    console.log("server runnung");

    const table = new CreateTable()
    .execute({ base, limit });

    const wasCreate = new SaveFile()
    .execute({
        fileContent: table, 
        fileName: name,
        destination: destination 
    });
    
    if (show) {
      console.log(table);
    }

    (wasCreate)
    ? console.log("File create!")
    : console.log("file not created")
  }

}
