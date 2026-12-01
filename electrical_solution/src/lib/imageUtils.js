/**
 * Client-side image compression utility
 * Compresses an image File or Blob to WebP/JPEG (max ~1600px, quality ~80%)
 * Reduces upload time and storage cost on Cameroon mobile connections.
 */
export async function compressImage(file, maxWidth = 1600, quality = 0.8) {
  return new Promise((resolve, reject) => {
    // If SVG or non-image, return as-is
    if (!file.type.startsWith('image/') || file.type.includes('svg')) {
      return resolve(file);
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;

      img.onload = () => {
        let { width, height } = img;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Try WebP first, fallback to JPEG
        const mimeType = 'image/webp';
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File(
                [blob],
                file.name.replace(/\.[^/.]+$/, '') + '.webp',
                { type: mimeType, lastModified: Date.now() }
              );
              resolve(compressedFile);
            } else {
              // Fallback to JPEG
              canvas.toBlob(
                (jpegBlob) => {
                  const jpegFile = new File(
                    [jpegBlob],
                    file.name.replace(/\.[^/.]+$/, '') + '.jpg',
                    { type: 'image/jpeg', lastModified: Date.now() }
                  );
                  resolve(jpegFile);
                },
                'image/jpeg',
                quality
              );
            }
          },
          mimeType,
          quality
        );
      };

      img.onerror = (err) => reject(err);
    };

    reader.onerror = (err) => reject(err);
  });
}

/**
 * Generate a prefilled WhatsApp link
 */
export function getWhatsAppLink(phoneRaw, message) {
  const cleanPhone = (phoneRaw || '237670000000').replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message || '')}`;
}

/**
 * Format a numeric price in FCFA
 */
export function formatFCFA(amount) {
  if (amount == null || Number.isNaN(Number(amount))) return '';
  return `${Number(amount).toLocaleString('fr-FR')} FCFA`;
}
