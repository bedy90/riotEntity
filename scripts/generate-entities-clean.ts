import { Project } from 'ts-morph';

import './common/logger';
import { logType } from './common/logger';
import { NamespaceIndexTypes } from './common/commonTypes';

import { InterfaceData } from './entities/interfaceData-clean';
import { GenerateIndex } from './index/generate-index';
import { InterfaceParser } from './interface-parser';


export class Generator {

  project: Project;

  /**
   * Struct : <[namespace], <[version], [InterfaceData]>
   * Ex : <Account, v1, InterfaceData[]>
   *    InterfaceData[] => IAccountDTO, IActiveShardDTO
   */
  entitiesData: Record<string, Record<string, InterfaceData[]>>;

  intParser: InterfaceParser | null = null;

  constructor() {
    this.project = new Project({
      // tsConfigFilePath: path.resolve('tsconfig.json'),
    });
    this.entitiesData = {};
  }

  // ****************************************
  //  Process function
  // ****************************************

  /**
   * Generate Index files from interfaces or classes
   * @param filesFolderPath 
   * @param type 
   */
  processIndexNamespace(filesFolderPath: string[], type: NamespaceIndexTypes) {
    this.#initializeInterfaceParser(filesFolderPath, type);

    let generator: GenerateIndex = new GenerateIndex(this.entitiesData);
    generator.processIndexNamespace(type);
  }

  /**
   * Initialise the InterfaceParser and parse all interface files
   * @param folderPath 
   * @param namespaceType 
   * @param initialParse 
   */
  #initializeInterfaceParser(folderPath: string[], namespaceType: NamespaceIndexTypes): void {
    this.intParser = new InterfaceParser(this.project, namespaceType, this.entitiesData);
    this.intParser.ParseFiles(folderPath);
  }
}


const mainGenerator: Generator = new Generator();
// console.log('Arguments passés:', process.argv.slice(2));

const firstArgs: string = process.argv[2];
switch (firstArgs) {
  case '1':
  case 'interfaceIndex':
  case 'intIndex':
  case 'index':
    console.log(logType.INDEX, 'Generation of interface indexes from main interfaces.');
    mainGenerator.processIndexNamespace(['src/interface/**/*.ts', '!src/interface/**/index.ts'], NamespaceIndexTypes.INTERFACE);
    console.log(logType.INDEX, 'Generation of interface indexes from interfaces is now complete');
    break;

  // La génération des schémas Zod ne passe plus par ce générateur maison (jamais terminé,
  // cases 'schema'/'validator' retirées comme code mort — voir Groupe 6 de
  // plan-generation-zod-2026-12-21.md). Le pipeline réel est `npm run generate:zod`
  // (scripts/generate-zod.cjs, basé sur `ts-to-zod`) ; les wrappers Validator restent écrits
  // à la main (décision actée, voir Groupe 4 tâche 3 du même plan).

  default:
    console.log(logType.INFORMATION, `Invalid parameters : "${firstArgs}"`);
    break;
}
