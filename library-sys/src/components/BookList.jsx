import React from "react";
import BookCard from "../components/BookCard";

class BookList extends React.Component {
    render(){
        const { books, onBorrow, onReturn, currentUser} = this.props;

        if(books.length === 0){
            return <div className = "empty-state">暂无图书</div>
        }

        return (
            <div className = "book-list">
                <h2>图书列表</h2>
                <div className = "books-grid">
                    {books.map(book => (
                        <BookCard 
                            key = {book.id}
                            book = {book}
                            onBorrow = {onBorrow}
                            onReturn = {onReturn}
                            currentUser = {currentUser}
                        />
                    ))}
                </div>
            </div>
        )
    }
}

export default BookList;