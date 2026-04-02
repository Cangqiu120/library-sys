package com.rt.reacttest.service.impl;

import com.rt.reacttest.dto.LoginDTO;
import com.rt.reacttest.entity.User;
import com.rt.reacttest.mapper.UserMapper;
import com.rt.reacttest.service.UserService;
import com.rt.reacttest.vo.UserVO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserMapper userMapper;

    @Override
    public UserVO login(LoginDTO loginDTO) {
        return userMapper.login(loginDTO);
    }

    @Override
    public UserVO fetchUserProfile(Integer id) {
        User currentUser = userMapper.fetchUserById(id);
        UserVO currentUserVo = new UserVO();
        List<Integer> borrowedBooks = userMapper.fetchBorrowedBooks(id);
        currentUserVo.setId(currentUser.getId());
        currentUserVo.setUsername(currentUser.getUsername());
        currentUserVo.setAge(currentUser.getAge());
        currentUserVo.setEmail(currentUser.getEmail());
        currentUserVo.setPhone(currentUser.getPhone());
        currentUserVo.setDate(currentUser.getDate());
        currentUserVo.setBorrowedBooks(borrowedBooks);
        return currentUserVo;
    }
}
