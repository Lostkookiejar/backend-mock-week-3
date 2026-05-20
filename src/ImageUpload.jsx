import { useEffect, useState } from "react";
import { storage } from "../firebase";
import { ref, getDownloadURL, uploadBytes } from "firebase/storage";

export default function ImageUpload() {
  const [newFile, setNewFile] = useState(null);
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (!newFile) return;

    const uploadFile = async () => {
      try {
        const uploadRef = ref(storage, newFile.name);
        const uploadResponse = await uploadBytes(uploadRef, newFile);
        const downloadURL = await getDownloadURL(uploadResponse.ref);
        setDisplay(downloadURL);
      } catch (error) {
        console.error(error.message);
      }
    };

    if (!newFile.type.includes("image")) {
      alert("Please upload an image");
      return;
    }

    uploadFile();
  }, [newFile]);

  return (
    <>
      <h1>Hello ImageUpload</h1>
      <input
        type="file"
        accept="image/png, image/jpeg"
        onChange={(e) => setNewFile(e.target.files[0])}
      />
      {display && (
        <>
          <h1>Uploaded Image</h1>
          <img src={display} />
        </>
      )}
    </>
  );
}
