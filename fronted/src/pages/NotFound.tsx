import { Container, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <Container maxWidth="sm" sx={{ textalign: 'center', mt: 10 }}>
            <Box sx={{ p: 4, boxShadow: 3, borderRadius: 2, bgcolor: '#fff' }}>
                <Typography variant="h1" sx={{ fontSize: '6rem', fontWeight: 'bold', color: '#d32f2f' }}>
                    404
                </Typography>
                <Typography variant="h5" sx={{ mb: 3, color: '#555' }}>
                    Упс! Страница не найдена
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, color: '#777' }}>
                    Запрашиваемый вами адрес строки не существует на данном сервере.
                </Typography>
                <Button variant="contained" color="primary" onClick={() => navigate('/')}>
                    Вернуться в чат
                </Button>
            </Box>
        </Container>
    );
};

export default NotFound;