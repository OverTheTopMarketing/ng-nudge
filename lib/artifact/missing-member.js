export class MissingMember {
  kind;
  name;

  constructor(kind, name) {
    this.kind = kind;
    this.name = name;
  }

  toString() {
    return `${this.kind}: ${this.name}`;
  }
}
