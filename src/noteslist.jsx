import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { supprimerNote,importantNote } from "./actions";
import { useNavigate } from "react-router-dom";

export default function Noteslist(){
    const notes = useSelector(state=>state);
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const [seulementImportant,setseulementImportant]=useState(false)

    const notesFiltrees = seulementImportant
        ? notes.filter((n)=>n.important)
        : notes

    return(
       <div>
        <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="mb-0">Liste des notes</h2>
            <div className="form-check">
                <input
                    className="form-check-input"
                    type="checkbox"
                    checked={seulementImportant}
                    onChange={(e)=>setseulementImportant(e.target.checked)}
                />
                <label className="form-check-label">Seulement les importantes</label>
            </div>
        </div>

        {notesFiltrees.map((note) => (
            <div className="card mb-2" key={note.id}>
                <div className="card-body">
                    <h5 className="card-title">
                        {note.titre}
                        {note.important && <span className="badge bg-warning text-dark ms-2">Importante</span>}
                    </h5>
                    <p className="card-text">{note.contenu}</p>
                    <button className="btn btn-sm btn-danger" onClick={() => dispatch(supprimerNote(note.id))}>Supprimer</button>

                    <button className="btn btn-sm btn-warning ms-2" onClick={()=>navigate(`/modifier/${note.id}`)}>Modifier</button>

                    <button className="btn btn-sm btn-outline-success ms-2" onClick={()=>dispatch(importantNote(note.id))}>
                        {note.important ? "Pas importante" : "Marquer importante"}
                    </button>
                </div>
            </div>
        ))}
       </div>
    )
}
