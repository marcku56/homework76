import { useState, useEffect, useRef } from 'react';
import { Container, Box, TextField, Button, Paper, Typography, Card, CardContent } from '@mui/material';
import axios from 'axios';
import { formatChatDate } from '../formatDate.ts';
import * as React from "react";

interface Message {
    id: string;
    author: string;
    message: string;
    datetime: string;
}

const ChatPage = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [author, setAuthor] = useState('');
    const [messageText, setMessageText] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const lastDateRef = useRef<string | null>(null);

    useEffect(() => {
        const fetchInitialMessages = async () => {
            try {
                const response = await axios.get<Message[]>('http://localhost:8080/messages');
                setMessages(response.data);
                if (response.data.length > 0) {
                    lastDateRef.current = response.data[response.data.length - 1].datetime;
                }
            } catch (error) {
                console.error('Ошибка при получении начальных сообщений:', error);
            }
        };

        fetchInitialMessages();
    }, []);

    useEffect(() => {
        const fetchNewMessages = async () => {
            if (!lastDateRef.current) return;

            try {
                const response = await axios.get<Message[]>(
                    `http://localhost:8080/messages?datetime=${lastDateRef.current}`
                );

                if (response.data.length > 0) {
                    setMessages((prev) => [...prev, ...response.data]);
                    lastDateRef.current = response.data[response.data.length - 1].datetime;
                }
            } catch (error) {
                console.error('Ошибка пуллинга новых сообщений:', error);
            }
        };

        const interval = setInterval(fetchNewMessages, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleSendMessage = async (e: React.SyntheticEvent) => {
        e.preventDefault();

        if (!author.trim() || !messageText.trim() || isSubmitting) {
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axios.post<Message>('http://localhost:8080/messages', {
                author: author,
                message: messageText,
            });

            setMessages((prev) => [...prev, response.data]);
            lastDateRef.current = response.data.datetime;

            setMessageText('');
        } catch (error) {
            console.error('Ошибка отправки сообщения:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Paper elevation={3} sx={{ p: 3, height: '60vh', overflowY: 'auto', mb: 3, bgcolor: '#f5f5f5' }}>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold', color: '#1976d2' }}>
                    Лабораторный Чат
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {messages.map((msg) => (
                        <Card key={msg.id} sx={{ maxWidth: '80%', alignSelf: 'flex-start', bgcolor: '#fff' }}>
                            <CardContent sx={{ p: '12px !important' }}>
                                <Box sx={{ display: 'flex', justifyContent: 'between', gap: 4, mb: 0.5 }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                                        {msg.author}
                                    </Typography>
                                    <Typography variant="caption" color="textSecondary">
                                        {formatChatDate(msg.datetime)}
                                    </Typography>
                                </Box>
                                <Typography variant="body1" sx={{ wordBreak: 'break-word' }}>
                                    {msg.message}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            </Paper>

            <Box component="form" onSubmit={handleSendMessage} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                        label="Имя автора"
                        variant="outlined"
                        fullWidth
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        disabled={isSubmitting}
                        required
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        sx={{ minWidth: '120px' }}
                        disabled={isSubmitting || !author.trim() || !messageText.trim()}
                    >
                        {isSubmitting ? 'Отправка...' : 'Отправить'}
                    </Button>
                </Box>
                <TextField
                    label="Ваше сообщение"
                    variant="outlined"
                    multiline
                    rows={2}
                    fullWidth
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    disabled={isSubmitting}
                    required
                />
            </Box>
        </Container>
    );
};

export default ChatPage;