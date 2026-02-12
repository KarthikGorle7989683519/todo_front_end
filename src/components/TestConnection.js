import React, { useEffect, useState } from 'react';
import { todoService } from '../services/api';

const TestConnection = () => {
    const [status, setStatus] = useState('Testing...');

    useEffect(() => {
        const testConnection = async () => {
            try {
                const response = await todoService.getAllTodos();
                setStatus(`✅ Connected successfully! Found ${response.data.length} todos`);
                console.log('Test response:', response.data);
            } catch (error) {
                setStatus(`❌ Connection failed: ${error.message}`);
                console.error('Test failed:', error);
            }
        };

        testConnection();
    }, []);

    return <div style={{ padding: '10px', margin: '10px', background: '#f0f0f0' }}>{status}</div>;
};

export default TestConnection;