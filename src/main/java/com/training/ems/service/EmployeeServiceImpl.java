package com.training.ems.service;

import com.training.ems.entity.Employee;
import com.training.ems.exception.ResourceNotFoundException;
import com.training.ems.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeServiceImpl(EmployeeRepository repository) {
        this.repository = repository;
    }

    @Override
    public Employee addEmployee(Employee employee) {
        return repository.save(employee);
    }

    @Override
    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

    @Override
    public Employee getEmployeeById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found with id " + id));
    }

    @Override
    public Employee updateEmployee(Long id, Employee employee) {

        Employee existingEmployee = getEmployeeById(id);

        existingEmployee.setName(employee.getName());
        existingEmployee.setDepartment(employee.getDepartment());
        existingEmployee.setEmail(employee.getEmail());
        existingEmployee.setDesignation(employee.getDesignation());
        existingEmployee.setBasicSalary(employee.getBasicSalary());
        existingEmployee.setHra(employee.getHra());
        existingEmployee.setBonus(employee.getBonus());
        existingEmployee.setDeductions(employee.getDeductions());

        return repository.save(existingEmployee);
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee employee = getEmployeeById(id);
        repository.delete(employee);
    }

    @Override
    public double calculateSalary(Employee employee) {
        return employee.getBasicSalary()
                + employee.getHra()
                + employee.getBonus()
                - employee.getDeductions();
    }
}