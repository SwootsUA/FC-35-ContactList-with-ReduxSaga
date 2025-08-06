import {createStore, applyMiddleware} from 'redux';
import {composeWithDevToolsDevelopmentOnly} from '@redux-devtools/extension';
import logger from 'redux-logger';
import rootReducer from './reducers';
import createSagaMiddleware from 'redux-saga';
import rootSaga from '../sagas';

const sagaMiddleware = createSagaMiddleware();

export default createStore(
    rootReducer,
    composeWithDevToolsDevelopmentOnly(applyMiddleware(sagaMiddleware, logger))
);

sagaMiddleware.run(rootSaga);
