import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { translate, translatePage, verifyTranslatedEdition } from '../localization.mjs';

const edition = JSON.parse(readFileSync(new URL('../edition.json', import.meta.url), 'utf8'));

test('translations cover every proposal, claim, source passage and uncertainty', () => {
  for (const language of ['fr', 'en']) {
    for (const proposal of edition.proposals) {
      for (const value of [proposal.title, proposal.question, ...proposal.claims.flatMap(claim =>
        [claim.text, claim.passage, claim.uncertainty, `${claim.section} · ${claim.type}`])]) {
        assert.notEqual(translate(value, language), value);
      }
    }
    const estimate = translate(edition.proposals[0].claims[2].text, language);
    assert.match(estimate, language === 'fr' ? /1,4 milliard/ : /1\.4 billion/);
    assert.match(translate(edition.proposals[0].claims[2].uncertainty, language), language === 'fr' ? /non.*garanties/ : /not guaranteed/);
  }
});

test('a changed or incorrectly approved public edition cannot use the old translations', async () => {
  await verifyTranslatedEdition(edition);
  const changed = structuredClone(edition);
  changed.proposals[0].claims[0].text += ' changed';
  await assert.rejects(verifyTranslatedEdition(changed), /exact approved public edition/);
  const unapproved = structuredClone(edition);
  delete unapproved.review;
  await assert.rejects(verifyTranslatedEdition(unapproved), /exact approved public edition/);
});

function documentFixture(values) {
  const nodes = values.map(nodeValue => ({ nodeValue, parentElement: { closest: () => null } }));
  const description = { content: 'errandom Civic: Schweizer Abstimmungen verstehen, Belege prüfen und selbst entscheiden. Frei zugängliche Entscheidungsbriefe; Civic Plus für kuratierte Pakete und Zustellung.' };
  return {
    nodes, body: {}, documentElement: { lang: 'de' },
    title: 'errandom Civic · Klarheit für Ihre Abstimmung',
    querySelector: () => description,
    querySelectorAll: () => [],
    createTreeWalker: () => {
      let index = -1;
      return { nextNode: () => ++index < nodes.length, get currentNode() { return nodes[index]; } };
    }
  };
}

test('page translation is atomic, preserves whitespace and updates document language and metadata', () => {
  const page = documentFixture([' Verstehen. ', 'Belege prüfen.']);
  translatePage(page, 'fr');
  assert.deepEqual(page.nodes.map(node => node.nodeValue), [' Comprendre. ', 'Vérifier les sources.']);
  assert.equal(page.documentElement.lang, 'fr');
  assert.match(page.title, /Comprendre/);
  assert.match(page.querySelector().content, /votations suisses/);
  const incomplete = documentFixture(['Verstehen.', 'New text without a translation']);
  assert.throws(() => translatePage(incomplete, 'en'), /Missing en translation/);
  assert.deepEqual(incomplete.nodes.map(node => node.nodeValue), ['Verstehen.', 'New text without a translation']);
  assert.equal(incomplete.documentElement.lang, 'de');
  assert.match(incomplete.title, /Klarheit/);
});
