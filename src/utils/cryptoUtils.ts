const getKeyMaterial = async (password: string): Promise<CryptoKey> => {
  const encoder = new TextEncoder();
  const salt = new Uint8Array(16); 
  return window.crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  ).then(key =>
    window.crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
      key,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    )
  );
};

export const encryptData = async (data: any, password: string): Promise<string> => {
  const key = await getKeyMaterial(password);
  const encoder = new TextEncoder();
  const iv = window.crypto.getRandomValues(new Uint8Array(12)); 
  const encrypted = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoder.encode(JSON.stringify(data))
  );
  const buffer = new Uint8Array(encrypted);
  return JSON.stringify({
    data: Array.from(buffer),
    iv: Array.from(iv),
  });
};

export const decryptData = async (encrypted: string, password: string): Promise<any> => {
  const { data, iv } = JSON.parse(encrypted);
  const key = await getKeyMaterial(password);
  const decrypted = await window.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: new Uint8Array(iv) },
    key,
    new Uint8Array(data)
  );
  const decoder = new TextDecoder();
  return JSON.parse(decoder.decode(decrypted));
};