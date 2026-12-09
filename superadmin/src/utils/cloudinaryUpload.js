export const uploadToCloudinaryWithProgress = (upload, file, onProgress = () => {}) =>
  new Promise((resolve, reject) => {
    const formData = new FormData();
    Object.entries(upload.params || {}).forEach(([key, value]) => {
      formData.append(key, String(value));
    });
    formData.append("api_key", upload.apiKey);
    formData.append("signature", upload.signature);
    formData.append("file", file);

    const request = new XMLHttpRequest();
    request.open("POST", `https://api.cloudinary.com/v1_1/${upload.cloudName}/${upload.resourceType}/upload`);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      let result = {};
      try { result = JSON.parse(request.responseText || "{}"); }
      catch { reject(new Error("Cloudinary returned an invalid response.")); return; }
      if (request.status >= 200 && request.status < 300) resolve(result);
      else reject(new Error(result?.error?.message || "QR image upload failed."));
    };
    request.onerror = () => reject(new Error("Network error while uploading the QR image."));
    request.onabort = () => reject(new Error("QR image upload was cancelled."));
    request.send(formData);
  });
