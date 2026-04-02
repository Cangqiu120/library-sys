package com.rt.reacttest.controller;

import com.rt.reacttest.common.Result;
import com.rt.reacttest.service.UserService;
import com.rt.reacttest.vo.UserVO;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@Slf4j
@RequestMapping("/user")
@CrossOrigin(
        origins = {"http://localhost:5173", "http://127.0.0.1:5173"},
        allowedHeaders = "*",
        methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS},
        allowCredentials = "true",
        maxAge = 3600
)
public class UserController {
    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    public Result<UserVO> fetchUserProfile(Integer id){
        UserVO userVO = userService.fetchUserProfile(id);
        log.info("user profile: {}", userVO);
        return Result.success(userVO);
    }
}
