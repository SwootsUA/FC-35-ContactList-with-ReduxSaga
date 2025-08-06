import {takeLatest} from 'redux-saga/effects';
import ACTION_TYPES from '../store/actions/actionTypes';
import {
    addContactSaga,
    getContactsSaga,
    editContactSaga,
    deleteContactSaga,
} from './contactSagas';

function* rootSaga() {
    yield takeLatest(ACTION_TYPES.POST_CONTACT_ACTION, addContactSaga);
    yield takeLatest(ACTION_TYPES.GET_CONTACTS_ACTION, getContactsSaga);
    yield takeLatest(ACTION_TYPES.PUT_CONTACT_ACTION, editContactSaga);
    yield takeLatest(ACTION_TYPES.DELETE_CONTACT_ACTION, deleteContactSaga);
}

export default rootSaga;
