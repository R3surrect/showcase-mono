import { getSchema, type JSONContent } from '@tiptap/core';
import { Node } from '@tiptap/pm/model';
import { baseExtensions } from '../editor/editor.extensions.js';

const schema = getSchema(baseExtensions);

export const isValidEditorDoc = (json: unknown): json is JSONContent => {
    try {
        Node.fromJSON(schema, json).check();
        return true;
    } catch {
        return false;
    }
};