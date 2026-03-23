import React, { createContext, useContext, useState, useEffect } from 'react';

const ExamContext = createContext();

export const ExamProvider = ({ children }) => {
    const [questions, setQuestions] = useState(() => {
        const saved = localStorage.getItem('entrance_exam_questions');
        return saved ? JSON.parse(saved) : [
            {
                id: 1,
                question: "What is the result of $\int x^2 dx$?",
                options: ["$x^3/3 + C$", "$x^2/2 + C$", "$3x^3 + C$", "$x^3 + C$"],
                correctAnswer: 0,
                figure: null
            },
            {
                id: 2,
                question: "In the circuit below, find the total resistance if $R_1 = 10 \Omega$ and $R_2 = 20 \Omega$ are in series.",
                options: ["10 $\Omega$", "20 $\Omega$", "30 $\Omega$", "2.5 $\Omega$"],
                correctAnswer: 2,
                figure: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Series_circuit.svg/300px-Series_circuit.svg.png"
            }
        ];
    });

    const [results, setResults] = useState(() => {
        const saved = localStorage.getItem('entrance_exam_results');
        return saved ? JSON.parse(saved) : [];
    });

    const [currentExam, setCurrentExam] = useState(null);
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('entrance_exam_user');
        return saved ? JSON.parse(saved) : null;
    });

    const [allUsers, setAllUsers] = useState(() => {
        const saved = localStorage.getItem('entrance_exam_all_users');
        return saved ? JSON.parse(saved) : [];
    });

    const [admin, setAdmin] = useState(() => {
        const saved = localStorage.getItem('entrance_exam_admin');
        return saved ? JSON.parse(saved) : null;
    });

    useEffect(() => {
        localStorage.setItem('entrance_exam_questions', JSON.stringify(questions));
    }, [questions]);

    useEffect(() => {
        localStorage.setItem('entrance_exam_results', JSON.stringify(results));
    }, [results]);

    useEffect(() => {
        localStorage.setItem('entrance_exam_all_users', JSON.stringify(allUsers));
    }, [allUsers]);

    useEffect(() => {
        if (user) {
            localStorage.setItem('entrance_exam_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('entrance_exam_user');
        }
    }, [user]);

    useEffect(() => {
        if (admin) {
            localStorage.setItem('entrance_exam_admin', JSON.stringify(admin));
        } else {
            localStorage.removeItem('entrance_exam_admin');
        }
    }, [admin]);

    const addQuestion = (q) => setQuestions([...questions, { ...q, id: Date.now() }]);
    const deleteQuestion = (id) => setQuestions(questions.filter(q => q.id !== id));
    
    const submitExam = (studentName, score, total) => {
        const newResult = { studentName, score, total, date: new Date().toISOString(), id: Date.now() };
        setResults([...results, newResult]);
        return newResult;
    };

    const registerUser = (userData) => {
        const newUser = { ...userData, id: Date.now() };
        setAllUsers([...allUsers, newUser]);
        return newUser;
    };

    const loginUser = (email, password) => {
        const foundUser = allUsers.find(u => u.email === email && u.password === password);
        if (foundUser) {
            setUser(foundUser);
            return foundUser;
        }
        return null;
    };

    const logoutUser = () => setUser(null);

    const loginAdmin = (email, password) => {
        // Simple static check for admin
        if (email === 'admin@sahrdaya.ac.in' && password === 'admin123') {
            const adminData = { email, role: 'admin', name: 'Sahrdaya Admin' };
            setAdmin(adminData);
            return adminData;
        }
        return null;
    };

    const logoutAdmin = () => setAdmin(null);

    return (
        <ExamContext.Provider value={{ 
            questions, addQuestion, deleteQuestion, 
            results, submitExam, 
            currentExam, setCurrentExam,
            user, setUser, registerUser, loginUser, logoutUser,
            admin, setAdmin, loginAdmin, logoutAdmin
        }}>
            {children}
        </ExamContext.Provider>
    );
};

export const useExam = () => useContext(ExamContext);
