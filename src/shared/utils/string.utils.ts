import { flatten, trim, toLower } from 'lodash';

export const isNotEmptyString = (value: any): boolean => {
  return typeof value === 'string' && !!value;
};

export const isStringNotFilled = (value: any): boolean => {
  return typeof value !== 'string' || !value || value === '';
};

const TWO_SPACES_REGEXP = / {2,}/g;
const IN_BRACKETS_REGEXP = /\[(.*?)\]/g;
const CUT_BRACKETS_REGEXP = /[\[\]]/g;
const IN_PARENTHESIS_REGEXP = /\(([^)]+)\)/;
const CUT_BRACKETS_TEXT_REGEXP = /\[.*?\]/g;
const CUT_PARENTHESIS_TEXT_REGEXP = / *\([^)]*\) */g;

export const isParenthesisText = (text: string): boolean => {
  const indexStart = text.indexOf('(');
  const indexEnd = text.indexOf(')');
  return indexStart >= 0 && indexEnd > 0 && indexStart < indexEnd;
};

export const getParenthesisText = (text: string): string => {
  return text.match(IN_PARENTHESIS_REGEXP)[1];
};

export const cutParenthesisText = (text: string): string => {
  return text.replace(CUT_PARENTHESIS_TEXT_REGEXP, '');
};

export const isBracketsText = (text: string): boolean => {
  const indexStart = text.indexOf('[');
  const indexEnd = text.indexOf(']');
  return indexStart >= 0 && indexEnd > 0 && indexStart < indexEnd;
};

export const getBracketsText = (text: string, separator = ';'): string[] => {
  if (typeof text !== 'string') {
    return [];
  }
  return text
    .match(IN_BRACKETS_REGEXP)
    .map((match) => match.replace(CUT_BRACKETS_REGEXP, ''))
    .map((match) => match.split(separator))
    .reduce((result, texts) => [...result, ...texts], []);
};

export const cutBracketsText = (text: string): string => {
  if (typeof text !== 'string') {
    return null;
  }
  return text.replace(CUT_BRACKETS_TEXT_REGEXP, '').replace(TWO_SPACES_REGEXP, ' ').trim();
};

export const clearBrackets = (text: string): string => {
  if (typeof text !== 'string') {
    return null;
  }
  return text.replace(CUT_BRACKETS_REGEXP, '');
};

export const quoteString = (value: any): string => {
  return value ? `'${value}'` : value;
};

export const brackets = (value: any): string => {
  return value ? `[${value}]` : value;
};

export const replaceFromTo = (value: string, from = 0, upto?: number, replacer = '_') => {
  const to = upto ? (upto < 0 ? value.length + upto : value.length - 1 - upto) : value.length;

  return value.substring(0, from) + value.substring(from, to).replace(/./g, replacer) + value.substring(to, value.length);
};

export const includeSubs = (src: string | Record<string, any>, ...subs: string[] | string[][]) => {
  const substrings = flatten(subs);
  let checkingString = typeof src === 'string' ? src : typeof src === 'object' ? JSON.stringify(src) : '';

  return substrings.some((sub: string) => {
    const parts = checkingString.split(sub);
    if (!parts[1]) return false;
    checkingString = parts[1];
    return parts.length === 2;
  });
};

export const isOneOf = (value: string, ...exclusions: string[] | string[][]): boolean => {
  const values = flatten(exclusions);
  return values.includes(value);
};

export const isNot = (value: string, ...exclusions: string[] | string[][]): boolean => {
  return !isOneOf(value, flatten(exclusions));
};

export const sanitize = (value: string = ''): string => {
  return toLower(trim(value))
    .replace(/[\r\n]+/g, '')
    .replace(/^\./, '')
    .replace(/\.$/, '');
};

export const wrapPrepositionInBrackets = (text: string, prepositionsMap: Record<string, string>): string => {
  const parts = text.split(' ');

  for (let i = parts.length - 1; i >= 0; i--) {
    const part = parts[i].toLowerCase();

    if (prepositionsMap[part]) {
      parts[i] = '[' + part + ']';

      if (part === 'with' || part === 'to' || part === 'for') {
        if (parts[i - 1] && prepositionsMap[parts[i - 1]]) {
          parts[i - 1] = '[' + parts[i - 1] + ']';
          parts[i] = part;
        }
      } else {
        break;
      }
    }
  }

  return parts.join(' ');
};
