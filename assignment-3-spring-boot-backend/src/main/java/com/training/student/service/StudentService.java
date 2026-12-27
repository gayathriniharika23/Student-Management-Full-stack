package com.training.student.service;

import com.training.student.entity.Student;
import com.training.student.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class StudentService {
    private final StudentRepository repository;
    public StudentService(StudentRepository repository) { this.repository = repository; }

    public Student create(Student student) {
        if (repository.existsByEmailIgnoreCase(student.getEmail()))
            throw new IllegalArgumentException("Email is already registered.");
        return repository.save(student);
    }
    @Transactional(readOnly = true)
    public List<Student> getAll() { return repository.findAll(); }
    @Transactional(readOnly = true)
    public Student getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }
    public Student update(Long id, Student input) {
        Student current = getById(id);
        if (!current.getEmail().equalsIgnoreCase(input.getEmail())
                && repository.existsByEmailIgnoreCase(input.getEmail()))
            throw new IllegalArgumentException("Email is already registered.");
        current.setFullName(input.getFullName());
        current.setEmail(input.getEmail());
        current.setCourse(input.getCourse());
        current.setAge(input.getAge());
        return repository.save(current);
    }
    public void delete(Long id) {
        Student current = getById(id);
        repository.delete(current);
    }
}
