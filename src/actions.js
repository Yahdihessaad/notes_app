import { NOTE_ACTIONS } from "./types";

export const ajouNote=(note) =>({
    type:NOTE_ACTIONS.AJOUTER_NOTE,
    payload:note
})
export const supprimerNote=(id) =>({
    type:NOTE_ACTIONS.DELETE_NOTE,
    payload:id
})
export const modifierNote=(note) =>({
    type:NOTE_ACTIONS.MODIFIER_NOTE,
    payload:note
})
export const importantNote=(id) =>({
    type:NOTE_ACTIONS.IMPORTANT_NOTE,
    payload:id
})
