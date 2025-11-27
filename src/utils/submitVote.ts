const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwd5pPHBCxRu7Usg2ClcYTRTUzOQ_2T_thLu-ExFqWOyKRSVCaPFyBI-VhDFl3Phm8D/exec'; // We'll get this from Google Apps Script

export async function submitVote(restaurantName: string, voterName?: string): Promise<boolean> {
    try {
        await fetch(APPS_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Apps Script requires this
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                restaurantName,
                voterName: voterName || '匿名',
                timestamp: new Date().toISOString(),
            }),
        });

        // no-cors mode doesn't give us response data, so we assume success
        return true;
    } catch (error: any) {
        console.error('Error submitting vote:', error);
        return false;
    }
}
