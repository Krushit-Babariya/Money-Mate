import {useRef, useState} from "react";
import {Trash, Upload, User} from "lucide-react";

const ProfilePhotoSelector = ({image, setImage}) => {
    const inputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);

            const preview = URL.createObjectURL(file);
            setPreviewUrl(preview);
        }
    }

    const handleRemoveImage = (e) => {
        e.preventDefault();
        setImage(null);
        setPreviewUrl(null);
    }

    const onChooseFile = (e) => {
        e.preventDefault();
        inputRef.current?.click();
    }

    return (
        <div className="flex justify-center mb-6">
            <input type="file"
                accept="image/*"
                ref={inputRef}
                onChange={handleImageChange}
                className="hidden"
            />

            {!image ? (
                <div className="w-24 h-24 flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl relative group hover:scale-105 transition-transform">
                    <User className="text-blue-500" size={40} />

                    <button
                        onClick={onChooseFile}
                        className="w-10 h-10 flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl absolute -bottom-2 -right-2 shadow-lg hover:shadow-xl transition-all group-hover:scale-110">
                        <Upload size={18} />
                    </button>
                </div>
            ): (
                <div className="relative group">
                    <img src={previewUrl} alt="profile photo" className="w-24 h-24 rounded-2xl object-cover shadow-lg" />
                    <button
                        onClick={handleRemoveImage}
                        className="w-10 h-10 flex items-center justify-center bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl absolute -bottom-2 -right-2 shadow-lg hover:shadow-xl transition-all group-hover:scale-110">
                        <Trash size={18}/>
                    </button>
                </div>
            )}
        </div>
    )
}

export default ProfilePhotoSelector;