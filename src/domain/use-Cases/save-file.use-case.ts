import fs from 'fs';

export interface SaveFileuUseCase {
    execute: (options: options) => boolean;
    
}

export interface options {
    fileContent: string;
    destination?: string;
    fileName: string;
}

export class SaveFile implements SaveFileuUseCase {

    constructor (

    ){}

    execute({fileContent, fileName = "table", destination = "outputs"}: options) : boolean {
             try {
                
                 fs.mkdirSync(destination, {recursive: true});
       
                 fs.writeFileSync(`${destination}/${fileName}.txt`, fileContent);
                 console.log("file create")
                 return true
             } catch (error) {
                return false
             }
    }

}