package klu.student_achievements_backend.repository;

import klu.student_achievements_backend.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
}