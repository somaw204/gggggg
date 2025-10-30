/**
 * NOTE: This TypeScript code replicates the exact Python request
 * However, it will FAIL in browser due to CORS restrictions
 * This should only be used in a server-side environment
 */

export async function validateNumber(number: string): Promise<string> {
  const url = 'https://www.facebook.com/ajax/login/help/identify.php?ctx=recover';

  // Exact cookies from Python script
  const cookies = [
    'datr=TE_yaD12wn3jZsoG_kNpVg7V',
    'sb=G0vzaEfKlwyQURweUPe5lA98',
    'ps_l=1',
    'ps_n=1',
    'locale=en_GB',
    'fr=1IdgCcQHvbUqUqhCU.AWcCKmaYzji8Op6y9sBlQVqaqrdzuP8rtJhQFp0urZ7j-2FVBhI.BpA07w..AAA.0.0.BpA071.AWd7M3fCKbybG6PYvFVcspg1pDE',
    'wd=1365x953'
  ].join('; ');

  // Exact headers from Python script
  const headers = {
    'accept': '*/*',
    'accept-language': 'en-US,en;q=0.9',
    'content-type': 'application/x-www-form-urlencoded',
    'cookie': cookies,
    'origin': 'https://www.facebook.com',
    'priority': 'u=1, i',
    'referer': 'https://www.facebook.com/login/identify/?ctx=recover&ars=facebook_login&from_login_screen=0',
    'sec-ch-prefers-color-scheme': 'light',
    'sec-ch-ua': '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
    'sec-ch-ua-full-version-list': '"Google Chrome";v="141.0.7390.123", "Not?A_Brand";v="8.0.0.0", "Chromium";v="141.0.7390.123"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-model': '""',
    'sec-ch-ua-platform': '"Windows"',
    'sec-ch-ua-platform-version': '"10.0.0"',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'same-origin',
    'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
    'x-asbd-id': '359341',
    'x-fb-lsd': 'AdGt0-kLUUQ',
  };

  // Exact data payload from Python script
  const data = {
    'jazoest': '2879',
    'lsd': 'AdGt0-kLUUQ',
    'email': number,
    'did_submit': '1',
    '__user': '0',
    '__a': '1',
    '__req': '5',
    '__hs': '20391.BP:DEFAULT.2.0...0',
    'dpr': '1',
    '__ccg': 'EXCELLENT',
    '__rev': '1029157656',
    '__s': 'pz77m2:d4oowb:yc4hov',
    '__hsi': '7566978622197512787',
    '__dyn': '',
    '__hsdp': '',
    '__hblp': '',
    '__spin_r': '',
    '__spin_b': 'trunk',
    '__spin_t': '1761824503',
  };

  const body = new URLSearchParams(data);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: headers,
      body: body,
      // Note: Browser will automatically handle cookies from the 'cookie' header
      // but some security headers might be restricted by the browser
      credentials: 'include', // This ensures cookies are sent with the request
    });

    if (!response.ok) {
      return `Error: HTTP error! status: ${response.status}`;
    }

    const responseText = await response.text();
    
    // Remove JSON hijacking protection prefix
    const cleanResponseText = responseText.replace(/^for\s\(;;\);/, '');

    // Exact validation logic from Python script
    if (cleanResponseText.includes("These accounts matched your search") || cleanResponseText.includes("redirectPageTo")) {
      return "Valid";
    } else if (cleanResponseText.includes("Your search did not return any results")) {
      return "Invalid";
    } else {
      return "Unknown error";
    }

  } catch (error) {
    console.error("Validation Request Failed:", error);
    return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
  }
}

// Alternative implementation using XMLHttpRequest (if fetch has limitations)
export function validateNumberXHR(number: string): Promise<string> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    const url = 'https://www.facebook.com/ajax/login/help/identify.php?ctx=recover';
    
    xhr.open('POST', url, true);
    
    // Set all headers
    const headers = {
      'accept': '*/*',
      'accept-language': 'en-US,en;q=0.9',
      'content-type': 'application/x-www-form-urlencoded',
      'cookie': 'datr=TE_yaD12wn3jZsoG_kNpVg7V; sb=G0vzaEfKlwyQURweUPe5lA98; ps_l=1; ps_n=1; locale=en_GB; fr=1IdgCcQHvbUqUqhCU.AWcCKmaYzji8Op6y9sBlQVqaqrdzuP8rtJhQFp0urZ7j-2FVBhI.BpA07w..AAA.0.0.BpA071.AWd7M3fCKbybG6PYvFVcspg1pDE; wd=1365x953',
      'origin': 'https://www.facebook.com',
      'priority': 'u=1, i',
      'referer': 'https://www.facebook.com/login/identify/?ctx=recover&ars=facebook_login&from_login_screen=0',
      'sec-ch-prefers-color-scheme': 'light',
      'sec-ch-ua': '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
      'sec-ch-ua-full-version-list': '"Google Chrome";v="141.0.7390.123", "Not?A_Brand";v="8.0.0.0", "Chromium";v="141.0.7390.123"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-model': '""',
      'sec-ch-ua-platform': '"Windows"',
      'sec-ch-ua-platform-version': '"10.0.0"',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-origin',
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
      'x-asbd-id': '359341',
      'x-fb-lsd': 'AdGt0-kLUUQ',
    };

    Object.entries(headers).forEach(([key, value]) => {
      xhr.setRequestHeader(key, value);
    });

    const data = new URLSearchParams({
      'jazoest': '2879',
      'lsd': 'AdGt0-kLUUQ',
      'email': number,
      'did_submit': '1',
      '__user': '0',
      '__a': '1',
      '__req': '5',
      '__hs': '20391.BP:DEFAULT.2.0...0',
      'dpr': '1',
      '__ccg': 'EXCELLENT',
      '__rev': '1029157656',
      '__s': 'pz77m2:d4oowb:yc4hov',
      '__hsi': '7566978622197512787',
      '__dyn': '',
      '__hsdp': '',
      '__hblp': '',
      '__spin_r': '',
      '__spin_b': 'trunk',
      '__spin_t': '1761824503',
    });

    xhr.onreadystatechange = function() {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          const responseText = xhr.responseText.replace(/^for\s\(;;\);/, '');
          
          if (responseText.includes("These accounts matched your search") || responseText.includes("redirectPageTo")) {
            resolve("Valid");
          } else if (responseText.includes("Your search did not return any results")) {
            resolve("Invalid");
          } else {
            resolve("Unknown error");
          }
        } else {
          resolve(`Error: HTTP error! status: ${xhr.status}`);
        }
      }
    };

    xhr.onerror = function() {
      resolve('Error: Network error (likely CORS issue)');
    };

    xhr.send(data);
  });
}
