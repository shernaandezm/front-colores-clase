import { useState } from "react"

function ModalEditar({id,r,g,b,actualizarColor,setEditando}){

    let [inputR,setInputR] = useState(r)
    let [inputG,setInputG] = useState(g)
    let [inputB,setInputB] = useState(b)

    return <div className="modal-borrar modal-visible">
                <div className="modal">
                    <div className="color" style={ { backgroundColor : `rgb(${[inputR,inputG,inputB].join(",")})`} }></div>
                    <input type="range" min="0" max="255" onChange={ e => setInputR(Number(e.target.value))} />
                    <input type="range" min="0" max="255" onChange={ e => setInputG(Number(e.target.value))} />
                    <input type="range" min="0" max="255" onChange={ e => setInputB(Number(e.target.value))} />
                    <button onClick={ () => {
                        if(
                            inputR != r ||
                            inputG != g ||
                            inputB != b
                        ){
                            [r,g,b] = [inputR,inputG,inputB]

                            return fetch("https://api-colores-hq0t.onrender.com/actualizar" + id,{
                                method : "PATCH",
                                body : JSON.stringify({r,g,b}),
                                headers : {
                                    "Content-type" : "application/json"
                                }
                            })
                            .then( ({status}) => {
                                if(status == 204){
                                    actualizarColor(id,{r,g,b})
                                    return setEditando(false)
                                }
                                console.log("error")
                            })
                        }

                        setEditando(false)

                    }}>guardar</button>
                    <button onClick={ () => setEditando(false) }>cancelar</button>
                </div>
            </div>
}

export default ModalEditar 