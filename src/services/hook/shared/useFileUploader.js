import {useState} from "react";

export const useFileUploader = (fetchCallback) => {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState("idle");
    const [response, setResponse] = useState(null);

    const handleFileChange = (e) => {
        if (!e.target.files) return;
        setFile(e.target.files[0]);
    }

    const handleFileUpload = async () => {
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            const result = await fetchCallback(formData);
            setResponse(result);
            setStatus('success');
        } catch (e) {
            setStatus('error');
            alert(`Error uploading file: ${e.message}`);
        }
    }

    return {
        file,
        status,
        response,
        handleFileChange,
        handleFileUpload
    };
};

export default useFileUploader;
