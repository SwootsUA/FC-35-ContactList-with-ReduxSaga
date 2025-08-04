import {contactsState} from '../../model/initialStates';
import ACTION_TYPES from '../actions/actionTypes';

export default function contactsReducer(
    state = contactsState,
    {type, payload}
) {
    switch (type) {
        case ACTION_TYPES.POST_CONTACT_ACTION:
            return [...state, payload];
        case ACTION_TYPES.PUT_CONTACT_ACTION:
            return state.map(contact =>
                contact.id === payload.id ? payload : contact
            );
        case ACTION_TYPES.DELETE_CONTACT_ACTION:
            return state.filter(contact => contact.id !== payload);
        case ACTION_TYPES.GET_CONTACTS_ACTION:
            return [...payload];
        default:
            return state;
    }
}
