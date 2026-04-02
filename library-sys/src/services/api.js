import request from '../utils/request'

export const fetchUser = (id) => request.get('user/profile', { params: { id } });

export const fetchBooks = () => request.get('book/all');

export const borrowBook = ({userId, bookId, borrowDate}) => request.post('book/borrow', {
    userId: userId,
    bookId: bookId,
    borrowDate: borrowDate
});

export const returnBook = ({bookId, returnDate}) => request.post('book/return', {
    bookId: bookId,
    returnDate: returnDate
});