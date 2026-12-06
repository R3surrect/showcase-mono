import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';

export const baseExtensions = [
    StarterKit.configure({
        heading: {
            levels: [1, 2, 3, 4, 5]
        },
    }),
    TextAlign.configure({
        types: ['heading', 'paragraph'],
    }),
];
