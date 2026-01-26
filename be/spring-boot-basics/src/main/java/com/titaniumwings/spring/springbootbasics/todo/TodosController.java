package com.titaniumwings.spring.springbootbasics.todo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
public class TodosController {

	@Autowired
	TodoHardcodedService todoharcodedservice;
	
	@GetMapping("/users/{user}/todos")
	public List<Todo> getAllTodos(@PathVariable String user) {
		
		return todoharcodedservice.getAllTodo(user);
	}

	@DeleteMapping("/users/{user}/todos/{id}")
	public ResponseEntity<Void> deleteTodo(@PathVariable String user, @PathVariable int id) {
		Todo todo = todoharcodedservice.deleteTodoById(id);
		if (todo != null) {
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.notFound().build();
	}
}
