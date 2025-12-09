const express = require('express');
const cors = require('cors')
const app = express();
const productRoutes = require("./routes/products.routes");
const PORT = 3000

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.use("/api/products", productRoutes);


app.get('/health', (req, res) => {
    res.send({status: "ok"})
})

app.listen(PORT, () => {
    console.log(`server Running in port http://localhost:${PORT}`)
})