export function calculateReadingTime(content: string) : number{
    const wordsPerMinute = 200;

    const plainText = content
        .replace(/^#{1,6}\s/gm, '')          // Remove heading markers
        .replace(/\*\*(.*?)\*\*/g, '$1')      // Bold
        .replace(/\*(.*?)\*/g, '$1')          // Italic
        .replace(/`{1,3}.*?`{1,3}/g, '')      // Inline code / code blocks
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Links
        .replace(/!\[[^\]]*\]\([^)]+\)/g, '')  // Images
        .replace(/>\s/g, '')                   // Blockquotes
        .replace(/[-*+]\s/g, '')               // List markers
        .replace(/\n/g, ' ');

    const words = plainText
    .split(/\s+/)
    .filter((word) => word.length > 0);

    const minutes = Math.ceil(words.length/wordsPerMinute);

    return Math.max(1,minutes);
}