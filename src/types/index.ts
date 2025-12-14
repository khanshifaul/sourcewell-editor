import { ReactNode } from 'react';
import { Editor, Descendant } from 'slate';
import { RenderElementProps, RenderLeafProps } from 'slate-react';

export interface ReLabPlugin {
    name: string;
    group?: 'history' | 'text' | 'format' | 'color' | 'structure' | 'insert' | 'extra' | 'tools' | string;
    withPlugin?: (editor: Editor) => Editor;
    renderElement?: (props: RenderElementProps) => JSX.Element | undefined;
    renderLeaf?: (props: RenderLeafProps) => JSX.Element | undefined;
    ToolbarComponent?: () => JSX.Element;
    onKeyDown?: (event: React.KeyboardEvent, editor: Editor) => void;
}

export interface ReLabEditorProps {
    value?: Descendant[];
    onChange?: (value: Descendant[]) => void;
    plugins?: ReLabPlugin[];
    readOnly?: boolean;
    placeholder?: string;
    className?: string; // Additional class for container
}
