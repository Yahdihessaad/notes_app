import { NOTE_ACTIONS } from "./types";

const initialisationState=[]
export default function notereducer(state=initialisationState,action) {
    switch (action.type) {
        case NOTE_ACTIONS.AJOUTER_NOTE:
            return [...state,action.payload]
        case NOTE_ACTIONS.DELETE_NOTE:
            return state.filter((n)=>n.id!==action.payload)
        case NOTE_ACTIONS.MODIFIER_NOTE:
            return state.map((n)=>n.id===action.payload.id?{...n,...action.payload}:n);
        case NOTE_ACTIONS.IMPORTANT_NOTE:
            return state.map((n)=>n.id===action.payload?{...n,important:!n.important}:n);
        default:
            return state;
    }
}
