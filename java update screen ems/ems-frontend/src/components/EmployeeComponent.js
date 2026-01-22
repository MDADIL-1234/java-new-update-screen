import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { updateEmployee, createEmployee, getEmployeeById } from '../EmployeeService';

const EmployeeComponent = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState({});
    const [initialData, setInitialData] = useState({});

    const navigate = useNavigate();
    const { id } = useParams();

    // Regex to allow only Alphanumeric characters and spaces
    const specialCharRegex = /^[a-zA-Z0-9 ]*$/;

    useEffect(() => {
        if (id) {
            getEmployeeById(id).then((response) => {
                const data = response.data;
                setFirstName(data.firstName);
                setLastName(data.lastName);
                setEmail(data.email);
                setInitialData(data);
            }).catch(error => console.log(error));
        }
    }, [id]);

    const validateForm = () => {
        let valid = true;
        let errorsCopy = {};

        // 1. Validate Policy Name (firstName)
        if (!firstName.trim()) { 
            errorsCopy.firstName = "Name is required"; 
            valid = false; 
        } else if (!specialCharRegex.test(firstName)) { 
            errorsCopy.firstName = "Special characters not allowed"; 
            valid = false; 
        }

        // 2. Validate Insurance Type (lastName)
        if (!lastName.trim()) { 
            errorsCopy.lastName = "Type is required"; 
            valid = false; 
        } else if (!specialCharRegex.test(lastName)) { 
            errorsCopy.lastName = "Special characters not allowed"; 
            valid = false; 
        }

        // 3. Validate Coverage (email)
        if (!email.trim()) { 
            errorsCopy.email = "Coverage is required"; 
            valid = false; 
        } else if (!specialCharRegex.test(email)) { 
            errorsCopy.email = "Special characters not allowed"; 
            valid = false; 
        }

        // 4. Change detection: "No changes detected to update"
        if (id && valid) {
            if (firstName === initialData.firstName && 
                lastName === initialData.lastName && 
                email === initialData.email) {
                alert("No changes detected to update");
                return false;
            }
        }

        setErrors(errorsCopy);
        return valid;
    };

    const saveOrUpdateEmployee = (e) => {
        e.preventDefault();
        if (validateForm()) {
            const employee = { firstName, lastName, email };
            if (id) {
                updateEmployee(id, employee).then(() => {
                    alert("Insurance details updated successfully"); // Success message requirement
                    navigate('/employees');
                });
            } else {
                createEmployee(employee).then(() => {
                    navigate('/employees');
                });
            }
        }
    };

    return (
        <div className="container mt-5">
            <div className="card col-md-6 offset-md-3">
                <h2 className="text-center">{id ? 'Update Insurance' : 'Add Insurance'}</h2>
                <div className="card-body">
                    <form>
                        <div className="form-group mb-2">
                            <label className="form-label">Policy Name:</label>
                            <input
                                type="text"
                                className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                            {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className="form-label">Insurance Type:</label>
                            <input
                                type="text"
                                className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                            />
                            {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                        </div>

                        <div className="form-group mb-2">
                            <label className="form-label">Coverage (self/family):</label>
                            <input
                                type="text"
                                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                        </div>

                        <button className="btn btn-success" onClick={saveOrUpdateEmployee}>Save</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EmployeeComponent;