import { describe, expect, it } from 'vitest';
import {
  chunkStrings,
  createMasker,
  flattenCatalog,
  parseStringArrayResponse,
  unflattenCatalog,
} from './lib.mjs';

describe('i18n pipeline', () => {
  it('flacht Kataloge ab und baut sie identisch wieder auf', () => {
    const source = {
      nav: { home: 'Start', items: ['Eins', 'Zwei'] },
      hero: { tagline: 'Hallo' },
    };
    const flat = flattenCatalog(source);
    expect(flat).toEqual({
      'nav.home': 'Start',
      'nav.items.0': 'Eins',
      'nav.items.1': 'Zwei',
      'hero.tagline': 'Hallo',
    });
    expect(unflattenCatalog(flat)).toEqual(source);
  });

  it('schützt Glossarbegriffe, URLs und Platzhalter', () => {
    const masker = createMasker(['Copilot in Word', 'Word']);
    const { masked, tokens } = masker.mask(
      'Öffne Word und frage Copilot in Word nach {count} Zeilen (docs: https://example.com/a?b=1).'
    );

    expect(masked).not.toContain('Copilot in Word');
    expect(masked).not.toContain('Word');
    expect(masked).not.toContain('{count}');
    expect(masked).not.toContain('https://example.com');
    expect(tokens).toHaveLength(4);

    const translated = masked.replace('frage', 'ask');
    const restored = masker.restore(translated, tokens);
    expect(restored).toContain('Copilot in Word');
    expect(restored).toContain('{count}');
    expect(restored).toContain('https://example.com/a?b=1');
  });

  it('meldet verlorene Platzhalter', () => {
    const masker = createMasker(['Copilot']);
    const { tokens } = masker.mask('Copilot ist {count} mal da.');
    expect(() => masker.restore('Copilot ist mal da.', tokens)).toThrow(
      /Platzhalter verloren/
    );
  });

  it('zerlegt Texte in begrenzte Batches', () => {
    const batches = chunkStrings(['aaaa', 'bbbb', 'cccc'], 8, 25);
    expect(batches).toEqual([['aaaa', 'bbbb'], ['cccc']]);
    expect(chunkStrings(['a', 'b', 'c'], 100, 2)).toEqual([['a', 'b'], ['c']]);
  });

  it('liest JSON-Arrays auch aus Codeblöcken', () => {
    expect(parseStringArrayResponse('```json\n["Hallo", "Welt"]\n```')).toEqual([
      'Hallo',
      'Welt',
    ]);
    expect(() => parseStringArrayResponse('kein json')).toThrow();
  });
});
