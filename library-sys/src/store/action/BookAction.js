import { message } from 'antd';
import {fetchBooks as apiFetchBooks, borrowBook as apiBorrowBook, returnBook as apiReturnBook} from '../../services/api';
import {formatDateTime} from '../../utils/date';

export const FETCH_BOOS_REQUEST = 'FETCH_BOOS_REQUEST';
export const FETCH_BOOS_SUCCESS = 'FETCH_BOOS_SUCCESS';
export const FETCH_BOOS_FAILURE = 'FETCH_BOOS_FAILURE';

export const BORROW_BOOK_REQUEST = 'BORROW_BOOK_REQUEST';
export const BORROW_BOOK_SUCCESS = 'BORROW_BOOK_SUCCESS';
export const BORROW_BOOK_FAILURE = 'BORROW_BOOK_FAILURE';

export const RETURN_BOOK_REQUEST = 'RETURN_BOOK_REQUEST';
export const RETURN_BOOK_SUCCESS = 'RETURN_BOOK_SUCCESS';
export const RETURN_BOOK_FAILURE = 'RETURN_BOOK_FAILURE';

export const fetchBooks = () => {
    return async (dispatch) => {
        dispatch({
            type: FETCH_BOOS_REQUEST
        });
        try{
            const book = await apiFetchBooks();
            console.log('action获取到的图书信息:', book);
            dispatch({
                type: FETCH_BOOS_SUCCESS, payload: book
            });
        } catch (error) {
            dispatch({
                type: FETCH_BOOS_FAILURE, payload: error.message});
        }
    };
};


export const borrowBook = ({userId, bookId}) => {
   return async (dispatch) => {
        dispatch({
            type: BORROW_BOOK_REQUEST
        });
        try{
            const borrowDate = formatDateTime();
            const response = await apiBorrowBook({userId, bookId, borrowDate});
            if(response.code === 200){
                dispatch({
                    type: BORROW_BOOK_SUCCESS
                });
                
                dispatch(fetchBooks()); //只有这样才能更新状态

                message.success('借书成功！');
            }
        } catch (error) {
            dispatch({
                type: BORROW_BOOK_FAILURE
            });
            message.error(error.response?.message || '借书失败，请重试');
        }
    };
};

export const returnBook = ({bookId}) => {  //(bookId) --> ({bookId})
    return async (dispatch) => {
        dispatch({
            type: RETURN_BOOK_REQUEST
        });
        try{
            const returnDate = formatDateTime();
            console.log("还书ID:", bookId);
            console.log("还书时间:", returnDate);
            const response = await apiReturnBook({bookId, returnDate});
            if(response.code === 200){
                dispatch({
                    type: RETURN_BOOK_SUCCESS
                });

                dispatch(fetchBooks());

                message.success('还书成功！');
            }
        }catch (error){
            dispatch({
                type: RETURN_BOOK_FAILURE
            });
            message.error(error.response?.message || '还书失败，请重试');
        }
    };
};