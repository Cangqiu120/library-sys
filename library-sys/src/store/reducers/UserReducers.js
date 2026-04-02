import { FETCH_USERS_REQUEST, FETCH_USERS_SUCCESS, FETCH_USERS_FAILURE } from '../action/UserAction'

const initialState = {
    loading: false,
    currentUser: null,
    error: null,
};

export default function userReducer(state = initialState, action) {
    switch(action.type){
        case FETCH_USERS_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };

        case FETCH_USERS_SUCCESS:
            console.log('用户信息获取成功:', action.payload);
            return {
                ...state,
                loading: false,
                currentUser: action.payload?.data
            };

        case FETCH_USERS_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload
            };

        default:
            return state;
    }
}