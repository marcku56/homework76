import dayjs from 'dayjs';
import 'dayjs/locale/ru';

dayjs.locale('ru');

export const formatChatDate = (dateString: string): string => {
    const now = dayjs();
    const messageDate = dayjs(dateString);
    if (messageDate.isSame(now, 'day')) {
        return messageDate.format('HH:mm');
    }
    if (messageDate.isSame(now.subtract(1, 'day'), 'day')) {
        return `Вчера в ${messageDate.format('HH:mm')}`;
    }
    if (messageDate.isSame(now, 'year')) {
        return messageDate.format('D MMMM в HH:mm');
    }
    return messageDate.format('DD.MM.YYYY HH:mm');
};