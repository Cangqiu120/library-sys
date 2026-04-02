package com.rt.reacttest.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BorrowDTO {
    private String userId;
    private String bookId;
    private String borrowDate;
}
