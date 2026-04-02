import { act } from 'react';
import {FETCH_BOOS_REQUEST, FETCH_BOOS_SUCCESS, FETCH_BOOS_FAILURE, 
    BORROW_BOOK_REQUEST, BORROW_BOOK_SUCCESS, BORROW_BOOK_FAILURE, 
    RETURN_BOOK_REQUEST, RETURN_BOOK_SUCCESS, RETURN_BOOK_FAILURE}
    from '../action/BookAction'

const initialState = {
    loading: false,
    books: [],
    error: ''
};

export default function bookReducer(state = initialState, action) {
    switch(action.type){
        case FETCH_BOOS_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };

        case FETCH_BOOS_SUCCESS:
            return {
                ...state,
                loading: false,
                books: action.payload?.data
            };

        case FETCH_BOOS_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.error
            };

        case BORROW_BOOK_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };

        case BORROW_BOOK_SUCCESS:
            return {
                ...state,
                loading: false
            }

        case BORROW_BOOK_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.error
            }

        case RETURN_BOOK_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };

        case RETURN_BOOK_SUCCESS:
            return {
                ...state,
                loading: false
            };

        case RETURN_BOOK_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.error
            };

        default:
            return state;
    }
}