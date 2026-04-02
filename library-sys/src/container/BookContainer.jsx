import React from "react";
import {connect} from 'react-redux';
import { fetchBooks, returnBook, borrowBook } from "../store/action/BookAction";
import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";

class BookContainer extends React.Component{
    state = {
        searchTerm: "",
        filter: "all"
    };

    //生命周期：组件挂载的时候获取数据
    componentDidMount(){
        this.props.fetchBooks();
    }

    //处理搜索
    handleSearch = (value) => {
        this.setState({ searchTerm: value });
    };

    //处理过滤
    handleFilter = (value) => {
        this.setState({ filter: value });
    };

    //借书
    handleBorrow = (bookId) => {
        const userId = this.props.currentUser?.id;
        console.log("用户ID:", userId);
        console.log("借书ID:", bookId);
        this.props.borrowBook({userId, bookId});
    }

    //还书
    handleReturn = (bookId) => {
        this.props.returnBook({bookId});
    }

    //过滤和搜索逻辑
    getFilterBooks = () => {
        const { books } = this.props;
        const { searchTerm, filter } = this.state;

        let filterBooks = books;

        switch(filter){
            case "available":
                filterBooks = filterBooks.filter(book => book.status === "available");
                break;
            case "borrowed":
                filterBooks = filterBooks.filter(book => book.status === "borrowed");
                break;
            default:
                break;
        }

        if(searchTerm){
            filterBooks = filterBooks.filter(book => 
                book.title.toLowerCase().includes(searchTerm.toLowerCase() ||
                book.author.toLowerCase().includes(searchTerm.toLowerCase())
            )
            )
        };

        return filterBooks;
    };

    render(){
        const {loading, error } = this.props;
        const { filter } = this.state;
        const filterBooks = this.getFilterBooks();

        if(loading){
            return <div className = "loading">加载中...</div>
        }

        if(error){
            return <div className = "error">加载失败: {error}</div>
        }

        return (
            <div className = "book-container">
                <SearchBar 
                onSearch = {this.handleSearch}
                onFilterChange = {this.handleFilter}
                filter = {filter}
                />

                <BookList 
                books = {filterBooks}
                onBorrow = {this.handleBorrow}
                onReturn = {this.handleReturn}
                currentUser = {this.props.currentUser}
                />
            </div>
        );
    }
}

//映射Redux，state到props
const mapStateToProps = (state) => ({
    books: state.book.books,
    loading: state.book.loading,
    error: state.book.error,
    currentUser: state.user.currentUser
});

//映射dispatch到props
const mapDispatchToProps = {
    fetchBooks,
    borrowBook,
    returnBook
};

//连接组件和Redux
export default connect (mapStateToProps, mapDispatchToProps)(BookContainer);