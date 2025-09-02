import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './LoginPage.module.css';

const userOptions = [
    {
        label: 'Dentist',
        email: 'dentist@oralvis.com',
        password: 'password123'
    },
    {
        label: 'Technician',
        email: 'technician@oralvis.com',
        password: 'password123'
    }
];

function LoginPage() {
    const [selectedUser, setSelectedUser] = useState(userOptions[0]);
    const [email, setEmail] = useState(userOptions[0].email);
    const [password, setPassword] = useState(userOptions[0].password);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleUserChange = (e) => {
        const user = userOptions.find(u => u.label === e.target.value);
        setSelectedUser(user);
        setEmail(user.email);
        setPassword(user.password);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/login`, { email, password });
            const { token, user } = response.data;
            localStorage.setItem('token', token);

            if (user.role === 'Technician') {
                navigate('/technician');
            } else if (user.role === 'Dentist') {
                navigate('/dentist');
            }
        } catch (err) {
            setError('Invalid credentials. Please try again.');
            console.error('Login failed:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.loginContainer}>
            <form onSubmit={handleLogin} className={styles.loginForm}>
                <h2 className={styles.title}>OralVis Healthcare Login</h2>
                <div className={styles.inputGroup}>
                    <select
                        value={selectedUser.label}
                        onChange={handleUserChange}
                        className={styles.input}
                    >
                        {userOptions.map(option => (
                            <option key={option.label} value={option.label}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div className={styles.inputGroup}>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                        className={styles.input}
                        autoComplete="off"
                    />
                </div>
                <div className={styles.inputGroup}>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        required
                        className={styles.input}
                        autoComplete="off"
                    />
                </div>
                <button type="submit" className={styles.button} disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
                {error && <p className={styles.errorMessage}>{error}</p>}
            </form>
        </div>
    );
}

export default LoginPage;