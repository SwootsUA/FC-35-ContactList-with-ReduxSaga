import {put} from 'redux-saga/effects';
import api from '../api/contacts-service';
import {
    getContactsRequest,
    getContactsSuccess,
    getContactsError,
    addContactRequest,
    addContactSuccess,
    addContactError,
    editContactRequest,
    editContactSuccess,
    editContactError,
    deleteContactRequest,
    deleteContactSuccess,
    deleteContactError,
} from '../store/actions/contactActions';

export function* getContactsSaga() {
    yield put(getContactsRequest());
    try {
        const contacts = yield api.get('/contacts').then(({data}) => data);
        yield put(getContactsSuccess(contacts));
    } catch (error) {
        yield put(getContactsError(error));
    }
}

export function* addContactSaga({payload, meta}) {
    yield put(addContactRequest());
    try {
        const newContact = yield api
            .post('/contacts', payload)
            .then(({data}) => data);
        yield put(addContactSuccess(newContact));
        if (meta && meta.onSuccess) {
            meta.onSuccess();
        }
    } catch (error) {
        yield put(addContactError(error));
    }
}

export function* editContactSaga({payload}) {
    yield put(editContactRequest());
    try {
        const newContact = yield api
            .put(`/contacts/${payload.id}`, payload)
            .then(({data}) => data);
        yield put(editContactSuccess(newContact));
    } catch (error) {
        yield put(editContactError(error));
    }
}

export function* deleteContactSaga({payload}) {
    yield put(deleteContactRequest());
    try {
        yield api.delete(`/contacts/${payload}`);
        yield put(deleteContactSuccess(payload));
    } catch (error) {
        yield put(deleteContactError(error));
    }
}
