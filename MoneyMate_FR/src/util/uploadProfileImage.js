import {API_ENDPOINTS} from "./apiEndpoints.js";

const uploadProfileImage = async (image) => {
    const formData = new FormData();
    formData.append("file", image);

    try {
        const response = await fetch(API_ENDPOINTS.UPLOAD_IMAGE, {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Upload failed: ${errorData.message || response.statusText}`);
        }

        const data = await response.json();
        console.log('Image uploaded successfully.', data);
        return data.url;
    } catch (error) {
        console.error("Error uploading the image", error);
        throw error;
    }
}

export default uploadProfileImage;