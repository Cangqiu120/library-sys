package com.rt.reacttest.service;

import com.rt.reacttest.dto.BorrowDTO;
import com.rt.reacttest.dto.ReturnDTO;
import com.rt.reacttest.entity.Book;

import java.util.List;

public interface BookService {

    List<Book> getAllBooks();

    void borrowBook(BorrowDTO borrowDTO);

    void returnBook(ReturnDTO returnDTO);
}
