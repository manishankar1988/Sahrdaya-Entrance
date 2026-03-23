import { useState, useEffect, useCallback, useRef } from 'react';

export const useProctoring = (onViolation) => {
    const [stream, setStream] = useState(null);
    const [cameraError, setCameraError] = useState(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const videoRef = useRef(null);

    const checkFullscreen = useCallback(() => {
        setIsFullscreen(!!document.fullscreenElement);
    }, []);

    const startCamera = async () => {
        try {
            setCameraError(null);
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                setCameraError("Camera API not supported (Check HTTPS/Localhost)");
                return;
            }
            const mediaStream = await navigator.mediaDevices.getUserMedia({ 
                video: { width: 1280, height: 720 },
                audio: false 
            });
            setStream(mediaStream);
        } catch (err) {
            console.error("Camera Access Error:", err);
            if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                setCameraError("Permission Denied: Please allow camera access in browser settings.");
            } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
                setCameraError("No Camera Found: Please connect a camera.");
            } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
                setCameraError("Camera Busy: Another application is using the camera.");
            } else {
                setCameraError(err.message);
            }
        }
    };

    const stopCamera = useCallback(() => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    }, [stream]);

    // Synchronize stream with video element whenever either changes
    useEffect(() => {
        if (stream && videoRef.current) {
            videoRef.current.srcObject = stream;
        }
    }, [stream, videoRef]);

    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) {
                onViolation("Tab switched or minimized");
            }
        };

        const handleBlur = () => {
            onViolation("Window focus lost");
        };

        const handleFullscreenChange = () => {
            checkFullscreen();
            if (!document.fullscreenElement) {
                onViolation("Exited full screen");
            }
        };

        window.addEventListener('visibilitychange', handleVisibilityChange);
        window.addEventListener('blur', handleBlur);
        document.addEventListener('fullscreenchange', handleFullscreenChange);

        return () => {
            window.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('blur', handleBlur);
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, [onViolation, checkFullscreen]);

    // Cleanup camera only on unmount
    useEffect(() => {
        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const tracks = videoRef.current.srcObject.getTracks();
                tracks.forEach(track => track.stop());
            }
        };
    }, []);

    return {
        stream,
        cameraError,
        startCamera,
        stopCamera,
        isFullscreen,
        videoRef
    };
};
