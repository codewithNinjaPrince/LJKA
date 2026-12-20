export const uploadToCloudinaryWithProgress = (
  upload,
  file,
  onProgress = () => {},
  language = "hi"
) =>
  new Promise((resolve, reject) => {
    const messages = {
      en: {
        invalidResponse: "Cloudinary returned an invalid response.",
        uploadFailed: "File upload failed.",
        networkError: "Network error while uploading the file.",
        uploadCancelled: "File upload was cancelled.",
      },
      hi: {
        invalidResponse: "Cloudinary से अमान्य प्रतिक्रिया प्राप्त हुई।",
        uploadFailed: "फ़ाइल अपलोड नहीं हो सकी।",
        networkError: "फ़ाइल अपलोड करते समय नेटवर्क त्रुटि हुई।",
        uploadCancelled: "फ़ाइल अपलोड रद्द कर दिया गया।",
      },
    };

    const t = messages[language] || messages.hi;

    const formData = new FormData();

    Object.entries(upload.params || {}).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    formData.append("api_key", upload.apiKey);
    formData.append("signature", upload.signature);
    formData.append("file", file);

    const xhr = new XMLHttpRequest();

    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${upload.cloudName}/${upload.resourceType}/upload`
    );

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      let result = {};

      try {
        result = JSON.parse(xhr.responseText || "{}");
      } catch {
        reject(new Error(t.invalidResponse));
        return;
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(result);
      } else {
        reject(new Error(result?.error?.message || t.uploadFailed));
      }
    };

    xhr.onerror = () => reject(new Error(t.networkError));

    xhr.onabort = () => reject(new Error(t.uploadCancelled));

    xhr.send(formData);
  });