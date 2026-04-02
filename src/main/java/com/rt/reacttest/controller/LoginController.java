package com.rt.reacttest.controller;

import com.rt.reacttest.common.Result;
import com.rt.reacttest.dto.LoginDTO;
import com.rt.reacttest.service.UserService;
import com.rt.reacttest.vo.UserVO;
import com.rt.reacttest.vo.LoginVO;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@Slf4j
@RequestMapping("/api/auth")
@CrossOrigin(
        origins = {"http://127.0.0.1:3000", "http://localhost:3000"},
        allowedHeaders = "*",
        methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS},
        allowCredentials = "true",
        maxAge = 3600
)
public class LoginController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public Result<LoginVO> login(@RequestBody LoginDTO loginDTO) {
        log.info("login");
        UserVO userVo = userService.login(loginDTO);
        String token = userVo.getUsername() + "+" + userVo.getId();
        LoginVO loginVO = new LoginVO(userVo,token);
        return Result.success(loginVO);
    }
}
