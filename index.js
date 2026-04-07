const app = require('./src/utils/app')
const connectDB = require('./src/db/db')

connectDB()
.then(() => {
    const PORT = 3000
    app.listen(PORT, () => {
        console.log(`Server is running at PORT: ${PORT}`);
    })

    app.get('/', (req, res) => {
        res.send("Hello World!")
    })
})
.catch((err) => {
    console.log(`MongoDB connection failed!!, ${err}`);
})