package com.rt.reacttest;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.rt.reacttest.mapper")
public class ReactTestApplication {

    public static void main(String[] args) {
        SpringApplication.run(ReactTestApplication.class, args);
    }

}
