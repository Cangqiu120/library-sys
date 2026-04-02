import React from "react";

class Layout extends React.Component {
    state = {
        sidebarOpen: true
    };

    toggleSidebar = () => {
        this.setState(prevState => ({
            sidebarOpen: !prevState.sidebarOpen
        }));
    };

    render() {
        const { children, user } = this.props;
        const { sidebarOpen } = this.state;
        console.log("Layout组件接收到的用户信息:", user);

        return (
            <div className = "layout">
                <header className = "header">
                    <button className = "menu-btn" onClick = {this.toggleSidebar}>
                        ☰
                    </button>
                    <h1>图书管理系统</h1>
                    <div className = "userInfo"> 
                        {user ?
                        (<>
                        <span>欢迎, {user.username}</span>
                        <button>退出</button>
                        </>): (
                            <button>登录</button>
                        )   
                    }
                    </div>
                </header>

                <div className = "mainContainer">
                    <aside className = {`sidebar ${sidebarOpen ? "open" : "closed"}`}>
                        <nav>
                            <ul>
                                <li><a href = "/">首页</a></li>
                                <li><a href = "/books">图书列表</a></li>
                                <li><a href = "/borrow">我的借阅</a></li>
                                <li><a href = {`/user/${user?.data?.id}`}>用户管理</a></li>
                            </ul>
                        </nav>
                    </aside>

                    <main className = "content">
                        {children}
                    </main>
                </div>
            </div>
        );
    }
}


export default Layout;