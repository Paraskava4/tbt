import { Button } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";

const ManualTextToSpeechWithHighlight = ({ text, rate = 1, volume = 1 }: any) => {
    const [highlightedWordIndex, setHighlightedWordIndex] = useState(0);
    const utteranceRef: any = useRef(null);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const words = text?.split(" "); // Split text into words

    useEffect(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = rate;
        utterance.volume = volume;
        utterance.lang = "en-US";

        utterance.onstart = () => {
            setIsSpeaking(true);
            startHighlighting();
        };

        utterance.onend = () => {
            setIsSpeaking(false);
            setHighlightedWordIndex(0); // Reset highlighting
        };

        utteranceRef.current = utterance;
    }, [text, rate, volume]);

    const startHighlighting = () => {
        let currentIndex = 0;
        const averageWordDuration = 600 / rate; // Approximate duration for each word
        const interval = setInterval(() => {
            if (currentIndex < words.length) {
                setHighlightedWordIndex(currentIndex);
                currentIndex += 1;
            } else {
                clearInterval(interval); // Stop when all words are highlighted
            }
        }, averageWordDuration);
    };

    const speakText = () => {
        if (utteranceRef.current) {
            window.speechSynthesis.speak(utteranceRef.current);
        }
    };

    return (
        <div>
            <div>
                {words?.map((word: string, index: number) => (
                    <span
                        key={index}
                        style={{
                            backgroundColor: index === highlightedWordIndex ? "#55AD66" : "transparent",
                            color: index === highlightedWordIndex ? "white" : "black",
                            marginRight: "5px",
                        }}
                    >
                        {word}
                    </span>
                ))}
            </div>
            <Button onClick={speakText}>Start Speaking</Button>
        </div>
    );
};
export default ManualTextToSpeechWithHighlight;
