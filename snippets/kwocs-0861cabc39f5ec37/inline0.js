
export function requestGoogleAccessToken(clientId, scope) {
    return new Promise((resolve, reject) => {
        if (typeof google === 'undefined' || !google.accounts) {
            reject('Google Identity Services not loaded');
            return;
        }
        const client = google.accounts.oauth2.initTokenClient({
            client_id: clientId,
            scope: scope,
            callback: (response) => {
                if (response.error) {
                    reject(response.error);
                } else {
                    resolve(response.access_token);
                }
            },
            error_callback: (err) => {
                reject(err.message || 'OAuth error');
            },
        });
        client.requestAccessToken();
    });
}
