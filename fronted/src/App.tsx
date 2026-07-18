import { Routes, Route } from 'react-router-dom';
import ChatPage from './pages/ChatPage.tsx';
import NotFound from './pages/NotFound.tsx';

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<ChatPage />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

export default App;