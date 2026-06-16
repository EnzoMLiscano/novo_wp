import express from "express";

import { ListarConvidados,
    cadastrarConvidado,
    atualizarConvidados,
    deletarConvidados,
    checkinConvidado
} from "../controles/controleConvidados.js";

const route = express.Router();

route.get("/", ListarConvidados)
route.post("/", cadastrarConvidado);
route.put("/:id", atualizarConvidados);
route.delete("/:id", deletarConvidados);
route.put("/checkin/:id", checkinConvidado);


export default route;
