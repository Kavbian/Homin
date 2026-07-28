export const getAvatarUrl = (avatarUrl) => {
    if (!avatarUrl) return;
    
    if (avatarUrl.startsWith('http://') || avatarUrl.startsWith('https://')) {
        return avatarUrl;
    }
    
    return `${import.meta.env.VITE_BASE_URL}${avatarUrl}`;
}
