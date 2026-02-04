import { Severity } from '../severity.js';
import { Rule } from './rule.js';

export class PreferCssOverScss extends Rule {
  static name = 'prefer-css-over-scss';
  static defaultSeverity = Severity.Warning;

  check() {
    if (this.artifact.hasScss && !this.artifact.hasCss) {
      return [this.violation('uses SCSS instead of CSS')];
    }
    return [];
  }
}
