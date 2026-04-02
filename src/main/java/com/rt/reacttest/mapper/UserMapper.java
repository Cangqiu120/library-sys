package com.rt.reacttest.mapper;

import com.rt.reacttest.dto.LoginDTO;
import com.rt.reacttest.entity.User;
import com.rt.reacttest.vo.UserVO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface UserMapper {

    @Select("SELECT * FROM user WHERE username = #{username} AND password = #{password}")
    public UserVO login(LoginDTO loginDTO);

    @Select("SELECT * FROM user WHERE id = #{id}")
    User fetchUserById(Integer id);

    @Select("SELECT book_id FROM user_borrowed_book WHERE user_id = #{id}")
    List<Integer> fetchBorrowedBooks(Integer id);
}
