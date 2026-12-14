import { Project, InterfaceDeclaration, PropertySignature, TypeAliasDeclaration, ClassDeclaration } from 'ts-morph';
import * as glob from 'glob';
import * as fs from 'fs-extra';
import * as path from 'path';

import '../common/logger';
import { logType } from '../common/logger';

import { InterfaceData } from '../entities/interfaceData-clean';
import { HeaderInfo } from '../entities/headerInfo';

export class GenerateClasses {

    constructor(public entitiesData: Record<string, Record<string, InterfaceData[]>>) {
    }


}