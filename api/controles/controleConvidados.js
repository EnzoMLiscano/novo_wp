import { bd } from "../bd.js";


export const ListarConvidados = ((req, res) => {
    const q = "SELECT * FROM convidados"

    bd.query(q, (err, data) => {
        if(err) return res.json(err)
        return res.status(200).json(data)
    });
});

export const cadastrarConvidado = ((req, res) => {
    const q = "INSERT INTO convidados(nome, email, telefone, mesa) VALUES (?, ?, ?, ?)"

    const valores = [
        req.body.nome,
        req.body.email,
        req.body.telefone,
        req.body.mesa
    ];

    bd.query(q, valores,(err) => {
        if(err) return res.json(err)
        return res.status(200).json("Convidado Cadastrado");
    });
});

export const atualizarConvidados = ((req, res) => {
    const q = "UPDATE convidados SET nome=?, email=?, telefone=?, mesa=? WHERE id = ?"

    const valores = [
        req.body.nome,
        req.body.email,
        req.body.telefone,
        req.body.mesa
    ];

    const id = req.params.id
    
    bd.query(q, [...valores, id], (err) => {
        if(err) return res.json(err)
        return res.status(200).json("Convidado Atulizado");
    });
})


export const deletarConvidados = ((req, res) => {
    const q = "DELETE FROM convidados WHERE id = ?"

    const id = req.params.id;
    
    bd.query(q, [id], (err) => {
        if(err) return res.json(err)
        return res.status(200).json("Convidado Deletado!!!");
    });
})


export const checkinConvidado = (req, res) => {
    const q = "SELECT checkin FROM convidados WHERE id = ?";
    const id = req.params.id;

    bd.query(q, [id], (err, data) => {
        if(err){
            return res.status(500).json(err);
        }

        if(data.length === 0){
            return res.status(500).json(err);
        }

        if(data[0].checkin){
            return res.status(400).json("check-in já realizado");
        }

        const q2 = "UPDATE convidados SET checkin = true where id = ?"

        bd.query(q2, [id], (err) => {
            if(err){
                return res.status(500).json(err);
            }
            return res.status(200).json("check-in realizado com sucesso");
        })

    })
}