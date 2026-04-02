package com.rt.reacttest.mapper;

import com.rt.reacttest.dto.BorrowDTO;
import com.rt.reacttest.dto.ReturnDTO;
import com.rt.reacttest.entity.Book;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper
public interface BookMapper {

    @Select("SELECT * FROM book")
    List<Book> getAllBooks();

    @Update("UPDATE book SET borrowed_id = #{userId}, borrowed_date = #{borrowDate}, status = 'borrowed' WHERE id = #{bookId}")
    void borrowBook(BorrowDTO borrowDTO);

    @Update("UPDATE book SET borrowed_id = NULL, borrowed_date = NULL, status = 'available', return_date = #{returnDate} WHERE id = #{bookId}")
    void returnBook(ReturnDTO returnDTO);
}
