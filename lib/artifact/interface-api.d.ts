import { Project } from 'ts-morph';

export declare class InterfaceApi {
    properties: Set<string>;
    constructor(properties: Set<string>);
    hasInput(name: string): boolean;
    hasOutput(name: string): boolean;
    static from(filePath: string, project: Project): InterfaceApi;
}
