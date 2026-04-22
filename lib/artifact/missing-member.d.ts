export declare class MissingMember {
    kind: 'input' | 'output';
    name: string;
    constructor(kind: 'input' | 'output', name: string);
    toString(): string;
}
