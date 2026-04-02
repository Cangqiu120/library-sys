import React from "react";

class BookCard extends React.Component {
    state = {
        showDetails: false
    };

    //切换显示详情
    toggleDetails = () => {
        this.setState(prevState => ({
            showDetails: !prevState.showDetails
        }));
    }

    //处理借书
    handleBorrow = () => {
        const { book, onBorrow, currentUser } = this.props;
        if(currentUser){
            onBorrow(book.id);
            console.log("书:", book.id);    
        }else{
            alert("请先登录！");
        }
    };

    //处理还书
    handleReturn = () => {
        const {book, onReturn } = this.props;
        onReturn(book.id);
    }

    render() {
        //定义信息
        const {book, currentUser} = this.props;
        const {showDetails} = this.state;

        const isAvailable = book.status === "available";
        const isBorrowedByMe = book.borrowedId === currentUser?.id;

        return(
            <div className = "book-card">
            <div className = "book-info">
                <h3>{book.title}</h3>
                <p>作者: {book.author}</p>
                <p>ISBN: {book.isbn}</p>
                {showDetails && (
                    <div className = "book-details">
                        <p>状态: {book.status}</p>
                        {isBorrowedByMe && <p>已借阅</p> && <p>借阅时间: {book.borrowedDate}</p>}
                        {isAvailable ? "可借阅" : "不可借阅,借阅者：" + (isBorrowedByMe ? "我" : "他人")} 
                        <p>简介: {book.description}</p>
                    </div>
                )}
            </div>

            <div className = "book-actions">
                {isAvailable ? 
                (<button className = "btn-borrow" onClick = {this.handleBorrow} disabled = {!currentUser}>借阅</button>) :
                (isBorrowedByMe && <button className = "btn-return" onClick = {this.handleReturn}>归还</button>)
            }
            </div>
            <button onClick={this.toggleDetails}>{showDetails ? "隐藏详情" : "查看详情"}</button>

            </div>
        )
    }
}

export default BookCard;