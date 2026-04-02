package com.rt.reacttest.service.impl;

import com.rt.reacttest.dto.BorrowDTO;
import com.rt.reacttest.dto.ReturnDTO;
import com.rt.reacttest.entity.Book;
import com.rt.reacttest.mapper.BookMapper;
import com.rt.reacttest.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookServiceImpl implements BookService {
    @Autowired
    private BookMapper bookMapper;

    @Override
    public List<Book> getAllBooks() {
        return bookMapper.getAllBooks();
    }

    @Override
    public void borrowBook(BorrowDTO borrowDTO) {
        bookMapper.borrowBook(borrowDTO);
    }

    @Override
    public void returnBook(ReturnDTO returnDTO) {
        bookMapper.returnBook(returnDTO);
    }
}
