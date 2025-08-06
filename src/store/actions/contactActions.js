import ACTION_TYPES from './actionTypes';

// Create
export function addContactAction(contact, meta) {
    return {
        type: ACTION_TYPES.POST_CONTACT_ACTION,
        payload: contact,
        meta,
    };
}

export function addContactRequest() {
    return {
        type: ACTION_TYPES.POST_CONTACT_REQUEST,
    };
}

export function addContactSuccess(contact) {
    return {
        type: ACTION_TYPES.POST_CONTACT_SUCCESS,
        payload: contact,
    };
}

export function addContactError(error) {
    return {
        type: ACTION_TYPES.POST_CONTACT_ERROR,
        payload: error,
    };
}

// Read
export function getContactsAction() {
    return {
        type: ACTION_TYPES.GET_CONTACTS_ACTION,
    };
}

export function getContactsRequest() {
    return {
        type: ACTION_TYPES.GET_CONTACTS_REQUEST,
    };
}

export function getContactsSuccess(contacts) {
    return {
        type: ACTION_TYPES.GET_CONTACTS_SUCCESS,
        payload: contacts,
    };
}

export function getContactsError(error) {
    return {
        type: ACTION_TYPES.GET_CONTACTS_ERROR,
        payload: error,
    };
}

// Update
export function editContactAction(contact) {
    return {
        type: ACTION_TYPES.PUT_CONTACT_ACTION,
        payload: contact,
    };
}

export function editContactRequest() {
    return {
        type: ACTION_TYPES.PUT_CONTACT_REQUEST,
    };
}

export function editContactSuccess(contact) {
    return {
        type: ACTION_TYPES.PUT_CONTACT_SUCCESS,
        payload: contact,
    };
}

export function editContactError(error) {
    return {
        type: ACTION_TYPES.PUT_CONTACT_ERROR,
        payload: error,
    };
}

// Delete
export function deleteContactAction(id) {
    return {
        type: ACTION_TYPES.DELETE_CONTACT_ACTION,
        payload: id,
    };
}

export function deleteContactRequest() {
    return {
        type: ACTION_TYPES.DELETE_CONTACT_REQUEST,
    };
}

export function deleteContactSuccess(id) {
    return {
        type: ACTION_TYPES.DELETE_CONTACT_SUCCESS,
        payload: id,
    };
}

export function deleteContactError(error) {
    return {
        type: ACTION_TYPES.DELETE_CONTACT_ERROR,
        payload: error,
    };
}
