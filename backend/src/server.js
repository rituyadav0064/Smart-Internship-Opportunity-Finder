const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");
const app = require("./app");

// Load env variables
// dotenv.config({
//     path: "../.env",
// });

dotenv.config({ path: path.resolve(__dirname, "../.env") });
console.log("MONGODB_URI:", process.env.MONGODB_URI);
const PORT = process.env.PORT || 5000;

// Connect to Database and start server
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`\n ⚙️  Server is running at port : ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("MONGO db connection failed !!! ", err);
    });
