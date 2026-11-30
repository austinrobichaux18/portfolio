/** Furigana markup for phrase cards: `{漢字|かんじ}` segments, parsed for <ruby> rendering or stripped to plain text. */
import { Pipe, PipeTransform } from '@angular/core';

export interface FuriganaSegment {
  text: string;
  /** Kana reading shown above `text`; absent for plain kana/punctuation runs. */
  reading?: string;
}

const MARKUP = /\{([^|}]+)\|([^}]+)\}/g;

export function parseFurigana(source: string): FuriganaSegment[] {
  const segments: FuriganaSegment[] = [];
  let last = 0;
  for (const match of source.matchAll(MARKUP)) {
    if (match.index > last) segments.push({ text: source.slice(last, match.index) });
    segments.push({ text: match[1], reading: match[2] });
    last = match.index + match[0].length;
  }
  if (last < source.length) segments.push({ text: source.slice(last) });
  return segments;
}

/** The Japanese as it reads without furigana, e.g. for search. */
export function plainJapanese(source: string): string {
  return source.replace(MARKUP, '$1');
}

@Pipe({ name: 'furigana' })
export class FuriganaPipe implements PipeTransform {
  transform(source: string): FuriganaSegment[] {
    return parseFurigana(source);
  }
}
