/**
 * Static assets handler
 * Serves CSS, JS, and image files from KV storage
 */

// Helper function to get content type
function getContentType(path) {
  const ext = path.split('.').pop().toLowerCase();
  const types = {
    'css': 'text/css',
    'js': 'application/javascript',
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'png': 'image/png',
    'gif': 'image/gif',
    'svg': 'image/svg+xml',
    'webp': 'image/webp',
    'ico': 'image/x-icon',
  };
  return types[ext] || 'application/octet-stream';
}

export async function handleStaticAssets(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;

  // Try to serve from KV (STATIC_ASSETS)
  try {
    const fileData = await env.STATIC_ASSETS.get(path);
    if (fileData) {
      // Check if it's base64 encoded (starts with 'data:')
      let body = fileData;
      let contentType = getContentType(path);
      if (fileData.startsWith('data:')) {
        // Format: data:mime/type;base64,<base64data>
        const match = fileData.match(/^data:([^;]+);base64,(.+)$/);
        if (match) {
          contentType = match[1];
          const binaryStr = atob(match[2]);
          const bytes = new Uint8Array(binaryStr.length);
          for (let i = 0; i < binaryStr.length; i++) {
            bytes[i] = binaryStr.charCodeAt(i);
          }
          body = bytes;
        }
      }
      return new Response(body, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }
  } catch (e) {
    console.error('Error serving static file:', e);
  }

  return new Response('Static file not found', {
    status: 404,
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=60',
    },
  });
}

// Function to register static files (to be called during build)
export function registerStaticFile(path, content, contentType) {
  // No-op in production; use KV namespace instead
}
