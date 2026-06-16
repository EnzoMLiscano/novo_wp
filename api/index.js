import express from "express";
import cors from "cors"
import { bd } from "./bd.js";
import route from "./rotas/convidados.js";
import autenticador from "./rotas/auntenticador.js"

const app = express();
const port = 8800;

app.use(express.json())
app.use(cors())
app.use("/convidados", route)
app.use("/autenti", autenticador)


app.get("/", (req, res) => {
    res.send('api Wedding_pass funcionando')
})

app.listen(port, () => {
    console.log(`Wedding_pass rodando na porta ${port}`)
})