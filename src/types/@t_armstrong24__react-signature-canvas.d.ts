declare module '@t_armstrong24/react-signature-canvas' {
    import React from 'react';

    export interface SignatureCanvasProps {
        penColor?: string;
        onEnd?: () => void;
        canvasProps?: React.HTMLProps<HTMLCanvasElement>;
    }

    export default class SignatureCanvas extends React.Component<SignatureCanvasProps> {
        clear(): void;
        toDataURL(type?: string, encoderOptions?: number): string;
        fromDataURL(dataUrl: string): void;
        isEmpty(): boolean;

    }
}
