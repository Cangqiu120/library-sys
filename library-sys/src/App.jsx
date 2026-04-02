import React from "react";
import { connect, Provider } from 'react-redux';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { fetchUser } from "./store/action/UserAction";
import store from "./store/store";
import BookContainer from "./container/BookContainer";
import Layout from './components/Layout';
import BorrowedContainer from "./container/BorrowedContainer";
import UserCard from "./components/UserCard";

class App extends React.Component {

    componentDidMount() {
        const userId = 1;
        if (userId) {
            this.props.fetchUser(userId);
        }
    }

    render(){
        const user = this.props.user;

        return (
                <Router>
                    <Layout user = {user}>
                        <Switch>
                            <Route exact path = "/" component = {BookContainer} />
                            <Route path = "/books" component = {BookContainer} />
                            <Route path = "/borrow" component = {BorrowedContainer} />
                            <Route path = "/user/:userId" component = {UserCard} />
                        </Switch>
                    </Layout>
                </Router>
        )
    }
}

const mapStateToProps = (state) => {
    return{
    user: state.user.currentUser
    }
};

const mapDispatchToProps = {
    fetchUser
}

export default connect(mapStateToProps, mapDispatchToProps)(App);