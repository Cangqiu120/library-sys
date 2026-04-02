package com.rt.reacttest.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Book {
    private int id;
    private String title;
    private String isbn;
    private String author;
    private String status;
    private int borrowedId;
    private String description;
    private String borrowedDate;
    private String returnedDate;
}
