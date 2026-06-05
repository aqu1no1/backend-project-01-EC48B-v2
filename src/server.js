import app from './app.js';
import 'dotenv/config';
import { logInfo } from './logger/logger.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    logInfo('server', `Server running on port ${PORT}`);
});
