import React from "react";

class BorrowedList extends React.Component{
    render(){
        const {books, currentUser} = this.props;

        if(!currentUser){
            return <div>请先登录</div>
        }

        if(books.length === 0){
            return <div className = "empty-state">{currentUser.username}暂无借阅图书</div>
        }

        return (
            <div className = "borrowed-list">
                <h2>{currentUser.username}的借阅书籍</h2>
                <div className = "borrowed-books-grid">
                    {books.map(book => (
                        <div key = {book.id} className = "borrowed-book-card">
                            <li>
                                <p>书籍名称：{book.title}</p>
                                <p>借阅时间：{book.borrowedDate}</p>
                            </li>
                        </div>
                    ))}
                </div>
            </div>
        )
    }
}

export default BorrowedList;