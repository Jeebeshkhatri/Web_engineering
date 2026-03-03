import mongoose from 'mongoose'


export const connectDatabase = async () => {
    try {
        const mongoURI ='mongodb://localhost:27017/lms_db';
        console.log('Connecting to MongoDB...');
        await mongoose.connect(mongoURI, {

        });
        console.log('MongoDB connected successfully');
        console.log('Database: ${mongoose.connection.name}');
    }
    catch (error) {
        console.error('Error connecting to MongoDB:', error.message);
        process.exit(1);
    }
};
/**
 * Disconnect from mongo db
 */
export const disconnectDatabase = async () => {
    try {
        await mongoose.disconnect();
        console.log('MongoDB disconnected');
    }
    catch (error) {
        console.error('Error disconnecting from MongoDB:', error.message);
    }
};
// Handle shutdown
process.on('SIGINT', async () => {
    await disconnectDatabase();
    process.exit(0);
});