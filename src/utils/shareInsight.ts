import { Platform, Share } from 'react-native';
import { crossAlert } from './crossAlert';

/** Opens the system share sheet, or copies the text where there is none. */
export const shareInsight = async (title: string, summary: string): Promise<void> => {
    try {
        if (Platform.OS !== 'web') {
            await Share.share({ title, message: summary });
        } else if (navigator.share) {
            await navigator.share({ title, text: summary });
        } else {
            await navigator.clipboard.writeText(`${title}\n${summary}`);
            crossAlert('복사 완료', '내용을 클립보드에 복사했습니다.');
        }
    } catch (error: unknown) {
        // Closing the share sheet is not a failure.
        if (error instanceof Error && error.name === 'AbortError') return;
        crossAlert('공유 실패', '공유하지 못했습니다. 다시 시도해주세요.');
    }
};
