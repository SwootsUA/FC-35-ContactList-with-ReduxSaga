import ACTION_TYPES from './actionTypes';

export function editContact(contact) {
    return {
        type: ACTION_TYPES.PUT_CONTACT_ACTION,
        payload: contact,
    };
}

export function addContact(contact) {
    return {
        type: ACTION_TYPES.POST_CONTACT_ACTION,
        payload: contact,
    };
}

export function deleteContact(id) {
    return {
        type: ACTION_TYPES.DELETE_CONTACT_ACTION,
        payload: id,
    };
}

export function getContacts(contacts) {
    return {
        type: ACTION_TYPES.GET_CONTACTS_ACTION,
        payload: contacts,
    };
}
