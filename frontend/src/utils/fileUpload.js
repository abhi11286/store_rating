// File upload utility functions

// Validate file type
const validateFileType = (file, allowedTypes) => {
  if (!file || !allowedTypes || !allowedTypes.length) return false;
  
  const fileType = file.type.toLowerCase();
  return allowedTypes.some(type => fileType.includes(type));
};

// Validate file size
const validateFileSize = (file, maxSizeInMB) => {
  if (!file || !maxSizeInMB) return false;
  
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024; // Convert MB to bytes
  return file.size <= maxSizeInBytes;
};

// Convert file to base64
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = () => {
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64String = reader.result.split(',')[1];
      resolve(base64String);
    };
    
    reader.onerror = (error) => {
      reject(error);
    };
    
    // Read the file as a data URL
    reader.readAsDataURL(file);
  });
};

// Generate a preview URL for an image file
const generateImagePreview = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      resolve(e.target.result);
    };
    
    reader.readAsDataURL(file);
  });
};

// Compress an image file
const compressImage = (file, options = {}) => {
  return new Promise((resolve, reject) => {
    const { maxWidth = 800, maxHeight = 800, quality = 0.8 } = options;
    
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    img.onload = () => {
      // Calculate new dimensions while maintaining aspect ratio
      let width = img.width;
      let height = img.height;
      
      if (width > maxWidth || height > maxHeight) {
        if (width > height) {
          height *= maxWidth / width;
          width = maxWidth;
        } else {
          width *= maxHeight / height;
          height = maxHeight;
        }
      }
      
      // Set canvas dimensions
      canvas.width = width;
      canvas.height = height;
      
      // Draw and compress image
      ctx.drawImage(img, 0, 0, width, height);
      
      // Convert to blob with specified quality
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Canvas to Blob conversion failed'));
            return;
          }
          
          // Create a new file with the same name but compressed
          const compressedFile = new File(
            [blob],
            file.name,
            { type: 'image/jpeg', lastModified: Date.now() }
          );
          
          resolve(compressedFile);
        },
        'image/jpeg',
        quality
      );
    };
    
    img.onerror = (error) => {
      reject(error);
    };
    
    // Start loading the image
    img.src = URL.createObjectURL(file);
  });
};

// Format file size to human-readable format (e.g., "2.5 MB")
const formatFileSize = (bytes, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

// Get file extension from filename
const getFileExtension = (filename) => {
  if (!filename) return '';
  
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : '';
};

// Check if a file is an image
const isImageFile = (file) => {
  if (!file) return false;
  
  const imageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
  return imageTypes.includes(file.type);
};

export {
  validateFileType,
  validateFileSize,
  fileToBase64,
  generateImagePreview,
  compressImage,
  formatFileSize,
  getFileExtension,
  isImageFile,
};
