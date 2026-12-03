import { card, makeState, snapshot, expectSameState } from './journalUtils';
import * as C from '../src/const';

describe('Burrow variable duration', () => {
  it.each([1, 2, 4])('resolves X=%i and expires after exactly X turn starts, including journal rollback', turns => {
    const body = card('Ormagon', 1, 8), spell = card('Burrow', 1);
    const state = makeState({ inPlay: [body], hand: [spell], magi: card('Ulk', 1, 20), opponentMagi: card('Yaki', 2, 20) });
    state.update({ type: C.ACTION_PLAY, payload: { card: spell, player: 1 }, forcePriority: false });
    state.update({ type: C.ACTION_RESOLVE_PROMPT, player: 1, number: turns });
    state.update({ type: C.ACTION_RESOLVE_PROMPT, player: 1, target: body });
    expect(state.state.prompt).toBe(false);
    expect(state.state.continuousEffects[0].expiration).toEqual({ type: C.EXPIRATION_ANY_TURNS, turns });
    expect(state.getZone(C.ZONE_TYPE_ACTIVE_MAGI, 1).card?.data.energy).toBe(19 - turns);
    const before = snapshot(state), frame = state.beginSearchFrame();
    for (let elapsed = 1; elapsed <= turns; elapsed++) {
      state.update({ type: C.ACTION_EFFECT, effectType: C.EFFECT_TYPE_START_TURN, player: elapsed % 2 ? 2 : 1, generatedBy: `turn-${elapsed}` });
      expect(Boolean(state.modifyByStaticAbilities(body, C.PROPERTY_STATUS, C.STATUS_BURROWED))).toBe(elapsed < turns);
      expect(state.state.continuousEffects.length).toBe(elapsed < turns ? 1 : 0);
      if (elapsed < turns) expect(state.state.continuousEffects[0].expiration.turns).toBe(turns - elapsed);
    }
    state.rollback(frame);
    expectSameState(state, before);
  });
});
