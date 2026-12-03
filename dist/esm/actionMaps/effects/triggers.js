import CardInGame from "../../classes/CardInGame.js";
import { EXPIRATION_DURING_PLAYER_TURNS, SELECTOR_CREATURES_OF_PLAYER, SELECTOR_ID, } from "../../const.js";
import { oneOrSeveral } from "../actionMapUtils.js";
// Should rework into continuous effect with duration
export const applyForbidAttackToCreatureEffect = function (action, _transform) {
    const targets = this.getMetaValue(action.target, action.generatedBy);
    oneOrSeveral(targets, target => this.forbidAttacks(target));
};
export const applyConditionalEffect = function (action, transform) {
    var _a, _b, _c, _d;
    const metaData = this.getSpellMetadata(action.generatedBy);
    // "new_card" fallback is for "defeated" triggers
    const self = action.triggerSource || metaData.source || metaData.new_card;
    //   checkCondition(action, self, condition)
    const results = action.conditions.map(condition => this.checkCondition(action, self, condition));
    const enrichAction = (effect) => { var _a; return (Object.assign(Object.assign({ source: self, player: (_a = action.player) !== null && _a !== void 0 ? _a : self === null || self === void 0 ? void 0 : self.data.controller }, effect), { generatedBy: action.generatedBy })); };
    const effects = results.every(result => result === true) ? action.thenEffects : action.elseEffects;
    if (!effects)
        return;
    const preparedEffects = effects.map(enrichAction);
    const player = (_d = (_c = this.getMetaValue((_b = (_a = action.player) !== null && _a !== void 0 ? _a : self === null || self === void 0 ? void 0 : self.data.controller) !== null && _b !== void 0 ? _b : 0, action.generatedBy)) !== null && _c !== void 0 ? _c : self === null || self === void 0 ? void 0 : self.data.controller) !== null && _d !== void 0 ? _d : 0;
    // Validate only the selected branch, after its condition (e.g. a die roll) is
    // known. An impossible choice fizzles this branch, including dependent effects,
    // without blocking the rest of the queue or reusing an older metadata target.
    if (this.promptValidator.checkPrompts(self, preparedEffects, false, 0, player, action.generatedBy)) {
        transform(...preparedEffects);
    }
};
export const applyCreateContinuousEffect = function (action, _transform, _state, seeded_nanoid) {
    const id = seeded_nanoid();
    const staticAbilities = (action.staticAbilities || []).map(ability => {
        switch (ability.selector) {
            case SELECTOR_ID: {
                const selectorParameterMetaValue = this.getMetaValue(ability.selectorParameter, action.generatedBy);
                const selectorParameter = (selectorParameterMetaValue instanceof CardInGame) ? selectorParameterMetaValue.id : selectorParameterMetaValue;
                return Object.assign(Object.assign({}, ability), { selectorParameter });
            }
            case SELECTOR_CREATURES_OF_PLAYER: {
                const selectorParameter = this.getMetaValue(ability.selectorParameter, action.generatedBy);
                return Object.assign(Object.assign({}, ability), { selectorParameter });
            }
            default: {
                return ability;
            }
        }
    }).map(ability => {
        var _a;
        const operandOne = this.getMetaValue((_a = ability.modifier) === null || _a === void 0 ? void 0 : _a.operandOne, action.generatedBy);
        return Object.assign(Object.assign({}, ability), { modifier: {
                operator: ability.modifier.operator,
                operandOne,
            } });
    });
    const continuousEffect = Object.assign(Object.assign({ triggerEffects: action.triggerEffects || [] }, (action.replacementEffects && {
        replacementEffects: action.replacementEffects.map(replacement => (Object.assign(Object.assign({}, replacement), { find: Object.assign(Object.assign({}, replacement.find), { conditions: replacement.find.conditions.map(condition => (Object.assign(Object.assign({}, condition), { objectOne: this.getMetaValue(condition.objectOne, action.generatedBy), objectTwo: this.getMetaValue(condition.objectTwo, action.generatedBy) }))) }) }))),
    })), { staticAbilities, expiration: Object.assign(Object.assign(Object.assign({}, action.expiration), (action.expiration.turns !== undefined ? { turns: this.getMetaValue(action.expiration.turns, action.generatedBy) } : {})), (action.expiration.type === EXPIRATION_DURING_PLAYER_TURNS && action.turnPlayer !== undefined
            ? { turnPlayer: this.getMetaValue(action.turnPlayer, action.generatedBy) } : {})), player: action.player || 0, id });
    const source = this.getMetaValue(action.source, action.generatedBy) ||
        action.triggerSource || this.getSpellMetadata(action.generatedBy || '').source;
    if (source instanceof CardInGame) {
        continuousEffect.self = source;
        if (action.discardSourceOnExpiration)
            continuousEffect.discardSourceId = source.id;
    }
    this.addContinuousEffect(continuousEffect);
};
//# sourceMappingURL=triggers.js.map