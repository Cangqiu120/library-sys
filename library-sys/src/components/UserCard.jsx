import React from "react";
import { connect } from "react-redux";

class UserCard extends React.Component {
    render(){
        const { user } = this.props;
        const {userId} = this.props.match.params;
        console.log("userId:", userId);
        return(
            <div className = "user-card">
                <h3>用户信息</h3>
                {user ? 
                <div key = {user.id} className = "user-info">
                    <p>姓名：{user.username}</p>
                    <p>注册日期：{user.date}</p>
                    <p>联系电话：{user.phone}</p>
                    <p>邮箱：{user.email}</p>
                    {/* <p>借阅书籍共：{user.borrowedBooks.length} 本</p> */}
                </div> 
                :
                <p>请先登陆</p>
                }
            </div>
        );
    }
};

const mapStateToProps = (state) => ({
    user: state.user.currentUser
});
export default connect(mapStateToProps)(UserCard);