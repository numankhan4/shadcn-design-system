/**
 * Generate a 404 error page HTML
 * @param {string} url - The requested URL that was not found
 * @returns {string} HTML content for 404 page
 */
export function generate404Page(url) {
    return `
        <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>404 - Page Not Found</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        overflow: hidden;
                        position: relative;
                    }
                    .container {
                        text-align: center;
                        z-index: 10;
                        padding: 2rem;
                    }
                    .oops {
                        font-size: 1.5rem;
                        font-weight: 300;
                        margin-bottom: 1rem;
                        opacity: 0.9;
                    }
                    .error-code {
                        font-size: 10rem;
                        font-weight: 700;
                        line-height: 1;
                        margin-bottom: 1rem;
                        text-shadow: 0 4px 20px rgba(0,0,0,0.2);
                    }
                    .message {
                        font-size: 2rem;
                        font-weight: 300;
                        margin-bottom: 2rem;
                        letter-spacing: 2px;
                    }
                    .url-info {
                        font-size: 0.9rem;
                        margin-bottom: 2rem;
                        opacity: 0.8;
                    }
                    .url-info code {
                        background: rgba(255,255,255,0.2);
                        padding: 0.2rem 0.5rem;
                        border-radius: 4px;
                        font-family: 'Courier New', monospace;
                    }
                    .btn {
                        display: inline-block;
                        padding: 1rem 3rem;
                        background: rgba(255,255,255,0.2);
                        color: white;
                        text-decoration: none;
                        border-radius: 50px;
                        font-size: 1rem;
                        font-weight: 500;
                        backdrop-filter: blur(10px);
                        border: 2px solid rgba(255,255,255,0.3);
                        transition: all 0.3s ease;
                        cursor: pointer;
                    }
                    .btn:hover {
                        background: rgba(255,255,255,0.3);
                        transform: translateY(-2px);
                        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    }
                    .bubble {
                        position: absolute;
                        border-radius: 50%;
                        background: rgba(255,255,255,0.1);
                        backdrop-filter: blur(5px);
                    }
                    .bubble1 { width: 100px; height: 100px; top: 10%; left: 10%; }
                    .bubble2 { width: 60px; height: 60px; top: 20%; right: 15%; }
                    .bubble3 { width: 150px; height: 150px; bottom: 15%; left: 8%; }
                    .bubble4 { width: 80px; height: 80px; bottom: 25%; right: 10%; }
                    .bubble5 { width: 120px; height: 120px; top: 50%; left: 5%; }
                    .bubble6 { width: 90px; height: 90px; top: 60%; right: 20%; }
                </style>
            </head>
            <body>
                <div class="bubble bubble1"></div>
                <div class="bubble bubble2"></div>
                <div class="bubble bubble3"></div>
                <div class="bubble bubble4"></div>
                <div class="bubble bubble5"></div>
                <div class="bubble bubble6"></div>
                
                <div class="container">
                    <div class="oops">Oops...</div>
                    <div class="error-code">404</div>
                    <div class="message">PAGE NOT FOUND</div>
                    <div class="url-info">
                        The requested URL <code>${url}</code> was not found on this server.
                    </div>
                    <a href="/" class="btn">GO TO HOME</a>
                </div>
            </body>
        </html>
    `;
}

/**
 * Generate a 500 server error page HTML
 * @param {string} errorCode - The error code
 * @returns {string} HTML content for 500 page
 */
export function generate500Page(errorCode) {
    return `
        <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>500 - Server Error</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        text-align: center;
                        padding: 2rem;
                    }
                    .container {
                        z-index: 10;
                    }
                    .error-code {
                        font-size: 8rem;
                        font-weight: 700;
                        margin-bottom: 1rem;
                        text-shadow: 0 4px 20px rgba(0,0,0,0.2);
                    }
                    .message {
                        font-size: 1.5rem;
                        font-weight: 300;
                        opacity: 0.9;
                    }
                    .error-detail {
                        margin-top: 1rem;
                        font-size: 1rem;
                        opacity: 0.7;
                        font-family: 'Courier New', monospace;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="error-code">500</div>
                    <div class="message">INTERNAL SERVER ERROR</div>
                    <div class="error-detail">Error Code: ${errorCode}</div>
                </div>
            </body>
        </html>
    `;
}
