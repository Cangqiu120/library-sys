import React from "react";
import { connect } from 'react-redux';
import { fetchBooks  } from "../store/action/BookAction";
import BorrowedList from "../components/BorrowedList";

class BorrowedContainer extends React.Component{
    //生命周期
    componentDidMount(){
        this.props.fetchBooks();
    }

    //查询
    handleSearchByUserId = () => {
        const {books, currentUser} = this.props;

        if(currentUser){
            const borrowBookIds = currentUser.borrowedBooks;
            const borrowedBooks = books.filter(book => borrowBookIds.includes(book.id));
            return borrowedBooks;
        }else{
            <div>请先登陆</div>
        }
    }

    render(){
        const borrowedBooks = this.handleSearchByUserId();
        return (
            <div className = "borrowed-container">
                <BorrowedList 
                    books = {borrowedBooks}
                    currentUser = {this.props.currentUser}
                />
            </div>
        )
    }
}

const mapStateToProps = (state) => ({
    currentUser: state.user.currentUser,
    books: state.book.books,
})

const mapDispatchToProps = {
    fetchBooks
}

export default connect(mapStateToProps, mapDispatchToProps)(BorrowedContainer);