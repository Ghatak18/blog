import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Box, useTheme } from '@mui/material';

interface MarkdownViewerProps {
  content: string;
}

const MarkdownViewer = ({ content }: MarkdownViewerProps) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        '& h1': {
          fontSize: { xs: '1.75rem', md: '2rem' },
          fontWeight: 700,
          mt: 4,
          mb: 2,
          color: 'text.primary',
          borderBottom: `2px solid ${theme.palette.divider}`,
          pb: 1,
        },
        '& h2': {
          fontSize: { xs: '1.4rem', md: '1.6rem' },
          fontWeight: 700,
          mt: 3,
          mb: 1.5,
          color: 'text.primary',
        },
        '& h3': {
          fontSize: { xs: '1.15rem', md: '1.25rem' },
          fontWeight: 600,
          mt: 2.5,
          mb: 1,
          color: 'text.primary',
        },
        '& p': {
          fontSize: { xs: '1rem', md: '1.05rem' },
          lineHeight: 1.8,
          mb: 2,
          color: 'text.primary',
        },
        '& a': {
          color: 'primary.main',
          textDecoration: 'none',
          '&:hover': { textDecoration: 'underline' },
        },
        '& strong': {
          fontWeight: 700,
        },
        '& blockquote': {
          borderLeft: `4px solid ${theme.palette.primary.main}`,
          pl: 2,
          py: 1,
          my: 2,
          bgcolor: 'action.hover',
          borderRadius: '0 8px 8px 0',
          fontStyle: 'italic',
          '& p': { mb: 0 },
        },
        '& ul, & ol': {
          pl: 3,
          mb: 2,
          '& li': {
            mb: 0.5,
            lineHeight: 1.7,
          },
        },
        '& code': {
          bgcolor: 'grey.100',
          px: 0.8,
          py: 0.3,
          borderRadius: '4px',
          fontSize: '0.9em',
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          color: 'secondary.main',
        },
        '& pre': {
          bgcolor: '#1E293B',
          color: '#E2E8F0',
          p: 2,
          borderRadius: '12px',
          overflowX: 'auto',
          my: 2,
          '& code': {
            bgcolor: 'transparent',
            color: 'inherit',
            px: 0,
            py: 0,
            fontSize: '0.875rem',
          },
        },
        '& img': {
          maxWidth: '100%',
          borderRadius: '12px',
          my: 2,
        },
        '& hr': {
          border: 'none',
          borderTop: `1px solid ${theme.palette.divider}`,
          my: 4,
        },
        '& table': {
          width: '100%',
          borderCollapse: 'collapse',
          my: 2,
          '& th, & td': {
            border: `1px solid ${theme.palette.divider}`,
            px: 2,
            py: 1,
            textAlign: 'left',
          },
          '& th': {
            bgcolor: 'action.hover',
            fontWeight: 600,
          },
        },
        // Syntax highlighting classes (if you add rehype-highlight later)
        '& .hljs-keyword': { color: '#C792EA' },
        '& .hljs-string': { color: '#C3E88D' },
        '& .hljs-function': { color: '#82AAFF' },
        '& .hljs-comment': { color: '#546E7A', fontStyle: 'italic' },
      }}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </Box>
  );
};

export default MarkdownViewer;