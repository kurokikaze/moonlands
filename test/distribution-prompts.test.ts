import { card, makeState, snapshot, expectSameState } from './journalUtils';
import * as C from '../src/const';

describe('mandatory distribution targets', () => {
  it('rejects Thunderquake on an empty battlefield before asking for X or paying its regional tax', () => {
    const spell = card('Thunderquake', 1), magi = card('Magam', 1, 18);
    const state = makeState({ hand: [spell], magi, opponentMagi: card('Adis', 2, 10) });
    const before = snapshot(state);
    const frame = state.beginSearchFrame();
    state.update({ type: C.ACTION_PLAY, payload: { card: spell, player: 1 }, forcePriority: false });
    expect(state.state.prompt).toBe(false);
    expect(state.getZone(C.ZONE_TYPE_HAND, 1).byId(spell.id)).toBe(spell);
    expect(magi.data.energy).toBe(18);
    expect(state.getZone(C.ZONE_TYPE_DISCARD, 1).cards).toHaveLength(0);
    state.rollback(frame);
    expectSameState(state, before);
  });

  it('allows off-region Thunderquake when the only creature belongs to the opponent', () => {
    const spell = card('Thunderquake', 1), enemy = card('Ayebaw', 2, 1), magi = card('Magam', 1, 18);
    const state = makeState({ hand: [spell], inPlay: [enemy], magi, opponentMagi: card('Adis', 2, 10) });
    state.update({ type: C.ACTION_PLAY, payload: { card: spell, player: 1 }, forcePriority: false });
    expect(state.state.promptType).toBe(C.PROMPT_TYPE_NUMBER);
    state.update({ type: C.ACTION_RESOLVE_PROMPT, player: 1, number: 1 });
    expect(state.state.promptType).toBe(C.PROMPT_TYPE_DISTRIBUTE_DAMAGE_ON_CREATURES);
    state.update({ type: C.ACTION_RESOLVE_PROMPT, player: 1, damageOnCreatures: { [enemy.id]: 1 } });
    expect(state.state.prompt).toBe(false);
    expect(magi.data.energy).toBe(16);
    expect(state.getZone(C.ZONE_TYPE_IN_PLAY).byId(enemy.id)).toBeUndefined();
  });

  it.each([C.PROMPT_TYPE_DISTRIBUTE_ENERGY_ON_CREATURES, C.PROMPT_TYPE_DISTRIBUTE_DAMAGE_ON_CREATURES])('preflights restrictions, zero totals and a source removed by payment for %s', promptType => {
    const source = card('Flame Hyren', 1, 3), enemy = card('Ayebaw', 2, 1);
    const state = makeState({ inPlay: [source, enemy], magi: card('Magam', 1, 10), opponentMagi: card('Adis', 2, 10) });
    const prompt = (amount: number, restricted = false) => [{ type: C.ACTION_ENTER_PROMPT, promptType, player: 1,
      promptParams: { amount, ...(restricted ? { restrictions: [{ type: C.RESTRICTION_OWN_CREATURE, value: 1 }] } : {}) } }] as any;
    expect(state.checkPrompts(source, prompt(2), true, 3)).toBe(true);
    expect(state.checkPrompts(source, prompt(2, true), true, 3)).toBe(false);
    state.getZone(C.ZONE_TYPE_IN_PLAY).removeById(enemy.id);
    expect(state.checkPrompts(source, prompt(2), true, 3)).toBe(false);
    expect(state.checkPrompts(source, prompt(0), true, 3)).toBe(true);
  });
});
