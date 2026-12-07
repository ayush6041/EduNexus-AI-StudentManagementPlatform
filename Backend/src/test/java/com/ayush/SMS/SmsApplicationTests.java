
package com.ayush.SMS;

import com.ayush.SMS.Entity.*;
import com.ayush.SMS.Repository.*;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
class SmsApplicationTests {

    @Autowired
    private StudentRepo studentRepo;

    @Autowired
    private TeacherRepo teacherRepo;

    @Autowired
    private ClassSectionRepo classSectionRepo;

    @Autowired
    private AttendanceRepo attendanceRepo;

    @Autowired
    private ExamRepo examRepo;

    @Autowired
    private MarkRepo markRepo;

    @Test
    void contextLoads() {
        assertNotNull(studentRepo);
        assertNotNull(teacherRepo);
        assertNotNull(classSectionRepo);
        assertNotNull(attendanceRepo);
        assertNotNull(examRepo);
        assertNotNull(markRepo);
    }

    @Test
    void shouldVerifyExistingClasses() {
        assertNotNull(classSectionRepo.findAll());
    }

    @Test
    void shouldVerifyExistingStudents() {
        assertNotNull(studentRepo.findAll());
    }

    @Test
    void shouldVerifyExistingTeachers() {
        assertNotNull(teacherRepo.findAll());
    }

    @Test
    void shouldVerifyExistingAttendanceRecords() {
        assertNotNull(attendanceRepo.findAll());
    }

    @Test
    void shouldVerifyExistingExams() {
        assertNotNull(examRepo.findAll());
    }

    @Test
    void shouldVerifyExistingMarks() {
        assertNotNull(markRepo.findAll());
    }
}
