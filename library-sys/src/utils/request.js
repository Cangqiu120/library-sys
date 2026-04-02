import axios from 'axios'
import {message} from 'antd'

let store = null;

export const initRequest = (storeInstance) => {
    store = storeInstance;
};

const request = axios.create({
    baseURL: 'http://localhost:8080/',
    timeout: 10000,
});


request.interceptors.response.use(
    (response) => {
        const res = response.data;
        if(res.code !== 200){
            message.error(res.message || '请求失败');
            return Promise.reject(new Error(res.message));
        }
        return res;
    },
    (error) => {  // 如果是 401 未授权
        message.error(error.message || '网络错误');
        return Promise.reject(error);
    }
);

export default request;
