import { resolvePromptRestrictions } from './helpers/resolvePromptRestrictions.js';
import { nanoid, customRandom, urlAlphabet } from 'nanoid';
import { MersenneTwister } from './mersenneTwister.js';
import { TYPE_CREATURE, TYPE_MAGI, TYPE_RELIC, TYPE_SPELL, ACTION_PASS, ACTION_PLAY, ACTION_POWER, ACTION_EFFECT, ACTION_SELECT, ACTION_CALCULATE, ACTION_ENTER_PROMPT, ACTION_RESOLVE_PROMPT, ACTION_GET_PROPERTY_VALUE, ACTION_ATTACK, ACTION_PLAYER_WINS, ACTION_CONCEDE, ACTION_TIME_NOTIFICATION, ACTION_EXIT_PROMPTS, ACTION_PROPERTY, PROPERTY_ID, PROPERTY_TYPE, PROPERTY_CONTROLLER, PROPERTY_ENERGY_COUNT, PROPERTY_REGION, PROPERTY_COST, PROPERTY_ENERGIZE, PROPERTY_MAGI_STARTING_ENERGY, PROPERTY_ATTACKS_PER_TURN, PROPERTY_CAN_ATTACK_MAGI_DIRECTLY, PROPERTY_POWER_COST, PROPERTY_ABLE_TO_ATTACK, PROPERTY_CAN_BE_ATTACKED, PROPERTY_PROTECTION, CALCULATION_SET, CALCULATION_DOUBLE, CALCULATION_ADD, CALCULATION_SUBTRACT, CALCULATION_HALVE_ROUND_DOWN, CALCULATION_HALVE_ROUND_UP, CALCULATION_MIN, CALCULATION_MAX, CALCULATION_MULTIPLY, SELECTOR_CREATURES, SELECTOR_CREATURES_AND_MAGI, SELECTOR_OWN_MAGI, SELECTOR_ENEMY_MAGI, SELECTOR_CREATURES_OF_REGION, SELECTOR_CREATURES_NOT_OF_REGION, SELECTOR_OWN_CREATURES, SELECTOR_ENEMY_CREATURES, SELECTOR_TOP_MAGI_OF_PILE, SELECTOR_MAGI_OF_REGION, SELECTOR_OPPONENT_ID, SELECTOR_MAGI_NOT_OF_REGION, SELECTOR_OWN_CARDS_WITH_ENERGIZE_RATE, SELECTOR_CARDS_WITH_ENERGIZE_RATE, SELECTOR_OWN_CARDS_IN_PLAY, SELECTOR_CREATURES_OF_TYPE, SELECTOR_CREATURES_NOT_OF_TYPE, SELECTOR_OWN_CREATURES_OF_TYPE, SELECTOR_OTHER_CREATURES_OF_TYPE, SELECTOR_STATUS, SELECTOR_CREATURES_WITHOUT_STATUS, SELECTOR_ID, SELECTOR_CREATURES_OF_PLAYER, SELECTOR_OWN_CREATURE_WITH_LEAST_ENERGY, SELECTOR_NTH_CARD_OF_ZONE, SELECTOR_OWN_CARDS_IN_HAND, SELECTOR_CARDS_IN_HAND, SELECTOR_MAGI_OF_PLAYER, SELECTOR_RANDOM_CARD_IN_HAND, PROMPT_TYPE_NUMBER, PROMPT_TYPE_SINGLE_CREATURE, PROMPT_TYPE_SINGLE_MAGI, PROMPT_TYPE_RELIC, PROMPT_TYPE_ANY_CREATURE_EXCEPT_SOURCE, PROMPT_TYPE_OWN_SINGLE_CREATURE, PROMPT_TYPE_SINGLE_CREATURE_FILTERED, PROMPT_TYPE_SINGLE_CREATURE_OR_MAGI, PROMPT_TYPE_CHOOSE_CARDS, PROMPT_TYPE_CHOOSE_N_CARDS_FROM_ZONE, PROMPT_TYPE_CHOOSE_UP_TO_N_CARDS_FROM_ZONE, PROMPT_TYPE_MAGI_WITHOUT_CREATURES, PROMPT_TYPE_REARRANGE_ENERGY_ON_CREATURES, PROMPT_TYPE_DISTRIBUTE_ENERGY_ON_CREATURES, PROMPT_TYPE_MAY_ABILITY, PROMPT_TYPE_DISTRIBUTE_DAMAGE_ON_CREATURES, PROMPT_TYPE_PLAYER, PROMPT_TYPE_REARRANGE_CARDS_OF_ZONE, PROMPT_TYPE_NUMBER_OF_CREATURES, PROMPT_TYPE_NUMBER_OF_CREATURES_FILTERED, PROMPT_TYPE_POWER_ON_MAGI, PROMPT_TYPE_ALTERNATIVE, PROMPT_TYPE_PAYMENT_SOURCE, PROMPT_TYPE_DISTRIBUTE_CARDS_IN_ZONES, NO_PRIORITY, PRIORITY_PRS, PRIORITY_ATTACK, PRIORITY_CREATURES, EFFECT_TYPE_START_TURN, EFFECT_TYPE_START_STEP, EFFECT_TYPE_DRAW, EFFECT_TYPE_SHUFFLE_DECK, EFFECT_TYPE_RESHUFFLE_DISCARD, EFFECT_TYPE_ADD_DELAYED_TRIGGER, EFFECT_TYPE_REARRANGE_ENERGY_ON_CREATURES, EFFECT_TYPE_DISTRIBUTE_ENERGY_ON_CREATURES, EFFECT_TYPE_FORBID_ATTACK_TO_CREATURE, EFFECT_TYPE_MOVE_ENERGY, EFFECT_TYPE_ROLL_DIE, EFFECT_TYPE_PLAY_CREATURE, EFFECT_TYPE_PLAY_RELIC, EFFECT_TYPE_PLAY_ATTACHED_TO_CREATURE, EFFECT_TYPE_PLAY_SPELL, EFFECT_TYPE_CREATURE_ENTERS_PLAY, EFFECT_TYPE_RELIC_ENTERS_PLAY, EFFECT_TYPE_MAGI_IS_DEFEATED, EFFECT_TYPE_DISCARD_ENERGY_FROM_MAGI, EFFECT_TYPE_PAYING_ENERGY_FOR_CREATURE, EFFECT_TYPE_PAYING_ENERGY_FOR_RELIC, EFFECT_TYPE_PAYING_ENERGY_FOR_SPELL, EFFECT_TYPE_MOVE_CARD_BETWEEN_ZONES, EFFECT_TYPE_STARTING_ENERGY_ON_CREATURE, EFFECT_TYPE_ADD_ENERGY_TO_CREATURE_OR_MAGI, EFFECT_TYPE_ADD_ENERGY_TO_CREATURE, EFFECT_TYPE_ADD_ENERGY_TO_MAGI, EFFECT_TYPE_ENERGIZE, EFFECT_TYPE_DISCARD_ENERGY_FROM_CREATURE, EFFECT_TYPE_REMOVE_ENERGY_FROM_CREATURE, EFFECT_TYPE_REMOVE_ENERGY_FROM_MAGI, EFFECT_TYPE_DISCARD_CREATURE_OR_RELIC, EFFECT_TYPE_DISCARD_CREATURE_FROM_PLAY, EFFECT_TYPE_DISCARD_RELIC_FROM_PLAY, EFFECT_TYPE_RESTORE_CREATURE_TO_STARTING_ENERGY, EFFECT_TYPE_PAYING_ENERGY_FOR_POWER, EFFECT_TYPE_DISCARD_ENERGY_FROM_CREATURE_OR_MAGI, EFFECT_TYPE_CREATURE_DEFEATS_CREATURE, EFFECT_TYPE_CREATURE_IS_DEFEATED, // Possibly redundant
EFFECT_TYPE_BEFORE_DAMAGE, EFFECT_TYPE_DEAL_DAMAGE, EFFECT_TYPE_AFTER_DAMAGE, EFFECT_TYPE_CREATURE_ATTACKS, EFFECT_TYPE_CREATURE_IS_ATTACKED, EFFECT_TYPE_START_OF_TURN, EFFECT_TYPE_END_OF_TURN, EFFECT_TYPE_MAGI_FLIPPED, EFFECT_TYPE_FIND_STARTING_CARDS, EFFECT_TYPE_DRAW_REST_OF_CARDS, EFFECT_TYPE_REARRANGE_CARDS_OF_ZONE, EFFECT_TYPE_DRAW_CARDS_IN_DRAW_STEP, EFFECT_TYPE_ATTACK, EFFECT_TYPE_CREATE_CONTINUOUS_EFFECT, EFFECT_TYPE_BEFORE_DRAWING_CARDS_IN_DRAW_STEP, EFFECT_TYPE_DIE_ROLLED, EFFECT_TYPE_EXECUTE_POWER_EFFECTS, EFFECT_TYPE_PLAY_FINISHED, EFFECT_TYPE_TRIGGERED_ABILITY_FINISHED, EFFECT_TYPE_POWER_FINISHED, EFFECT_TYPE_PROMPT_ENTERED, REGION_UNIVERSAL, RESTRICTION_OWN_CREATURE, RESTRICTION_ENERGY_EQUALS, COST_X, COST_X_PLUS_ONE, COST_X_PLUS_FOUR, ZONE_TYPE_HAND, ZONE_TYPE_SET_ASIDE, ZONE_TYPE_IN_PLAY, ZONE_TYPE_DISCARD, ZONE_TYPE_ACTIVE_MAGI, ZONE_TYPE_MAGI_PILE, ZONE_TYPE_DECK, ZONE_TYPE_DEFEATED_MAGI, ACTION_NONE, PROTECTION_FROM_POWERS, PROTECTION_FROM_SPELLS, PROTECTION_TYPE_DISCARDING_FROM_PLAY, PROTECTION_TYPE_GENERAL, PROTECTION_FROM_ATTACKS, PROTECTION_TYPE_ENERGY_LOSS, CARD_COUNT, PROPERTY_CONTROLLING_PLAYER, PROPERTY_ABLE_TO_USE_POWERS, PROPERTY_ABLE_TO_PLAY_SPELLS, PROPERTY_MUST_ATTACK, } from './const.js';
import { variableCostOffsets } from './CostEngine.js';
import { actionMap } from './actionMaps/effects.js';
import { showAction } from './logAction.js';
import clone from './clone.js';
import { byName } from './cards.js';
import CardInGame from './classes/CardInGame.js';
import Zone from './classes/Zone.js';
import { Journal, snapshotCardData } from './Journal.js';
export { Journal } from './Journal.js';
import { SelectorEngine } from './SelectorEngine.js';
import { PromptValidator } from './PromptValidator.js';
import { LogEngine } from './LogEngine.js';
import { TriggerEffectRegistry } from './TriggerEffectRegistry.js';
import { SourceChangeService } from './SourceChangeService.js';
import { ReplacementEffectRegistry } from './ReplacementEffectRegistry.js';
import convertPromptActionToEffect from './helpers/convertPromptAction.js';
import performCalculation from './helpers/performCalculation.js';
import { validatePromptResolution } from './helpers/validatePromptResolution.js';
const convertCard = (cardInGame) => ({
    id: cardInGame.id,
    owner: cardInGame.owner,
    card: cardInGame.card.name,
    data: cardInGame.data,
});
export const DEFAULT_PROMPT_VARIABLE = {
    [PROMPT_TYPE_CHOOSE_N_CARDS_FROM_ZONE]: 'targetCards',
    [PROMPT_TYPE_REARRANGE_CARDS_OF_ZONE]: 'cardsOrder',
    [PROMPT_TYPE_CHOOSE_UP_TO_N_CARDS_FROM_ZONE]: 'targetCards',
    [PROMPT_TYPE_NUMBER]: 'number',
    [PROMPT_TYPE_ANY_CREATURE_EXCEPT_SOURCE]: 'target',
    [PROMPT_TYPE_RELIC]: 'target',
    [PROMPT_TYPE_OWN_SINGLE_CREATURE]: 'target',
    [PROMPT_TYPE_SINGLE_CREATURE_FILTERED]: 'target',
    [PROMPT_TYPE_MAGI_WITHOUT_CREATURES]: 'target',
    [PROMPT_TYPE_SINGLE_CREATURE]: 'target',
    [PROMPT_TYPE_SINGLE_CREATURE_OR_MAGI]: 'target',
    [PROMPT_TYPE_SINGLE_MAGI]: 'targetMagi',
    [PROMPT_TYPE_CHOOSE_CARDS]: 'selectedCards',
    [PROMPT_TYPE_REARRANGE_ENERGY_ON_CREATURES]: 'energyOnCreatures',
    [PROMPT_TYPE_DISTRIBUTE_ENERGY_ON_CREATURES]: 'energyOnCreatures',
    [PROMPT_TYPE_DISTRIBUTE_DAMAGE_ON_CREATURES]: 'damageOnCreatures',
    [PROMPT_TYPE_PLAYER]: 'targetPlayer',
    [PROMPT_TYPE_NUMBER_OF_CREATURES]: 'targets',
    [PROMPT_TYPE_NUMBER_OF_CREATURES_FILTERED]: 'targets',
    [PROMPT_TYPE_POWER_ON_MAGI]: 'chosenPower',
    [PROMPT_TYPE_ALTERNATIVE]: 'alternative',
    [PROMPT_TYPE_PAYMENT_SOURCE]: 'paymentSource',
    [PROMPT_TYPE_DISTRIBUTE_CARDS_IN_ZONES]: 'cardsInZones',
    [PROMPT_TYPE_MAY_ABILITY]: '', // Special case, doesn't use variables
};
const steps = [
    {
        id: 'energize',
        name: 'Energize',
        priority: NO_PRIORITY,
        automatic: true,
        effects: [
            {
                type: ACTION_SELECT,
                selector: SELECTOR_OWN_CARDS_WITH_ENERGIZE_RATE,
                variable: 'energize',
            },
            {
                type: ACTION_EFFECT,
                effectType: EFFECT_TYPE_ENERGIZE,
                target: '$energize',
            },
        ],
    },
    {
        id: 'prs-first',
        name: 'Powers/Relics/Spells',
        priority: PRIORITY_PRS,
        automatic: false,
    },
    {
        id: 'attack',
        name: 'Attack',
        priority: PRIORITY_ATTACK,
        automatic: false,
    },
    {
        id: 'creatures',
        name: 'Play Dream Creatures',
        priority: PRIORITY_CREATURES,
        automatic: false,
    },
    {
        id: 'prs-second',
        name: 'Powers/Relics/Spells',
        priority: PRIORITY_PRS,
        automatic: false,
    },
    {
        id: 'draw',
        name: 'Draw',
        priority: NO_PRIORITY,
        automatic: true,
        effects: [
            {
                type: ACTION_EFFECT,
                effectType: EFFECT_TYPE_BEFORE_DRAWING_CARDS_IN_DRAW_STEP,
            },
            {
                type: ACTION_EFFECT,
                effectType: EFFECT_TYPE_DRAW_CARDS_IN_DRAW_STEP,
                numberOfCards: 2,
            },
        ],
    },
];
const defaultState = {
    actions: [],
    savedActions: [],
    delayedTriggers: [],
    mayEffectActions: [],
    fallbackActions: [],
    continuousEffects: [],
    activePlayer: 0,
    controllingPlayer: 0,
    prompt: false,
    promptType: null,
    promptParams: {},
    log: [],
    step: 0,
    turn: 0,
    zones: [],
    players: [],
    spellMetaData: {},
    attachedTo: {},
    cardsAttached: {},
};
export class State {
    constructor(state = defaultState) {
        this.players = [0, 1];
        this.twister = null;
        this.nanoid = nanoid;
        this.twisterSeed = 0;
        this.onAction = null;
        this.onFullAction = null;
        this.turnTimer = null;
        this.journal = null;
        this.zoneHash = new Map();
        this.state = Object.assign(Object.assign({}, clone(defaultState)), state);
        if (this.state.zones.length && !this.state.zones.some(zone => zone.type === ZONE_TYPE_SET_ASIDE)) {
            this.state.zones = [...this.state.zones, new Zone('Set aside', ZONE_TYPE_SET_ASIDE, null)];
        }
        if (!('controllingPlayer' in state)) {
            this.state.controllingPlayer = this.state.activePlayer;
        }
        this.decks = [];
        this.winner = false;
        this.debug = false;
        this.turn = null;
        this.timerEnabled = false;
        this.turnTimeout = null;
        this.turnNotifyTimeout = null;
        this.rollDebugValue = null,
            this.actionsOne = [];
        this.actionsTwo = [];
        const self = this;
        this.selectorEngine = new SelectorEngine({
            getZone: (type, player = null) => this.getZone(type, player),
            getOpponent: (player) => this.getOpponent(player),
            get players() { return self.players; },
            getContinuousEffects: () => this.state.continuousEffects,
            getStepId: () => this.getStepId(),
            getTwister: () => this.twister,
        });
        this.promptValidator = new PromptValidator({
            getZone: (type, player = null) => this.getZone(type, player),
            modifyByStaticAbilities: (target, property, subProperty) => this.modifyByStaticAbilities(target, property, subProperty),
            getOpponent: (player) => this.getOpponent(player),
            getMetaValue: (value, sourceId) => this.getMetaValue(value, sourceId),
            checkAnyCardForRestrictions: (cards, restrictions) => this.checkAnyCardForRestrictions(cards, restrictions),
            checkAnyCardForRestriction: (cards, restriction, restrictionValue) => this.checkAnyCardForRestriction(cards, restriction, restrictionValue),
        });
        this.logEngine = new LogEngine({
            getMetaValue: (value, spellId) => this.getMetaValue(value, spellId),
            addLogEntry: (entry) => this.addLogEntry(entry),
            getPromptType: () => this.state.promptType,
        });
        this.sourceChangeService = new SourceChangeService(() => this.players);
        const updateStaticCaches = (change) => {
            if (change.kind === 'batch') {
                change.changes.forEach(updateStaticCaches);
                return;
            }
            if (change.kind === 'reset') {
                this.zoneHash.clear();
                this.selectorEngine.clearStaticAbilitiesCache();
                this.selectorEngine.clearContinuousStaticAbilitiesCache();
            }
            else if (change.kind === 'zone') {
                this.selectorEngine.invalidateStaticAbilitiesForZoneChange(change.zone, change.previous, change.current);
                if (change.zone.type === ZONE_TYPE_IN_PLAY || change.zone.type === ZONE_TYPE_ACTIVE_MAGI)
                    this.clearModifiedCardDataCache();
            }
            else if (change.kind === 'continuous') {
                this.selectorEngine.invalidateStaticAbilitiesForContinuousEffectsChange(change.previous, change.current);
                this.clearModifiedCardDataCache();
            }
        };
        this.sourceChangeService.subscribe(updateStaticCaches);
        this.replacementEffectRegistry = new ReplacementEffectRegistry({
            getZones: () => this.state.zones,
            getPlayers: () => this.players,
            ensureSourcesCurrent: () => this.sourceChangeService.ensureCurrent(),
            subscribeSourceChanges: listener => this.subscribeSourceChanges(listener),
        });
        this.triggerEffectRegistry = new TriggerEffectRegistry({
            getZones: () => this.state.zones,
            getPlayers: () => this.players,
            getDelayedTriggers: () => this.state.delayedTriggers,
            getContinuousEffects: () => this.state.continuousEffects,
            matchAction: (action, find, source) => this.matchAction(action, find, source),
            ensureSourcesCurrent: () => this.sourceChangeService.ensureCurrent(),
            subscribeSourceChanges: listener => this.subscribeSourceChanges(listener),
        });
    }
    /** Subscribe to successful structural changes, including inverse changes during rollback. */
    subscribeSourceChanges(listener) {
        return this.sourceChangeService.subscribe(listener);
    }
    batchSourceChanges(operation) {
        return this.sourceChangeService.batch(operation);
    }
    /** Call after direct setup edits to zones, effects, or ability definitions. */
    refreshEffectRegistries() {
        this.sourceChangeService.emit({ kind: 'reset' });
    }
    /** Non-recording notification boundary, also used after Journal inverses. */
    notifySourceChange(change) {
        this.sourceChangeService.emit(change);
    }
    /** Hidden-zone writes and deck shuffles do not affect active source indexes. */
    notifyZoneChange(zone, previous) {
        if (zone.type !== ZONE_TYPE_IN_PLAY && zone.type !== ZONE_TYPE_ACTIVE_MAGI)
            return;
        if (previous.length === zone.cards.length && previous.every((card, index) => card === zone.cards[index]))
            return;
        this.notifySourceChange({ kind: 'zone', zone, previous, current: zone.cards });
    }
    /** Release source-change listeners when discarding a State. */
    dispose() {
        this.triggerEffectRegistry.dispose();
        this.replacementEffectRegistry.dispose();
        this.sourceChangeService.dispose();
    }
    // @deprecated
    closeStreams() { }
    initiatePRNG(seed) {
        this.twisterSeed = seed;
        this.twister = new MersenneTwister(seed);
        const seeded_nanoid = customRandom(urlAlphabet, 10, size => {
            return (new Uint8Array(size)).map(() => 256 * this.twister.random());
        });
        this.nanoid = seeded_nanoid;
    }
    setOnAction(callback, fullStream = false) {
        if (fullStream) {
            this.onFullAction = callback;
        }
        else {
            this.onAction = callback;
        }
    }
    addActionToStream(action) {
        const actionWithValues = this.addValuesToAction(action);
        // Do not send outside CALCULATE, SELECT and so on
        if (![ACTION_CALCULATE, ACTION_SELECT, ACTION_GET_PROPERTY_VALUE].includes(action.type) && this.onAction) {
            this.onAction(actionWithValues);
        }
        if (this.onFullAction) {
            this.onFullAction(actionWithValues);
        }
    }
    addValuesToAction(action) {
        var _a;
        switch (action.type) {
            case ACTION_ENTER_PROMPT: {
                switch (action.promptType) {
                    case PROMPT_TYPE_SINGLE_CREATURE_FILTERED: {
                        if ('restrictions' in action.promptParams) {
                            if (action.promptParams.restrictions) {
                                const restrictionsWithValues = action.promptParams.restrictions.map(({ type, value }) => ({
                                    type,
                                    value: this.getMetaValue(value, action.generatedBy),
                                }));
                                return Object.assign(Object.assign({}, action), { promptParams: Object.assign(Object.assign({}, action.promptParams), { restrictions: restrictionsWithValues }) });
                            }
                        }
                        else {
                            return Object.assign(Object.assign({}, action), { promptParams: Object.assign(Object.assign({}, action.promptParams), { restrictionValue: this.getMetaValue(action.promptParams.restrictionValue, action.generatedBy) }) });
                        }
                    }
                }
                return action;
            }
            case ACTION_EFFECT: {
                switch (action.effectType) {
                    case EFFECT_TYPE_CREATE_CONTINUOUS_EFFECT: {
                        return Object.assign(Object.assign({}, action), { staticAbilities: (_a = action.staticAbilities) === null || _a === void 0 ? void 0 : _a.map(ability => {
                                var _a;
                                let selectorParameter = ability.selectorParameter;
                                if (ability.selector === SELECTOR_ID) {
                                    selectorParameter = ability.selectorParameter ? (_a = this.getMetaValue(ability.selectorParameter, action.generatedBy)) === null || _a === void 0 ? void 0 : _a.id : null;
                                }
                                else {
                                    selectorParameter = this.getMetaValue(ability.selectorParameter, action.generatedBy);
                                }
                                return Object.assign(Object.assign({}, ability), { modifier: {
                                        operandOne: this.getMetaValue(ability.modifier.operandOne, action.generatedBy),
                                        operator: ability.modifier.operator,
                                    }, selectorParameter });
                            }) });
                    }
                }
            }
            default:
                return action;
        }
    }
    enableDebug() {
        this.debug = true;
    }
    setRollDebugValue(value) {
        this.rollDebugValue = value;
    }
    resetRollDebugValue() {
        this.rollDebugValue = null;
    }
    hasWinner() {
        return this.winner !== false;
    }
    /**
     * Starts recording un-actions for every Mutation API call.
     * Frames can be nested; `rollback(frame)` restores the state to the moment
     * the frame was started, `endSearchFrame(frame)` keeps the changes.
     */
    beginSearchFrame() {
        if (!this.journal) {
            this.journal = new Journal();
        }
        return this.journal.beginFrame(this.twister);
    }
    rollback(frame) {
        if (!this.journal) {
            throw new Error('No search frame to roll back');
        }
        this.batchSourceChanges(() => this.journal.rollback(frame, this));
        this.clearModifiedCardDataCache();
        if (!this.journal.hasFrames) {
            this.journal = null;
        }
    }
    endSearchFrame(frame) {
        if (!this.journal) {
            throw new Error('No search frame to end');
        }
        this.journal.endFrame(frame);
        if (!this.journal.hasFrames) {
            this.journal = null;
        }
    }
    clone() {
        const newObject = new State(clone(this.state));
        newObject.winner = this.winner;
        newObject.rollDebugValue = this.rollDebugValue;
        newObject.players = this.players;
        newObject.decks = this.decks;
        if (this.twister) {
            newObject.twister = new MersenneTwister(this.twisterSeed);
        }
        return newObject;
    }
    setPlayers(player1, player2) {
        this.players = [player1, player2];
        this.sourceChangeService.ensureCurrent();
        return this;
    }
    setDeck(player, cardNames) {
        if (this.players.includes(player)) {
            const deck = cardNames.map(card => {
                const cardObject = byName(card);
                if (!cardObject) {
                    throw new Error(`Unknown card in deck: ${card}`);
                }
                return new CardInGame(cardObject, player, this.nanoid);
            });
            this.decks.push({
                player,
                deck,
            });
        }
        else {
            throw new Error(`Non-existing player: ${player}`);
        }
    }
    enableTurnTimer(timer = 75) {
        this.turnTimer = timer;
        this.timerEnabled = true;
    }
    startTurnTimer() {
        if (this.turnTimer && this.turnTimer > 0) {
            this.turnTimeout = setTimeout(() => {
                this.endTurn();
            }, this.turnTimer * 1000);
            if (this.turnTimer > 20) {
                this.turnNotifyTimeout = setTimeout(() => {
                    this.update({ type: ACTION_TIME_NOTIFICATION, player: this.state.activePlayer });
                }, 20000);
            }
        }
    }
    stopTurnTimer() {
        if (this.turnTimeout) {
            clearTimeout(this.turnTimeout);
        }
        if (this.turnNotifyTimeout) {
            clearTimeout(this.turnNotifyTimeout);
        }
    }
    endTurn() {
        const { activePlayer } = this.state;
        this.update({ type: ACTION_EXIT_PROMPTS });
        while (this.state.activePlayer === activePlayer) {
            this.update({ type: ACTION_PASS, player: activePlayer });
        }
    }
    addActionToLog(action) {
        this.logEngine.addActionToLog(action);
    }
    createZones() {
        const [playerOne, playerTwo] = this.players;
        const deck1 = new Zone('Player 1 deck', ZONE_TYPE_DECK, playerOne);
        const deck2 = new Zone('Player 2 deck', ZONE_TYPE_DECK, playerTwo);
        if (this.twister) {
            deck1.setPRNG(this.twister);
            deck2.setPRNG(this.twister);
        }
        return [
            new Zone('Player 1 hand', ZONE_TYPE_HAND, playerOne),
            new Zone('Player 2 hand', ZONE_TYPE_HAND, playerTwo),
            deck1,
            deck2,
            new Zone('Player 1 discard', ZONE_TYPE_DISCARD, playerOne),
            new Zone('Player 2 discard', ZONE_TYPE_DISCARD, playerTwo),
            new Zone('Player 1 active magi', ZONE_TYPE_ACTIVE_MAGI, playerOne),
            new Zone('Player 2 active magi', ZONE_TYPE_ACTIVE_MAGI, playerTwo),
            new Zone('Player 1 magi pile', ZONE_TYPE_MAGI_PILE, playerOne),
            new Zone('Player 2 magi pile', ZONE_TYPE_MAGI_PILE, playerTwo),
            new Zone('Player 1 magi pile', ZONE_TYPE_DEFEATED_MAGI, playerOne),
            new Zone('Player 2 magi pile', ZONE_TYPE_DEFEATED_MAGI, playerTwo),
            new Zone('In play', ZONE_TYPE_IN_PLAY, null),
            new Zone('Set aside', ZONE_TYPE_SET_ASIDE, null),
        ];
    }
    serializeData(playerId, hideZones = true) {
        const gameEnded = !(this.winner === false);
        const opponentId = this.players.find(player => player !== playerId) || 0;
        return {
            zones: this.serializeZones(playerId, hideZones),
            continuousEffects: this.state.continuousEffects,
            step: this.state.step,
            turn: this.state.turn || 0,
            goesFirst: this.state.goesFirst || 0,
            activePlayer: this.state.activePlayer,
            prompt: this.state.prompt,
            promptType: this.state.promptType,
            promptMessage: this.state.promptMessage || null,
            promptPlayer: this.state.promptPlayer || null,
            promptGeneratedBy: this.state.promptGeneratedBy || null,
            promptParams: this.state.promptParams,
            opponentId,
            log: this.state.log,
            gameEnded,
            winner: gameEnded ? this.winner : null,
            cardsAttached: this.state.cardsAttached,
        };
    }
    serializeFullState(playerId) {
        const serializedState = this.serializeData(playerId, false);
        const opponentId = this.getOpponent(playerId);
        serializedState.zones.playerDeck = this.getZone(ZONE_TYPE_DECK, playerId).serialize(true);
        serializedState.zones.opponentDeck = this.getZone(ZONE_TYPE_DECK, opponentId).serialize(true);
        return Object.assign(Object.assign({}, serializedState), { spellMetaData: this.state.spellMetaData });
    }
    serializeZones(playerId, hideZones = true) {
        const opponentId = this.getOpponent(playerId);
        const setAside = this.getZone(ZONE_TYPE_SET_ASIDE);
        return Object.assign(Object.assign({}, (setAside.length ? { setAside: setAside.serialize() } : {})), { playerHand: this.getZone(ZONE_TYPE_HAND, playerId).serialize(), opponentHand: this.getZone(ZONE_TYPE_HAND, opponentId).serialize(hideZones), playerDeck: this.getZone(ZONE_TYPE_DECK, playerId).serialize(hideZones), opponentDeck: this.getZone(ZONE_TYPE_DECK, opponentId).serialize(hideZones), playerActiveMagi: this.getZone(ZONE_TYPE_ACTIVE_MAGI, playerId).serialize(), opponentActiveMagi: this.getZone(ZONE_TYPE_ACTIVE_MAGI, opponentId).serialize(), playerMagiPile: this.getZone(ZONE_TYPE_MAGI_PILE, playerId).serialize(), opponentMagiPile: this.getZone(ZONE_TYPE_MAGI_PILE, opponentId).serialize(hideZones), inPlay: this.getZone(ZONE_TYPE_IN_PLAY).cards.map(c => c.serialize()), playerDefeatedMagi: this.getZone(ZONE_TYPE_DEFEATED_MAGI, playerId).serialize(), opponentDefeatedMagi: this.getZone(ZONE_TYPE_DEFEATED_MAGI, opponentId).serialize(), playerDiscard: this.getZone(ZONE_TYPE_DISCARD, playerId).serialize(), opponentDiscard: this.getZone(ZONE_TYPE_DISCARD, opponentId).serialize() });
    }
    setup() {
        if (this.players.length < 2) {
            throw new Error('Not enough players');
        }
        if (this.decks.length < 2) {
            throw new Error('Not enough decks for players');
        }
        const zones = this.state.zones.length == 0 ? this.createZones() : this.state.zones;
        this.state.zones = zones;
        this.refreshEffectRegistries();
        this.decks.forEach(({ player, deck }) => {
            const magi = deck.filter(card => card.card.type === TYPE_MAGI);
            const rest = deck.filter(card => card.card.type != TYPE_MAGI);
            this.getZone(ZONE_TYPE_MAGI_PILE, player).add(magi);
            this.getZone(ZONE_TYPE_DECK, player).add(rest).shuffle();
        });
        // @ts-ignore
        const randomValue = this.twister ? this.twister.random() : Math.random();
        const goesFirst = this.players[(randomValue > 0.5 ? 0 : 1)];
        this.state.zones = zones;
        this.state.step = null;
        this.state.turn = 1;
        this.state.goesFirst = goesFirst;
        this.state.activePlayer = goesFirst;
        this.state.controllingPlayer = goesFirst;
    }
    getOpponent(player) {
        const opponent = this.players.find(pl => pl != player);
        return opponent || 0;
    }
    clearModifiedCardDataCache() {
        this.selectorEngine.clearModifiedCardDataCache();
    }
    get modifiedCardDataCache() {
        return this.selectorEngine.modifiedCardDataCache;
    }
    getZone(type, player = null) {
        const key = `${type}${player}`;
        if (this.zoneHash.has(key)) {
            return this.zoneHash.get(key);
        }
        const result = this.state.zones.find(zone => zone.type === type && (type === ZONE_TYPE_SET_ASIDE || zone.player == player || player == null)) || new Zone('Empty zone', ZONE_TYPE_DECK);
        this.zoneHash.set(key, result);
        return result;
    }
    getCurrentStep() {
        return this.state.step;
    }
    getActivePlayer() {
        return this.state.activePlayer;
    }
    getControllingPlayer() {
        for (const ability of this.selectorEngine.getActiveContinuousStaticAbilities()) {
            if (ability.property === PROPERTY_CONTROLLING_PLAYER &&
                (ability.selector !== SELECTOR_CREATURES_OF_PLAYER || ability.selectorParameter === this.state.activePlayer) &&
                typeof ability.modifier.operandOne === 'number') {
                return ability.modifier.operandOne;
            }
        }
        return this.state.controllingPlayer;
    }
    getStepId() {
        var _a;
        var _b;
        return this.state.step === null ? null : (_b = (_a = steps[this.state.step]) === null || _a === void 0 ? void 0 : _a.id) !== null && _b !== void 0 ? _b : null;
    }
    getCurrentPriority() {
        return this.state.step === null ? 0 : steps[this.state.step].priority;
    }
    /*
     * Mutation API
     *
     * Every change to the game state should go through one of these methods.
     * The reducer (`update`) and the action maps call them instead of
     * writing into `this.state`, zones or cards directly, so there is a single
     * place to hook into for logging, undo, validation or cache invalidation.
     *
     * While a search frame is open (see `beginSearchFrame`), every method
     * records an un-action into the journal before changing anything.
     */
    recordStateFields(...keys) {
        if (!this.journal)
            return;
        const previous = {};
        for (const key of keys) {
            previous[key] = this.state[key];
        }
        this.journal.record({ kind: 'stateFields', previous });
    }
    recordKey(target, key) {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({
            kind: 'key',
            target,
            key,
            had: key in target,
            previous: target[key],
        });
    }
    /** Call before deleting keys from the record, so rollback can restore their order */
    recordRecord(target) {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({
            kind: 'record',
            target,
            previous: Object.assign({}, target),
        });
    }
    rememberCardValue(card, key, value) {
        var _a;
        const memory = (_a = card.data.memory) !== null && _a !== void 0 ? _a : {};
        const previous = Object.hasOwn(memory, key) ? memory[key] : [];
        if (previous.includes(value))
            return;
        this.recordKey(card.data, 'memory');
        card.data.memory = Object.assign(Object.assign({}, memory), { [key]: [...previous, value] });
    }
    recordCardData(card) {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({
            kind: 'cardData',
            card,
            previous: snapshotCardData(card),
        });
    }
    recordEnergy(card) {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({
            kind: 'energy',
            card,
            previousEnergy: card.data.energy,
            previousEnergyLostThisTurn: card.data.energyLostThisTurn,
        });
    }
    // Game result and turn
    unsetWinner() {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'winner', previous: this.winner });
        this.winner = false;
    }
    setWinner(player) {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'winner', previous: this.winner });
        this.winner = player;
    }
    setTurn(turn) {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'turn', previous: this.turn });
        this.turn = turn;
    }
    // Energy
    /** Adds (positive amount) or removes (negative amount) energy from the card */
    changeEnergy(card, amount) {
        this.recordEnergy(card);
        if (amount < 0) {
            card.removeEnergy(-amount);
        }
        else {
            card.addEnergy(amount);
        }
    }
    setEnergy(card, amount) {
        this.recordEnergy(card);
        card.setEnergy(amount);
    }
    // Card flags
    markAttackDone(card) {
        this.recordCardData(card);
        card.markAttackDone();
    }
    markAttackReceived(card) {
        this.recordCardData(card);
        card.markAttackReceived();
    }
    unmarkAttackReceived(card) {
        this.recordCardData(card);
        card.unmarkAttackReceived();
    }
    markDefeatedCreature(card) {
        this.recordCardData(card);
        card.markDefeatedCreature();
    }
    unmarkDefeatedCreature(card) {
        this.recordCardData(card);
        card.unmarkDefeatedCreature();
    }
    forbidAttacks(card) {
        this.recordCardData(card);
        card.forbidAttacks();
    }
    clearAttackMarkers(card) {
        this.recordCardData(card);
        card.clearAttackMarkers();
    }
    setActionUsed(card, actionName) {
        this.recordCardData(card);
        card.setActionUsed(actionName);
    }
    clearActionsUsed(card) {
        this.recordCardData(card);
        card.clearActionsUsed();
    }
    // Zones
    /**
     * Moves the card between zones. Moved card becomes a new object with a new id.
     * Returns the new card object, or null if the card is not in the source zone.
     */
    moveCard(card, from, to, bottom = false) {
        var _a;
        const fromIndex = from.cards.findIndex(({ id }) => id === card.id);
        if (fromIndex === -1) {
            return null;
        }
        const newCard = new CardInGame(card.card, card.owner, this.nanoid);
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'moveCard', card, newCard, from, to, fromIndex });
        const previousFrom = [...from.cards];
        const previousTo = from === to ? previousFrom : [...to.cards];
        this.batchSourceChanges(() => {
            if (bottom) {
                to.add([newCard]);
            }
            else {
                to.addToTop([newCard]);
            }
            from.removeById(card.id);
            this.notifyZoneChange(to, previousTo);
            if (from !== to)
                this.notifyZoneChange(from, previousFrom);
        });
        return newCard;
    }
    setZoneCards(zone, cards) {
        var _a;
        const previous = zone.cards;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'zoneCards', zone, previousCards: [...previous] });
        zone.cards = cards;
        this.notifyZoneChange(zone, previous);
    }
    shuffleZone(zone) {
        var _a;
        var _b;
        if (zone.type === ZONE_TYPE_IN_PLAY || zone.type === ZONE_TYPE_ACTIVE_MAGI) {
            throw new Error('Active source zones cannot be shuffled');
        }
        const previousCards = [...zone.cards];
        // Shuffle works in place, so we keep a copy
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'zoneCards', zone, previousCards });
        zone.shuffle((_b = this.twister) !== null && _b !== void 0 ? _b : undefined);
    }
    // Spell metadata
    setSpellMetadata(metadata, spellId) {
        this.recordKey(this.state.spellMetaData, spellId);
        this.state.spellMetaData[spellId] = metadata;
    }
    setSpellMetaDataField(field, value, spellId) {
        if (!spellId) {
            throw new Error('Saving spell metadata field without spellId');
        }
        const metaData = this.getSpellMetadata(spellId);
        this.setSpellMetadata(Object.assign(Object.assign({}, metaData), { [field]: value }), spellId);
    }
    clearSpellMetaDataField(field, spellId) {
        const spellMetaData = this.state.spellMetaData[spellId];
        if (spellMetaData && field in spellMetaData) {
            this.recordRecord(spellMetaData);
            delete spellMetaData[field];
        }
        if (spellId in this.state.spellMetaData && Object.keys(spellMetaData).length === 0) {
            this.recordRecord(this.state.spellMetaData);
            delete this.state.spellMetaData[spellId];
        }
    }
    // Attachments
    attachCard(cardId, attachmentTargetId) {
        this.recordKey(this.state.attachedTo, cardId);
        this.recordKey(this.state.cardsAttached, attachmentTargetId);
        this.state.attachedTo[cardId] = attachmentTargetId;
        this.state.cardsAttached[attachmentTargetId] = [
            ...(this.state.cardsAttached[attachmentTargetId] || []),
            cardId,
        ];
    }
    removeAttachments(cardId) {
        if (cardId in this.state.cardsAttached) {
            this.recordRecord(this.state.attachedTo);
            for (let attachedCardId of this.state.cardsAttached[cardId]) {
                if (attachedCardId in this.state.attachedTo) {
                    delete this.state.attachedTo[attachedCardId];
                }
            }
            this.recordRecord(this.state.cardsAttached);
            delete this.state.cardsAttached[cardId];
        }
    }
    detachCard(cardId) {
        if (cardId in this.state.attachedTo) {
            const attachedTargetId = this.state.attachedTo[cardId];
            this.recordRecord(this.state.attachedTo);
            this.recordRecord(this.state.cardsAttached);
            delete this.state.attachedTo[cardId];
            this.state.cardsAttached[attachedTargetId] =
                this.state.cardsAttached[attachedTargetId].filter(attachedCard => attachedCard !== cardId);
            if (this.state.cardsAttached[attachedTargetId].length === 0) {
                delete this.state.cardsAttached[attachedTargetId];
            }
        }
    }
    // Continuous effects and triggers
    addContinuousEffect(effect) {
        var _a;
        const previous = [...this.state.continuousEffects];
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'arrayPush', array: this.state.continuousEffects, count: 1 });
        this.state.continuousEffects.push(effect);
        this.notifySourceChange({ kind: 'continuous', previous, current: this.state.continuousEffects });
    }
    setContinuousEffects(effects) {
        const previous = this.state.continuousEffects;
        this.recordStateFields('continuousEffects');
        this.state.continuousEffects = effects;
        this.notifySourceChange({ kind: 'continuous', previous, current: effects });
    }
    addDelayedTrigger(trigger) {
        var _a;
        const previous = [...this.state.delayedTriggers];
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'arrayPush', array: this.state.delayedTriggers, count: 1 });
        this.state.delayedTriggers.push(trigger);
        this.notifySourceChange({ kind: 'delayed', previous, current: this.state.delayedTriggers });
    }
    removeDelayedTrigger(triggerId) {
        const previous = this.state.delayedTriggers;
        this.recordStateFields('delayedTriggers');
        this.state.delayedTriggers = this.state.delayedTriggers.filter(({ id }) => id != triggerId);
        this.notifySourceChange({ kind: 'delayed', previous, current: this.state.delayedTriggers });
    }
    // Prompts
    setPrompt(prompt) {
        this.recordStateFields('prompt', 'promptType', 'promptParams', 'promptMessage', 'promptPlayer', 'promptVariable', 'promptGeneratedBy');
        this.state.prompt = true;
        this.state.promptType = prompt.promptType;
        this.state.promptParams = prompt.promptParams;
        this.state.promptMessage = prompt.promptMessage;
        this.state.promptPlayer = prompt.promptPlayer;
        this.state.promptVariable = prompt.promptVariable;
        this.state.promptGeneratedBy = prompt.promptGeneratedBy;
    }
    clearPrompt() {
        this.recordStateFields('prompt', 'promptType', 'promptParams', 'promptMessage', 'promptVariable', 'promptGeneratedBy');
        this.state.prompt = false;
        this.state.promptType = null;
        this.state.promptMessage = undefined;
        this.state.promptGeneratedBy = undefined;
        this.state.promptVariable = undefined;
        this.state.promptParams = {};
    }
    /** Sets actions to apply if the may effect is accepted (and, optionally, if it is declined) */
    setMayEffectActions(mayEffectActions, fallbackActions) {
        this.recordStateFields('mayEffectActions', 'fallbackActions');
        this.state.mayEffectActions = mayEffectActions;
        if (fallbackActions) {
            this.state.fallbackActions = fallbackActions;
        }
    }
    clearMayEffectActions() {
        this.recordStateFields('mayEffectActions', 'fallbackActions');
        this.state.mayEffectActions = [];
        this.state.fallbackActions = [];
    }
    // Action queue
    addActions(...args) {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'arrayPush', array: this.state.actions, count: args.length });
        this.state.actions.push(...args);
    }
    transformIntoActions(...args) {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'arrayUnshift', array: this.state.actions, count: args.length });
        this.state.actions.unshift(...args);
    }
    setActions(actions) {
        this.recordStateFields('actions');
        this.state.actions = actions;
    }
    setSavedActions(actions) {
        this.recordStateFields('savedActions');
        this.state.savedActions = actions;
    }
    // Turn and step
    setStep(step) {
        this.recordStateFields('step');
        this.state.step = step;
    }
    /** Sets both the active and the controlling player */
    setActivePlayer(player) {
        this.recordStateFields('activePlayer', 'controllingPlayer');
        this.state.activePlayer = player;
        this.state.controllingPlayer = player;
    }
    // Log
    addLogEntry(entry) {
        var _a;
        (_a = this.journal) === null || _a === void 0 ? void 0 : _a.record({ kind: 'arrayPush', array: this.state.log, count: 1 });
        this.state.log.push(entry);
    }
    getNextAction() {
        if (this.journal && this.state.actions.length > 0) {
            this.journal.record({ kind: 'arrayShift', array: this.state.actions, item: this.state.actions[0] });
        }
        return this.state.actions.shift();
    }
    hasActions() {
        return this.state.actions.length > 0;
    }
    getSpellMetadata(spellId) {
        return this.state.spellMetaData[spellId] || {};
    }
    getMetaValue(value, spellId) {
        if (typeof value == 'string' &&
            value[0] == '$' &&
            spellId) {
            const variableName = value.slice(1);
            const spellMetaData = this.getSpellMetadata(spellId);
            return (variableName in spellMetaData) ? spellMetaData[variableName] : null;
        }
        else {
            return value;
        }
    }
    /**
         * Same as getMetaValue, but instead of $-variables it uses %-variables
         * $-variables are kept intact, we probably need them
         * %-variables include usual "self": link to trigger source
         */
    prepareMetaValue(value, action, self, spellId) {
        if (value === '%self')
            return self;
        if (typeof value == 'string' &&
            value[0] == '%') {
            const variableName = value.slice(1);
            // %-variables first refer to action's properties
            if (Object.hasOwn(action, variableName))
                return action[variableName];
            // if not, we use spellMetaData
            const spellMetaData = this.getSpellMetadata(spellId);
            return Object.hasOwn(spellMetaData, variableName) ? spellMetaData[variableName] : null;
        }
        else {
            return value;
        }
    }
    selectNthCardOfZone(player, zoneType, cardNumber, restrictions) {
        return this.selectorEngine.selectNthCardOfZone(player, zoneType, cardNumber, restrictions);
    }
    selectRandomCardOfZone(player, zoneType) {
        return this.selectorEngine.selectRandomCardOfZone(player, zoneType);
    }
    useSelector(selector, player, argument) {
        return this.selectorEngine.useSelectorAny(selector, player, argument);
    }
    getByProperty(target, property, subProperty = null) {
        return this.selectorEngine.getByPropertyAny(target, property, subProperty);
    }
    isCardAffectedByEffect(card, effect) {
        const protection = this.modifyByStaticAbilities(card, PROPERTY_PROTECTION);
        if (protection) {
            // Is the `from` right?
            if ((effect.spell && protection.from && protection.from.includes(PROTECTION_FROM_SPELLS)) ||
                (effect.power && protection.from && protection.from.includes(PROTECTION_FROM_POWERS)) ||
                (effect.attack && protection.from && protection.from.includes(PROTECTION_FROM_ATTACKS))) {
                if ((effect.effectType === EFFECT_TYPE_DISCARD_ENERGY_FROM_CREATURE && protection.type === PROTECTION_TYPE_ENERGY_LOSS) ||
                    (effect.effectType === EFFECT_TYPE_DISCARD_CREATURE_FROM_PLAY && protection.type === PROTECTION_TYPE_DISCARDING_FROM_PLAY) ||
                    protection.type === PROTECTION_TYPE_GENERAL) {
                    const source = effect.source;
                    if (!source)
                        return false;
                    if (protection.restrictions) {
                        const restrictions = protection.restrictions.map(restriction => restriction.value === '$targetController'
                            ? Object.assign(Object.assign({}, restriction), { value: this.modifyByStaticAbilities(card, PROPERTY_CONTROLLER) }) : restriction);
                        const cardFilter = this.makeCardFilter(restrictions);
                        if (cardFilter(source))
                            return false;
                    }
                    else {
                        return false;
                    }
                }
            }
        }
        // Energy stasis check
        if (card.modifiedCard.data.energyStasis) {
            if (effect.effectType === EFFECT_TYPE_ADD_ENERGY_TO_CREATURE ||
                effect.effectType === EFFECT_TYPE_DISCARD_ENERGY_FROM_CREATURE ||
                effect.effectType === EFFECT_TYPE_MOVE_ENERGY) {
                if (effect.source && effect.source.data.controller === card.data.controller &&
                    (effect.spell ||
                        effect.power)) {
                    return false;
                }
            }
        }
        return true;
    }
    isCardAffectedByStaticAbility(card, staticAbility) {
        return this.selectorEngine.isCardAffectedByStaticAbility(card, staticAbility);
    }
    modifyByStaticAbilities(target, property, subProperty = null) {
        return this.selectorEngine.modifyByStaticAbilities(target, property, subProperty);
    }
    layeredDataReducer(currentCard, staticAbility) {
        return this.selectorEngine.layeredDataReducer(currentCard, staticAbility);
    }
    makeChecker(restriction, restrictionValue) {
        return this.selectorEngine.makeChecker(restriction, restrictionValue);
    }
    checkAnyCardForRestriction(cards, restriction, restrictionValue) {
        return this.selectorEngine.checkAnyCardForRestriction(cards, restriction, restrictionValue);
    }
    checkAnyCardForRestrictions(cards, restrictions) {
        return this.selectorEngine.checkAnyCardForRestrictions(cards, restrictions);
    }
    checkCardsForRestriction(cards, restriction, restrictionValue) {
        return this.selectorEngine.checkCardsForRestriction(cards, restriction, restrictionValue);
    }
    makeCardFilter(restrictions = []) {
        return this.selectorEngine.makeCardFilter(restrictions);
    }
    getObjectOrSelf(action, self, object, property) {
        if (typeof object === 'boolean' || typeof object === 'number') {
            return object;
        }
        if (object === 'self') {
            return self;
        }
        return property ? this.getMetaValue(action[object], action.generatedBy) : object;
    }
    clearReplacementEffectsCache() {
        this.replacementEffectRegistry.invalidate();
    }
    replaceByReplacementEffect(action) {
        var _a;
        var _b;
        const zoneReplacements = this.replacementEffectRegistry.getCandidates();
        const continuousReplacements = this.state.continuousEffects.flatMap(({ id, self, replacementEffects }) => self ? (replacementEffects !== null && replacementEffects !== void 0 ? replacementEffects : []).map(replacement => (Object.assign(Object.assign({}, replacement), { self, continuousId: id }))) : []);
        let replacementFound = false;
        let appliedReplacerId = null;
        let appliedReplacerSelf = null;
        let replaceWith = null;
        let foundReplacer = null;
        for (const replacer of [...zoneReplacements, ...continuousReplacements]) {
            // Eligibility changes during a turn and when card data is rolled back.
            if (replacer.oncePerTurn && replacer.self.wasActionUsed(replacer.name || 'unknown effect')) {
                continue;
            }
            const replacerId = (_b = replacer.continuousId) !== null && _b !== void 0 ? _b : replacer.self.id;
            if ('replacedBy' in action && ((_a = action.replacedBy) === null || _a === void 0 ? void 0 : _a.includes(replacerId))) {
                break;
            }
            if (this.matchAction(action, replacer.find, replacer.self)) {
                foundReplacer = replacer;
                replacementFound = true;
                appliedReplacerSelf = replacer.self;
                appliedReplacerId = replacerId;
                replaceWith = (replacer.replaceWith instanceof Array) ? replacer.replaceWith : [replacer.replaceWith];
            }
        }
        const previouslyReplacedBy = ('replacedBy' in action && action.replacedBy) ? action.replacedBy : [];
        if (!action) {
            throw new Error('Empty action found in the queue');
        }
        if (replacementFound && replaceWith) {
            const resultEffects = appliedReplacerSelf ? replaceWith.map(((appliedReplacerSelf) => (replacementEffect) => {
                if ('type' in replacementEffect && replacementEffect.type == ACTION_EXIT_PROMPTS) {
                    throw new Error('Cannot replace anything with ACTION_EXIT_PROMPTS');
                }
                if (!('type' in replacementEffect)) {
                    const resultEffect = Object.assign(Object.assign({ type: ACTION_EFFECT }, replacementEffect), { replacedBy: appliedReplacerId ? [
                            ...previouslyReplacedBy,
                            appliedReplacerId,
                        ] : previouslyReplacedBy, generatedBy: action.generatedBy || this.nanoid(), player: appliedReplacerSelf.data.controller });
                    Object.keys(replacementEffect)
                        .filter(key => !['type', 'effectType'].includes(key))
                        .forEach(key => {
                        const value = this.prepareMetaValue(replacementEffect[key], action, appliedReplacerSelf, action.generatedBy || 'thegame');
                        resultEffect[key] = value;
                    });
                    return resultEffect;
                }
                let resultEffect /*: WithReplacementValues<EffectType, EffectType>*/ = Object.assign(Object.assign({}, replacementEffect), { replacedBy: appliedReplacerId ? [
                        ...previouslyReplacedBy,
                        appliedReplacerId,
                    ] : previouslyReplacedBy, generatedBy: action.generatedBy || this.nanoid(), player: appliedReplacerSelf.data.controller });
                // prepare %-values on created action
                Object.keys(replacementEffect)
                    .filter(key => !['type', 'effectType'].includes(key))
                    .forEach(key => {
                    const value = this.prepareMetaValue(replacementEffect[key], action, appliedReplacerSelf, action.generatedBy || 'thegame');
                    resultEffect[key] = value;
                });
                return resultEffect;
            })(appliedReplacerSelf)) : [];
            // If the replacer is one-time, set the action usage
            if (appliedReplacerSelf && foundReplacer && foundReplacer.oncePerTurn && foundReplacer.name) {
                this.setActionUsed(appliedReplacerSelf, foundReplacer.name);
            }
            if (foundReplacer && foundReplacer.mayEffect) {
                const replacedBy = ('replacedBy' in action && action.replacedBy) ? [...action.replacedBy] : [];
                if (appliedReplacerId) {
                    replacedBy.push(appliedReplacerId);
                }
                this.setMayEffectActions(resultEffects, [Object.assign(Object.assign({}, action), { replacedBy })]);
                return [{
                        type: ACTION_ENTER_PROMPT,
                        promptType: PROMPT_TYPE_MAY_ABILITY,
                        promptParams: {
                            effect: {
                                name: foundReplacer.name,
                                text: foundReplacer.text,
                            },
                        },
                        generatedBy: appliedReplacerId,
                        player: appliedReplacerSelf ? appliedReplacerSelf.data.controller : 0, // This is strange @todo check if appliedReplacerSelf can be null
                    }];
            }
            else {
                return resultEffects;
            }
        }
        return [action];
    }
    checkCondition(action, self, condition) {
        if (!('objectOne' in condition) ||
            !('objectTwo' in condition)) {
            throw new Error('Missing object field in condition');
        }
        // Sometimes, spellData stores arrays of cards. If we got array to check condition on, use only first item.
        const multiObjectOne = this.getObjectOrSelf(action, self, condition.objectOne, 'propertyOne' in condition && Boolean(condition.propertyOne));
        const objectOne = (multiObjectOne instanceof Array) ? multiObjectOne[0] : multiObjectOne;
        const multiObjectTwo = this.getObjectOrSelf(action, self, condition.objectTwo, 'propertyTwo' in condition && Boolean(condition.propertyTwo));
        const objectTwo = (multiObjectTwo instanceof Array) ? multiObjectTwo[0] : multiObjectTwo;
        // So here either objectOne or objectTwo might be an array. 
        if (objectOne instanceof Array || objectTwo instanceof Array) {
            throw new Error('Whoops, array in checkCondition');
        }
        const operandOne = (condition.propertyOne && condition.propertyOne !== ACTION_PROPERTY) ? this.modifyByStaticAbilities(objectOne, condition.propertyOne) : objectOne;
        const operandTwo = (condition.propertyTwo && condition.propertyTwo !== ACTION_PROPERTY) ? this.modifyByStaticAbilities(objectTwo, condition.propertyTwo) : objectTwo;
        switch (condition.comparator) {
            case '!=':
                return operandOne !== operandTwo;
            case '=':
                return operandOne == operandTwo;
            case '>':
                return operandOne > operandTwo;
            case '<':
                return operandOne < operandTwo;
            case '>=':
                return operandOne >= operandTwo;
            case '<=':
                return operandOne <= operandTwo;
            case 'includes':
                return operandOne.length && operandOne.includes(operandTwo);
        }
    }
    matchAction(action, find, self) {
        if (action.type !== ACTION_EFFECT) {
            return false;
        }
        if (action.effectType !== find.effectType) {
            return false;
        }
        const conditions = find.conditions.map(condition => {
            let result = false;
            try {
                result = this.checkCondition(action, self, condition);
            }
            catch (e) {
                console.error('Failure checking condition');
                console.dir(condition);
            }
            return result;
        });
        return conditions.every(result => result === true);
    }
    triggerAbilities(action) {
        var _a;
        for (const registration of this.triggerEffectRegistry.getMatchingTriggers(action)) {
            const replacer = Object.assign(Object.assign({}, registration.trigger), { self: registration.self });
            const triggeredId = registration.kind === 'continuous' ? registration.id : replacer.self.id;
            const player = registration.kind === 'continuous' ? registration.player : replacer.self.data.controller;
            if (replacer.self)
                this.setSpellMetaDataField('source', replacer.self, triggeredId);
            if (((_a = replacer.self) === null || _a === void 0 ? void 0 : _a.card.type) === TYPE_CREATURE) {
                this.setSpellMetaDataField('sourceCreature', replacer.self, triggeredId);
            }
            const actionWithValues = Object.fromEntries(Object.entries(action).map(([key, value]) => {
                if (typeof value === 'string' && value.startsWith('$')) {
                    return [key, this.getMetaValue(value, action.generatedBy)];
                }
                return [key, value];
            }));
            const preparedEffects = replacer.effects.map(effect => {
                const resultEffect = {
                    type: effect.type || ACTION_EFFECT,
                    generatedBy: triggeredId,
                    triggeredId: [triggeredId],
                    triggerSource: replacer.self,
                    player,
                };
                if (effect.type === ACTION_EFFECT && resultEffect.type === ACTION_EFFECT) {
                    resultEffect.effectType = effect.effectType;
                }
                Object.keys(effect)
                    .filter(key => !['type', 'effectType'].includes(key))
                    .forEach(key => {
                    const propertyValue = effect[key];
                    const value = this.prepareMetaValue(propertyValue, actionWithValues, replacer.self, action.generatedBy || this.nanoid());
                    resultEffect[key] = value;
                });
                return resultEffect;
            });
            preparedEffects.push({
                type: ACTION_EFFECT,
                effectType: EFFECT_TYPE_TRIGGERED_ABILITY_FINISHED,
                generatedBy: triggeredId,
            });
            const allPromptsAreDoable = registration.kind === 'continuous'
                ? this.promptValidator.checkPrompts(replacer.self, preparedEffects, false, 0, player, triggeredId)
                : this.checkPrompts(replacer.self, preparedEffects, false, 0);
            if (allPromptsAreDoable) {
                if (replacer.mayEffect) {
                    this.setMayEffectActions(preparedEffects);
                    this.transformIntoActions({
                        type: ACTION_ENTER_PROMPT,
                        promptType: PROMPT_TYPE_MAY_ABILITY,
                        promptParams: {
                            effect: {
                                name: replacer.name || 'Generic replacer',
                                text: replacer.text || 'There was an error determining the replacer for the effect',
                            },
                        },
                        generatedBy: triggeredId,
                        player,
                    });
                }
                else {
                    this.transformIntoActions(...preparedEffects);
                }
            }
            if (registration.kind === 'delayed' && registration.id) {
                this.removeDelayedTrigger(registration.id);
            }
        }
    }
    convertPromptActionToEffect(action) {
        return convertPromptActionToEffect(action, this);
    }
    performCalculation(operator, operandOne, operandTwo) {
        return performCalculation(operator, operandOne, operandTwo);
    }
    calculateTotalCost(card) {
        return this.selectorEngine.calculateTotalCost(card);
    }
    getAvailableCards(player, topMagi) {
        var _a, _b;
        const deckCards = this.getZone(ZONE_TYPE_DECK, player).cards.map(({ card }) => card.name);
        const discardCards = this.getZone(ZONE_TYPE_DISCARD, player).cards.map(({ card }) => card.name);
        const searchableCards = [...deckCards, ...discardCards];
        const availableCards = ((_b = (_a = topMagi.card.data) === null || _a === void 0 ? void 0 : _a.startingCards) === null || _b === void 0 ? void 0 : _b.filter(card => searchableCards.includes(card))) || [];
        return availableCards;
    }
    checkPrompts(source, preparedActions, isPower = false, powerCost = 0) {
        return this.promptValidator.checkPrompts(source, preparedActions, isPower, powerCost);
    }
    canDeclareAttack(source, target) {
        const player = this.modifyByStaticAbilities(source, PROPERTY_CONTROLLER);
        const defender = this.modifyByStaticAbilities(target, PROPERTY_CONTROLLER);
        return player === this.state.activePlayer && defender !== player &&
            source.card.type === TYPE_CREATURE && this.getZone(ZONE_TYPE_IN_PLAY).containsId(source.id) &&
            this.modifyByStaticAbilities(source, PROPERTY_ABLE_TO_ATTACK) &&
            source.data.attacked < this.modifyByStaticAbilities(source, PROPERTY_ATTACKS_PER_TURN) &&
            this.modifyByStaticAbilities(target, PROPERTY_CAN_BE_ATTACKED) &&
            (target.card.type === TYPE_CREATURE ? this.getZone(ZONE_TYPE_IN_PLAY).containsId(target.id) :
                target.card.type === TYPE_MAGI && this.getZone(ZONE_TYPE_ACTIVE_MAGI, defender).containsId(target.id) &&
                    (!this.useSelector(SELECTOR_OWN_CREATURES, defender).length ||
                        this.modifyByStaticAbilities(source, PROPERTY_CAN_ATTACK_MAGI_DIRECTLY)));
    }
    hasRequiredAttack(player) {
        const required = this.useSelector(SELECTOR_OWN_CREATURES, player).filter(card => !card.data.hasAttacked && this.modifyByStaticAbilities(card, PROPERTY_MUST_ATTACK));
        if (!required.length)
            return false;
        const opponent = this.getOpponent(player);
        const targets = [...this.useSelector(SELECTOR_OWN_CREATURES, opponent), ...this.getZone(ZONE_TYPE_ACTIVE_MAGI, opponent).cards];
        return required.some(card => targets.some(target => this.canDeclareAttack(card, target)));
    }
    update(initialAction) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var _k, _l;
        if (this.hasWinner()) {
            return false;
        }
        this.addActions(initialAction);
        while (this.hasActions()) {
            let rawAction = this.getNextAction();
            if (rawAction.type === ACTION_EFFECT && rawAction.effectType === EFFECT_TYPE_DISCARD_CREATURE_FROM_PLAY) {
                // A queued discard may outlive its target. Reject it before replacement
                // effects, the action stream and abilities such as Sphor's Scavenge see it.
                const resolved = this.getMetaValue(rawAction.target, rawAction.generatedBy);
                const targets = (Array.isArray(resolved) ? resolved : [resolved])
                    .filter((card) => !!card && this.getZone(ZONE_TYPE_IN_PLAY).containsId(card.id));
                if (!targets.length)
                    continue;
                if (Array.isArray(resolved))
                    rawAction = Object.assign(Object.assign({}, rawAction), { target: targets });
            }
            const replacedActions = this.replaceByReplacementEffect(rawAction);
            const action = replacedActions[0];
            if (replacedActions.length > 1) {
                // Stuff the rest of them into beginning of the action queue
                this.transformIntoActions(...replacedActions.slice(1));
            }
            if (this.state.prompt && !(action.type === ACTION_RESOLVE_PROMPT || action.type === ACTION_CONCEDE || action.type === ACTION_EXIT_PROMPTS || (action.type == ACTION_EFFECT && action.effectType == EFFECT_TYPE_PROMPT_ENTERED))) {
                showAction(action);
                throw new Error('Non-prompt action in the prompt state');
            }
            if (this.debug) {
                showAction(action);
            }
            if (this.getCurrentPriority() === PRIORITY_ATTACK &&
                (action.type === ACTION_PASS || action.type === ACTION_ATTACK)) {
                const controllingPlayer = this.getControllingPlayer();
                const activePlayer = this.state.activePlayer;
                if (controllingPlayer !== activePlayer && (!('player' in action) || action.player !== controllingPlayer))
                    return false;
                if (action.type === ACTION_PASS && action.player === controllingPlayer && this.hasRequiredAttack(activePlayer))
                    return false;
                if (action.type === ACTION_ATTACK && controllingPlayer !== activePlayer) {
                    const source = this.getMetaValue(action.source, action.generatedBy);
                    const target = this.getMetaValue(action.target, action.generatedBy);
                    const pack = (_k = this.getMetaValue(action.additionalAttackers, action.generatedBy)) !== null && _k !== void 0 ? _k : [];
                    if (!source || !target || !this.canDeclareAttack(source, target) ||
                        pack.some((card) => this.modifyByStaticAbilities(card, PROPERTY_CONTROLLER) !== activePlayer))
                        return false;
                }
            }
            this.addActionToLog(action);
            this.addActionToStream(action);
            this.triggerAbilities(action);
            switch (action.type) {
                case ACTION_CONCEDE: {
                    const opponentId = this.getOpponent(action.player);
                    this.transformIntoActions({
                        type: ACTION_PLAYER_WINS,
                        player: opponentId,
                    });
                    break;
                }
                case ACTION_PLAYER_WINS: {
                    this.setWinner(action.player);
                    this.setActions([]);
                    break;
                }
                case ACTION_ATTACK: {
                    const attackSource = action.generatedBy ? this.getMetaValue(action.source, action.generatedBy) : action.source;
                    const attackTarget = action.generatedBy ? this.getMetaValue(action.target, action.generatedBy) : action.target;
                    const additionalAttackers = (action.generatedBy ? this.getMetaValue(action.additionalAttackers, action.generatedBy) : action.additionalAttackers) || [];
                    const sourceAttacksPerTurn = this.modifyByStaticAbilities(attackSource, PROPERTY_ATTACKS_PER_TURN);
                    const attackerCanAttack = this.modifyByStaticAbilities(attackSource, PROPERTY_ABLE_TO_ATTACK);
                    if (!attackerCanAttack) {
                        console.error(`Somehow ${attackSource.card.name} cannot attack`);
                    }
                    else {
                        const targetCanBeAttacked = this.modifyByStaticAbilities(attackTarget, PROPERTY_CAN_BE_ATTACKED);
                        if (!targetCanBeAttacked) {
                            console.error(`Somehow ${attackSource.card.name} cannot be attacked`);
                        }
                        else {
                            const sourceHasAttacksLeft = attackSource.data.attacked < sourceAttacksPerTurn;
                            const additionalAttackersCanAttack = additionalAttackers.every((card) => card.card.data.canPackHunt && this.modifyByStaticAbilities(card, PROPERTY_ABLE_TO_ATTACK));
                            const additionalAttackersHasAttacksLeft = additionalAttackers.every((card) => card.data.attacked < this.modifyByStaticAbilities(card, PROPERTY_ATTACKS_PER_TURN));
                            const targetIsMagi = attackTarget.card.type == TYPE_MAGI;
                            const opponentCreatures = this.useSelector(SELECTOR_OWN_CREATURES, attackTarget.owner);
                            const magiHasCreatures = opponentCreatures instanceof Array && opponentCreatures.length > 0;
                            const attackApproved = !targetIsMagi || ( // Either we attack a creature
                            targetIsMagi && ( // Or we are attacking a magi, but then...
                            !magiHasCreatures || // ...he either shouldn't have creatures
                                this.modifyByStaticAbilities(attackSource, PROPERTY_CAN_ATTACK_MAGI_DIRECTLY) // ...or we can just trample through
                            ));
                            const enoughAttacksLeft = (sourceHasAttacksLeft && ((additionalAttackersCanAttack && additionalAttackersHasAttacksLeft) || additionalAttackers.length === 0));
                            if (enoughAttacksLeft && attackApproved && this.getCurrentPriority() == PRIORITY_ATTACK) {
                                this.transformIntoActions({
                                    type: ACTION_EFFECT,
                                    effectType: EFFECT_TYPE_ATTACK,
                                    source: attackSource,
                                    target: attackTarget,
                                    additionalAttackers,
                                    generatedBy: attackSource.id,
                                    player: attackSource.data.controller,
                                });
                            }
                        }
                    }
                    break;
                }
                case ACTION_GET_PROPERTY_VALUE: {
                    const multiTarget = this.getMetaValue(action.target, action.generatedBy);
                    const property = this.getMetaValue(action.property, action.generatedBy);
                    if (property === CARD_COUNT) {
                        const result = (multiTarget instanceof Array) ? multiTarget.length : 0;
                        const variable = action.variable || 'result';
                        if (action.generatedBy) {
                            this.setSpellMetaDataField(variable, result, action.generatedBy);
                        }
                    }
                    else {
                        // Sometimes we can only pass here results of a selector.
                        // If so, work on first element of result.
                        const target = (multiTarget instanceof Array) ? multiTarget[0] : multiTarget;
                        let modifiedResult;
                        if (target && 'name' in target && 'effects' in target && property === PROPERTY_POWER_COST) {
                            modifiedResult = target.cost;
                        }
                        else {
                            modifiedResult = this.modifyByStaticAbilities(target, property, action.subProperty);
                        }
                        const variable = action.variable || 'result';
                        if (action.generatedBy) {
                            this.setSpellMetaDataField(variable, modifiedResult, action.generatedBy);
                        }
                    }
                    break;
                }
                case ACTION_CALCULATE: {
                    const operandOne = this.getMetaValue(action.operandOne, action.generatedBy);
                    const operandTwo = this.getMetaValue(action.operandTwo, action.generatedBy);
                    const result = this.performCalculation(action.operator, operandOne, operandTwo);
                    const variable = action.variable || 'result';
                    if (action.generatedBy) {
                        this.setSpellMetaDataField(variable, result, action.generatedBy);
                    }
                    break;
                }
                case ACTION_POWER: {
                    if (action.power.beforeAttackOnly && (this.state.step === null ||
                        this.state.step >= steps.findIndex(step => step.priority === PRIORITY_ATTACK) ||
                        this.getCurrentPriority() !== PRIORITY_PRS ||
                        this.getControllingPlayer() !== this.modifyByStaticAbilities(action.source, PROPERTY_CONTROLLER)))
                        break;
                    const powerCost = this.modifyByStaticAbilities(action.source, PROPERTY_POWER_COST, action.power.name || '');
                    const ableToUsePowers = this.modifyByStaticAbilities(action.source, PROPERTY_ABLE_TO_USE_POWERS);
                    const payingCard = (action.source.card.type === TYPE_RELIC) ?
                        this.getZone(ZONE_TYPE_ACTIVE_MAGI, action.source.owner).card :
                        action.source;
                    if (payingCard &&
                        ableToUsePowers &&
                        !action.source.wasActionUsed(action.power.name) &&
                        (payingCard.data.energy >= powerCost ||
                            (payingCard.data.energy > 0 && powerCost === COST_X))) {
                        const source = action.source;
                        const sourcePower = action.power;
                        const effects = action.power.effects;
                        const sourceController = this.modifyByStaticAbilities(source, PROPERTY_CONTROLLER);
                        const enrichAction = (effect) => (Object.assign(Object.assign({ source, player: sourceController }, effect), { power: true, generatedBy: source.id }));
                        const preparedActions = effects.map(enrichAction);
                        const allPromptsAreDoable = this.checkPrompts(source, preparedActions, true, powerCost);
                        if (allPromptsAreDoable) {
                            let currentPowerMetaData = {
                                source,
                                sourcePower,
                                player: action.player,
                                sourceCreature: source,
                            }; // No retrieving old metadata from old activations
                            this.setActionUsed(source, action.power.name);
                            if (powerCost == COST_X) {
                                this.addActions({
                                    type: ACTION_ENTER_PROMPT,
                                    promptType: PROMPT_TYPE_NUMBER,
                                    player: sourceController,
                                    generatedBy: source.id,
                                    promptParams: {
                                        min: 1,
                                        max: action.source.data.energy,
                                    },
                                }, {
                                    type: ACTION_CALCULATE,
                                    operator: CALCULATION_SET,
                                    operandOne: '$number',
                                    variable: 'chosen_cost',
                                    generatedBy: source.id,
                                }, {
                                    type: ACTION_EFFECT,
                                    effectType: EFFECT_TYPE_PAYING_ENERGY_FOR_POWER,
                                    target: payingCard,
                                    amount: '$number',
                                    generatedBy: source.id,
                                });
                            }
                            else if (powerCost > 0) {
                                this.addActions({
                                    type: ACTION_EFFECT,
                                    effectType: EFFECT_TYPE_PAYING_ENERGY_FOR_POWER,
                                    target: payingCard,
                                    amount: powerCost,
                                    generatedBy: source.id,
                                });
                            }
                            if (sourcePower) {
                                const powerEffects = {
                                    type: ACTION_EFFECT,
                                    effectType: EFFECT_TYPE_EXECUTE_POWER_EFFECTS,
                                    power: sourcePower,
                                    source,
                                    player: action.player,
                                    generatedBy: source.id,
                                };
                                this.addActions(powerEffects);
                            }
                            this.addActions({
                                type: ACTION_EFFECT,
                                effectType: EFFECT_TYPE_POWER_FINISHED,
                                generatedBy: source.id,
                            });
                            this.setSpellMetadata(currentPowerMetaData, source.id);
                        }
                    }
                    break;
                }
                case ACTION_ENTER_PROMPT: {
                    if (!('player' in action)) {
                        throw new Error('Prompt without player!');
                    }
                    const savedActions = this.state.actions;
                    let promptParams = {};
                    let skipPrompt = false;
                    switch (action.promptType) {
                        case PROMPT_TYPE_ANY_CREATURE_EXCEPT_SOURCE: {
                            promptParams = {
                                // @Todo fix enriched cards moving through the engine
                                // @ts-ignore
                                source: this.getMetaValue(action.source, action.generatedBy),
                            };
                            break;
                        }
                        case PROMPT_TYPE_MAY_ABILITY: {
                            promptParams = action.promptParams;
                            break;
                        }
                        case PROMPT_TYPE_ALTERNATIVE: {
                            promptParams = {
                                alternatives: action.promptParams.alternatives,
                            };
                            break;
                        }
                        case PROMPT_TYPE_PAYMENT_SOURCE: {
                            promptParams = {
                                paymentAmount: action.promptParams.amount,
                                paymentType: action.promptParams.paymentType,
                                cards: action.promptParams.cards.map(convertCard),
                            };
                            break;
                        }
                        case PROMPT_TYPE_CHOOSE_N_CARDS_FROM_ZONE: {
                            if (action.promptParams.restriction && action.promptParams.restrictions) {
                                throw new Error('PROMPT_TYPE_CHOOSE_N_CARDS_FROM_ZONE error: single and multiple restrictions specified');
                            }
                            const restrictions = resolvePromptRestrictions(action.promptParams, value => this.getMetaValue(value, action.generatedBy), this.getMetaValue(action.player, action.generatedBy));
                            const zone = this.getMetaValue(action.promptParams.zone, action.generatedBy);
                            const zoneOwner = this.getMetaValue(action.promptParams.zoneOwner, action.generatedBy);
                            const numberOfCards = this.getMetaValue(action.promptParams.numberOfCards, action.generatedBy);
                            const zoneContent = (zone === ZONE_TYPE_IN_PLAY) ? this.getZone(zone, null).cards : this.getZone(zone, zoneOwner).cards;
                            const cards = restrictions ? zoneContent.filter(this.makeCardFilter(restrictions)) : zoneContent;
                            const maxNumberOfCards = Math.min(numberOfCards, cards.length);
                            if (maxNumberOfCards > 0) {
                                promptParams = {
                                    zone,
                                    zoneOwner,
                                    restrictions,
                                    numberOfCards: maxNumberOfCards,
                                    cards: cards.map(convertCard),
                                };
                            }
                            else {
                                skipPrompt = true;
                            }
                            break;
                        }
                        case PROMPT_TYPE_CHOOSE_UP_TO_N_CARDS_FROM_ZONE: {
                            if (action.promptParams.restriction && action.promptParams.restrictions) {
                                throw new Error('PROMPT_TYPE_CHOOSE_UP_TO_N_CARDS_FROM_ZONE error: single and multiple restrictions specified');
                            }
                            const restrictions = resolvePromptRestrictions(action.promptParams, value => this.getMetaValue(value, action.generatedBy), this.getMetaValue(action.player, action.generatedBy));
                            const zone = this.getMetaValue(action.promptParams.zone, action.generatedBy);
                            const zoneOwner = this.getMetaValue(action.promptParams.zoneOwner, action.generatedBy);
                            const numberOfCards = this.getMetaValue(action.promptParams.numberOfCards, action.generatedBy);
                            const zoneContent = (zone === ZONE_TYPE_IN_PLAY) ? this.getZone(zone, null).cards : this.getZone(zone, zoneOwner).cards;
                            const cards = restrictions ? zoneContent.filter(this.makeCardFilter(restrictions)) : zoneContent;
                            const maxNumberOfCards = Math.min(numberOfCards, cards.length);
                            if (maxNumberOfCards > 0) {
                                promptParams = {
                                    zone,
                                    zoneOwner,
                                    restrictions,
                                    numberOfCards: maxNumberOfCards,
                                    cards: cards.map(convertCard),
                                };
                            }
                            else {
                                skipPrompt = true;
                            }
                            break;
                        }
                        case PROMPT_TYPE_REARRANGE_CARDS_OF_ZONE: {
                            const zone = this.getMetaValue(action.promptParams.zone, action.generatedBy);
                            const zoneOwner = this.getMetaValue(action.promptParams.zoneOwner, action.generatedBy);
                            const numberOfCards = this.getMetaValue(action.promptParams.numberOfCards, action.generatedBy);
                            const zoneContent = this.getZone(zone, zoneOwner).cards;
                            const cards = zoneContent.slice(0, numberOfCards);
                            promptParams = {
                                zone,
                                zoneOwner,
                                numberOfCards,
                                cards: cards.map(convertCard),
                            };
                            break;
                        }
                        case PROMPT_TYPE_SINGLE_CREATURE_FILTERED: {
                            let restrictions = [];
                            if ('restrictions' in action.promptParams) {
                                restrictions = action.promptParams.restrictions.map(({ type, value }) => ({
                                    type,
                                    value: this.getMetaValue(value, action.generatedBy),
                                }));
                            }
                            else if ('restriction' in action.promptParams) {
                                restrictions = [
                                    {
                                        type: action.promptParams.restriction,
                                        value: this.getMetaValue(action.promptParams.restrictionValue, action.generatedBy),
                                    }
                                ];
                            }
                            if (restrictions.length) {
                                /*const zoneContent = this.getZone(ZONE_TYPE_IN_PLAY, null).getCardsByRestriction(restrictions, this);

                                if (zoneContent.length == 0) {
                                    skipPrompt = true
                                } else { */
                                promptParams = {
                                    restrictions,
                                };
                                // }
                            }
                            break;
                        }
                        case PROMPT_TYPE_CHOOSE_CARDS: {
                            promptParams = action.promptParams;
                            break;
                        }
                        case PROMPT_TYPE_NUMBER: {
                            promptParams = {
                                min: this.getMetaValue(action.promptParams.min, action.generatedBy),
                                max: this.getMetaValue(action.promptParams.max, action.generatedBy),
                            };
                            break;
                        }
                        case PROMPT_TYPE_POWER_ON_MAGI: {
                            promptParams = {
                                magi: this.getMetaValue(action.promptParams.magi, action.generatedBy),
                            };
                            break;
                        }
                        case PROMPT_TYPE_DISTRIBUTE_ENERGY_ON_CREATURES:
                        case PROMPT_TYPE_DISTRIBUTE_DAMAGE_ON_CREATURES: {
                            const restrictions = resolvePromptRestrictions(action.promptParams, value => this.getMetaValue(value, action.generatedBy), this.getMetaValue(action.player, action.generatedBy));
                            promptParams = Object.assign({ amount: this.getMetaValue(action.promptParams.amount, action.generatedBy) }, (restrictions ? { restrictions } : {}));
                            break;
                        }
                        case PROMPT_TYPE_DISTRIBUTE_CARDS_IN_ZONES: {
                            const sourceZone = this.getMetaValue(action.promptParams.sourceZone, action.generatedBy);
                            const sourceZoneOwner = this.getMetaValue(action.promptParams.sourceZoneOwner, action.generatedBy);
                            const numberOfCards = this.getMetaValue(action.promptParams.numberOfCards, action.generatedBy);
                            const zoneContent = this.getZone(sourceZone, sourceZoneOwner).cards;
                            const cards = zoneContent.slice(0, numberOfCards);
                            promptParams = {
                                sourceZone,
                                sourceZoneOwner,
                                numberOfCards,
                                cards: cards.map(convertCard),
                                targetZones: action.promptParams.targetZones,
                            };
                        }
                    }
                    if (!skipPrompt) {
                        this.setSavedActions(savedActions);
                        this.setActions([this.convertPromptActionToEffect(action)]);
                    }
                    break;
                }
                case ACTION_EXIT_PROMPTS: {
                    this.setActions([]);
                    this.setSavedActions([]);
                    this.clearMayEffectActions();
                    this.clearPrompt();
                    break;
                }
                case ACTION_RESOLVE_PROMPT: {
                    if (!validatePromptResolution(this, action))
                        return false;
                    if (this.state.promptType === PROMPT_TYPE_MAY_ABILITY) {
                        const mayEffectActions = this.state.mayEffectActions || [];
                        const fallbackActions = this.state.fallbackActions || [];
                        const savedActions = this.state.savedActions || [];
                        const actions = action.useEffect ? [...mayEffectActions, ...savedActions] : [...fallbackActions, ...savedActions];
                        this.setActions(actions);
                        this.setSavedActions([]);
                        this.clearMayEffectActions();
                        this.clearPrompt();
                    }
                    else {
                        const generatedBy = action.generatedBy || this.state.promptGeneratedBy || this.nanoid();
                        const variable = action.variable || this.state.promptVariable;
                        const currentActionMetaData = Object.assign({}, this.getSpellMetadata(generatedBy));
                        switch (this.state.promptType) {
                            case PROMPT_TYPE_CHOOSE_N_CARDS_FROM_ZONE: {
                                if ('cards' in action && action.cards) {
                                    if (this.state.promptParams.numberOfCards !== action.cards.length) {
                                        return false;
                                    }
                                    if (this.state.promptParams.restrictions) {
                                        const checkResult = this.state.promptParams.restrictions.every(({ type, value }) => this.checkCardsForRestriction(action.cards, type, value));
                                        if (!checkResult) {
                                            return false;
                                        }
                                    }
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_CHOOSE_N_CARDS_FROM_ZONE]] = action.cards;
                                }
                                break;
                            }
                            case PROMPT_TYPE_REARRANGE_CARDS_OF_ZONE: {
                                if ('cards' in action && action.cards) {
                                    if (this.state.promptParams && this.state.promptParams.cards && this.state.promptParams.cards.length !== action.cards.length) {
                                        console.error('Number of cards is wrong');
                                        return false;
                                    }
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_REARRANGE_CARDS_OF_ZONE]] = action.cards;
                                }
                                break;
                            }
                            case PROMPT_TYPE_DISTRIBUTE_CARDS_IN_ZONES: {
                                if ('cards' in action && action.cards) {
                                    const totalCards = Object.values(action.cards).flat();
                                    if (this.state.promptParams && this.state.promptParams.cards && this.state.promptParams.cards.length !== totalCards.length) {
                                        console.error('Number of cards is wrong');
                                        return false;
                                    }
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_DISTRIBUTE_CARDS_IN_ZONES]] = action.cards;
                                }
                                break;
                            }
                            case PROMPT_TYPE_CHOOSE_UP_TO_N_CARDS_FROM_ZONE: {
                                if ('cards' in action && action.cards) {
                                    const expectedNumber = ((_b = (_a = this.state) === null || _a === void 0 ? void 0 : _a.promptParams) === null || _b === void 0 ? void 0 : _b.numberOfCards) || 0;
                                    if (action.cards.length > expectedNumber) {
                                        return false;
                                    }
                                    if (this.state.promptParams.restrictions) {
                                        const checkResult = this.state.promptParams.restrictions.every(({ type, value }) => this.checkCardsForRestriction(action.cards, type, value));
                                        if (!checkResult) {
                                            return false;
                                        }
                                    }
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_CHOOSE_UP_TO_N_CARDS_FROM_ZONE]] = action.cards;
                                }
                                break;
                            }
                            case PROMPT_TYPE_NUMBER:
                                if ('number' in action) {
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_NUMBER]] = Number(action.number);
                                }
                                break;
                            case PROMPT_TYPE_ANY_CREATURE_EXCEPT_SOURCE:
                                if ('target' in action && action.target) {
                                    if (((_c = this.state.promptParams.source) === null || _c === void 0 ? void 0 : _c.id) === ((_d = action.target) === null || _d === void 0 ? void 0 : _d.id)) {
                                        throw new Error('Got forbidden target on prompt');
                                    }
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_ANY_CREATURE_EXCEPT_SOURCE]] = action.target;
                                }
                                break;
                            case PROMPT_TYPE_RELIC: {
                                if ('target' in action) {
                                    if (((_e = action.target) === null || _e === void 0 ? void 0 : _e.card.type) !== TYPE_RELIC) {
                                        throw new Error('Got forbidden target on prompt');
                                    }
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_RELIC]] = action.target;
                                }
                                break;
                            }
                            case PROMPT_TYPE_OWN_SINGLE_CREATURE: {
                                if ('target' in action && action.target) {
                                    const targetController = this.modifyByStaticAbilities(action.target, PROPERTY_CONTROLLER);
                                    if (this.state.promptPlayer !== targetController) {
                                        throw new Error('Not-controlled creature supplied to Own Creatures prompt');
                                    }
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_OWN_SINGLE_CREATURE]] = action.target;
                                }
                                break;
                            }
                            case PROMPT_TYPE_SINGLE_CREATURE_FILTERED: {
                                if ('target' in action && action.target) {
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_SINGLE_CREATURE_FILTERED]] = action.target;
                                }
                                break;
                            }
                            case PROMPT_TYPE_MAGI_WITHOUT_CREATURES: {
                                if ('target' in action && ((_f = action.target) === null || _f === void 0 ? void 0 : _f.card.type) === TYPE_MAGI && this.useSelector(SELECTOR_CREATURES_OF_PLAYER, action.target.data.controller).length == 0) {
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_MAGI_WITHOUT_CREATURES]] = action.target;
                                    break;
                                }
                            }
                            case PROMPT_TYPE_SINGLE_CREATURE:
                                if ('target' in action && action.target) {
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_SINGLE_CREATURE]] = action.target;
                                }
                                break;
                            case PROMPT_TYPE_SINGLE_CREATURE_OR_MAGI:
                                if ('target' in action && action.target) {
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_SINGLE_CREATURE_OR_MAGI]] = action.target;
                                }
                                break;
                            case PROMPT_TYPE_SINGLE_MAGI:
                                if ('target' in action && action.target) {
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_SINGLE_MAGI]] = action.target;
                                }
                                break;
                            case PROMPT_TYPE_CHOOSE_CARDS:
                                if ('cards' in action) {
                                    // Should be a check against promptParams.availableCards
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_CHOOSE_CARDS]] = action.cards || [];
                                }
                                break;
                            case PROMPT_TYPE_REARRANGE_ENERGY_ON_CREATURES:
                                if ('energyOnCreatures' in action && action.energyOnCreatures) {
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_REARRANGE_ENERGY_ON_CREATURES]] = action.energyOnCreatures || [];
                                }
                                break;
                            case PROMPT_TYPE_DISTRIBUTE_ENERGY_ON_CREATURES: {
                                if ('energyOnCreatures' in action && action.energyOnCreatures) {
                                    const totalEnergy = Object.values(action.energyOnCreatures).reduce((a, b) => a + b, 0);
                                    if (totalEnergy === this.state.promptParams.amount) {
                                        currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_DISTRIBUTE_ENERGY_ON_CREATURES]] = action.energyOnCreatures || [];
                                    }
                                }
                                break;
                            }
                            case PROMPT_TYPE_DISTRIBUTE_DAMAGE_ON_CREATURES: {
                                if ('damageOnCreatures' in action) {
                                    const totalDamage = Object.values(action.damageOnCreatures).reduce((a, b) => a + b, 0);
                                    if (totalDamage === this.state.promptParams.amount) {
                                        currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_DISTRIBUTE_DAMAGE_ON_CREATURES]] = action.damageOnCreatures || [];
                                    }
                                }
                                break;
                            }
                            case PROMPT_TYPE_PLAYER: {
                                if ('targetPlayer' in action) {
                                    if (this.players.includes(action.targetPlayer)) {
                                        currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_PLAYER]] = action.targetPlayer;
                                    }
                                    else {
                                        console.error(`Unknown player: ${action.targetPlayer} in PROMPT_TYPE_PLAYER prompt resolution`);
                                    }
                                }
                                else {
                                    console.error('No player in PROMPT_TYPE_PLAYER prompt resolution');
                                }
                                break;
                            }
                            case PROMPT_TYPE_POWER_ON_MAGI: {
                                if ('power' in action && 'source' in action) {
                                    const source = this.getMetaValue(action.source, action.generatedBy);
                                    const power = this.getMetaValue(action.power, action.generatedBy);
                                    if (source && power && source.card.data.powers && source.card.data.powers.some(p => p.name === power.name)) {
                                        currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_POWER_ON_MAGI]] = source.card.data.powers.find(p => p.name === power.name);
                                    }
                                    else {
                                        console.error(`Unknown power: ${power.name || power} in PROMPT_TYPE_POWER_ON_MAGI prompt resolution`);
                                    }
                                }
                                else {
                                    console.error('No power or source in PROMPT_TYPE_POWER_ON_MAGI prompt resolution');
                                }
                                break;
                            }
                            case PROMPT_TYPE_ALTERNATIVE: {
                                if ('alternative' in action) {
                                    currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_ALTERNATIVE]] = action.alternative;
                                }
                                break;
                            }
                            case PROMPT_TYPE_PAYMENT_SOURCE: {
                                if ('target' in action && action.target && this.state.promptParams.paymentType && this.state.promptParams.paymentAmount !== undefined) {
                                    const paymentSource = action.target;
                                    if (paymentSource.card.type === TYPE_MAGI ||
                                        (paymentSource.card.type === TYPE_CREATURE && ((_g = paymentSource.card.data.paymentSource) === null || _g === void 0 ? void 0 : _g.includes(this.state.promptParams.paymentType)))) {
                                        if (paymentSource.data.energy >= this.state.promptParams.paymentAmount) {
                                            currentActionMetaData[variable || DEFAULT_PROMPT_VARIABLE[PROMPT_TYPE_PAYMENT_SOURCE]] = action.target;
                                        }
                                        else {
                                            console.error(`This payment target doesn't have enough energy to pay for that`);
                                        }
                                    }
                                    else {
                                        console.error(`You cannot pay for ${this.state.promptParams.paymentType} from this`);
                                    }
                                }
                            }
                        }
                        const actions = this.state.savedActions || [];
                        this.setActions(actions);
                        this.setSavedActions([]);
                        this.clearPrompt();
                        this.setSpellMetadata(currentActionMetaData, generatedBy);
                    }
                    break;
                }
                case ACTION_SELECT: {
                    let result;
                    switch (action.selector) {
                        case SELECTOR_OWN_CARDS_IN_PLAY: {
                            result = this.useSelector(SELECTOR_OWN_CARDS_IN_PLAY, action.player || 0);
                            break;
                        }
                        case SELECTOR_OWN_CREATURES_OF_TYPE: {
                            result = this.useSelector(SELECTOR_OWN_CREATURES_OF_TYPE, action.player || 0, this.getMetaValue(action.creatureType, action.generatedBy));
                            break;
                        }
                        case SELECTOR_CREATURES_OF_TYPE: {
                            result = this.useSelector(SELECTOR_CREATURES_OF_TYPE, null, this.getMetaValue(action.creatureType, action.generatedBy));
                            break;
                        }
                        case SELECTOR_CREATURES_NOT_OF_TYPE: {
                            result = this.useSelector(SELECTOR_CREATURES_NOT_OF_TYPE, null, this.getMetaValue(action.creatureType, action.generatedBy));
                            break;
                        }
                        case SELECTOR_CARDS_WITH_ENERGIZE_RATE: {
                            result = this.useSelector(SELECTOR_CARDS_WITH_ENERGIZE_RATE, null);
                            break;
                        }
                        case SELECTOR_OPPONENT_ID: {
                            result = this.useSelector(SELECTOR_OPPONENT_ID, action.player || 0, this.getMetaValue(action.opponentOf || action.player, action.generatedBy));
                            break;
                        }
                        case SELECTOR_OWN_CARDS_WITH_ENERGIZE_RATE: {
                            result = this.useSelector(SELECTOR_OWN_CARDS_WITH_ENERGIZE_RATE, action.player || 0);
                            break;
                        }
                        case SELECTOR_CREATURES_AND_MAGI: {
                            const ownMagi = this.useSelector(SELECTOR_OWN_MAGI, action.player || 0);
                            const enemyMagi = this.useSelector(SELECTOR_ENEMY_MAGI, action.player || 0);
                            const creatures = this.useSelector(SELECTOR_CREATURES, null);
                            result = [
                                ...(ownMagi instanceof Array ? ownMagi : []),
                                ...(enemyMagi instanceof Array ? enemyMagi : []),
                                ...(creatures instanceof Array ? creatures : []),
                            ];
                            break;
                        }
                        case SELECTOR_CREATURES_OF_REGION: {
                            result = this.useSelector(SELECTOR_CREATURES_OF_REGION, action.player || 0, action.region);
                            break;
                        }
                        case SELECTOR_CREATURES_NOT_OF_REGION: {
                            result = this.useSelector(SELECTOR_CREATURES_NOT_OF_REGION, action.player || 0, action.region);
                            break;
                        }
                        case SELECTOR_OTHER_CREATURES_OF_TYPE: {
                            const creatures = this.useSelector(SELECTOR_CREATURES_OF_TYPE, null, this.getMetaValue(action.creatureType, action.generatedBy));
                            result = (creatures instanceof Array) ? creatures.filter((card) => card.id !== action.generatedBy) : [];
                            break;
                        }
                        case SELECTOR_MAGI_OF_REGION: {
                            const ownMagi = this.useSelector(SELECTOR_OWN_MAGI, action.player || 0);
                            const enemyMagi = this.useSelector(SELECTOR_ENEMY_MAGI, action.player || 0);
                            result = [
                                ...(ownMagi instanceof Array ? ownMagi : []),
                                ...(enemyMagi instanceof Array ? enemyMagi : []),
                            ].filter(magi => this.modifyByStaticAbilities(magi, PROPERTY_REGION) === action.region);
                            break;
                        }
                        case SELECTOR_MAGI_NOT_OF_REGION: {
                            const ownMagi = this.useSelector(SELECTOR_OWN_MAGI, action.player || 0);
                            const enemyMagi = this.useSelector(SELECTOR_ENEMY_MAGI, action.player || 0);
                            result = [
                                ...(ownMagi instanceof Array ? ownMagi : []),
                                ...(enemyMagi instanceof Array ? enemyMagi : []),
                            ].filter(magi => this.modifyByStaticAbilities(magi, PROPERTY_REGION) != action.region);
                            break;
                        }
                        case SELECTOR_STATUS: {
                            result = this.useSelector(SELECTOR_STATUS, null, action.status);
                            break;
                        }
                        case SELECTOR_CREATURES_WITHOUT_STATUS: {
                            result = this.useSelector(SELECTOR_CREATURES_WITHOUT_STATUS, null, action.status);
                            break;
                        }
                        case SELECTOR_NTH_CARD_OF_ZONE: {
                            const zoneOwner = this.getMetaValue(action.zoneOwner, action.generatedBy);
                            const zoneType = this.getMetaValue(action.zone, action.generatedBy);
                            const cardNumber = this.getMetaValue(action.cardNumber, action.generatedBy);
                            result = this.selectNthCardOfZone(zoneOwner, zoneType, cardNumber, action.restrictions);
                            break;
                        }
                        case SELECTOR_RANDOM_CARD_IN_HAND: {
                            const zoneOwner = this.getMetaValue(action.zoneOwner, action.generatedBy);
                            result = this.selectRandomCardOfZone(zoneOwner, ZONE_TYPE_HAND);
                            break;
                        }
                        case SELECTOR_MAGI_OF_PLAYER: {
                            const owner = this.getMetaValue(action.owner, action.generatedBy);
                            result = this.useSelector(SELECTOR_OWN_MAGI, owner);
                            break;
                        }
                        case SELECTOR_OWN_CARDS_IN_HAND: {
                            if ('player' in action && typeof action.player == 'number') {
                                const zoneOwner = this.getMetaValue(action.player, action.generatedBy);
                                result = this.getZone(ZONE_TYPE_HAND, zoneOwner).cards;
                            }
                            else {
                                result = [];
                            }
                            break;
                        }
                        case SELECTOR_CARDS_IN_HAND: {
                            if ('zoneOwner' in action) {
                                const zoneOwner = this.getMetaValue(action.zoneOwner, action.generatedBy);
                                result = this.getZone(ZONE_TYPE_HAND, zoneOwner).cards;
                            }
                            else {
                                result = [];
                            }
                            break;
                        }
                        // This selector is special
                        // If there are more than one creature with the same (least) energy, it transforms into the corresponding prompt
                        case SELECTOR_OWN_CREATURE_WITH_LEAST_ENERGY: {
                            const creatures = this.getZone(ZONE_TYPE_IN_PLAY).cards.filter(card => this.modifyByStaticAbilities(card, PROPERTY_CONTROLLER) == action.player &&
                                card.card.type == TYPE_CREATURE);
                            if (creatures.length) {
                                const energies = {};
                                let minEnergy = Infinity;
                                for (let creature of creatures) {
                                    const energy = creature.data.energy;
                                    if (!(energy in energies)) {
                                        energies[energy] = [];
                                    }
                                    energies[energy].push(creature);
                                    if (creature.data.energy < minEnergy) {
                                        minEnergy = creature.data.energy;
                                    }
                                }
                                if (energies[minEnergy].length == 1) {
                                    result = energies[minEnergy];
                                }
                                else {
                                    result = [];
                                    this.transformIntoActions({
                                        type: ACTION_ENTER_PROMPT,
                                        promptType: PROMPT_TYPE_SINGLE_CREATURE_FILTERED,
                                        message: 'Choose one of your creatures with the least energy.',
                                        promptParams: {
                                            restrictions: [{
                                                    type: RESTRICTION_OWN_CREATURE,
                                                    value: '',
                                                }, {
                                                    type: RESTRICTION_ENERGY_EQUALS,
                                                    value: minEnergy,
                                                }],
                                        },
                                        variable: action.variable || 'selected',
                                        generatedBy: action.generatedBy,
                                        player: action.player,
                                    });
                                }
                            }
                            else {
                                result = [];
                            }
                            break;
                        }
                        default: {
                            // @ts-ignore
                            result = this.useSelector(action.selector, action.player);
                        }
                    }
                    const variable = action.variable || 'selected';
                    this.setSpellMetaDataField(variable, result, action.generatedBy || this.nanoid());
                    break;
                }
                case ACTION_PASS: {
                    var newStep;
                    if (this.state.step === null) {
                        // Null-start
                        this.transformIntoActions({
                            type: ACTION_EFFECT,
                            effectType: EFFECT_TYPE_START_TURN,
                            player: this.state.activePlayer,
                            generatedBy: this.nanoid(),
                        });
                    }
                    else {
                        if (action.player === (this.getCurrentPriority() === PRIORITY_ATTACK ? this.getControllingPlayer() : this.state.activePlayer)) {
                            newStep = (this.state.step + 1) % steps.length;
                            if (newStep === 0) {
                                this.stopTurnTimer();
                                this.transformIntoActions({
                                    type: ACTION_EFFECT,
                                    effectType: EFFECT_TYPE_END_OF_TURN,
                                    player: this.state.activePlayer,
                                    generatedBy: this.nanoid(),
                                }, {
                                    type: ACTION_EFFECT,
                                    effectType: EFFECT_TYPE_START_TURN,
                                    player: this.getOpponent(this.state.activePlayer),
                                    generatedBy: this.nanoid(),
                                });
                            }
                            else {
                                this.transformIntoActions({
                                    type: ACTION_EFFECT,
                                    effectType: EFFECT_TYPE_START_STEP,
                                    player: this.state.activePlayer,
                                    step: newStep,
                                    generatedBy: this.nanoid(),
                                });
                            }
                        }
                    }
                    break;
                }
                case ACTION_PLAY: {
                    const castCards = ('card' in action) ? this.getMetaValue(action.card, action.generatedBy) : null;
                    const castCard = castCards ? (castCards.length ? castCards[0] : castCards) : null;
                    const player = ('payload' in action) ? action.payload.player : action.player || 0;
                    const cardItself = ('payload' in action) ? action.payload.card : castCard;
                    if (!cardItself) {
                        throw new Error('No card itself found');
                    }
                    const playerHand = this.getZone(ZONE_TYPE_HAND, player);
                    const cardInHand = playerHand.containsId((cardItself === null || cardItself === void 0 ? void 0 : cardItself.id) || '');
                    // baseCard is "abstract" card, CardInPlay is concrete instance
                    const baseCard = ('payload' in action) ? action.payload.card.card : castCard === null || castCard === void 0 ? void 0 : castCard.card;
                    if (cardInHand && baseCard) {
                        const currentPriority = this.getCurrentPriority();
                        const cardType = baseCard.type;
                        if ((cardType == TYPE_CREATURE && currentPriority == PRIORITY_CREATURES) ||
                            (cardType == TYPE_RELIC && currentPriority == PRIORITY_PRS) ||
                            (cardType == TYPE_SPELL && currentPriority == PRIORITY_PRS) ||
                            action.forcePriority) {
                            const activeMagi = this.getZone(ZONE_TYPE_ACTIVE_MAGI, player).card;
                            if (!activeMagi) {
                                throw new Error('Trying to play a card without Magi');
                            }
                            const totalCost = this.calculateTotalCost(cardItself);
                            const variableCostOffset = variableCostOffsets[baseCard.cost];
                            switch (cardType) {
                                case TYPE_CREATURE: {
                                    const alternativePaymentSources = this.getZone(ZONE_TYPE_IN_PLAY).cards.filter(card => card.card.data.paymentSource && card.card.data.paymentSource.includes(TYPE_CREATURE) && this.modifyByStaticAbilities(card, PROPERTY_CONTROLLER) == player);
                                    const alternativePaymentSourcesAbleToPay = alternativePaymentSources.filter(card => card.data.energy >= totalCost);
                                    if (activeMagi.data.energy >= totalCost || alternativePaymentSourcesAbleToPay.length > 0) {
                                        const availablePaymentSources = [
                                            ...alternativePaymentSourcesAbleToPay,
                                            activeMagi.data.energy >= totalCost ? activeMagi : undefined
                                        ].filter((card) => card instanceof CardInGame);
                                        const paymentActions = availablePaymentSources.length == 1 ? [{
                                                type: ACTION_EFFECT,
                                                effectType: EFFECT_TYPE_PAYING_ENERGY_FOR_CREATURE,
                                                from: availablePaymentSources[0],
                                                amount: totalCost,
                                                player: player,
                                                generatedBy: cardItself.id,
                                            }] : [{
                                                type: ACTION_ENTER_PROMPT,
                                                promptType: PROMPT_TYPE_PAYMENT_SOURCE,
                                                promptParams: {
                                                    amount: totalCost,
                                                    paymentType: TYPE_CREATURE,
                                                    cards: availablePaymentSources,
                                                },
                                                variable: 'paymentSource',
                                                player: player,
                                                generatedBy: cardItself.id,
                                            }, {
                                                type: ACTION_EFFECT,
                                                effectType: EFFECT_TYPE_PAYING_ENERGY_FOR_CREATURE,
                                                from: '$paymentSource',
                                                amount: totalCost,
                                                player: player,
                                                generatedBy: cardItself.id,
                                            }];
                                        this.transformIntoActions(...paymentActions, {
                                            type: ACTION_EFFECT,
                                            effectType: EFFECT_TYPE_PLAY_CREATURE,
                                            card: cardItself,
                                            player: player,
                                            generatedBy: cardItself.id,
                                        }, {
                                            type: ACTION_EFFECT,
                                            effectType: EFFECT_TYPE_CREATURE_ENTERS_PLAY,
                                            target: '$creature_created',
                                            player: player,
                                            generatedBy: cardItself.id,
                                        }, {
                                            type: ACTION_EFFECT,
                                            effectType: EFFECT_TYPE_STARTING_ENERGY_ON_CREATURE,
                                            target: '$creature_created',
                                            player: player,
                                            amount: typeof baseCard.cost === 'number' ? baseCard.cost : 0,
                                            generatedBy: cardItself.id,
                                        }, {
                                            type: ACTION_EFFECT,
                                            effectType: EFFECT_TYPE_PLAY_FINISHED,
                                            generatedBy: cardItself.id,
                                        });
                                    }
                                    break;
                                }
                                case TYPE_RELIC: {
                                    const lockedByKarak = this.getZone(ZONE_TYPE_SET_ASIDE).cards.some(relic => { var _a; return relic.card.name === baseCard.name && ((_a = relic.data.setAsideUnder) === null || _a === void 0 ? void 0 : _a.blockedPlayer) === player &&
                                        this.getZone(ZONE_TYPE_IN_PLAY).containsId(relic.data.setAsideUnder.cardId); });
                                    const alreadyHasOne = this.getZone(ZONE_TYPE_IN_PLAY).cards
                                        .some(card => card.data.controller === player && card.card.name === baseCard.name);
                                    const relicRegion = baseCard.region;
                                    const magiRegion = activeMagi.card.region;
                                    const regionAllows = relicRegion === magiRegion || relicRegion === REGION_UNIVERSAL;
                                    if (!lockedByKarak && !alreadyHasOne && regionAllows && typeof baseCard.cost == 'number' && activeMagi.data.energy >= baseCard.cost) {
                                        this.transformIntoActions({
                                            type: ACTION_EFFECT,
                                            effectType: EFFECT_TYPE_PAYING_ENERGY_FOR_RELIC,
                                            from: activeMagi,
                                            amount: totalCost,
                                            player,
                                            generatedBy: cardItself.id,
                                        }, {
                                            type: ACTION_EFFECT,
                                            effectType: EFFECT_TYPE_PLAY_RELIC,
                                            card: cardItself,
                                            player,
                                            generatedBy: cardItself.id,
                                        }, {
                                            type: ACTION_EFFECT,
                                            effectType: EFFECT_TYPE_RELIC_ENTERS_PLAY,
                                            card: '$relic_created',
                                            player,
                                            generatedBy: cardItself.id,
                                        }, {
                                            type: ACTION_EFFECT,
                                            effectType: EFFECT_TYPE_PLAY_FINISHED,
                                            generatedBy: cardItself.id,
                                        });
                                    }
                                    break;
                                }
                                case TYPE_SPELL: {
                                    if (!this.modifyByStaticAbilities(activeMagi, PROPERTY_ABLE_TO_PLAY_SPELLS))
                                        break;
                                    if (activeMagi.data.energy >= totalCost) {
                                        const enrichAction = (effect) => (Object.assign(Object.assign({ source: cardItself, player }, effect), { spell: true, generatedBy: cardItself.id }));
                                        const preparedEffects = ((_j = (_h = baseCard.data) === null || _h === void 0 ? void 0 : _h.effects) === null || _j === void 0 ? void 0 : _j.map(enrichAction)) || [];
                                        const playsAttached = preparedEffects.some(effect => effect.type === ACTION_EFFECT &&
                                            effect.effectType === EFFECT_TYPE_PLAY_ATTACHED_TO_CREATURE);
                                        const testablePrompts = [
                                            PROMPT_TYPE_SINGLE_CREATURE,
                                            PROMPT_TYPE_RELIC,
                                            PROMPT_TYPE_OWN_SINGLE_CREATURE,
                                            PROMPT_TYPE_SINGLE_CREATURE_FILTERED,
                                        ];
                                        const testablePromptFilter = (action) => action.type === ACTION_ENTER_PROMPT && testablePrompts.includes(action.promptType);
                                        const allPrompts = preparedEffects.filter(testablePromptFilter);
                                        const allPromptsAreDoable = this.promptValidator.checkPrompts(cardItself, preparedEffects, false, 0, player, cardItself.id) && allPrompts.every(promptAction => {
                                            var _a;
                                            switch (promptAction.promptType) {
                                                case PROMPT_TYPE_SINGLE_CREATURE:
                                                    return this.getZone(ZONE_TYPE_IN_PLAY).cards.filter(card => card.card.type === TYPE_CREATURE).length >=
                                                        ((_a = promptAction.minimumCreaturesInPlay) !== null && _a !== void 0 ? _a : 1);
                                                case PROMPT_TYPE_RELIC:
                                                    return this.getZone(ZONE_TYPE_IN_PLAY).cards.some(card => card.card.type === TYPE_RELIC);
                                                case PROMPT_TYPE_OWN_SINGLE_CREATURE:
                                                    return this.getZone(ZONE_TYPE_IN_PLAY).cards.some(card => this.modifyByStaticAbilities(card, PROPERTY_CONTROLLER) === promptAction.player);
                                                case PROMPT_TYPE_SINGLE_CREATURE_FILTERED: {
                                                    if ('restrictions' in promptAction.promptParams) {
                                                        return promptAction.promptParams.restrictions.every(({ type, value }) => this.checkAnyCardForRestriction(this.getZone(ZONE_TYPE_IN_PLAY).cards, type, value));
                                                    }
                                                    else if ('restriction' in promptAction.promptParams) {
                                                        return this.checkAnyCardForRestriction(this.getZone(ZONE_TYPE_IN_PLAY).cards.filter(card => card.card.type === TYPE_CREATURE), promptAction.promptParams.restriction, promptAction.promptParams.restrictionValue);
                                                    }
                                                    return true;
                                                }
                                                default:
                                                    return true;
                                            }
                                        });
                                        if (allPromptsAreDoable) {
                                            const regionPenalty = (activeMagi.card.region == baseCard.region || baseCard.region == REGION_UNIVERSAL) ? 0 : 1;
                                            const maxCost = (_l = baseCard.data.maxCostX) !== null && _l !== void 0 ? _l : Infinity;
                                            const payEffects = variableCostOffset !== undefined ? [
                                                {
                                                    type: ACTION_ENTER_PROMPT,
                                                    promptType: PROMPT_TYPE_NUMBER,
                                                    player,
                                                    promptParams: {
                                                        min: 1,
                                                        max: Math.min(activeMagi.data.energy, maxCost) - regionPenalty - variableCostOffset,
                                                    },
                                                    variable: 'chosen_cost',
                                                    generatedBy: cardItself.id,
                                                },
                                                {
                                                    type: ACTION_CALCULATE,
                                                    operandOne: '$chosen_cost',
                                                    operandTwo: regionPenalty + variableCostOffset,
                                                    operator: CALCULATION_ADD,
                                                    variable: 'totalCost',
                                                    generatedBy: cardItself.id,
                                                },
                                                {
                                                    type: ACTION_EFFECT,
                                                    effectType: EFFECT_TYPE_PAYING_ENERGY_FOR_SPELL,
                                                    from: activeMagi,
                                                    amount: '$totalCost',
                                                    player: player,
                                                    generatedBy: cardItself.id,
                                                }
                                            ] : [{
                                                    type: ACTION_EFFECT,
                                                    effectType: EFFECT_TYPE_PAYING_ENERGY_FOR_SPELL,
                                                    from: activeMagi,
                                                    amount: totalCost,
                                                    player: player,
                                                    generatedBy: cardItself.id,
                                                }
                                            ];
                                            this.transformIntoActions({
                                                type: ACTION_EFFECT,
                                                effectType: EFFECT_TYPE_PLAY_SPELL,
                                                card: cardItself,
                                                player: player,
                                                generatedBy: cardItself.id,
                                            }, {
                                                type: ACTION_CALCULATE,
                                                operator: CALCULATION_SET,
                                                operandOne: player,
                                                variable: 'player',
                                                generatedBy: cardItself.id,
                                            }, ...payEffects, ...(playsAttached ? [] : [{
                                                    type: ACTION_EFFECT,
                                                    effectType: EFFECT_TYPE_MOVE_CARD_BETWEEN_ZONES,
                                                    target: cardItself,
                                                    bottom: false,
                                                    sourceZone: ZONE_TYPE_HAND,
                                                    destinationZone: ZONE_TYPE_DISCARD,
                                                    player: player,
                                                    generatedBy: cardItself.id,
                                                }]), ...preparedEffects, {
                                                type: ACTION_EFFECT,
                                                effectType: EFFECT_TYPE_PLAY_FINISHED,
                                                generatedBy: cardItself.id,
                                            });
                                            let currentMetaData = {
                                                source: cardItself,
                                            };
                                            this.setSpellMetadata(currentMetaData, cardItself.id);
                                        }
                                    }
                                    break;
                                }
                            }
                        }
                        else {
                            console.error(`Wrong Priority: current is ${currentPriority} (step ${this.getCurrentStep()}, type is ${cardType})`);
                        }
                    }
                    else {
                        console.error('No card to play');
                    }
                    break;
                }
                case ACTION_EFFECT: {
                    if (action.effectType in actionMap) {
                        const transform = this.transformIntoActions.bind(this);
                        const actionTransformer = actionMap[action.effectType];
                        actionTransformer.call(this, action, transform, this.state, this.nanoid);
                    }
                    break;
                }
            } // switch (action.type)
        } // while(this.hasActions())
        // SBA for Magi losing
        if (!this.state.prompt) {
            const sbActions = [];
            this.players.forEach(player => {
                if (this.getZone(ZONE_TYPE_ACTIVE_MAGI, player).length === 1) {
                    const magi = this.getZone(ZONE_TYPE_ACTIVE_MAGI, player).card;
                    if (!magi) {
                        throw new Error('Trying to defeat missing Magi');
                    }
                    const creatures = this.useSelector(SELECTOR_OWN_CREATURES, player);
                    if (magi.data.energy === 0 && creatures instanceof Array && creatures.length === 0) {
                        sbActions.push({
                            type: ACTION_EFFECT,
                            effectType: EFFECT_TYPE_MAGI_IS_DEFEATED,
                            source: null,
                            target: magi,
                            generatedBy: 'thegame', //nanoid(),
                            player,
                        });
                    }
                }
            });
            if (sbActions.length > 0) {
                this.addActions(...sbActions);
                this.update({
                    type: ACTION_NONE,
                });
            }
        }
        return true;
    }
}
export { TYPE_CREATURE, TYPE_MAGI, TYPE_RELIC, TYPE_SPELL, ACTION_PASS, ACTION_PLAY, ACTION_POWER, ACTION_EFFECT, ACTION_SELECT, ACTION_CALCULATE, ACTION_ENTER_PROMPT, ACTION_RESOLVE_PROMPT, ACTION_GET_PROPERTY_VALUE, ACTION_ATTACK, ACTION_PLAYER_WINS, PROPERTY_ID, PROPERTY_TYPE, PROPERTY_CONTROLLER, PROPERTY_ENERGY_COUNT, PROPERTY_REGION, PROPERTY_COST, PROPERTY_ENERGIZE, PROPERTY_MAGI_STARTING_ENERGY, PROPERTY_ATTACKS_PER_TURN, PROPERTY_CAN_ATTACK_MAGI_DIRECTLY, CALCULATION_SET, CALCULATION_DOUBLE, CALCULATION_ADD, CALCULATION_SUBTRACT, CALCULATION_HALVE_ROUND_DOWN, CALCULATION_HALVE_ROUND_UP, CALCULATION_MIN, CALCULATION_MAX, CALCULATION_MULTIPLY, SELECTOR_CREATURES, SELECTOR_CREATURES_AND_MAGI, SELECTOR_OWN_MAGI, SELECTOR_ENEMY_MAGI, SELECTOR_CREATURES_OF_REGION, SELECTOR_CREATURES_NOT_OF_REGION, SELECTOR_OWN_CREATURES, SELECTOR_ENEMY_CREATURES, SELECTOR_TOP_MAGI_OF_PILE, SELECTOR_MAGI_OF_REGION, SELECTOR_OPPONENT_ID, SELECTOR_MAGI_NOT_OF_REGION, SELECTOR_OWN_CARDS_WITH_ENERGIZE_RATE, SELECTOR_CARDS_WITH_ENERGIZE_RATE, SELECTOR_OWN_CARDS_IN_PLAY, NO_PRIORITY, PRIORITY_PRS, PRIORITY_ATTACK, PRIORITY_CREATURES, PROMPT_TYPE_NUMBER, PROMPT_TYPE_SINGLE_CREATURE, PROMPT_TYPE_SINGLE_MAGI, PROMPT_TYPE_ANY_CREATURE_EXCEPT_SOURCE, PROMPT_TYPE_CHOOSE_CARDS, EFFECT_TYPE_DRAW, EFFECT_TYPE_SHUFFLE_DECK, EFFECT_TYPE_RESHUFFLE_DISCARD, EFFECT_TYPE_ADD_DELAYED_TRIGGER, EFFECT_TYPE_REARRANGE_ENERGY_ON_CREATURES, EFFECT_TYPE_DISTRIBUTE_ENERGY_ON_CREATURES, EFFECT_TYPE_FORBID_ATTACK_TO_CREATURE, EFFECT_TYPE_MOVE_ENERGY, EFFECT_TYPE_ROLL_DIE, EFFECT_TYPE_DIE_ROLLED, EFFECT_TYPE_PLAY_CREATURE, EFFECT_TYPE_PLAY_RELIC, EFFECT_TYPE_PLAY_SPELL, EFFECT_TYPE_CREATURE_ENTERS_PLAY, EFFECT_TYPE_RELIC_ENTERS_PLAY, EFFECT_TYPE_MAGI_IS_DEFEATED, EFFECT_TYPE_DISCARD_ENERGY_FROM_MAGI, EFFECT_TYPE_PAYING_ENERGY_FOR_CREATURE, EFFECT_TYPE_PAYING_ENERGY_FOR_RELIC, EFFECT_TYPE_PAYING_ENERGY_FOR_SPELL, EFFECT_TYPE_MOVE_CARD_BETWEEN_ZONES, EFFECT_TYPE_STARTING_ENERGY_ON_CREATURE, EFFECT_TYPE_ADD_ENERGY_TO_CREATURE_OR_MAGI, EFFECT_TYPE_ADD_ENERGY_TO_CREATURE, EFFECT_TYPE_ADD_ENERGY_TO_MAGI, EFFECT_TYPE_ENERGIZE, EFFECT_TYPE_DISCARD_ENERGY_FROM_CREATURE, EFFECT_TYPE_REMOVE_ENERGY_FROM_CREATURE, EFFECT_TYPE_REMOVE_ENERGY_FROM_MAGI, EFFECT_TYPE_DISCARD_CREATURE_OR_RELIC, EFFECT_TYPE_DISCARD_CREATURE_FROM_PLAY, EFFECT_TYPE_DISCARD_RELIC_FROM_PLAY, EFFECT_TYPE_RESTORE_CREATURE_TO_STARTING_ENERGY, EFFECT_TYPE_PAYING_ENERGY_FOR_POWER, EFFECT_TYPE_DISCARD_ENERGY_FROM_CREATURE_OR_MAGI, EFFECT_TYPE_CREATURE_DEFEATS_CREATURE, EFFECT_TYPE_CREATURE_IS_DEFEATED, // Possibly redundant
EFFECT_TYPE_BEFORE_DAMAGE, EFFECT_TYPE_DEAL_DAMAGE, EFFECT_TYPE_AFTER_DAMAGE, EFFECT_TYPE_CREATURE_ATTACKS, EFFECT_TYPE_CREATURE_IS_ATTACKED, EFFECT_TYPE_START_OF_TURN, EFFECT_TYPE_START_TURN, EFFECT_TYPE_START_STEP, EFFECT_TYPE_END_OF_TURN, EFFECT_TYPE_MAGI_FLIPPED, EFFECT_TYPE_FIND_STARTING_CARDS, EFFECT_TYPE_DRAW_REST_OF_CARDS, EFFECT_TYPE_REARRANGE_CARDS_OF_ZONE, EFFECT_TYPE_CREATE_CONTINUOUS_EFFECT, EFFECT_TYPE_PROMPT_ENTERED, REGION_UNIVERSAL, COST_X, COST_X_PLUS_ONE, COST_X_PLUS_FOUR, ZONE_TYPE_HAND, ZONE_TYPE_IN_PLAY, ZONE_TYPE_DISCARD, ZONE_TYPE_ACTIVE_MAGI, ZONE_TYPE_MAGI_PILE, ZONE_TYPE_DECK, ZONE_TYPE_DEFEATED_MAGI, };
//# sourceMappingURL=index.js.map