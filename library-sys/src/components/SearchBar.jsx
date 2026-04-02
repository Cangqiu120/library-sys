import React from "react";

class SearchBar extends React.Component {
    state = {
        searchInput: ""
    }

    //处理输入变化
    handleInputChange = (e) => {
        this.setState({searchInput: e.target.value});
        this.props.onSearch(value);
    };
    //处理筛选变化
    handleFilterChange = (e) => {
        this.props.onFilterChange(e.target.value);
    };

    render(){
        const {searchInput} = this.state;
        const {filter} = this.props;

        return (
            <div className = "search-bar">
                <input 
                    type = "text"
                    placeholder = "搜索书籍..."
                    value = {searchInput}
                    onChange = {this.handleInputChange}
                    />

                <select value = {filter} onChange = {this.handleFilterChange}>
                    <option value = "all">全部</option>
                    <option value = "available">可借阅</option>
                    <option value = "borrowed">已借出</option>
                </select>
            </div>
        );
    }
}

export default SearchBar;