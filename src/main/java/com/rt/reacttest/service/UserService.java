package com.rt.reacttest.service;

import com.rt.reacttest.dto.LoginDTO;
import com.rt.reacttest.vo.UserVO;

public interface UserService {

    public UserVO login(LoginDTO loginDTO);

    public UserVO fetchUserProfile(Integer id);

}
