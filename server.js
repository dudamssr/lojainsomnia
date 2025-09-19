const express = require("express"); 
const cors = require("cors"); 

const app = express();

app.use(express.json()); 
app.use(cors()); 

clientesRoutes = require("./src/routes/clientes.routes");
produtosRoutes = require("./src/routes/produtos.routes");
registrosRoutes = require("./src/routes/registros.routes");

app.use(clientesRoutes);
app.use(produtosRoutes);
app.use(registrosRoutes);


app.listen(3000, () => {
    console.log("Servidor online na porta 3000");
});