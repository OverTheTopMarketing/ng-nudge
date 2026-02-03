export declare class ExtensionDirectory {
  constructor(path: string, suffix: string);

  get exists(): boolean;
  get files(): string[];

  modules(): Promise<Map<string, any>>;
}
