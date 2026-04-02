import {createStore, combineReducers, applyMiddleware} from 'redux'
import thunk from 'redux-thunk'
import bookReducer from './reducers/BookReducers'
import userReducer from './reducers/UserReducers'

const rootReducer = combineReducers({
    book: bookReducer,
    user: userReducer
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;