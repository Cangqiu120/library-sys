package com.rt.reacttest.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserVO {
    private int id;
    private String username;
    private int age;
    private String email;
    private String phone;
    private String date;
    private List<Integer> borrowedBooks;
}
