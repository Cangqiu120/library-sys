import {fetchUser as apiFetchUser} from '../../services/api'

export const FETCH_USERS_REQUEST = 'FETCH_USERS_REQUEST';
export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
export const FETCH_USERS_FAILURE = 'FETCH_USERS_FAILURE';
export const ADD_USER = 'ADD_USER';


export const fetchUser = (id) => {
    return async (dispatch) => {
        dispatch({
            type: FETCH_USERS_REQUEST
        });
        try{
            console.log('正在获取用户信息，id:', id);
            const users = await apiFetchUser(id);
            console.log('action获取到的用户信息:', users);
            dispatch({
                type: FETCH_USERS_SUCCESS,
                payload: users
            });
        } catch (error) {
            dispatch({
                type: FETCH_USERS_FAILURE,
                payload: error.message
            })
        }
    }
}
