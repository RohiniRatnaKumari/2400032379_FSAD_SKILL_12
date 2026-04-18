package klu.student_achievements_backend.model;

import jakarta.persistence.*;

@Entity
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String course;

    // 🔹 Getter for ID
    public Long getId() {
        return id;
    }

    // 🔹 Setter for ID
    public void setId(Long id) {
        this.id = id;
    }

    // 🔹 Getter for Name (IMPORTANT FIX)
    public String getName() {
        return name;
    }

    // 🔹 Setter for Name
    public void setName(String name) {
        this.name = name;
    }

    // 🔹 Getter for Email
    public String getEmail() {
        return email;
    }

    // 🔹 Setter for Email
    public void setEmail(String email) {
        this.email = email;
    }

    // 🔹 Getter for Course
    public String getCourse() {
        return course;
    }

    // 🔹 Setter for Course
    public void setCourse(String course) {
        this.course = course;
    }
}