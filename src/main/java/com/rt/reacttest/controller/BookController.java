package com.rt.reacttest.controller;

import com.rt.reacttest.common.Result;
import com.rt.reacttest.dto.BorrowDTO;
import com.rt.reacttest.dto.ReturnDTO;
import com.rt.reacttest.entity.Book;
import com.rt.reacttest.service.BookService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Slf4j
@RequestMapping("/book")
@CrossOrigin(
        origins = {"http://localhost:5173", "http://127.0.0.1:5173"},
        allowedHeaders = "*",
        methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS},
        allowCredentials = "true",
        maxAge = 3600
)
public class BookController {
    @Autowired
    private BookService bookService;

    @GetMapping("/all")
    public Result<List<Book>> getAllBooks(){
        List<Book> books = bookService.getAllBooks();
        return Result.success(books);
    }

    @PostMapping("/borrow")
    public Result<String> borrowBook(@RequestBody BorrowDTO borrowDTO){
        log.info("borrow book: {}", borrowDTO);
        bookService.borrowBook(borrowDTO);
        return Result.success();
    }

    @PostMapping("/return")
    public Result<String> returnBook(@RequestBody ReturnDTO returnDTO){
        log.info("return book: {}", returnDTO);
        bookService.returnBook(returnDTO);
        return Result.success();
    }
}
