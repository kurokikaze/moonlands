import { describe, expect, it } from 'vitest';
import Card from '../src/classes/Card.js';
import CardInGame from '../src/classes/CardInGame.js';
import {
	ACTION_EFFECT, ACTION_PLAY, ACTION_POWER, ACTION_RESOLVE_PROMPT, ACTION_SELECT,
	EFFECT_TYPE_ADD_ENERGY_TO_MAGI, EFFECT_TYPE_NONE,
	PROMPT_TYPE_MAY_ABILITY, PROPERTY_CONTROLLER, REGION_OROTHE, SELECTOR_OWN_MAGI,
	TYPE_CREATURE, ZONE_TYPE_ACTIVE_MAGI, ZONE_TYPE_DEFEATED_MAGI, ZONE_TYPE_DISCARD,
	ZONE_TYPE_HAND, ZONE_TYPE_IN_PLAY, ZONE_TYPE_MAGI_PILE,
} from '../src/const.js';
import { card, makeState } from './journalUtils.js';

function possess(target: CardInGame) {
	const abaquist = card('Abaquist', 2, 5);
	const state = makeState({
		inPlay: [target, abaquist],
		magi: card('Shimmer', 1),
		opponentMagi: card('Poad', 2, 20),
	});
	state.getZone(ZONE_TYPE_MAGI_PILE, 1).add([card('Adis', 1)]);
	state.setActivePlayer(2);
	state.update({ type: ACTION_POWER, player: 2, source: abaquist, power: abaquist.card.data.powers![0] });
	expect(state.state.promptPlayer).toBe(2);
	state.update({ type: ACTION_RESOLVE_PROMPT, player: 2, target, generatedBy: state.state.promptGeneratedBy });
	expect(state.state.prompt).toBe(false);
	expect(target.data.controller).toBe(1);
	expect(state.modifyByStaticAbilities(target, PROPERTY_CONTROLLER)).toBe(2);
	expect(state.getZone(ZONE_TYPE_ACTIVE_MAGI, 1).length).toBe(0);
	expect(state.getZone(ZONE_TYPE_DEFEATED_MAGI, 1).card.card.name).toBe('Shimmer');
	return state;
}

describe('Reactions after Abaquist changes control', () => {
	it.each([
		[1, 0, false], [1, 1, false], [1, 2, true],
		[2, 0, true], [2, 1, true], [2, 2, true],
	])('checks captured Kelthet Consume targets after payment (energy %s, donor controller %s)', (energy, donorController, allowed) => {
		const kelthet = card('Kelthet', 1, energy as number);
		const state = possess(kelthet);
		if (donorController) state.getZone(ZONE_TYPE_IN_PLAY).add([card('Quor Pup', donorController as number, 3)]);
		const power = kelthet.card.data.powers![0];
		expect(state.checkPrompts(kelthet, power.effects as any, true, 1)).toBe(allowed);
		state.update({ type: ACTION_POWER, player: 2, source: kelthet, power });
		expect(state.state.prompt).toBe(allowed);
		if (allowed) {
			expect(state.state.promptPlayer).toBe(2);
		} else {
			expect(kelthet.data.energy).toBe(energy);
			expect(kelthet.wasActionUsed('Consume')).toBe(false);
			expect(state.getZone(ZONE_TYPE_IN_PLAY).cards).toContain(kelthet);
		}
	});

	it.each([false, true])('offers Wellisk replacement to its current controller (accept: %s)', useEffect => {
		const wellisk = card('Wellisk', 1, 3);
		const state = possess(wellisk);
		const creature = card('Giant Parmalag', 2);
		state.getZone(ZONE_TYPE_HAND, 2).add([creature]);
		state.setStep(3);
		state.update({ type: ACTION_PLAY, payload: { card: creature, player: 2 } });
		expect(state.state.promptType).toBe(PROMPT_TYPE_MAY_ABILITY);
		expect(state.state.promptPlayer).toBe(2);
		expect(state.state.mayEffectActions.every(action => !('player' in action) || action.player === 2)).toBe(true);
		state.update({ type: ACTION_RESOLVE_PROMPT, player: 2, useEffect, generatedBy: state.state.promptGeneratedBy });
		expect(state.state.prompt).toBe(false);
		if (useEffect) {
			expect(state.getZone(ZONE_TYPE_IN_PLAY).length).toBe(0);
			expect(state.getZone(ZONE_TYPE_DISCARD, 1).cards.map(c => c.card.name)).toContain('Wellisk');
			expect(state.getZone(ZONE_TYPE_DISCARD, 2).cards.map(c => c.card.name)).toContain('Giant Parmalag');
		} else {
			expect(state.getZone(ZONE_TYPE_IN_PLAY).cards.map(c => c.card.name)).toEqual(expect.arrayContaining(['Wellisk', 'Giant Parmalag']));
		}
	});

	it('routes an optional trigger and its effects to the current controller', () => {
		const source = new CardInGame(new Card('Control test creature', TYPE_CREATURE, REGION_OROTHE, 3, {
			triggerEffects: [{
				name: 'Optional energy', mayEffect: true,
				find: { effectType: EFFECT_TYPE_NONE, conditions: [] },
				effects: [
					{ type: ACTION_SELECT, selector: SELECTOR_OWN_MAGI },
					{ type: ACTION_EFFECT, effectType: EFFECT_TYPE_ADD_ENERGY_TO_MAGI, target: '$selected', amount: 1 },
				],
			}],
		}), 1).addEnergy(3);
		const state = possess(source);
		const magi = state.getZone(ZONE_TYPE_ACTIVE_MAGI, 2).card;
		const energy = magi.data.energy;
		state.update({ type: ACTION_EFFECT, effectType: EFFECT_TYPE_NONE, generatedBy: 'test-event' });
		expect(state.state.promptType).toBe(PROMPT_TYPE_MAY_ABILITY);
		expect(state.state.promptPlayer).toBe(2);
		state.update({ type: ACTION_RESOLVE_PROMPT, player: 2, useEffect: true, generatedBy: state.state.promptGeneratedBy });
		expect(state.state.prompt).toBe(false);
		expect(magi.data.energy).toBe(energy + 1);
	});
});
